// Essai de la coquille Android sur le vrai code du système, sans téléphone (Robolectric).   Lancé par outils/essai-android.sh
import static org.junit.Assert.*;
import static org.robolectric.Shadows.shadowOf;

import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Looper;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import fr.buissonniere.jeux.MainActivity;
import java.lang.reflect.Method;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.*;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.shadows.ShadowWebView;

@RunWith(RobolectricTestRunner.class)
@Config(sdk = {24, 30, 34, 35})
public class CoquilleTest {
    private static FrameLayout cadre(MainActivity a) { return (FrameLayout) ((ViewGroup) a.findViewById(android.R.id.content)).getChildAt(0); }
    private static WebView web(MainActivity a) { return (WebView) cadre(a).getChildAt(0); }
    private static Object pont(WebView w, String m, Class<?> t, Object v) throws Exception {
        Object o = shadowOf(w).getJavascriptInterface("Natif"); Method f = t == null ? o.getClass().getMethod(m) : o.getClass().getMethod(m, t);
        assertNotNull(m + " doit être annotée", f.getAnnotation(JavascriptInterface.class)); Object r = t == null ? f.invoke(o) : f.invoke(o, v); shadowOf(Looper.getMainLooper()).idle(); return r;
    }

    @Test public void vie_complete() throws Exception {
        ActivityController<MainActivity> c = Robolectric.buildActivity(MainActivity.class).create().start().postCreate(null).resume().visible();
        MainActivity a = c.get(); WebView w = web(a); ShadowWebView s = shadowOf(w);
        assertEquals("file:///android_asset/index.html", s.getLastLoadedUrl());
        assertTrue(w.getSettings().getJavaScriptEnabled()); assertTrue(w.getSettings().getDomStorageEnabled()); assertFalse(w.getSettings().getMediaPlaybackRequiresUserGesture()); assertEquals(100, w.getSettings().getTextZoom());
        for (String v : new String[]{"leger", "net", "non", "autre"}) pont(w, "vibrer", String.class, v);
        pont(w, "barres", boolean.class, true); pont(w, "barres", boolean.class, false);
        pont(w, "eveil", boolean.class, true); assertTrue(w.getKeepScreenOn()); pont(w, "eveil", boolean.class, false); assertFalse(w.getKeepScreenOn());
        assertEquals(false, pont(w, "nuit", null, null)); pont(w, "pret", null, null);

        // Marges : la barre d'état et la barre de navigation arrivent en pixels CSS.
        float d = a.getResources().getDisplayMetrics().density;
        if (Build.VERSION.SDK_INT >= 30) {
            w.dispatchApplyWindowInsets(new WindowInsets.Builder().setInsets(WindowInsets.Type.statusBars(), Insets.of(0, Math.round(32 * d), 0, 0)).setInsets(WindowInsets.Type.navigationBars(), Insets.of(0, 0, 0, Math.round(24 * d))).build());
            assertEquals("32,24", pont(w, "marges", null, null)); assertTrue(s.getLastEvaluatedJavascript().contains("poserMarges(32,24)"));
        }
        // Retour : le jeu répond d'abord ; s'il n'a rien à fermer, l'application passe en arrière-plan sans être détruite.
        a.onBackPressed(); assertTrue(s.getLastEvaluatedJavascript().contains("retour()")); s.getLastEvaluatedJavascriptCallback().onReceiveValue("true"); assertFalse(a.isFinishing()); s.getLastEvaluatedJavascriptCallback().onReceiveValue("false"); assertFalse(a.isFinishing());

        // Passage en sombre pendant une partie : pas de redémarrage, la page est prévenue. Texte agrandi, mais borné.
        Configuration n = new Configuration(a.getResources().getConfiguration()); n.uiMode = (n.uiMode & ~Configuration.UI_MODE_NIGHT_MASK) | Configuration.UI_MODE_NIGHT_YES; n.fontScale = 1.6f; c.configurationChange(n);
        assertSame(a, c.get()); assertSame(w, web(a)); assertTrue(s.getLastEvaluatedJavascript().contains("appliquerTheme")); assertEquals(true, pont(w, "nuit", null, null)); assertEquals(115, w.getSettings().getTextZoom());

        c.pause(); assertTrue(s.getLastEvaluatedJavascript().contains("dormir(true)")); c.stop(); c.start(); c.resume(); assertTrue(s.getLastEvaluatedJavascript().contains("dormir(false)"));

        // Lien extérieur : confié au navigateur du téléphone, jamais ouvert dans le jeu.
        WebViewClient k = s.getWebViewClient(); assertTrue(k.shouldOverrideUrlLoading(w, requete("https://commons.wikimedia.org/"))); Intent i = shadowOf(a).getNextStartedActivity(); while (i != null && !Intent.ACTION_VIEW.equals(i.getAction())) i = shadowOf(a).getNextStartedActivity(); assertNotNull(i);
        assertFalse(k.shouldOverrideUrlLoading(w, requete("file:///android_asset/index.html")));

        // Le moteur web est tué par le système : une page neuve le remplace, l'application survit.
        if (Build.VERSION.SDK_INT >= 26) { assertTrue(k.onRenderProcessGone(w, null)); assertNotSame(w, web(a)); assertEquals(1, cadre(a).getChildCount()); assertEquals("file:///android_asset/index.html", shadowOf(web(a)).getLastLoadedUrl()); }
        c.pause().stop().destroy(); assertEquals(0, cadre0(a));
    }
    private static int cadre0(MainActivity a) { return cadre(a).getChildCount(); }

    @Test @Config(sdk = {24, 34}, qualifiers = "night") public void demarrage_sombre() throws Exception {
        MainActivity a = Robolectric.buildActivity(MainActivity.class).setup().get(); assertEquals(true, pont(web(a), "nuit", null, null)); assertEquals(0xFF1E2B27, a.getColor(a.getResources().getIdentifier("page", "color", a.getPackageName()))); assertEquals("Buissonnière", a.getString(a.getApplicationInfo().labelRes));
    }

    private static WebResourceRequest requete(final String u) {
        return new WebResourceRequest() {
            public Uri getUrl() { return Uri.parse(u); } public boolean isForMainFrame() { return true; } public boolean isRedirect() { return false; } public boolean hasGesture() { return true; }
            public String getMethod() { return "GET"; } public java.util.Map<String, String> getRequestHeaders() { return new java.util.HashMap<>(); }
        };
    }
}
