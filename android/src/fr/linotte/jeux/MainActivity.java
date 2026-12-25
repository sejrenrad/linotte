package fr.linotte.jeux;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/**
 * La coquille : une page web embarquée, plein écran, sans aucune permission.
 * Tout le jeu est dans assets/ (dossier web/ du projet). Le pont s'appelle « Natif » côté page.
 */
public class MainActivity extends Activity {
    private static final String RACINE = "file:///android_asset/", PAGE = RACINE + "index.html";
    private static final int TEXTE_MAX = 115;           // agrandissement du texte suivi jusqu'à 115 %

    private FrameLayout cadre;
    private WebView web;
    private volatile String marges = "0,0";
    private volatile boolean pret;

    @Override
    protected void onCreate(Bundle etat) {
        super.onCreate(etat);
        Window f = getWindow();
        if (Build.VERSION.SDK_INT >= 30) f.setDecorFitsSystemWindows(false);
        else f.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        if (Build.VERSION.SDK_INT >= 29) { f.setNavigationBarContrastEnforced(false); f.setStatusBarContrastEnforced(false); }
        if (Build.VERSION.SDK_INT < 26) f.setNavigationBarColor(0x66000000);   // icônes toujours blanches sur ces versions

        cadre = new FrameLayout(this);
        setContentView(cadre);
        colorerBarres(nuit());                          // après setContentView : avant, la fenêtre n'a pas encore de contrôleur
        monter();

        // L'écran de démarrage reste affiché jusqu'à ce que la page soit prête (deux secondes et demie au plus).
        final long debut = SystemClock.uptimeMillis();
        cadre.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
            @Override public boolean onPreDraw() {
                if (!pret && SystemClock.uptimeMillis() - debut < 2500) return false;
                cadre.getViewTreeObserver().removeOnPreDrawListener(this);
                montrer();
                return true;
            }
        });
    }

    @SuppressLint({"SetJavaScriptEnabled", "ClickableViewAccessibility"})
    private void monter() {
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setAlpha(0f);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setOnLongClickListener(v -> true);          // pas de sélection de texte au milieu d'une partie
        web.setLongClickable(false);

        WebSettings r = web.getSettings();
        r.setJavaScriptEnabled(true);
        r.setDomStorageEnabled(true);                   // parties en cours, réglages : sur le téléphone seulement
        r.setMediaPlaybackRequiresUserGesture(false);
        r.setAllowContentAccess(false);
        r.setAllowFileAccess(false);                    // les fichiers embarqués restent lisibles
        r.setGeolocationEnabled(false);
        r.setSupportZoom(false);
        r.setTextZoom(texte());

        web.addJavascriptInterface(new Natif(), "Natif");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
                Uri u = q.getUrl();
                if (u.toString().startsWith(RACINE)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* aucune application pour ce lien */ }
                return true;
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // Mémoire reprise par le système : on repart de l'accueil, la partie en cours est enregistrée.
                cadre.removeView(v);
                v.destroy();
                if (v == web) { web = null; if (!isFinishing()) { monter(); web.setAlpha(1f); } }
                return true;
            }
        });
        web.setOnApplyWindowInsetsListener((v, i) -> {
            int h, b;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets x = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                h = x.top; b = x.bottom;
            } else { h = i.getSystemWindowInsetTop(); b = i.getSystemWindowInsetBottom(); }
            float d = getResources().getDisplayMetrics().density;
            String m = Math.round(h / d) + "," + Math.round(b / d);
            if (!m.equals(marges)) { marges = m; js("window.poserMarges&&poserMarges(" + m + ")"); }
            return i;
        });
        cadre.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(PAGE);
    }

    private void montrer() {
        if (web == null) return;
        web.animate().alpha(1f).setDuration(260).withEndAction(() -> getWindow().setBackgroundDrawable(new ColorDrawable(getColor(R.color.page)))).start();
    }

    private void js(String code) { if (web != null) web.evaluateJavascript(code, null); }

    private boolean nuit() { return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES; }

    private int texte() { return Math.max(100, Math.min(TEXTE_MAX, Math.round(getResources().getConfiguration().fontScale * 100))); }

    @SuppressWarnings("deprecation")
    private void colorerBarres(boolean sombre) {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            int m = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            if (c != null) c.setSystemBarsAppearance(sombre ? 0 : m, m);
        } else {
            View d = getWindow().getDecorView();
            int m = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0), v = d.getSystemUiVisibility();
            d.setSystemUiVisibility(sombre ? v & ~m : v | m);
        }
    }

    /** Le bouton Retour appartient d'abord au jeu : fermer une feuille, refermer un cahier… puis seulement quitter. */
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web == null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("!!(window.retour&&retour())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        if (web != null) web.getSettings().setTextZoom(texte());
        js("window.appliquerTheme&&appliquerTheme()");
    }

    @Override
    protected void onPause() {
        js("window.dormir&&dormir(true)");
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        js("window.dormir&&dormir(false)");
    }

    @Override
    protected void onDestroy() {
        if (web != null) { cadre.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }

    /** Ce que la page peut demander au téléphone. Appelé depuis un autre fil : tout repasse par le fil principal. */
    public final class Natif {
        @JavascriptInterface public void pret() { pret = true; runOnUiThread(() -> cadre.invalidate()); }
        @JavascriptInterface public String langue() { return getString(R.string.langue); }   // celle du téléphone, ou celle choisie pour l'application (Android 13)
        @JavascriptInterface public String marges() { return marges; }
        @JavascriptInterface public boolean nuit() { return MainActivity.this.nuit(); }
        @JavascriptInterface public void barres(boolean sombre) { runOnUiThread(() -> colorerBarres(sombre)); }
        @JavascriptInterface public void eveil(boolean oui) { runOnUiThread(() -> { if (web != null) web.setKeepScreenOn(oui); }); }
        @JavascriptInterface public void vibrer(String type) {
            boolean r = Build.VERSION.SDK_INT >= 30;
            int c = "net".equals(type) ? (r ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.VIRTUAL_KEY)
                  : "non".equals(type) ? (r ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.LONG_PRESS)
                  : HapticFeedbackConstants.CLOCK_TICK;
            runOnUiThread(() -> { if (web != null) web.performHapticFeedback(c); });
        }
    }
}
