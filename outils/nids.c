/* Générateur de niveaux pour « Au nid ! » : gcc -O2 -o .cache/nids outils/nids.c && .cache/nids <graine> <secondes>
   Sortie : coups;nids;niveau (même format que src/donnees/nids.js). Les niveaux sont ensuite revérifiés par outils/nids.mjs. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <time.h>
typedef uint64_t u64;
static u64 g; static u64 R(void){g^=g<<13;g^=g>>7;g^=g<<17;return g*2685821657736338717ULL>>11;} static int ri(int a,int b){return a+(int)(R()%(u64)(b-a+1));}
static const int F[14][5][2]={{{0,0}},{{0,0},{1,0}},{{0,0},{0,1}},{{0,0},{1,0},{0,1}},{{0,0},{1,0},{1,1}},{{0,0},{0,1},{1,1}},{{1,0},{0,1},{1,1}},{{0,0},{1,0},{2,0}},{{0,0},{0,1},{0,2}},{{0,0},{1,0},{0,1},{1,1}},{{0,0},{1,0},{2,0},{1,1}},{{0,0},{0,1},{0,2},{1,2}},{{1,0},{1,1},{0,2},{1,2}},{{1,0},{0,1},{1,1},{2,1}}};
static const int FN[14]={1,2,2,3,3,3,3,3,3,4,4,4,4,4}, FW[14]={1,2,1,2,2,2,2,3,1,2,3,2,2,3}, FH[14]={1,1,2,2,2,2,2,1,3,2,2,3,3,2};
static int W,H,nc,forme[5],coul[5],pos0[5],np,pk[20],pc[20]; static u64 murs;
#define CAP (1<<20)
static u64 *cle; static int *par; static signed char *dep; static u64 *file; static u64 pose[5][64];
static int ajouter(u64 k){ u64 h=(k*0x9E3779B97F4A7C15ULL)>>44; while(cle[h]!=~0ULL){if(cle[h]==k)return 0;h=(h+1)&(CAP-1);} cle[h]=k; return 1; }
static int resoudre(int max){ memset(cle,0xff,sizeof(u64)*CAP); u64 e=0; for(int i=0;i<nc;i++)e|=(u64)pos0[i]<<(6*i); /* 63 = envolé */ int d=0,n=1,q=0; file[0]=e; ajouter(e); int fin=1; u64 but=0; for(int i=0;i<nc;i++)but|=63ULL<<(6*i); u64 mp[5]={0}; for(int j=0;j<np;j++)mp[pc[j]]|=1ULL<<j;
  while(q<fin){ int nf=fin; d++; for(;q<nf;q++){ u64 s=file[q]; unsigned b=(unsigned)(s>>30); u64 on[5],tous=murs,pp[5]={0}; for(int i=0;i<nc;i++){int p=(int)(s>>(6*i))&63;on[i]=p==63?0:pose[i][p];tous|=on[i];} for(int j=0;j<np;j++)if(!(b>>j&1))pp[pc[j]]|=1ULL<<pk[j];
      for(int i=0;i<nc;i++){ int p=(int)(s>>(6*i))&63; if(p==63)continue; u64 o=(tous&~on[i]); for(int c=0;c<nc;c++)if(c!=i)o|=pp[c]; int st[64],sp=0; u64 vu=1ULL<<p, couv=on[i]; st[sp++]=p; while(sp){int k=st[--sp],x=k%W,y=k/W; const int D[4][2]={{1,0},{-1,0},{0,1},{0,-1}}; for(int t=0;t<4;t++){int X=x+D[t][0],Y=y+D[t][1];if(X<0||Y<0||X+FW[forme[i]]>W||Y+FH[forme[i]]>H)continue;int r=Y*W+X;if(vu>>r&1)continue;if(pose[i][r]&o)continue;vu|=1ULL<<r;couv|=pose[i][r];st[sp++]=r;}}
        unsigned nb=b; for(int j=0;j<np;j++)if(pc[j]==i&&(couv>>pk[j]&1))nb|=1u<<j; int pl=(nb&mp[i])==mp[i]; u64 base=(s&~(63ULL<<(6*i))&((1ULL<<30)-1))|((u64)nb<<30); if(pl){u64 t=base|(63ULL<<(6*i)); if((t&((1ULL<<30)-1)&but)==but)return d; if(ajouter(t)){file[fin++]=t;n++;}} else for(int r=0;r<W*H;r++)if(vu>>r&1){if(r==p&&nb==b)continue;u64 t=base|((u64)r<<(6*i));if(ajouter(t)){file[fin++]=t;n++;}} if(n>max)return -1; } } }
  return 0; }
int main(int a,char**v){ g=0x1234567ULL*(u64)(atoi(v[1])*2+1); for(int i=0;i<9;i++)R(); double lim=atof(v[2]); cle=malloc(sizeof(u64)*CAP);file=malloc(sizeof(u64)*CAP); clock_t t0=clock(); static const int T[9][3]={{4,5,2},{4,5,3},{5,5,3},{5,6,3},{5,6,4},{5,7,4},{6,7,4},{6,7,5},{6,8,5}};
  while((double)(clock()-t0)/CLOCKS_PER_SEC<lim){ const int*q=T[ri(0,8)]; W=q[0];H=q[1];nc=q[2]; u64 pris=0; murs=0; int nm=ri(nc>2?1:0,W>5?6:W>4?4:2); while(nm--){murs|=1ULL<<ri(0,W*H-1);} pris=murs; int C[5]={0,1,2,3,4}; for(int i=4;i>0;i--){int j=ri(0,i),t=C[i];C[i]=C[j];C[j]=t;} int ok=1; np=0;
    for(int i=0;i<nc&&ok;i++){ coul[i]=C[i]; int fait=0; for(int t=0;t<30&&!fait;t++){ int f=ri(1,13); if(FN[f]==4&&ri(0,1))continue; int x=ri(0,W-FW[f]),y=ri(0,H-FH[f]); u64 m=0; for(int c=0;c<FN[f];c++)m|=1ULL<<((y+F[f][c][1])*W+x+F[f][c][0]); if(m&pris)continue; forme[i]=f;pos0[i]=y*W+x;pris|=m;fait=1; } if(!fait)ok=0; } if(!ok)continue;
    for(int i=0;i<nc;i++){ memset(pose[i],0,sizeof pose[i]); for(int y=0;y+FH[forme[i]]<=H;y++)for(int x=0;x+FW[forme[i]]<=W;x++){u64 m=0;for(int c=0;c<FN[forme[i]];c++)m|=1ULL<<((y+F[forme[i]][c][1])*W+x+F[forme[i]][c][0]);pose[i][y*W+x]=m;} }
    for(int i=0;i<nc&&ok;i++)for(int c=0;c<FN[forme[i]];c++){ int k,t=0; do k=ri(0,W*H-1);while((pris>>k&1)&&++t<200); if(t>=200){ok=0;break;} pris|=1ULL<<k; pk[np]=k;pc[np++]=i; } if(!ok||np>18||__builtin_popcountll(pris)>W*H-3)continue;
    int m=resoudre(300000); if(m<nc||(m==nc&&nc>2&&ri(0,9)))continue; printf("%d;%d;%dx%d|",m,nc,W,H); int pr=1; for(int k=0;k<W*H;k++)if(murs>>k&1){printf(pr?"%d":",%d",k);pr=0;} printf("|"); for(int i=0;i<nc;i++)printf("%s%d,%d,%d",i?" ":"",coul[i],forme[i],pos0[i]); printf("|"); for(int j=0;j<np;j++)printf("%s%d,%d",j?" ":"",coul[pc[j]],pk[j]); printf("\n"); }
  return 0; }
