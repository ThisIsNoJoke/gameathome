// Verdeckung je Eckpunkt: aus vielen Richtungen des Himmels nachsehen, ob etwas davorliegt (Tiefenbilder)
#include <math.h>
#include <stdlib.h>
#define R 384
void ao(int nv,const float*P,const float*N,int nt,const unsigned char*skip,int dirs,float ground,float*out){
  float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9};
  for(int i=0;i<nv;i++)for(int k=0;k<3;k++){if(P[i*3+k]<lo[k])lo[k]=P[i*3+k];if(P[i*3+k]>hi[k])hi[k]=P[i*3+k];}
  float c[3],rad=0;for(int k=0;k<3;k++){c[k]=(lo[k]+hi[k])/2;rad+=(hi[k]-lo[k])*(hi[k]-lo[k])/4;}rad=sqrtf(rad)*1.01f;
  float*Z=malloc(sizeof(float)*R*R),*sw=calloc(nv,4);for(int i=0;i<nv;i++)out[i]=0;
  float*Q=malloc(sizeof(float)*nv*3);
  for(int d=0;d<dirs;d++){
    float y=(d+.5f)/dirs*.97f+.03f,a=d*2.399963f,r=sqrtf(1-y*y),D[3]={cosf(a)*r,y,sinf(a)*r};
    float U[3]={-D[2],0,D[0]},l=sqrtf(U[0]*U[0]+U[2]*U[2]);if(l<1e-4){U[0]=1;U[2]=0;l=1;}U[0]/=l;U[2]/=l;
    float V[3]={D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]};
    for(int i=0;i<R*R;i++)Z[i]=-1e9;
    for(int i=0;i<nv;i++){float p[3]={P[i*3]-c[0],P[i*3+1]-c[1],P[i*3+2]-c[2]};
      Q[i*3]=(p[0]*U[0]+p[1]*U[1]+p[2]*U[2])/rad*.5f*R+R*.5f;Q[i*3+1]=(p[0]*V[0]+p[1]*V[1]+p[2]*V[2])/rad*.5f*R+R*.5f;Q[i*3+2]=p[0]*D[0]+p[1]*D[1]+p[2]*D[2];}
    for(int t=0;t<nt;t++){if(skip[t])continue;float*A=Q+t*9,*B=A+3,*C=A+6;
      float det=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]);if(fabsf(det)<1e-6)continue;
      int x0=floorf(fminf(A[0],fminf(B[0],C[0]))),x1=ceilf(fmaxf(A[0],fmaxf(B[0],C[0]))),y0=floorf(fminf(A[1],fminf(B[1],C[1]))),y1=ceilf(fmaxf(A[1],fmaxf(B[1],C[1])));
      if(x0<0)x0=0;if(y0<0)y0=0;if(x1>=R)x1=R-1;if(y1>=R)y1=R-1;
      for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float px=x+.5f,py=y+.5f;
        float w1=((px-A[0])*(C[1]-A[1])-(C[0]-A[0])*(py-A[1]))/det,w2=((B[0]-A[0])*(py-A[1])-(px-A[0])*(B[1]-A[1]))/det;
        if(w1<0||w2<0||w1+w2>1)continue;float z=A[2]+w1*(B[2]-A[2])+w2*(C[2]-A[2]);if(z>Z[y*R+x])Z[y*R+x]=z;}}
    float bias=rad*.018f;
    for(int i=0;i<nv;i++){const float*n=N+i*3;float w=n[0]*D[0]+n[1]*D[1]+n[2]*D[2];if(w<=.02f)continue;
      // Ein Stück nach außen schieben, damit sich Flächen nicht selbst verdecken
      float ox=(n[0]*U[0]+n[1]*U[1]+n[2]*U[2])*bias/rad*.5f*R,oy=(n[0]*V[0]+n[1]*V[1]+n[2]*V[2])*bias/rad*.5f*R;
      int x=Q[i*3]+ox,y2=Q[i*3+1]+oy;float vis=1;if(x>=0&&y2>=0&&x<R&&y2<R&&Z[y2*R+x]>Q[i*3+2]+bias+w*bias)vis=0;
      out[i]+=vis*w;sw[i]+=w;}
  }
  for(int i=0;i<nv;i++){float v=sw[i]>0?out[i]/sw[i]:.35f;float h=(P[i*3+1])/(ground+1e-6f);if(h<1&&ground>0)v*=.72f+.28f*(h<0?0:h);out[i]=v;}
  free(Z);free(sw);free(Q);
}
