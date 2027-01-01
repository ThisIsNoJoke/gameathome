var kc=(e)=>typeof e==="object"&&e!==null;function Fr(e,t){if(t===void 0)return e;if(!kc(t)||Array.isArray(t)||!kc(e))return t;let n=Array.isArray(e)?[...e]:{...e};for(let[i,s]of Object.entries(t))if(s===null)delete n[i];else n[i]=Fr(n[i],s);return n}var Gt=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Qd={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}};var Iv=Qd.get("kit-mute")==="1";var sr=[{id:"wiesel",name:"Wiesel",text:"Heutiges Stock Car, glatt und breit"},{id:"ziegel",name:"Ziegel",text:"Kantige Limousine aus den Achtzigern"},{id:"kondor",name:"Kondor",text:"Spitze Nase, haushoher Flügel, Siebziger"},{id:"packesel",name:"Packesel",text:"Pick-up mit Ladefläche"},{id:"komet",name:"Komet",text:"Flacher Sportwagen"}],bs=4,zc=(e)=>sr.findIndex((t)=>t.id===e);var Mn=1.1,Gc=14.5,Wc=0.0013,Vc=13.5;var Wt=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),ze=(e,t,n)=>e<t?t:e>n?n:e,Yt=(e,t,n)=>e+(t-e)*n;function Ci(e,t,n){let i=e.length;for(let s=0;s<t;s++){let r=0;for(let o=-n;o<=n;o++)r+=e[(o+i)%i];let a=Array(i);for(let o=0;o<i;o++)a[o]=r/(2*n+1),r+=e[(o+n+1)%i]-e[(o-n+i)%i];e=a}return e}function ef(e){let t=e.points,n=t.length,i=[];for(let L=0;L<n;L++)for(let C=0;C<80;C++){let U=C/80,V=[-1,0,1,2].map((J)=>t[(L+J+n)%n]);i.push([0,1,2].map((J)=>{let[F,ee,q,j]=V.map((fe)=>fe[J]);return 0.5*(2*ee+(q-F)*U+(2*F-5*ee+4*q-j)*U*U+(3*ee-F-3*q+j)*U*U*U)}))}let s=[0];i.forEach((L,C)=>{let U=i[(C+1)%i.length];s.push(s[C]+Math.hypot(U[0]-L[0],U[1]-L[1]))});let r=s[i.length],a=Math.round(r/4),o=[],l=[],c=[];for(let L=0,C=0;L<a;L++){let U=L/a*r;while(s[C+1]<U)C++;let V=(U-s[C])/(s[C+1]-s[C]),J=i[C],F=i[(C+1)%i.length];o.push(Yt(J[0],F[0],V)),l.push(Yt(J[1],F[1],V)),c.push(Yt(J[2],F[2],V))}o=Ci(o,3,3),l=Ci(l,3,3),c=Ci(c,3,8);let h=0;for(let L=0;L<a;L++)h+=Math.hypot(o[(L+1)%a]-o[L],l[(L+1)%a]-l[L]);let u=h/a,d=o.map((L,C)=>Math.atan2(o[(C+1)%a]-o[(C-1+a)%a],l[(C+1)%a]-l[(C-1+a)%a])),m=Ci(d.map((L,C)=>Wt(d[(C+1)%a]-d[(C-1+a)%a])/(2*u)),1,2),x=Ci(m.map((L)=>ze(L*4,-0.07,0.07)),2,4),_=(L)=>{let C=m.map((V,J)=>{let F=-L*V,ee=e.half+(F>0.002?7:V*L>0.004?17:8);if(F>0.0001)ee=Math.min(ee,0.72/F);let q=-Math.cos(d[J])*L,j=Math.sin(d[J])*L;for(let fe=0;fe<a;fe+=2){if(Math.min(Math.abs(J-fe),a-Math.abs(J-fe))*u<90)continue;let ne=o[fe]-o[J],ae=l[fe]-l[J],X=Math.hypot(ne,ae);if(X<90&&ne*q+ae*j>X*0.3)ee=Math.min(ee,X/2-2)}return Math.max(ee,e.half+1.1+0.8)}),U=C.map((V,J)=>{let F=99;for(let ee=-5;ee<=5;ee++)F=Math.min(F,C[(J+ee+a)%a]);return F});return Ci(U,2,4)},p=_(1),g=_(-1),T=Array(a).fill(0),E=e.half-1.25;for(let L of[16,8,4,2,1])for(let C=0;C<260;C++)for(let U=0;U<a;U++){let V=(U-L+a)%a,J=(U+L)%a,F=Math.cos(d[U]),ee=Math.sin(d[U]),q=o[V]-Math.cos(d[V])*T[V],j=l[V]+Math.sin(d[V])*T[V],fe=o[J]-Math.cos(d[J])*T[J],ue=l[J]+Math.sin(d[J])*T[J];T[U]=ze(T[U]+0.6*(((q+fe)/2-o[U])*-F+((j+ue)/2-l[U])*ee-T[U]),-E,E)}T=Ci(T,2,2);let w=o.map((L,C)=>L-Math.cos(d[C])*T[C]),v=l.map((L,C)=>L+Math.sin(d[C])*T[C]),M=w.map((L,C)=>Math.atan2(w[(C+1)%a]-w[(C-1+a)%a],v[(C+1)%a]-v[(C-1+a)%a])),y=Ci(M.map((L,C)=>Math.abs(Wt(M[(C+1)%a]-M[(C-1+a)%a]))/Math.hypot(w[(C+1)%a]-w[(C-1+a)%a],v[(C+1)%a]-v[(C-1+a)%a])),1,2).map((L)=>Math.min(86,Math.sqrt(14.065/Math.max(0.0001,L-0.001261))));for(let L=2*a;L--;){let C=L%a,U=(L+1)%a;y[C]=Math.min(y[C],Math.sqrt(y[U]**2+2*u*(11.61+0.0011*y[U]**2)))}let A=[];for(let L=0;L<a;L++)if(Math.abs(m[L])>0.0075&&Math.abs(m[(L-1+a)%a])<=0.0075){let C=L,U=L;while(Math.abs(m[C%a])>0.0075&&C<L+a){if(Math.abs(m[C%a])>Math.abs(m[U%a]))U=C;C++}if((C-L)*u>14)A.push({from:L*u,to:C%a*u,apex:U%a*u,dir:m[U%a]>0?1:-1,radius:1/Math.abs(m[U%a])})}let{points:I,...P}=e;return{...P,n:a,step:u,length:h,x:o,y:c,z:l,h:d,k:m,bank:x,left:g,right:p,line:T,speed:y,corners:A}}var io=[{id:"nebeltal",name:"Nebeltal",theme:"morgen",text:"Schnelle Bögen durch den Wald im Morgenlicht",half:6,points:[[0,-260,0],[0,-120,0],[0,40,1],[-6,190,3],[-60,290,6],[-170,310,10],[-250,240,14],[-262,130,16],[-330,50,17],[-440,60,15],[-520,0,12],[-515,-110,9],[-430,-160,8],[-330,-130,9],[-245,-165,9],[-225,-260,6],[-265,-350,4],[-240,-440,2],[-140,-470,1],[-40,-430,0],[0,-345,0]]},{id:"steinheide",name:"Steinheide",theme:"nachmittag",text:"Lange Gerade, harte Bremszonen, Kiefern",half:6.5,points:[[0,-340,0],[0,-170,0],[0,0,0],[0,170,1],[-8,330,2],[-60,400,2],[-120,355,3],[-128,270,4],[-180,205,6],[-270,215,8],[-330,290,8],[-420,300,7],[-470,220,5],[-430,120,3],[-330,70,2],[-215,60,1],[-150,0,0],[-170,-90,1],[-270,-120,3],[-370,-150,5],[-400,-250,5],[-340,-330,4],[-240,-320,3],[-165,-375,2],[-90,-450,1],[-18,-430,0]]},{id:"kap-brise",name:"Kap Brise",theme:"kueste",text:"Fließende Straße entlang der Küste",half:6,points:[[0,-300,0],[0,-150,0],[0,0,1],[16,140,3],[80,230,6],[90,340,9],[20,420,12],[-90,420,14],[-150,340,14],[-140,235,12],[-200,150,10],[-310,150,9],[-390,80,8],[-380,-30,7],[-290,-80,6],[-190,-50,5],[-105,-100,4],[-110,-200,4],[-200,-250,4],[-300,-290,3],[-310,-400,2],[-220,-470,1],[-100,-480,0],[-20,-420,0]]}],Xc=io,Hc=new Map;function Jn(e){let t=io.find((i)=>i.id===e)??io[0],n=Hc.get(t.id);if(!n)Hc.set(t.id,n=ef(t));return n}var Kn={s:20,off:14,long:53,deep:6.4},Ot=(e,t,n)=>{let i=(n/t.step%t.n+t.n)%t.n,s=Math.floor(i)%t.n;return Yt(e[s],e[(s+1)%t.n],i-Math.floor(i))},qc=(e,t)=>{let n=(t/e.step%e.n+e.n)%e.n,i=Math.floor(n)%e.n;return e.h[i]+Wt(e.h[(i+1)%e.n]-e.h[i])*(n-Math.floor(n))};function At(e,t,n){let i=qc(e,t);return{x:Ot(e.x,e,t)-Math.cos(i)*n,z:Ot(e.z,e,t)+Math.sin(i)*n,y:Ot(e.y,e,t)+n*Ot(e.bank,e,t),h:i}}function so(e,t,n,i,s){let r=e.n,a=(x)=>(e.x[x]-t)**2+(e.z[x]-n)**2,o=i;if(o<0){o=0;for(let x=1;x<r;x++)if(a(x)<a(o))o=x}else for(let x=0;x<12;x++){let _=(o+1)%r,p=(o-1+r)%r,g=a(o);if(a(_)<g)o=_;else if(a(p)<g)o=p;else break}let l=Math.cos(e.h[o]),c=Math.sin(e.h[o]),h=t-e.x[o],u=n-e.z[o],d=-h*l+u*c,m=(h*c+u*l)/ze(1+e.k[o]*d,0.3,2);s.i=o,s.s=o*e.step+ze(m,-e.step,e.step),s.d=d+0.5*e.k[o]*m*m}var mn=0.016666666666666666,tf=4.6,$c=2.05,nf=83,Yc=330,sf=Yc/nf**3,rf=2.8,ao=(e,t,n)=>{let i={x:0,z:0,h:0,u:0,v:0,r:0,st:0,i:0,s:0,d:0,help:0,in:{steer:0,gas:0,brake:0},slip:0,off:!1,draft:0,hit:0};return Zc(e,i,t,n),i};function Zc(e,t,n,i){let s=(Math.round(n/e.step)%e.n+e.n)%e.n,r=n-Math.round(n/e.step)*e.step;t.h=e.h[s],t.x=e.x[s]+Math.sin(t.h)*r-Math.cos(t.h)*i,t.z=e.z[s]+Math.cos(t.h)*r+Math.sin(t.h)*i,t.u=t.v=t.r=t.st=0,so(e,t.x,t.z,s,t)}var Jc=(e)=>Gc+Wc*e*e;function af(e,t,n){let i=t.in,s=Math.abs(t.u),r=ze(i.steer,-1,1),a=(Math.abs(r)<Math.abs(t.st)||r*t.st<0?5.5:3.6)*mn;t.st+=ze(r-t.st,-a,a),t.off=Math.abs(t.d)>e.half+Mn;let o=t.off?0.5:1,l=Jc(t.u)*o,c=-sf*t.u*s*(1-0.42*t.draft)-0.12*Math.sign(t.u),h=e.n,u=(e.y[(t.i+1)%h]-e.y[(t.i-1+h)%h])/(2*e.step);c-=9.8*u*Math.cos(Wt(t.h-e.h[t.i]));let d=n?1:ze(i.brake,0,1),m=n?0:ze(i.gas,0,1)*(1-d);if(c+=m*Math.min(9.6*o,Yc*(1+t.help)/Math.max(6,s)),t.off)c-=Math.sign(t.u)*Math.min(s*2,2.6+s*0.1);let x=d*0.42,_=d*(Vc+0.0011*t.u*t.u)*o;if(_>0){if(t.u>0.4)c-=_;else if(!n&&t.u>-9&&d>0.5)c-=4.5;else if(n)t.u*=0.8}let p=0.42/(1+(s/17)**1.55)+0.012,g=-t.st*p*t.u/rf,T=l*1.07/Math.max(4,s),E=ze(g,-T,T);t.r+=(E-t.r)*Math.min(1,mn*(t.off?5:9.5));let w=ze(-t.v*11,-1,1)*Math.min(Math.abs(t.v*11),l*(1-x*0.5));t.slip=ze((Math.abs(t.u*t.r)+Math.abs(t.v)*2.2)/Math.max(1,l)-0.8,0,1)*(s>4?1:0)+(d>0.85&&s>12?0.18:0),c-=Math.sign(t.u)*Math.abs(t.v)*0.55;let v=t.u+(c+t.v*t.r*0.5)*mn;t.v+=(w-t.u*t.r)*mn,t.v=ze(t.v,-14,14),t.u=t.u>0.4&&v<0?0:v,t.h=Wt(t.h+t.r*mn);let M=Math.sin(t.h),f=Math.cos(t.h);t.x+=(M*t.u+f*t.v)*mn,t.z+=(f*t.u-M*t.v)*mn}function of(e,t){so(e,t.x,t.z,t.i,t);let n=e.h[t.i]+e.k[t.i]*(t.s-t.i*e.step),i=Wt(t.h-n),s=Math.abs(Math.sin(i))*(tf/2)+Math.abs(Math.cos(i))*($c/2),r=t.d>0?e.right[t.i]-s:e.left[t.i]-s,a=Math.abs(t.d)-r;if(a<=0)return;let o=Math.sign(t.d),l=-Math.cos(n)*o,c=Math.sin(n)*o;t.x-=l*a,t.z-=c*a,t.d-=o*a;let h=Math.sin(t.h),u=Math.cos(t.h),d=h*t.u+u*t.v,m=u*t.u-h*t.v,x=d*l+m*c;if(x>0){d-=l*x*1.25,m-=c*x*1.25;let _=1-ze(x*0.022,0.0015,0.45);d*=_,m*=_,t.u=h*d+u*m,t.v=u*d-h*m,t.hit=Math.max(t.hit,x);let p=Math.abs(i)<Math.PI/2?-i:Wt(Math.PI-i);t.r+=ze(p*5,-2.5,2.5)*Math.min(1,0.25+x*0.08)}}function lf(e,t){if((e.x-t.x)**2+(e.z-t.z)**2>30)return;let n=$c/2+0.03,i=[-1.42,0,1.42],s=0,r=0,a=0,o=0,l=0;for(let x of i)for(let _ of i){let p=t.x+Math.sin(t.h)*_-e.x-Math.sin(e.h)*x,g=t.z+Math.cos(t.h)*_-e.z-Math.cos(e.h)*x,T=Math.hypot(p,g)||0.01;if(2*n-T>s)s=2*n-T,r=p/T,a=g/T,o=x,l=_}if(s<=0)return;e.x-=r*s*0.5,e.z-=a*s*0.5,t.x+=r*s*0.5,t.z+=a*s*0.5;let c=(x)=>[Math.sin(x.h)*x.u+Math.cos(x.h)*x.v,Math.cos(x.h)*x.u-Math.sin(x.h)*x.v],h=c(e),u=c(t),d=(h[0]-u[0])*r+(h[1]-u[1])*a;if(d<=0)return;let m=d*0.6;for(let[x,_,p,g]of[[e,h,-1,o],[t,u,1,l]]){let T=_[0]+r*m*p,E=_[1]+a*m*p,w=Math.sin(x.h),v=Math.cos(x.h);x.u=w*T+v*E,x.v=v*T-w*E,x.r+=ze((r*v-a*w)*p*g*m*0.09,-0.5,0.5),x.hit=Math.max(x.hit,d)}}function Or(e,t,n){for(let i of t)if(i.draft=0,i.hit=0,i.u>30){for(let s of t)if(s!==i){let r=s.x-i.x,a=s.z-i.z,o=Math.sin(i.h),l=Math.cos(i.h),c=r*o+a*l,h=Math.abs(r*l-a*o);if(c>4&&c<42&&h<1.2+c*0.03)i.draft=Math.max(i.draft,1-c/46)}}for(let i of t)af(e,i,n);for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++)lf(t[i],t[s]);for(let i of t)of(e,i)}var ro=[0,17,28,40,53,67,90];function Br(e,t){let n=Math.abs(e),i=ze(t||1,1,6);while(i<6&&n>ro[i]*0.97)i++;while(i>1&&n<ro[i-1]*0.8)i--;return{g:i,rpm:ze(0.16+0.84*(n/ro[i]),0.16,1)}}function cf(e,t,n){let i=ze(7+Math.abs(t.u)*0.42,9,38),s=At(e,t.s+i,n),r=s.x-t.x,a=s.z-t.z,o=Wt(Math.atan2(r,a)-t.h-Math.atan2(t.v,Math.max(3,t.u))*0.3),l=Math.hypot(r,a),c=2*Math.sin(o)/Math.max(3,l),h=Math.abs(t.u),u=0.42/(1+(h/17)**1.55)+0.012;return ze(-c*2.8/u,-1,1)}var hf=(e,t)=>Ot(e.speed,e,t.s+2+t.u*0.06);function Kc(e,t,n,i){if(t.u<=6||Math.abs(Wt(t.h-e.h[t.i]))>1.2)return n;let s=i==="viel",r=e.half-1.2,a=s?Ot(e.line,e,t.s+t.u*0.4)*0.8:ze(t.d,-r,r),o=cf(e,t,ze(a+n.steer*(s?3.4:0),-r,r)),l=s?ze(o*0.8+n.steer*0.55,-1,1):ze(n.steer+o*(1-Math.abs(n.steer)*0.8),-1,1),c=t.u-hf(e,t)*(s?0.93:1);return c>0?{steer:l,gas:0,brake:Math.max(n.brake,ze(c*0.3,0,s?1:0.85))}:{...n,steer:l}}var ci=7;var jc={get:()=>{try{return localStorage.getItem("af-ton")}catch{return null}},set:(e)=>{try{localStorage.setItem("af-ton",e)}catch{}}};class oo{on=jc.get()!=="aus";ctx=null;main;me;other;noise;wind;tyre;dirt;rpm=0.2;unlock(){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();t.connect(e.destination),this.main=e.createGain(),this.main.gain.value=0,this.main.connect(t),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;let i=(s,r,a)=>{let o=e.createBufferSource(),l=e.createBiquadFilter(),c=e.createGain();return o.buffer=this.noise,o.loop=!0,l.type=s,l.frequency.value=r,l.Q.value=a,c.gain.value=0,o.connect(l).connect(c).connect(this.main),o.start(),{f:l,g:c}};this.wind=i("bandpass",700,0.6),this.tyre=i("bandpass",1150,5),this.dirt=i("lowpass",260,0.8),this.me=this.voice(),this.other=this.voice()}if(this.ctx.state!=="running")this.ctx.resume()}voice(){let e=this.ctx,t=e.createGain(),n=e.createWaveShaper(),i=e.createBiquadFilter(),s=e.createGain(),r="createStereoPanner"in e?e.createStereoPanner():null,a=new Float32Array([0,0.7,1,0.55,0.62,0.3,0.34,0.16,0.2,0.1,0.1,0.05,0.07]),o=e.createPeriodicWave(a,new Float32Array(a.length)),l=(m,x)=>{let _=e.createOscillator(),p=e.createGain();return x?_.setPeriodicWave(o):_.type="sawtooth",p.gain.value=m,_.connect(p).connect(t),_.start(),_},c=l(0.5,!0),h=l(0.34,!1),u=l(0.16,!1),d=new Float32Array(257);for(let m=0;m<257;m++){let x=m/128-1;d[m]=Math.tanh(x*2.6+0.25)-0.24}if(n.curve=d,i.type="lowpass",i.Q.value=0.9,s.gain.value=0,t.connect(n).connect(i).connect(s),r)s.connect(r).connect(this.main);else s.connect(this.main);return{a:c,b:h,c:u,low:i,out:s,pan:r}}set(e){if(this.on=e,jc.set(e?"an":"aus"),!e)this.quiet()}quiet(){if(this.ctx)this.main.gain.setTargetAtTime(0,this.ctx.currentTime,0.08)}rev(e,t,n,i,s=1){let r=this.ctx.currentTime,a=(1100+t*6900)/60*3*s,o=(l,c,h=0.03)=>l.setTargetAtTime(c,r,h);o(e.a.frequency,a/2),o(e.b.frequency,a),o(e.c.frequency,a*1.503),o(e.low.frequency,260+t*1500+n*2300),o(e.out.gain,i*(0.35+0.4*n+0.25*t),0.04)}update(e){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let t=this.ctx.currentTime;this.main.gain.setTargetAtTime(0.75,t,0.1),this.rpm+=(e.rpm-this.rpm)*0.35,this.rev(this.me,this.rpm,e.load,0.2);let n=e.near;if(this.rev(this.other,n?.rpm??0.3,0.8,n?0.16/(1+(n.dist/9)**2):0,0.94*(1+(n?.closing??0)/340)),n&&this.other.pan)this.other.pan.pan.setTargetAtTime(n.pan,t,0.05);let i=e.speed/80;this.wind.g.gain.setTargetAtTime(i*i*0.22,t,0.1),this.wind.f.frequency.setTargetAtTime(400+i*900,t,0.1),this.tyre.g.gain.setTargetAtTime(e.off?0:Math.max(0,e.slip-0.15)*0.42,t,0.05),this.tyre.f.frequency.setTargetAtTime(950+e.slip*420,t,0.05),this.dirt.g.gain.setTargetAtTime(e.off?Math.min(0.7,e.speed/30):0,t,0.05)}beep(e,t,n=0.16){this.hitTone("square",e,e,t,n)}bump(e){if(this.hitTone("triangle",130,38,0.22,Math.min(0.7,0.12+e*0.05)),!this.ctx||!this.on)return;let t=this.ctx,n=t.createBufferSource(),i=t.createGain(),s=t.createBiquadFilter();n.buffer=this.noise,s.type="bandpass",s.frequency.value=1800,i.gain.setValueAtTime(Math.min(0.5,e*0.05),t.currentTime),i.gain.exponentialRampToValueAtTime(0.001,t.currentTime+0.3),n.connect(s).connect(i).connect(this.main),n.start(t.currentTime,Math.random()),n.stop(t.currentTime+0.3)}hitTone(e,t,n,i,s){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let r=this.ctx,a=r.createOscillator(),o=r.createGain(),l=r.currentTime;this.main.gain.setTargetAtTime(0.75,l,0.02),a.type=e,a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(n,l+i),o.gain.setValueAtTime(s,l),o.gain.exponentialRampToValueAtTime(0.001,l+i),a.connect(o).connect(this.main),a.start(l),a.stop(l+i)}}var Ah="188";var Rh=0,No=1,Ch=2;var hr=1,Ih=2,Os=3,Bs=0,tn=1,Ht=2,ji=0,ur=1,dr=2,Uo=3,Fo=4,fa=5;var ks=100,Ph=101,Lh=102,Dh=103,Nh=104,fr=200,Uh=201,Fh=202,Oh=203,pa=204,ma=205,Bh=206,kh=207,zh=208,Hh=209,Gh=210,Wh=211,Vh=212,Xh=213,qh=214,$h=0,Yh=1,Zh=2,Oo=3,Jh=4,Kh=5,jh=6,Qh=7,eu=0,tu=1,nu=2,In=0,Bo=1,ko=2,zo=3,Ho=4,pr=5,Go=6,Wo=7;var Qi=301,Ni=302,mr=303,gr=304,xr=1000,zs=1001,iu=1002,En=1003,ga=1004;var Vo=1005;var Pn=1006,su=1007;var ti=1008;var zn=1009,ru=1010,au=1011,vr=1012,Xo=1013,Ui=1014,Ln=1015,gn=1016,qo=1017,$o=1018,vi=1020,ou=35902,lu=35899,cu=1021,hu=1022,_i=1023,es=1026,Hn=1027,uu=1028,Yo=1029,ts=1030,Zo=1031;var Jo=1033,xa=33776,va=33777,_a=33778,ya=33779,Ko=35840,jo=35841,Qo=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37488,rl=37489,ba=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,El=36284,Ma=36285,Tl=36286;var Al=0,du=1,ns="",ni="srgb",Rl="srgb-linear",Cl="linear",Ct="srgb";var Il=7681;var Pl=517;var fu=512,pu=513,mu=514,Ll=515,gu=516,xu=517,Dl=518,Nl=519;var Ul="300 es",Fl=2000;function uf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")df.Float16Array=Float16Array;function ff(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function cr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function vu(){let e=cr("canvas");return e.style.display="block",e}var Qc={},Fs=null;function Ol(...e){let t="THREE."+e.shift();if(Fs)Fs("log",t,...e);else console.log(t,...e)}function _u(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=_u(e);let t="THREE."+e.shift();if(Fs)Fs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ve(...e){e=_u(e);let t="THREE."+e.shift();if(Fs)Fs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Cn(...e){let t=e.join(" ");if(t in Qc)return;Qc[t]=!0,$e(...e)}function yu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var bu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class yi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,da=180/Math.PI;function _r(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function pf(e,t){return(e%t+t)%t}function co(e,t,n){return(1-n)*e+n*t}function Sa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Bl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Bl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function gf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Bl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class We{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],x=s[r+3];if(h!==x||o!==u||l!==d||c!==m){let _=o*u+l*d+c*m+h*x;if(_<0)u=-u,d=-d,m=-m,x=-x,_=-_;let p=1-a;if(_<0.9995){let g=Math.acos(_),T=Math.sin(g);p=Math.sin(p*g)/T,a=Math.sin(a*g)/T,o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+x*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*d-l*u,e[t+1]=o*m+c*u+l*h-a*d,e[t+2]=l*m+c*d+a*u-o*h,e[t+3]=c*m-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ho=new H,eh=new bi;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],x=i[0],_=i[3],p=i[6],g=i[1],T=i[4],E=i[7],w=i[2],v=i[5],M=i[8];return s[0]=r*x+a*g+o*w,s[3]=r*_+a*T+o*v,s[6]=r*p+a*E+o*M,s[1]=l*x+c*g+h*w,s[4]=l*_+c*T+h*v,s[7]=l*p+c*E+h*M,s[2]=u*x+d*g+m*w,s[5]=u*_+d*T+m*v,s[8]=u*p+d*E+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=u*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var uo=new Je,th=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),nh=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function xf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:th,fromXYZ:nh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:th,fromXYZ:nh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=xf();function gi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Us(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ms;class kl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ms===void 0)Ms=cr("canvas");Ms.width=e.width,Ms.height=e.height;let i=Ms.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=gi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(gi(t[n]/255)*255);else t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var vf=0;class yr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(fo(i[r].image));else s.push(fo(i[r]))}else s=fo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function fo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return kl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return $e("Texture: Unable to serialize Texture."),{}}var _f=0,po=new H;class Zt extends yi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Zt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=_r(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=300;Zt.DEFAULT_ANISOTROPY=1;class wt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],m=o[9],x=o[2],_=o[6],p=o[10];if(Math.abs(c-u)<0.01&&Math.abs(h-x)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+x)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,E=(d+1)/2,w=(p+1)/2,v=(c+u)/4,M=(h+x)/4,f=(m+_)/4;if(T>E&&T>w)if(T<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(T),i=v/n,s=M/n;else if(E>w)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=v/i,s=f/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=M/s,i=f/s;return this.set(n,i,s,t),this}let g=Math.sqrt((_-m)*(_-m)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(g)<0.001)g=1;return this.x=(_-m)/g,this.y=(h-x)/g,this.z=(u-c)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zl extends yi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends zl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class wa extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hl extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class _t{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,m,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,x,_)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,x,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),r=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,m=a*c,x=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+m*l,t[5]=u-x*l,t[9]=-a*o,t[2]=x-u*l,t[6]=m+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,m=l*c,x=l*h;t[0]=u+x*a,t[4]=m*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-m,t[6]=x+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,m=l*c,x=l*h;t[0]=u-x*a,t[4]=-r*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*c,t[9]=x-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,m=a*c,x=a*h;t[0]=o*c,t[4]=m*l-d,t[8]=u*l+x,t[1]=o*h,t[5]=x*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=x-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-x*h}else if(e.order==="XZY"){let u=r*o,d=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+x,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,bf)}lookAt(e,t,n){let i=this.elements;if(Sn.subVectors(e,t),Sn.lengthSq()===0)Sn.z=1;if(Sn.normalize(),Ii.crossVectors(n,Sn),Ii.lengthSq()===0){if(Math.abs(n.z)===1)Sn.x+=0.0001;else Sn.z+=0.0001;Sn.normalize(),Ii.crossVectors(n,Sn)}return Ii.normalize(),kr.crossVectors(Sn,Ii),i[0]=Ii.x,i[4]=kr.x,i[8]=Sn.x,i[1]=Ii.y,i[5]=kr.y,i[9]=Sn.y,i[2]=Ii.z,i[6]=kr.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],x=n[6],_=n[10],p=n[14],g=n[3],T=n[7],E=n[11],w=n[15],v=i[0],M=i[4],f=i[8],y=i[12],A=i[1],I=i[5],P=i[9],L=i[13],C=i[2],U=i[6],V=i[10],J=i[14],F=i[3],ee=i[7],q=i[11],j=i[15];return s[0]=r*v+a*A+o*C+l*F,s[4]=r*M+a*I+o*U+l*ee,s[8]=r*f+a*P+o*V+l*q,s[12]=r*y+a*L+o*J+l*j,s[1]=c*v+h*A+u*C+d*F,s[5]=c*M+h*I+u*U+d*ee,s[9]=c*f+h*P+u*V+d*q,s[13]=c*y+h*L+u*J+d*j,s[2]=m*v+x*A+_*C+p*F,s[6]=m*M+x*I+_*U+p*ee,s[10]=m*f+x*P+_*V+p*q,s[14]=m*y+x*L+_*J+p*j,s[3]=g*v+T*A+E*C+w*F,s[7]=g*M+T*I+E*U+w*ee,s[11]=g*f+T*P+E*V+w*q,s[15]=g*y+T*L+E*J+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],x=e[7],_=e[11],p=e[15],g=o*d-l*u,T=a*d-l*h,E=a*u-o*h,w=r*d-l*c,v=r*u-o*c,M=r*h-a*c;return t*(x*g-_*T+p*E)-n*(m*g-_*w+p*v)+i*(m*T-x*w+p*M)-s*(m*E-x*v+_*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],x=e[13],_=e[14],p=e[15],g=t*a-n*r,T=t*o-i*r,E=t*l-s*r,w=n*o-i*a,v=n*l-s*a,M=i*l-s*o,f=c*x-h*m,y=c*_-u*m,A=c*p-d*m,I=h*_-u*x,P=h*p-d*x,L=u*p-d*_,C=g*L-T*P+E*I+w*A-v*y+M*f;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=(a*L-o*P+l*I)*U,e[1]=(i*P-n*L-s*I)*U,e[2]=(x*M-_*v+p*w)*U,e[3]=(u*v-h*M-d*w)*U,e[4]=(o*A-r*L-l*y)*U,e[5]=(t*L-i*A+s*y)*U,e[6]=(_*E-m*M-p*T)*U,e[7]=(c*M-u*E+d*T)*U,e[8]=(r*P-a*A+l*f)*U,e[9]=(n*A-t*P-s*f)*U,e[10]=(m*v-x*E+p*g)*U,e[11]=(h*E-c*v-d*g)*U,e[12]=(a*y-r*I-o*f)*U,e[13]=(t*I-n*y+i*f)*U,e[14]=(x*T-m*w-_*g)*U,e[15]=(c*w-h*T+u*g)*U,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,m=s*h,x=r*c,_=r*h,p=a*h,g=o*l,T=o*c,E=o*h,{x:w,y:v,z:M}=n;return i[0]=(1-(x+p))*w,i[1]=(d+E)*w,i[2]=(m-T)*w,i[3]=0,i[4]=(d-E)*v,i[5]=(1-(u+p))*v,i[6]=(_+g)*v,i[7]=0,i[8]=(m+T)*M,i[9]=(_-g)*M,i[10]=(1-(u+x))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ss.set(i[0],i[1],i[2]).length(),a=Ss.set(i[4],i[5],i[6]).length(),o=Ss.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Fn.copy(this);let l=1/r,c=1/a,h=1/o;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=c,Fn.elements[5]*=c,Fn.elements[6]*=c,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===2000)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ss=new H,Fn=new _t,yf=new H(0,0,0),bf=new H(1,1,1),Ii=new H,kr=new H,Sn=new H,ih=new _t,sh=new bi;class xi{constructor(e=0,t=0,n=0,i=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(st(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(st(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(st(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Ea{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Mf=0,rh=new H,ws=new bi,hi=new _t,zr=new H,rr=new H,Sf=new H,wf=new bi,ah=new H(1,0,0),oh=new H(0,1,0),lh=new H(0,0,1),ch={type:"added"},Ef={type:"removed"},Es={type:"childadded",child:null},mo={type:"childremoved",child:null},go=!0,xo=!0;class _n extends yi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();let e=new H,t=new xi,n=new bi,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new Je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=go,this.matrixWorldAutoUpdate=xo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)zr.copy(e);else zr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)hi.lookAt(rr,zr,this.up);else hi.lookAt(zr,rr,this.up);if(this.quaternion.setFromRotationMatrix(hi),i)hi.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(hi),this.quaternion.premultiply(ws.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ve("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ch),Es.child=e,this.dispatchEvent(Es),Es.child=null;else Ve("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef),mo.child=e,this.dispatchEvent(mo),mo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld);return e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ch),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo=e}}_n.DEFAULT_UP=new H(0,1,0);class cn extends _n{constructor(){super();this.isGroup=!0,this.type="Group"}}var Tf={type:"move"};class br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,m=0.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Tf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},qi={h:0,s:0,l:0};function vo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=pf(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=vo(r,s,e+0.3333333333333333),this.g=vo(r,s,e),this.b=vo(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else $e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Mu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else $e("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(ln.copy(this),e),Math.round(st(ln.r*255,0,255))*65536+Math.round(st(ln.g*255,0,255))*256+Math.round(st(ln.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ln.copy(this),t);let{r:n,g:i,b:s}=ln,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e="srgb"){ot.workingToColorSpace(ln.copy(this),e);let{r:t,g:n,b:i}=ln;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(On),e.getHSL(qi),On.s===0)On.h=qi.h;if(qi.s===0)qi.h=On.h;let n=co(On.h,qi.h,t),i=co(On.s,qi.s,t),s=co(On.l,qi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ln=new et;et.NAMES=Mu;class Fi extends _n{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Bn=new H,ui=new H,_o=new H,di=new H,Ts=new H,As=new H,hh=new H,yo=new H,bo=new H,Mo=new H,So=new wt,wo=new wt,Eo=new wt;class mi{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bn.subVectors(i,t),ui.subVectors(n,t),_o.subVectors(e,t);let r=Bn.dot(Bn),a=Bn.dot(ui),o=Bn.dot(_o),l=ui.dot(ui),c=ui.dot(_o),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,m=(r*c-a*o)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,di)===null)return!1;return di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,di)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,di.x),o.addScaledVector(r,di.y),o.addScaledVector(a,di.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return So.setScalar(0),wo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(So,s.x),r.addScaledVector(wo,s.y),r.addScaledVector(Eo,s.z),r}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),ui.subVectors(e,t),Bn.cross(ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return mi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ts.subVectors(i,n),As.subVectors(s,n),yo.subVectors(e,n);let o=Ts.dot(yo),l=As.dot(yo);if(o<=0&&l<=0)return t.copy(n);bo.subVectors(e,i);let c=Ts.dot(bo),h=As.dot(bo);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Ts,r);Mo.subVectors(e,s);let d=Ts.dot(Mo),m=As.dot(Mo);if(m>=0&&d<=m)return t.copy(s);let x=d*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(As,a);let _=c*m-d*h;if(_<=0&&h-c>=0&&d-m>=0)return hh.subVectors(s,i),a=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(hh,a);let p=1/(_+x+u);return r=x*p,a=u*p,t.copy(n).addScaledVector(Ts,r).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,kn);else kn.fromBufferAttribute(s,r);kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Hr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Hr.copy(n.boundingBox)}Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(ar),Gr.subVectors(this.max,ar),Rs.subVectors(e.a,ar),Cs.subVectors(e.b,ar),Is.subVectors(e.c,ar),!To(Af,Rs,Cs,Is,Gr))return!1;Pi.subVectors(Cs,Rs),Li.subVectors(Is,Cs),$i.subVectors(Rs,Is);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-$i.y,$i.x,0];if(!To(t,Rs,Cs,Is,Gr))return!1;return Wr.crossVectors(Pi,Li),t=[Wr.x,Wr.y,Wr.z],To(t,Rs,Cs,Is,Gr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(kn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var fi=[new H,new H,new H,new H,new H,new H,new H,new H],kn=new H,Hr=new Mi,Rs=new H,Cs=new H,Is=new H,Pi=new H,Li=new H,$i=new H,ar=new H,Gr=new H,Wr=new H,Yi=new H,Af=[1,0,0,0,1,0,0,0,1];function To(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Yi.fromArray(e,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=n.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new H,Vr=new We,Rf=0;class Rt extends yi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Bl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.array)}}class Hs extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gs extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Cf=new Mi,or=new H,Ao=new H;class Oi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Ao)),this.expandByPoint(or.copy(e.center).sub(Ao));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var If=0,Rn=new _t,Ro=new _n,Ps=new H,wn=new Mi,lr=new Mi,jn=new H,Xr=new H,qr=new H;class Nt extends yi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((uf(e))?Gs:Hs)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Mi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(wn.setFromBufferAttribute(s),this.morphTargetsRelative)Xr.addVectors(this.boundingBox.min,wn.min),qr.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr);else this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Oi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(lr.setFromBufferAttribute(a),this.morphTargetsRelative)Xr.addVectors(wn.min,lr.min),qr.addVectors(wn.max,lr.max),wn.expandByPoint(Xr),wn.expandByPoint(qr);else wn.expandByPoint(lr.min),wn.expandByPoint(lr.max)}wn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)jn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(jn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(jn.fromBufferAttribute(a,l),o)Ps.fromBufferAttribute(e,l),jn.add(Ps);i=Math.max(i,n.distanceToSquared(jn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new H,o[y]=new H;let c=new H,h=new H,u=new H,d=new We,m=new We,x=new We,_=new H,p=new H;function g(y,A,I){l[y]=l[A]=l[I]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,I),h.sub(c),u.sub(c),m.sub(d),x.sub(d);let P=1/(m.x*x.y-x.x*m.y);if(!isFinite(P))return;_.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(P),a[y].add(_),a[A].add(_),a[I].add(_),o[y].add(p),o[A].add(p),o[I].add(p)}let T=this.groups;if(T.length===0)T=[{start:0,count:e.count}];for(let y=0,A=T.length;y<A;++y){let I=T[y],{start:P,count:L}=I;for(let C=P,U=Math.min(e.count,P+L);C<U;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let E=new H,w=new H,v=new H,M=new H;function f(y){v.fromBufferAttribute(i,y),M.copy(v);let A=a[y];if(E.copy(A),E.sub(v.multiplyScalar(v.dot(A))).normalize(),E.lengthSq()===0){if(Math.abs(M.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(M,E).normalize()}w.crossVectors(M,A);let P=w.dot(o[y])<0?-1:1;r.setXYZW(y,E.x,E.y,E.z,P)}for(let y=0,A=n.count;y<A;++y)if(l[y])f(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),_=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,m=0;for(let x=0,_=o.length;x<_;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let p=0;p<c;p++)u[m++]=l[d++]}return new Rt(u,c,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Nt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Co=new H,Pf=new H,Lf=new Je;class ei{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Co.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Co),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lf.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Df=0;class Bi extends yi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new et().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ei().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new We().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var pi=new H,Io=new H,$r=new H,Yr=new H;class Ta{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Io.copy(e).add(t).multiplyScalar(0.5),$r.copy(t).sub(e).normalize(),Yr.copy(this.origin).sub(Io);let s=e.distanceTo(t)*0.5,r=-this.direction.dot($r),a=Yr.dot(this.direction),o=-Yr.dot($r),l=Yr.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*o-a,u=r*a-o,m=s*c,h>=0)if(u>=-m)if(u<=m){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-m)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Io).addScaledVector($r,u);return d}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,m=t.x-r.x,x=t.y-r.y,_=t.z-r.z,p=n.x-r.x,g=n.y-r.y,T=n.z-r.z,E=Math.abs(o),w=Math.abs(l),v=Math.abs(c),M,f,y,A,I,P,L,C,U,V,J,F;if(E>=w&&E>=v)if(y=o,P=h,U=m,F=p,o>=0)M=l,f=c,A=u,I=d,L=x,C=_,V=g,J=T;else M=c,f=l,A=d,I=u,L=_,C=x,V=T,J=g;else if(w>=v)if(y=l,P=u,U=x,F=g,l>=0)M=c,f=o,A=d,I=h,L=_,C=m,V=T,J=p;else M=o,f=c,A=h,I=d,L=m,C=_,V=p,J=T;else if(y=c,P=d,U=_,F=T,c>=0)M=o,f=l,A=h,I=u,L=m,C=x,V=p,J=g;else M=l,f=o,A=u,I=h,L=x,C=m,V=g,J=p;if(y===0)return null;let ee=M/y,q=f/y,j=1/y,fe=A-ee*P,ue=I-q*P,ne=L-ee*U,ae=C-q*U,X=V-ee*F,me=J-q*F,de=X*ae-me*ne,pe=fe*me-ue*X,Y=ne*ue-ae*fe;if(i){if(de<0||pe<0||Y<0)return null}else if((de<0||pe<0||Y<0)&&(de>0||pe>0||Y>0))return null;let re=de+pe+Y;if(re===0)return null;let xe=j*(de*P+pe*U+Y*F);if(re>0?xe<0:xe>0)return null;return this.at(xe/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mr extends Bi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var uh=new _t,Zi=new Ta,Zr=new Oi,dh=new H,Jr=new H,Kr=new H,jr=new H,fh=new H,ph=new H,mh=new H,Qr=new We,ea=new We,ta=new We,Po=new wt,na=new wt,gh=new H,ia=new H;class Ut extends _n{constructor(e=new Nt,t=new Mr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){na.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Po.fromBufferAttribute(r[l],t),a)na.addScaledVector(Po,h);else na.addScaledVector(Po.sub(n),h)}n.add(na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),Zr.containsPoint(Zi.origin)===!1){if(Zi.intersectSphere(Zr,dh)===null)return;if(Zi.origin.distanceToSquared(dh)>(e.far-e.near)**2)return}if(uh.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(uh),n.boundingBox!==null){if(Zi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Zi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=r[_.materialIndex],g=Math.max(_.start,d.start),T=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let E=g,w=T;E<w;E+=3){let v=a.getX(E),M=a.getX(E+1),f=a.getX(E+2);if(i=sa(this,p,e,n,l,c,h,v,M,f),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=m,p=x;_<p;_+=3){let g=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);if(i=sa(this,r,e,n,l,c,h,g,T,E),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=r[_.materialIndex],g=Math.max(_.start,d.start),T=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let E=g,w=T;E<w;E+=3){let v=E,M=E+1,f=E+2;if(i=sa(this,p,e,n,l,c,h,v,M,f),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=m,p=x;_<p;_+=3){let g=_,T=_+1,E=_+2;if(i=sa(this,r,e,n,l,c,h,g,T,E),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Nf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;ia.copy(o),ia.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ia);if(c<n.near||c>n.far)return null;return{distance:c,point:ia.clone(),object:e}}function sa(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Jr),e.getVertexAttribute("position",l,Kr),e.getVertexAttribute("position",c,jr);let h=Nf(e,t,n,i,Jr,Kr,jr,gh);if(h){let u=new H;if(mi.getBarycoord(gh,Jr,Kr,jr,u),s)e.getVertexAttribute("uv",o,Qr),e.getVertexAttribute("uv",l,ea),e.getVertexAttribute("uv",c,ta),h.uv=new We().addScaledVector(Qr,u.x).addScaledVector(ea,u.y).addScaledVector(ta,u.z);if(r)e.getVertexAttribute("uv1",o,Qr),e.getVertexAttribute("uv1",l,ea),e.getVertexAttribute("uv1",c,ta),h.uv1=new We().addScaledVector(Qr,u.x).addScaledVector(ea,u.y).addScaledVector(ta,u.z);if(a){if(e.getVertexAttribute("normal",o,fh),e.getVertexAttribute("normal",l,ph),e.getVertexAttribute("normal",c,mh),h.normal=new H().addScaledVector(fh,u.x).addScaledVector(ph,u.y).addScaledVector(mh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new H,materialIndex:0};mi.getNormal(Jr,Kr,jr,d.normal),h.face=d,h.barycoord=u}return h}class Sr extends Zt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws extends Rt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Ji=new Oi,Uf=new We(0.5,0.5),ra=new H;class Ki{constructor(e=new ei,t=new ei,n=new ei,i=new ei,s=new ei,r=new ei){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],x=s[9],_=s[10],p=s[11],g=s[12],T=s[13],E=s[14],w=s[15];if(i[0].setComponents(l-r,d-c,p-m,w-g).normalize(),i[1].setComponents(l+r,d+c,p+m,w+g).normalize(),i[2].setComponents(l+a,d+h,p+x,w+T).normalize(),i[3].setComponents(l-a,d-h,p-x,w-T).normalize(),n)i[4].setComponents(o,u,_,E).normalize(),i[5].setComponents(l-o,d-u,p-_,w-E).normalize();else if(i[4].setComponents(l-o,d-u,p-_,w-E).normalize(),t===2000)i[5].setComponents(l+o,d+u,p+_,w+E).normalize();else if(t===2001)i[5].setComponents(o,u,_,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=Uf.distanceTo(e.center);return Ji.radius=0.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ra.x=i.normal.x>0?e.max.x:e.min.x,ra.y=i.normal.y>0?e.max.y:e.min.y,ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var xh=new _t;class Aa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(xh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ki;n[i].setFromProjectionMatrix(xh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ki;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Aa().copy(this)}}class Gl extends Bi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var vh=new _t,Do=new Ta,aa=new Oi,oa=new H;class Ra extends _n{constructor(e=new Nt,t=new Gl){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;vh.copy(i).invert(),Do.copy(e.ray).applyMatrix4(vh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=u,x=d;m<x;m++){let _=l.getX(m);oa.fromBufferAttribute(h,_),_h(oa,_,o,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let m=u,x=d;m<x;m++)oa.fromBufferAttribute(h,m),_h(oa,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _h(e,t,n,i,s,r,a){let o=Do.distanceSqToPoint(e);if(o<n){let l=new H;Do.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ca extends Zt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gn extends Zt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii extends Zt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ia extends ii{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Pa extends Zt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wn extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function m(x,_,p,g,T,E,w,v,M,f,y){let A=E/M,I=w/f,P=E/2,L=w/2,C=v/2,U=M+1,V=f+1,J=0,F=0,ee=new H;for(let q=0;q<V;q++){let j=q*I-L;for(let fe=0;fe<U;fe++){let ue=fe*A-P;ee[x]=ue*g,ee[_]=j*T,ee[p]=C,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[_]=0,ee[p]=v>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(fe/M),h.push(1-q/f),J+=1}}for(let q=0;q<f;q++)for(let j=0;j<M;j++){let fe=u+j+U*q,ue=u+j+U*(q+1),ne=u+(j+1)+U*(q+1),ae=u+(j+1)+U*q;o.push(fe,ue,ae),o.push(ue,ne,ae),F+=6}a.addGroup(d,F,y),d+=F,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wr extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new H,c=new We;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Er extends Nt{constructor(e=[new We(0,-0.5),new We(0.5,0),new We(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new H,u=new We,d=new H,m=new H,x=new H,_=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:_=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-_,d.z=p*0,x.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:_=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-_,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),o.push(d.x,d.y,d.z),x.copy(m)}for(let g=0;g<=t;g++){let T=n+g*c*i,E=Math.sin(T),w=Math.cos(T);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*E,h.y=e[v].y,h.z=e[v].x*w,r.push(h.x,h.y,h.z),u.x=g/t,u.y=v/(e.length-1),a.push(u.x,u.y);let M=o[3*v+0]*E,f=o[3*v+1],y=o[3*v+0]*w;l.push(M,f,y)}}for(let g=0;g<t;g++)for(let T=0;T<e.length-1;T++){let E=T+g*e.length,w=E,v=E+e.length,M=E+e.length+1,f=E+1;s.push(w,v,f),s.push(M,f,v)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.points,e.segments,e.phiStart,e.phiLength)}}class Dn extends Nt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],m=[],x=[],_=[];for(let p=0;p<c;p++){let g=p*u-r;for(let T=0;T<l;T++){let E=T*h-s;m.push(E,-g,0),x.push(0,0,1),_.push(T/a),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let T=g+l*p,E=g+l*(p+1),w=g+1+l*(p+1),v=g+1+l*p;d.push(T,E,v),d.push(E,w,v)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vs extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new H,u=new H,d=[],m=[],x=[],_=[];for(let p=0;p<=n;p++){let g=[],T=p/n,E=r+T*a,w=e*Math.cos(E),v=Math.sqrt(e*e-w*w),M=0;if(p===0&&r===0)M=0.5/t;else if(p===n&&o===Math.PI)M=-0.5/t;for(let f=0;f<=t;f++){let y=f/t,A=i+y*s;h.x=-v*Math.cos(A),h.y=w,h.z=v*Math.sin(A),m.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),_.push(y+M,1-T),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let T=c[p][g+1],E=c[p][g],w=c[p+1][g],v=c[p+1][g+1];if(p!==0||r>0)d.push(T,E,v);if(p!==n-1||o<Math.PI)d.push(E,w,v)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function is(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(yh(s))if(s.isRenderTargetTexture)$e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function un(e){let t={};for(let n=0;n<e.length;n++){let i=is(e[n]);for(let s in i)t[s]=i[s]}return t}function yh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ff(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Wl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var Su={clone:is,merge:un},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends Bi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(i.value);break;case"v2":this.uniforms[n].value=new We().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Vl extends Vt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ss extends Bi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class La extends ss{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xl extends Bi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ql extends Bi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ls(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function la(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class rs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class $l extends rs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,_=x*m,p=-u*_+2*u*x-u*m,g=(1+u)*_+(-1.5-2*u)*x+(-0.5+u)*m+1,T=(-1-d)*_+(1.5+d)*x+0.5*m,E=d*_-d*x;for(let w=0;w!==a;++w)s[w]=p*r[c+w]+g*r[l+w]+T*r[o+w]+E*r[h+w];return s}}class Yl extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Zl extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jl extends rs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-t)/(i-t),x=1-m;for(let _=0;_!==a;++_)s[_]=r[l+_]*x+r[o+_]*m;return s}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let x=r[l+m],_=r[o+m],p=d*u+m*2,g=h[p],T=h[p+1],E=e*u+m*2,w=c[E],v=c[E+1],M=zf(n,t,g,w,i);s[m]=wu(M,x,T,v,_)}return s}}function wu(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function kf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function zf(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=wu(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=kf(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Nn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(la(e.settings))n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(la(this.settings))bh(this.settings.inTangents,e),bh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(la(this.settings))Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ve("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ve("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ve("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(ff(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[u+m]||x!==t[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,la(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function bh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Mh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=2301;class as extends Nn{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=2300;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class Kl extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}Kl.prototype.ValueTypeName="color";class jl extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}jl.prototype.ValueTypeName="number";class Ql extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)bi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Da extends Nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}}Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;class os extends Nn{constructor(e,t,n){super(e,t,n)}}os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=2300;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;class ec extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}ec.prototype.ValueTypeName="vector";class tc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Eu=new tc;class nc{constructor(e){if(this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class ic extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Lo=new _t,Sh=new H,wh=new H;class sc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ca=new H,ha=new bi,Qn=new H;class Na extends _n{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,ha,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ca,ha,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ca,ha,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ca,ha,Qn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Di=new H,Eh=new We,Th=new We;class vn extends Na{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(lo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,Th),t.subVectors(Th,Eh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xs extends Na{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Tu extends sc{constructor(){super(new Xs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ua extends ic{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Fa extends Nt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Ds=-90,Ns=1;class ls extends _n{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vn(Ds,Ns,e,t);i.layers=this.layers,this.add(i);let s=new vn(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new vn(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new vn(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new vn(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new vn(Ds,Ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class rc extends vn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ac="\\[\\]\\.:\\/",Hf=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",Gf="[^"+ac.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",oc),Vf=/(WCOD+)?/.source.replace("WCOD",Gf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),$f=new RegExp("^"+Wf+Vf+Xf+qf+"$"),Yf=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"];class Au{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Mt(e,t,n);else return new Mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(e){let t=$f.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Yf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(t.objectIndex)||ua.includes(i)||ua.includes(s)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=Au;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);class Ru{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function lc(e,t,n,i){let s=Zf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)$e("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Ju(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function np(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let x=1;x<d.length;x++){let _=d[m],p=d[x];if(p.start<=_.start+_.count+1)_.count=Math.max(_.count,p.start+p.count-_.start);else++m,d[m]=p}d.length=m+1;for(let x=0,_=d.length;x<_;x++){let p=d[x];e.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ap=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Yp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,em=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Km=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;var e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,c0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,u0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,b0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,w0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,A0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:yp,clipping_planes_vertex:bp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Ep,common:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Np,envmap_common_pars_fragment:Up,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Yp,envmap_vertex:Bp,fog_vertex:kp,fog_pars_vertex:zp,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:$p,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:_m,normal_fragment_begin:ym,normal_fragment_maps:bm,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:km,shadowmap_vertex:zm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Vm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:$m,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:e0,worldpos_vertex:t0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distance_vert:h0,distance_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:_0,meshmatcap_vert:y0,meshmatcap_frag:b0,meshnormal_vert:M0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:I0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:N0,sprite_frag:U0};class $s extends hn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Wn(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ji});s.uniforms.tEquirect.value=t;let r=new Ut(i,s),a=t.minFilter;if(t.minFilter===ti)t.minFilter=Pn;return new ls(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class dc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ls(1,10,null),this._boxMesh=new Ut(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Qi||e.mapping===Ni){if(this._cubemapMaterial===null)this._cubemapMaterial=Iu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Cu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Iu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Cu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ka(e,t,n){return new $s(e,{minFilter:ti,generateMipmaps:t,type:gn,colorSpace:Rl,depthBuffer:n})}function Ys(e,t,n){return new Vt({name:e,uniforms:t,vertexShader:tt.cube_vert,fragmentShader:n,side:tn,blending:ji,depthTest:!1,depthWrite:!1})}function Cu(e){return Ys(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Iu(e){return Ys(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F0=256,Pu=256,O0=512;class Ku{constructor(e){this._cubeMapGenerator=new dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Sa(6/s),16),F0),a=Math.min(2*r,Pu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ka(r,!1,!1),n.texture.minFilter=Pn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=B0();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Qi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sa(i),Pu),O0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ka(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function B0(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new We(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ri={basic:{uniforms:un([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:un([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:un([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:un([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:un([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:un([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:un([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:un([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:un([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:un([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:un([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:un([Ie.common,Ie.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:un([Ie.lights,Ie.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ri.physical={uniforms:un([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Oa={r:0,b:0,g:0},k0=new _t,ju=new Je;ju.set(-1,0,0,0,1,0,0,0,1);function z0(e,t,n,i,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,x=null;function _(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let f=M.mapping;if((f===Qi||f===Ni||f===mr||f===gr)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1)M=p(v);else M=t.get(M)}return M}function p(v){let M=v.background,f=m.get(v);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(v,f);let y=v.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==y){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(x===null)x=new Ku(e);if(f.renderTarget=x.fromTexture(M,y,f.renderTarget),f.texture!==M){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);M.addEventListener("dispose",f.onTextureDispose),f.texture=M}f.version=M.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(v){let M=!1,f=_(v);if(f===null)E(a,o);else if(f&&f.isColor)E(f,1),M=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||M)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function T(v,M){let f=_(M);if(f&&f.isCubeTexture){if(c===void 0)c=new Ut(new Wn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:is(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(ju);if(c.material.toneMapped=ot.getTransfer(f.colorSpace)!==Ct,h!==f||u!==f.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=f,u=f.version,d=e.toneMapping;c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new Ut(new Dn(2,2),new Vt({name:"BackgroundMaterial",uniforms:is(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(f.colorSpace)!==Ct,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||u!==f.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=f,u=f.version,d=e.toneMapping;l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)}}function E(v,M){v.getRGB(Oa,Wl(e)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,M,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,E(a,o)},render:g,addToRenderList:T,dispose:w}}function H0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,L,C,U,V){let J=!1,F=u(P,U,C,L);if(r!==F)r=F,c(r.object);if(J=m(P,U,C,V),J)x(P,U,C,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(J||a){if(a=!1,w(P,L,C,U),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function u(P,L,C,U){let V=U.wireframe===!0,J=i[L.id];if(J===void 0)J={},i[L.id]=J;let F=P.isInstancedMesh===!0?P.id:0,ee=J[F];if(ee===void 0)ee={},J[F]=ee;let q=ee[C.id];if(q===void 0)q={},ee[C.id]=q;let j=q[V];if(j===void 0)j=d(l()),q[V]=j;return j}function d(P){let L=[],C=[],U=[];for(let V=0;V<n;V++)L[V]=0,C[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:U,object:P,attributes:{},index:null}}function m(P,L,C,U){let V=r.attributes,J=L.attributes,F=0,ee=C.getAttributes();for(let q in ee)if(ee[q].location>=0){let fe=V[q],ue=J[q];if(ue===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)ue=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)ue=P.instanceColor}if(fe===void 0)return!0;if(fe.attribute!==ue)return!0;if(ue&&fe.data!==ue.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==U)return!0;return!1}function x(P,L,C,U){let V={},J=L.attributes,F=0,ee=C.getAttributes();for(let q in ee)if(ee[q].location>=0){let fe=J[q];if(fe===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)fe=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)fe=P.instanceColor}let ue={};if(ue.attribute=fe,fe&&fe.data)ue.data=fe.data;V[q]=ue,F++}r.attributes=V,r.attributesNum=F,r.index=U}function _(){let P=r.newAttributes;for(let L=0,C=P.length;L<C;L++)P[L]=0}function p(P){g(P,0)}function g(P,L){let C=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;if(C[P]=1,U[P]===0)e.enableVertexAttribArray(P),U[P]=1;if(V[P]!==L)e.vertexAttribDivisor(P,L),V[P]=L}function T(){let P=r.newAttributes,L=r.enabledAttributes;for(let C=0,U=L.length;C<U;C++)if(L[C]!==P[C])e.disableVertexAttribArray(C),L[C]=0}function E(P,L,C,U,V,J,F){if(F===!0)e.vertexAttribIPointer(P,L,C,V,J);else e.vertexAttribPointer(P,L,C,U,V,J)}function w(P,L,C,U){_();let V=U.attributes,J=C.getAttributes(),F=L.defaultAttributeValues;for(let ee in J){let q=J[ee];if(q.location>=0){let j=V[ee];if(j===void 0){if(ee==="instanceMatrix"&&P.instanceMatrix)j=P.instanceMatrix;if(ee==="instanceColor"&&P.instanceColor)j=P.instanceColor}if(j!==void 0){let fe=j.normalized,ue=j.itemSize,ne=t.get(j);if(ne===void 0)continue;let{buffer:ae,type:X,bytesPerElement:me}=ne,de=X===e.INT||X===e.UNSIGNED_INT||j.gpuType===Xo;if(j.isInterleavedBufferAttribute){let pe=j.data,Y=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,re=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)g(q.location+xe,pe.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=pe.meshPerAttribute*pe.count}else for(let xe=0;xe<q.locationSize;xe++)p(q.location+xe);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let xe=0;xe<q.locationSize;xe++)E(q.location+xe,ue/q.locationSize,X,fe,Y*me,(re+ue/q.locationSize*xe)*me,de)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)g(q.location+pe,j.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=j.meshPerAttribute*j.count}else for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let pe=0;pe<q.locationSize;pe++)E(q.location+pe,ue/q.locationSize,X,fe,ue*me,ue/q.locationSize*pe*me,de)}}else if(F!==void 0){let fe=F[ee];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(q.location,fe);break;case 3:e.vertexAttrib3fv(q.location,fe);break;case 4:e.vertexAttrib4fv(q.location,fe);break;default:e.vertexAttrib1fv(q.location,fe)}}}}T()}function v(){A();for(let P in i){let L=i[P];for(let C in L){let U=L[C];for(let V in U){let J=U[V];for(let F in J)h(J[F].object),delete J[F];delete U[V]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let C in L){let U=L[C];for(let V in U){let J=U[V];for(let F in J)h(J[F].object),delete J[F];delete U[V]}}delete i[P.id]}function f(P){for(let L in i){let C=i[L];for(let U in C){let V=C[U];if(V[P.id]===void 0)continue;let J=V[P.id];for(let F in J)h(J[F].object),delete J[F];delete V[P.id]}}}function y(P){for(let L in i){let C=i[L],U=P.isInstancedMesh===!0?P.id:0,V=C[U];if(V===void 0)continue;for(let J in V){let F=V[J];for(let ee in F)h(F[ee].object),delete F[ee];delete V[J]}if(delete C[U],Object.keys(C).length===0)delete i[L]}}function A(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:p,disableUnusedAttributes:T}}function G0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){if(f!==_i&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(f){let y=f===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(f!==zn&&f!==Ln&&!y&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)$e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:w,maxSamples:v,samples:M}}function V0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ei,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:x,clipIntersection:_,clipShadows:p}=u,g=e.get(u);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let T=r?0:i,E=T*4,w=g.clippingState||null;l.value=w,w=h(x,d,E,m);for(let v=0;v!==E;++v)w[v]=n[v];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,m,x){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let g=m+_*4,T=d.matrixWorldInverse;if(o.getNormalMatrix(T),p===null||p.length<g)p=new Float32Array(g);for(let E=0,w=m;E!==_;++E,w+=4)a.copy(u[E]).applyMatrix4(T,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Lu=256,X0=3,q0=20,Qu=256,ed=16,$0=3,Y0=new H,Z0=new et;class qs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Y0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Z0);let _=new ls(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lu,Sa(e))}_fromTexture(e,t){if(e.mapping===Qi||e.mapping===Ni)this._setSize(e.image.length===0?Lu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ka(e,!1,!1),n=Math.log2(e)-X0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ka(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=J0(),this._integrationMaterial=K0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ed);for(let r=0;r<=n;r++){let a=qs.lodToRoughness(r,n);if(r>n-$0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Qu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=j0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function J0(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K0(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j0(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Q0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===mr||m===gr)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new $s(x.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===mr||m===gr,_=m===Qi||m===Ni;if(x||_){let p=n.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new qs(e);return p=x?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let T=d.image;if(x&&T&&T.height>0||_&&T&&l(T)){if(i===null)i=new qs(e);return p=x?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,m){if(m===mr)d.mapping=Qi;else if(m===gr)d.mapping=Ni;return d}function l(d){let m=0,x=6;for(let _=0;_<x;_++)if(d[_]!==void 0)m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=t.get(m);if(x!==void 0)t.delete(m),x.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function eg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Cn("WebGLRenderer: "+i+" extension not supported.");return s}}}function tg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);if(_)t.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let p in _)t.update(_[p],e.ARRAY_BUFFER)}function u(x){let _=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let T=_!==null?_.count:p.count-1,w=new(p.count>=65535?Gs:Hs)(Math.ceil(T/3)*6,1),v=w.array;if(_!==null){let f=_.array;g=_.version;for(let y=0,A=0;y<T;y+=3){let I=f[y+0],P=f[y+1],L=f[y+2];v[A++]=I,v[A++]=P,v[A++]=P,v[A++]=L,v[A++]=L,v[A++]=I}}else{g=p.version;for(let f=0,y=0;f<T;f+=3){let A=f+0,I=f+1,P=f+2;v[y++]=A,v[y++]=I,v[y++]=I,v[y++]=P,v[y++]=P,v[y++]=A}}w.version=g;let M=r.get(x);if(M)t.remove(M);r.set(x,w)}function d(x){let _=r.get(x);if(_){let p=x.index;if(p!==null){if(_.version<p.version)u(x)}}else u(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function ng(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,m){if(m===0)return;e.drawElementsInstanced(i,d,r,u*a,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ig(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function sg(e,t,n){let i=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;if(m===!0)E=1;if(x===!0)E=2;if(_===!0)E=3;let w=o.attributes.position.count*E,v=1;if(w>t.maxTextureSize)v=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let M=new Float32Array(w*v*4*u),f=new wa(M,w,v,u);f.type=Ln,f.needsUpdate=!0;let y=E*4;for(let I=0;I<u;I++){let P=p[I],L=g[I],C=T[I],U=w*v*4*I;for(let V=0;V<P.count;V++){let J=V*y;if(m===!0)s.fromBufferAttribute(P,V),M[U+J+0]=s.x,M[U+J+1]=s.y,M[U+J+2]=s.z,M[U+J+3]=0;if(x===!0)s.fromBufferAttribute(L,V),M[U+J+4]=s.x,M[U+J+5]=s.y,M[U+J+6]=s.z,M[U+J+7]=0;if(_===!0)s.fromBufferAttribute(C,V),M[U+J+8]=s.x,M[U+J+9]=s.y,M[U+J+10]=s.z,M[U+J+11]=C.itemSize===4?s.w:1}}d={count:u,texture:f,size:new We(w,v)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function rg(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var ag={[Bo]:"LINEAR_TONE_MAPPING",[ko]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Go]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[pr]:"CUSTOM_TONE_MAPPING"};function og(e,t,n,i,s,r){let a=new hn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Nt;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(h,u),m=new Xs(-1,1,1,-1,0,1),x=null,_=null,p=!1,g,T=null,E=[],w=!1,v=performance.now();this.setSize=function(M,f){if(a.setSize(M,f),o!==null)o.setSize(M,f);if(l!==null)l.setSize(M,f);for(let y=0;y<E.length;y++){let A=E[y];if(A.setSize)A.setSize(M,f)}},this.setEffects=function(M){E=M,w=E.length>0&&E[0].isRenderPass===!0;let{width:f,height:y}=a;if(E.length>0&&o===null)o=new hn(f,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(f,y,{type:gn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&E.some((I)=>I.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new ii(f,y),r===!0)c.format=Hn,c.type=vi}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let I=0;I<E.length;I++){let P=E[I];if(P.setSize)P.setSize(f,y);if(A&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(M,f){if(p)return!1;if(M.toneMapping===In&&E.length===0)return!1;if(T=f,f!==null){let{width:y,height:A}=f;if(a.width!==y||a.height!==A)this.setSize(y,A)}if(w===!1)M.setRenderTarget(a);return g=M.toneMapping,M.toneMapping=In,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,p=!0;let f=performance.now(),y=(f-v)/1000;v=f;let A=a,I=o;for(let P=0;P<E.length;P++){let L=E[P];if(L.enabled===!1)continue;if(L.render(M,I,A,y),L.needsSwap!==!1)A=I,I=I===o?l:o}if(x!==M.outputColorSpace||_!==M.toneMapping){if(x=M.outputColorSpace,_=M.toneMapping,u.defines={},ot.getTransfer(x)===Ct)u.defines.SRGB_TRANSFER="";let P=ag[_];if(P)u.defines[P]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(T),M.render(d,m),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var td=new Zt,nd=new ii(1,1),id=new Ia(1),sd=new wa,rd=new Hl,ad=new Ca,Du=[],Nu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function Zs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Du[s];if(r===void 0)r=new Float32Array(s),Du[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Jt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Kt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function za(e,t){let n=Nu[t];if(n===void 0)n=new Int32Array(t),Nu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function lg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function cg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2fv(this.addr,t),Kt(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Jt(n,t))return;e.uniform3fv(this.addr,t),Kt(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4fv(this.addr,t),Kt(n,t)}}function dg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Ou.set(i),e.uniformMatrix2fv(this.addr,!1,Ou),Kt(n,i)}}function fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Fu.set(i),e.uniformMatrix3fv(this.addr,!1,Fu),Kt(n,i)}}function pg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Uu.set(i),e.uniformMatrix4fv(this.addr,!1,Uu),Kt(n,i)}}function mg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function gg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2iv(this.addr,t),Kt(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Jt(n,t))return;e.uniform3iv(this.addr,t),Kt(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4iv(this.addr,t),Kt(n,t)}}function _g(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2uiv(this.addr,t),Kt(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Jt(n,t))return;e.uniform3uiv(this.addr,t),Kt(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4uiv(this.addr,t),Kt(n,t)}}function Ha(e){if(e.version===0)e.compareFunction=Nl,e.needsUpdate=!0;return e}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ha(nd);else r=td;n.setTexture2D(t||r,s)}function wg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||rd,s)}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ha(id);else r=ad;n.setTextureCube(t||r,s)}function Tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||sd,s)}function Ag(e){switch(e){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(e,t){e.uniform1fv(this.addr,t)}function Cg(e,t){let n=Zs(t,this.size,2);e.uniform2fv(this.addr,n)}function Ig(e,t){let n=Zs(t,this.size,3);e.uniform3fv(this.addr,n)}function Pg(e,t){let n=Zs(t,this.size,4);e.uniform4fv(this.addr,n)}function Lg(e,t){let n=Zs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Dg(e,t){let n=Zs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ng(e,t){let n=Zs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ug(e,t){e.uniform1iv(this.addr,t)}function Fg(e,t){e.uniform2iv(this.addr,t)}function Og(e,t){e.uniform3iv(this.addr,t)}function Bg(e,t){e.uniform4iv(this.addr,t)}function kg(e,t){e.uniform1uiv(this.addr,t)}function zg(e,t){e.uniform2uiv(this.addr,t)}function Hg(e,t){e.uniform3uiv(this.addr,t)}function Gg(e,t){e.uniform4uiv(this.addr,t)}function Wg(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ha(nd);else a=td;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Vg(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||rd,r[a])}function Xg(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ha(id);else a=ad;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function qg(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||sd,r[a])}function $g(e){switch(e){case 5126:return Rg;case 35664:return Cg;case 35665:return Ig;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return zg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class od{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class ld{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}}class cd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var cc=/(\w+)(\])?(\[|\.)?/g;function Bu(e,t){e.seq.push(t),e.map[t.id]=t}function Yg(e,t,n){let i=e.name,s=i.length;cc.lastIndex=0;while(!0){let r=cc.exec(i),a=cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Bu(n,c===void 0?new od(o,e,t):new ld(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new cd(o),Bu(n,u);n=u}}}class Rr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Yg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ku(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Zg=37297,Jg=0;function Kg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var zu=new Je;function jg(e){ot._getMatrix(zu,ot.workingColorSpace,e);let t=`mat3( ${zu.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case Cl:return[t,"LinearTransferOETF"];case Ct:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Hu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Kg(e.getShaderSource(t),o)}else return r}function Qg(e,t){let n=jg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ex={[Bo]:"Linear",[ko]:"Reinhard",[zo]:"Cineon",[Ho]:"ACESFilmic",[Go]:"AgX",[Wo]:"Neutral",[pr]:"Custom"};function tx(e,t){let n=ex[t];if(n===void 0)return $e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ba=new H;function nx(){ot.getLuminanceCoefficients(Ba);let e=Ba.x.toFixed(4),t=Ba.y.toFixed(4),n=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ix(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function sx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function rx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ar(e){return e!==""}function Gu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(e){return e.replace(ax,ox)}function ox(e,t){let n=tt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uc(n)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(e){return e.replace(lx,cx)}function cx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var hx={[hr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function ux(e){return hx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[Ni]:"ENVMAP_MODE_REFRACTION"};function fx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return dx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[eu]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function mx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return px[e.combine]||"ENVMAP_BLENDING_NONE"}function gx(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=ux(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fx(n),u=mx(n),d=ix(n),m=sx(r),x=s.createProgram(),_,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ar).join(`
`),_.length>0)_+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ar).join(`
`),p.length>0)p+=`
`}else _=[Xu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[Xu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==In?"#define TONE_MAPPING":"",n.toneMapping!==In?tt.tonemapping_pars_fragment:"",n.toneMapping!==In?tx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Qg("linearToOutputTexel",n.outputColorSpace),nx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ar).join(`
`);if(a=uc(a),a=Gu(a,n),a=Wu(a,n),o=uc(o),o=Gu(o,n),o=Wu(o,n),a=Vu(a),o=Vu(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",n.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let T=g+_+a,E=g+p+o,w=ku(s,s.VERTEX_SHADER,T),v=ku(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,w),s.attachShader(x,v),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function M(I){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(v)||"",U=P.trim(),V=L.trim(),J=C.trim(),F=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,w,v);else{let q=Hu(s,w,"vertex"),j=Hu(s,v,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+q+`
`+j)}else if(U!=="")$e("WebGLProgram: Program Info Log:",U);else if(V===""||J==="")ee=!1;if(ee)I.diagnostics={runnable:F,programLog:U,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:p}}}s.deleteShader(w),s.deleteShader(v),f=new Rr(s,x),y=rx(s,x)}let f;this.getUniforms=function(){if(f===void 0)M(this);return f};let y;this.getAttributes=function(){if(y===void 0)M(this);return y};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(x,Zg);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=v,this}var xx=0;class hd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new ud(e),t.set(e,n);return n}}class ud{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}}function vx(e){return e===ts||e===ba||e===Ma}function _x(e,t,n,i,s,r){let a=new Ea,o=new hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function x(f,y,A,I,P,L){let C=I.fog,U=P.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=t.get(f.envMap||V,J),ee=d[f.type],q=i.precision;if(f.precision!==null){if(q=i.getMaxPrecision(f.precision),q!==f.precision)$e("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead.")}let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=j!==void 0?j.length:0,ue=0;if(U.morphAttributes.position!==void 0)ue=1;if(U.morphAttributes.normal!==void 0)ue=2;if(U.morphAttributes.color!==void 0)ue=3;let ne,ae,X,me;if(ee){let Re=ri[ee];ne=Re.vertexShader,ae=Re.fragmentShader}else{ne=f.vertexShader,ae=f.fragmentShader;let Re=o.getVertexShaderStage(f),je=o.getFragmentShaderStage(f);o.update(f,Re,je),X=Re.id,me=je.id}let de=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Y=P.isInstancedMesh===!0,re=P.isBatchedMesh===!0,xe=!!f.map,Fe=!!f.matcap,De=!!F,Ke=De&&F.isPMREMTexture===!0,rt=!!f.aoMap,pt=!!f.lightMap,nt=!!f.bumpMap&&f.wireframe===!1,dt=!!f.normalMap,bt=!!f.displacementMap,Et=!!f.emissiveMap,Xt=!!f.metalnessMap,Ze=!!f.roughnessMap,B=f.anisotropy>0,sn=f.clearcoat>0,mt=f.diffuseRoughness>0,Ft=f.dispersion>0,_e=f.retroreflectivity>0,gt=f.iridescence>0,Ge=f.sheen>0,Xe=f.transmission>0,jt=B&&!!f.anisotropyMap,R=sn&&!!f.clearcoatMap,S=sn&&!!f.clearcoatNormalMap,W=sn&&!!f.clearcoatRoughnessMap,he=mt&&!!f.diffuseRoughnessMap,oe=gt&&!!f.iridescenceMap,ye=gt&&!!f.iridescenceThicknessMap,we=Ge&&!!f.sheenColorMap,Q=Ge&&!!f.sheenRoughnessMap,ie=!!f.specularMap,Se=!!f.specularColorMap,ke=!!f.specularIntensityMap,N=Xe&&!!f.transmissionMap,te=Xe&&!!f.thicknessMap,ce=!!f.gradientMap,ge=!!f.alphaMap,Ee=f.alphaTest>0,Te=!!f.alphaHash,Le=!!f.extensions,ve=In;if(f.toneMapped){if(de===null||de.isXRRenderTarget===!0)ve=e.toneMapping}let Ye=Ke?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ce={shaderID:ee,shaderType:f.type,shaderName:f.name,vertexShader:ne,fragmentShader:ae,defines:f.defines,customVertexShaderID:X,customFragmentShaderID:me,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:re,batchingColor:re&&P._colorsTexture!==null,instancing:Y,instancingColor:Y&&P.instanceColor!==null,instancingMorph:Y&&P.morphTexture!==null,outputColorSpace:de===null?e.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:xe,matcap:Fe,envMap:De,envMapMode:De&&F.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Ye.length-1:null,envMapSize:Ke?Ye[0].width:null,aoMap:rt,lightMap:pt,bumpMap:nt,normalMap:dt,displacementMap:bt,emissiveMap:Et,normalMapObjectSpace:dt&&f.normalMapType===du,normalMapTangentSpace:dt&&f.normalMapType===Al,packedNormalMap:dt&&f.normalMapType===Al&&vx(f.normalMap.format),metalnessMap:Xt,roughnessMap:Ze,anisotropy:B,anisotropyMap:jt,clearcoat:sn,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:mt,diffuseRoughnessMap:he,dispersion:Ft,retroreflection:_e,iridescence:gt,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:Ge,sheenColorMap:we,sheenRoughnessMap:Q,specularMap:ie,specularColorMap:Se,specularIntensityMap:ke,transmission:Xe,transmissionMap:N,thicknessMap:te,gradientMap:ce,opaque:f.transparent===!1&&f.blending===ur&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ee,alphaHash:Te,combine:f.combine,mapUv:xe&&m(f.map.channel),aoMapUv:rt&&m(f.aoMap.channel),lightMapUv:pt&&m(f.lightMap.channel),bumpMapUv:nt&&m(f.bumpMap.channel),normalMapUv:dt&&m(f.normalMap.channel),displacementMapUv:bt&&m(f.displacementMap.channel),emissiveMapUv:Et&&m(f.emissiveMap.channel),metalnessMapUv:Xt&&m(f.metalnessMap.channel),roughnessMapUv:Ze&&m(f.roughnessMap.channel),anisotropyMapUv:jt&&m(f.anisotropyMap.channel),clearcoatMapUv:R&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(f.sheenRoughnessMap.channel),specularMapUv:ie&&m(f.specularMap.channel),specularColorMapUv:Se&&m(f.specularColorMap.channel),specularIntensityMapUv:ke&&m(f.specularIntensityMap.channel),transmissionMapUv:N&&m(f.transmissionMap.channel),thicknessMapUv:te&&m(f.thicknessMap.channel),alphaMapUv:ge&&m(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||B),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(xe||ge),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&dt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((Re)=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ve,decodeVideoTexture:xe&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===Ct,decodeVideoTextureEmissive:Et&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===Ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ht,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Le&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&f.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function _(f){let y=[];if(f.shaderID)y.push(f.shaderID);else y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let A in f.defines)y.push(A),y.push(f.defines[A]);if(f.isRawShaderMaterial===!1)p(y,f),g(y,f);return y.push(f.customProgramCacheKey),y.join()}function p(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(f.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);f.push(a.mask)}function T(f){let y=d[f.type],A;if(y){let I=ri[y];A=Su.clone(I.uniforms)}else A=f.uniforms;return A}function E(f,y){let A=h.get(y);if(A!==void 0)++A.usedTimes;else A=new gx(e,y,f,s),c.push(A),h.set(y,A);return A}function w(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function v(f){o.remove(f)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:T,acquireProgram:E,releaseProgram:w,releaseShaderCache:v,programs:c,dispose:M}}function yx(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function bx(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function qu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function $u(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function o(d,m,x,_,p,g){let T=e[t];if(T===void 0)T={id:d.id,object:d,geometry:m,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},e[t]=T;else T.id=d.id,T.object=d,T.geometry=m,T.material=x,T.materialVariant=a(d),T.groupOrder=_,T.renderOrder=d.renderOrder,T.z=p,T.group=g;return t++,T}function l(d,m,x,_,p,g,T){if(T.reversedDepth===!0)p=-p;let E=o(d,m,x,_,p,g);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(d,m,x,_,p,g){let T=o(d,m,x,_,p,g);if(x.transmission>0)i.unshift(T);else if(x.transparent===!0)s.unshift(T);else n.unshift(T)}function h(d,m){if(n.length>1)n.sort(d||bx);if(i.length>1)i.sort(m||qu);if(s.length>1)s.sort(m||qu)}function u(){for(let d=t,m=e.length;d<m;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new $u,e.set(i,[a]);else if(s>=r.length)a=new $u,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new et};break;case"SpotLight":n={position:new H,direction:new H,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function wx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ex=0;function Tx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ax(e){let t=new Sx,n=wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0,m=0,x=0,_=0,p=0,g=0,T=0,E=0,w=0,v=0,M=0,f=0,y=0,A=0;c.sort(Tx);for(let P=0,L=c.length;P<L;P++){let C=c[P],{color:U,intensity:V,distance:J}=C,F=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===ts)F=C.shadow.map.texture;else F=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(C.isSunLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,j=n.get(C);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=j,i.sunShadowMap[x]=F;let fe=q.getViewportCount();for(let ue=0;ue<fe;ue++)i.sunShadowMatrix[_+ue]=q.getMatrix(ue),i.sunShadowCascade[_+ue]=q._cascadeData[ue];_+=fe,x++}i.sun[m]=ee,m++}else if(C.isDirectionalLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,j=n.get(C);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=C.shadow.matrix,v++}i.directional[p]=ee,p++}else if(C.isSpotLight){let ee=t.get(C);ee.position.setFromMatrixPosition(C.matrixWorld),ee.color.copy(U).multiplyScalar(V),ee.distance=J,ee.coneCos=Math.cos(C.angle),ee.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ee.decay=C.decay,i.spot[T]=ee;let q=C.shadow;if(C.map){if(i.spotLightMap[y]=C.map,y++,q.updateMatrices(C),C.castShadow)A++}if(i.spotLightMatrix[T]=q.matrix,C.castShadow){let j=n.get(C);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[T]=j,i.spotShadowMap[T]=F,f++}T++}else if(C.isRectAreaLight){let ee=t.get(C);ee.color.copy(U).multiplyScalar(V),ee.halfWidth.set(C.width*0.5,0,0),ee.halfHeight.set(0,C.height*0.5,0),i.rectArea[E]=ee,E++}else if(C.isPointLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),ee.distance=C.distance,ee.decay=C.decay,C.castShadow){let q=C.shadow,j=n.get(C);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=C.shadow.matrix,M++}i.point[g]=ee,g++}else if(C.isHemisphereLight){let ee=t.get(C);ee.skyColor.copy(C.color).multiplyScalar(V),ee.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[w]=ee,w++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2;else i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==T||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==x||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==f||I.numSpotMaps!==y)i.sun.length=m,i.directional.length=p,i.spot.length=T,i.rectArea.length=E,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,I.sunLength=m,I.directionalLength=p,I.pointLength=g,I.spotLength=T,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=x,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=f,I.numSpotMaps=y,i.version=Ex++}function l(c,h){let u=0,d=0,m=0,x=0,_=0,p=0,g=h.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let w=c[T];if(w.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(w.isSpotLight){let v=i.spot[x];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let v=i.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(w.width*0.5,0,0),v.halfHeight.set(0,w.height*0.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let v=i.point[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Yu(e){let t=new Ax(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Yu(e),t.set(s,[o]);else if(r>=a.length)o=new Yu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Lx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zu=new _t,Tr=new H,hc=new H;function Dx(e,t,n){let i=new Ki,s=new We,r=new We,a=new wt,o=new Xl,l=new ql,c={},h=n.maxTextureSize,u={[Bs]:tn,[tn]:Bs,[Ht]:Ht},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Cx,fragmentShader:Ix}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new Rt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new Ut(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let g=this.type;this.render=function(M,f,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(M.length===0)return;if(this.type===Ih)$e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr;let A=e.getRenderTarget(),I=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),L=e.state;if(L.setBlending(ji),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=g!==this.type;if(C)f.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((V)=>V.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,V=M.length;U<V;U++){let J=M[U],F=J.shadow;if(F===void 0){$e("WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ee=F.getFrameExtents();if(s.multiply(ee),r.copy(F.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,F.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,F.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=q,F.map===null||C===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Os){if(J.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hn(s.x,s.y,{format:ts,type:gn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),F.map.texture.name=J.name+".shadowMap",F.map.depthTexture=new ii(s.x,s.y,Ln),F.map.depthTexture.name=J.name+".shadowMapDepth",F.map.depthTexture.format=es,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=En,F.map.depthTexture.magFilter=En}else{if(J.isPointLight)F.map=new $s(s.x),F.map.depthTexture=new Ia(s.x,Ui);else F.map=new hn(s.x,s.y),F.map.depthTexture=new ii(s.x,s.y,Ui);if(F.map.depthTexture.name=J.name+".shadowMap",F.map.depthTexture.format=es,this.type===hr)F.map.depthTexture.compareFunction=q?Dl:Ll,F.map.depthTexture.minFilter=Pn,F.map.depthTexture.magFilter=Pn;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=En,F.map.depthTexture.magFilter=En}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(J.isPointLight!==!0)F.updateMatrices(J,y);let fe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let ue=0;ue<j;ue++){let ne=F.getCamera(ue);if(J.isPointLight){let{camera:ae,matrix:X}=F,me=J.distance||ae.far;if(me!==ae.far)ae.far=me,ae.updateProjectionMatrix();Tr.setFromMatrixPosition(J.matrixWorld),ae.position.copy(Tr),hc.copy(ae.position),hc.add(Px[ue]),ae.up.copy(Lx[ue]),ae.lookAt(hc),ae.updateMatrixWorld(),X.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Zu.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Zu,ae.coordinateSystem,ae.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,ue),e.clear();else{if(ue===0)e.setRenderTarget(F.map),e.clear();let ae=F.getViewport(ue);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),L.viewport(a)}i=F.getFrustum(ue),w(f,y,ne,J,fe,this.type)}if(F.isPointLightShadow!==!0&&this.type===Os)T(F,y);F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,e.setRenderTarget(A,I,P)};function T(M,f){let y=t.update(_);if(d.defines.VSM_SAMPLES!==M.blurSamples)d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(M.mapPass===null)M.mapPass=new hn(s.x,s.y,{format:ts,type:gn});else if(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)M.mapPass.setSize(M.map.width,M.map.height);d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(f,null,y,d,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(f,null,y,m,_,null)}function E(M,f,y,A){let I=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)I=P;else if(I=y.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=I.uuid,C=f.uuid,U=c[L];if(U===void 0)U={},c[L]=U;let V=U[C];if(V===void 0)V=I.clone(),U[C]=V,f.addEventListener("dispose",v);I=V}if(I.visible=f.visible,I.wireframe=f.wireframe,A===Os)I.side=f.shadowSide!==null?f.shadowSide:f.side;else I.side=f.shadowSide!==null?f.shadowSide:u[f.side];if(I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=e.properties.get(I);L.light=y}return I}function w(M,f,y,A,I,P){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)){if((M.castShadow||M.receiveShadow&&P===Os)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let U=t.update(M),V=M.material;if(Array.isArray(V)){let J=U.groups;for(let F=0,ee=J.length;F<ee;F++){let q=J[F],j=V[q.materialIndex];if(j&&j.visible){let fe=E(M,j,A,P);M.onBeforeShadow(e,M,f,y,U,fe,q),e.renderBufferDirect(y,null,U,fe,M,q),M.onAfterShadow(e,M,f,y,U,fe,q)}}}else if(V.visible){let J=E(M,V,A,P);M.onBeforeShadow(e,M,f,y,U,J,null),e.renderBufferDirect(y,null,U,J,M,null),M.onAfterShadow(e,M,f,y,U,J,null)}}}let C=M.children;for(let U=0,V=C.length;U<V;U++)w(C[U],f,y,A,I,P)}function v(M){M.target.removeEventListener("dispose",v);for(let y in c){let A=c[y],I=M.target.uuid;if(I in A)A[I].dispose(),delete A[I]}}}function Nx(e,t){function n(){let N=!1,te=new wt,ce=null,ge=new wt(0,0,0,0);return{setMask:function(Ee){if(ce!==Ee&&!N)e.colorMask(Ee,Ee,Ee,Ee),ce=Ee},setLocked:function(Ee){N=Ee},setClear:function(Ee,Te,Le,ve,Ye){if(Ye===!0)Ee*=ve,Te*=ve,Le*=ve;if(te.set(Ee,Te,Le,ve),ge.equals(te)===!1)e.clearColor(Ee,Te,Le,ve),ge.copy(te)},reset:function(){N=!1,ce=null,ge.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,ce=null,ge=null,Ee=null;return{setReversed:function(Te){if(te!==Te){let Le=t.get("EXT_clip_control");if(Te)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);te=Te;let ve=Ee;Ee=null,this.setClear(ve)}},getReversed:function(){return te},setTest:function(Te){if(Te)pe(e.DEPTH_TEST);else Y(e.DEPTH_TEST)},setMask:function(Te){if(ce!==Te&&!N)e.depthMask(Te),ce=Te},setFunc:function(Te){if(te)Te=bu[Te];if(ge!==Te){switch(Te){case $h:e.depthFunc(e.NEVER);break;case Yh:e.depthFunc(e.ALWAYS);break;case Zh:e.depthFunc(e.LESS);break;case Oo:e.depthFunc(e.LEQUAL);break;case Jh:e.depthFunc(e.EQUAL);break;case Kh:e.depthFunc(e.GEQUAL);break;case jh:e.depthFunc(e.GREATER);break;case Qh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ge=Te}},setLocked:function(Te){N=Te},setClear:function(Te){if(Ee!==Te){if(Ee=Te,te)Te=1-Te;e.clearDepth(Te)}},reset:function(){N=!1,ce=null,ge=null,Ee=null,te=!1}}}function s(){let N=!1,te=null,ce=null,ge=null,Ee=null,Te=null,Le=null,ve=null,Ye=null;return{setTest:function(Ce){if(!N)if(Ce)pe(e.STENCIL_TEST);else Y(e.STENCIL_TEST)},setMask:function(Ce){if(te!==Ce&&!N)e.stencilMask(Ce),te=Ce},setFunc:function(Ce,Re,je){if(ce!==Ce||ge!==Re||Ee!==je)e.stencilFunc(Ce,Re,je),ce=Ce,ge=Re,Ee=je},setOp:function(Ce,Re,je){if(Te!==Ce||Le!==Re||ve!==je)e.stencilOp(Ce,Re,je),Te=Ce,Le=Re,ve=je},setLocked:function(Ce){N=Ce},setClear:function(Ce){if(Ye!==Ce)e.clearStencil(Ce),Ye=Ce},reset:function(){N=!1,te=null,ce=null,ge=null,Ee=null,Te=null,Le=null,ve=null,Ye=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,x=[],_=null,p=!1,g=null,T=null,E=null,w=null,v=null,M=null,f=null,y=new et(0,0,0),A=0,I=!1,P=null,L=null,C=null,U=null,V=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ee=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=ee>=1;else if(q.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=ee>=2;let j=null,fe={},ue=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),ae=new wt().fromArray(ue),X=new wt().fromArray(ne);function me(N,te,ce,ge){let Ee=new Uint8Array(4),Te=e.createTexture();e.bindTexture(N,Te),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<ce;Le++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,ge,0,e.RGBA,e.UNSIGNED_BYTE,Ee);else e.texImage2D(te+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Te}let de={};de[e.TEXTURE_2D]=me(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(e.DEPTH_TEST),a.setFunc(Oo),dt(!1),bt(No),pe(e.CULL_FACE),pt(ji);function pe(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function Y(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function re(N,te){if(N===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===te&&d[e.READ_FRAMEBUFFER]===te)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,te),d[e.DRAW_FRAMEBUFFER]=te,d[e.READ_FRAMEBUFFER]=te,!0}if(d[N]===te)return!1;return e.bindFramebuffer(N,te),d[N]=te,!0}function xe(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return d[N]||null}function Fe(N,te){let ce=x,ge=!1;if(N){if(ce=m.get(te),ce===void 0)ce=[],m.set(te,ce);let Ee=N.textures;if(ce.length!==Ee.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Le=Ee.length;Te<Le;Te++)ce[Te]=e.COLOR_ATTACHMENT0+Te;ce.length=Ee.length,ge=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,ge=!0;if(ge)e.drawBuffers(ce)}function De(N){if(_!==N)return e.useProgram(N),_=N,!0;return!1}let Ke={[ks]:e.FUNC_ADD,[Ph]:e.FUNC_SUBTRACT,[Lh]:e.FUNC_REVERSE_SUBTRACT};Ke[Dh]=e.MIN,Ke[Nh]=e.MAX;let rt={[fr]:e.ZERO,[Uh]:e.ONE,[Fh]:e.SRC_COLOR,[pa]:e.SRC_ALPHA,[Gh]:e.SRC_ALPHA_SATURATE,[zh]:e.DST_COLOR,[Bh]:e.DST_ALPHA,[Oh]:e.ONE_MINUS_SRC_COLOR,[ma]:e.ONE_MINUS_SRC_ALPHA,[Hh]:e.ONE_MINUS_DST_COLOR,[kh]:e.ONE_MINUS_DST_ALPHA,[Wh]:e.CONSTANT_COLOR,[Vh]:e.ONE_MINUS_CONSTANT_COLOR,[Xh]:e.CONSTANT_ALPHA,[qh]:e.ONE_MINUS_CONSTANT_ALPHA};function pt(N,te,ce,ge,Ee,Te,Le,ve,Ye,Ce){if(N===ji){if(p===!0)Y(e.BLEND),p=!1;return}if(p===!1)pe(e.BLEND),p=!0;if(N!==fa){if(N!==g||Ce!==I){if(T!==ks||v!==ks)e.blendEquation(e.FUNC_ADD),T=ks,v=ks;if(Ce)switch(N){case ur:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dr:e.blendFunc(e.ONE,e.ONE);break;case Uo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case ur:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Uo:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}E=null,w=null,M=null,f=null,y.set(0,0,0),A=0,g=N,I=Ce}return}if(Ee=Ee||te,Te=Te||ce,Le=Le||ge,te!==T||Ee!==v)e.blendEquationSeparate(Ke[te],Ke[Ee]),T=te,v=Ee;if(ce!==E||ge!==w||Te!==M||Le!==f)e.blendFuncSeparate(rt[ce],rt[ge],rt[Te],rt[Le]),E=ce,w=ge,M=Te,f=Le;if(ve.equals(y)===!1||Ye!==A)e.blendColor(ve.r,ve.g,ve.b,Ye),y.copy(ve),A=Ye;g=N,I=!1}function nt(N,te){N.side===Ht?Y(e.CULL_FACE):pe(e.CULL_FACE);let ce=N.side===tn;if(te)ce=!ce;dt(ce),N.blending===ur&&N.transparent===!1?pt(ji):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ge=N.stencilWrite;if(o.setTest(ge),ge)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):Y(e.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){if(P!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);P=N}}function bt(N){if(N!==Rh){if(pe(e.CULL_FACE),N!==L)if(N===No)e.cullFace(e.BACK);else if(N===Ch)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Y(e.CULL_FACE);L=N}function Et(N){if(N!==C){if(F)e.lineWidth(N);C=N}}function Xt(N,te,ce){if(N){if(pe(e.POLYGON_OFFSET_FILL),U!==te||V!==ce){if(U=te,V=ce,a.getReversed())te=-te,ce=-ce;e.polygonOffset(te,ce)}}else Y(e.POLYGON_OFFSET_FILL)}function Ze(N){if(N)pe(e.SCISSOR_TEST);else Y(e.SCISSOR_TEST)}function B(N){if(N===void 0)N=e.TEXTURE0+J-1;if(j!==N)e.activeTexture(N),j=N}function sn(N,te,ce){if(ce===void 0)if(j===null)ce=e.TEXTURE0+J-1;else ce=j;let ge=fe[ce];if(ge===void 0)ge={type:void 0,texture:void 0},fe[ce]=ge;if(ge.type!==N||ge.texture!==te){if(j!==ce)e.activeTexture(ce),j=ce;e.bindTexture(N,te||de[N]),ge.type=N,ge.texture=te}}function mt(){let N=fe[j];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function Ft(){try{e.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function gt(){try{e.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ge(){try{e.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Xe(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function jt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function S(){try{e.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function W(){try{e.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function he(){try{e.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function oe(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function ye(N,te){if(u[N]!==te)e.pixelStorei(N,te),u[N]=te}function we(N){if(ae.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),ae.copy(N)}function Q(N){if(X.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),X.copy(N)}function ie(N,te){let ce=c.get(te);if(ce===void 0)ce=new WeakMap,c.set(te,ce);let ge=ce.get(N);if(ge===void 0)ge=e.getUniformBlockIndex(te,N.name),e.uniformBlockBinding(te,ge,ge),ce.set(N,ge)}function Se(N,te,ce){let Ee=c.get(te).get(N);if(l[Ee]!==ce)e.bindBufferBase(e.UNIFORM_BUFFER,Ee,ce),l[Ee]=ce}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,fe={},d={},l={},m=new WeakMap,x=[],_=null,p=!1,g=null,T=null,E=null,w=null,v=null,M=null,f=null,y=new et(0,0,0),A=0,I=!1,P=null,L=null,C=null,U=null,V=null,ae.set(0,0,e.canvas.width,e.canvas.height),X.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Y,bindFramebuffer:re,getBoundFramebuffer:xe,drawBuffers:Fe,useProgram:De,setBlending:pt,setMaterial:nt,setFlipSided:dt,setCullFace:bt,setLineWidth:Et,setPolygonOffset:Xt,setScissorTest:Ze,activeTexture:B,bindTexture:sn,unbindTexture:mt,compressedTexImage2D:Ft,compressedTexImage3D:_e,texImage2D:W,texImage3D:he,pixelStorei:ye,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:R,texStorage3D:S,texSubImage2D:gt,texSubImage3D:Ge,compressedTexSubImage2D:Xe,compressedTexSubImage3D:jt,scissor:we,viewport:Q,reset:ke}}function Ux(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,u=new Set,d,m=new WeakMap,x=new Set,_=new FinalizationRegistry((R)=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function g(R,S){return p?new OffscreenCanvas(R,S):cr("canvas")}function T(R,S,W){let he=1,oe=jt(R);if(oe.width>W||oe.height>W)he=W/Math.max(oe.width,oe.height);if(he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ye=Math.floor(he*oe.width),we=Math.floor(he*oe.height);if(d===void 0)d=g(ye,we);let Q=S?g(ye,we):d;return Q.width=ye,Q.height=we,Q.getContext("2d").drawImage(R,0,0,ye,we),$e("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+we+")."),Q}else{if("data"in R)$e("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+").");return R}return R}function E(R){if(R.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function w(R){e.generateMipmap(R)}function v(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function M(R,S,W,he,oe,ye=!1){if(R!==null){if(e[R]!==void 0)return e[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let we;if(he){if(we=t.get("EXT_texture_norm16"),!we)$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=S;if(S===e.RED){if(W===e.FLOAT)Q=e.R32F;if(W===e.HALF_FLOAT)Q=e.R16F;if(W===e.UNSIGNED_BYTE)Q=e.R8;if(W===e.UNSIGNED_SHORT&&we)Q=we.R16_EXT;if(W===e.SHORT&&we)Q=we.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.R8UI;if(W===e.UNSIGNED_SHORT)Q=e.R16UI;if(W===e.UNSIGNED_INT)Q=e.R32UI;if(W===e.BYTE)Q=e.R8I;if(W===e.SHORT)Q=e.R16I;if(W===e.INT)Q=e.R32I}if(S===e.RG){if(W===e.FLOAT)Q=e.RG32F;if(W===e.HALF_FLOAT)Q=e.RG16F;if(W===e.UNSIGNED_BYTE)Q=e.RG8;if(W===e.UNSIGNED_SHORT&&we)Q=we.RG16_EXT;if(W===e.SHORT&&we)Q=we.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RG8UI;if(W===e.UNSIGNED_SHORT)Q=e.RG16UI;if(W===e.UNSIGNED_INT)Q=e.RG32UI;if(W===e.BYTE)Q=e.RG8I;if(W===e.SHORT)Q=e.RG16I;if(W===e.INT)Q=e.RG32I}if(S===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGB8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGB16UI;if(W===e.UNSIGNED_INT)Q=e.RGB32UI;if(W===e.BYTE)Q=e.RGB8I;if(W===e.SHORT)Q=e.RGB16I;if(W===e.INT)Q=e.RGB32I}if(S===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGBA16UI;if(W===e.UNSIGNED_INT)Q=e.RGBA32UI;if(W===e.BYTE)Q=e.RGBA8I;if(W===e.SHORT)Q=e.RGBA16I;if(W===e.INT)Q=e.RGBA32I}if(S===e.RGB){if(W===e.UNSIGNED_SHORT&&we)Q=we.RGB16_EXT;if(W===e.SHORT&&we)Q=we.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)Q=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)Q=e.R11F_G11F_B10F}if(S===e.RGBA){let ie=ye?Cl:ot.getTransfer(oe);if(W===e.FLOAT)Q=e.RGBA32F;if(W===e.HALF_FLOAT)Q=e.RGBA16F;if(W===e.UNSIGNED_BYTE)Q=ie===Ct?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&we)Q=we.RGBA16_EXT;if(W===e.SHORT&&we)Q=we.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)Q=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)Q=e.RGB5_A1}if(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)t.get("EXT_color_buffer_float");return Q}function f(R,S){let W;if(R){if(S===null||S===Ui||S===vi)W=e.DEPTH24_STENCIL8;else if(S===Ln)W=e.DEPTH32F_STENCIL8;else if(S===vr)W=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===Ui||S===vi)W=e.DEPTH_COMPONENT24;else if(S===Ln)W=e.DEPTH_COMPONENT32F;else if(S===vr)W=e.DEPTH_COMPONENT16;return W}function y(R,S){if(E(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==Pn)return Math.log2(Math.max(S.width,S.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return S.mipmaps.length;else return 1}function A(R){let S=new WeakRef(R);i.get(R).__ref=S,x.add(S),_.register(R,S,S)}function I(R){let S=i.get(R).__ref;if(S===void 0)return;x.delete(S),_.unregister(S)}function P(R){C(R.target)}function L(R){U(R.target)}function C(R){if(R.removeEventListener("dispose",P),I(R),J(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)u.delete(R)}function U(R){R.removeEventListener("dispose",L),I(R),ee(R)}function V(){for(let R of x){let S=R.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)U(S);else C(S)}x.clear(),u.clear()}function J(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,he=m.get(W);if(he){let oe=he[S.__cacheKey];if(oe.usedTimes--,oe.usedTimes===0)F(R);if(Object.keys(he).length===0)m.delete(W)}i.remove(R)}function F(R){let S=i.get(R);e.deleteTexture(S.__webglTexture);let W=R.source,he=m.get(W);delete he[S.__cacheKey],a.memory.textures--}function ee(R){let S=i.get(R);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R)C(W);if(R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let ye=0;ye<S.__webglFramebuffer[oe].length;ye++)e.deleteFramebuffer(S.__webglFramebuffer[oe][ye]);else e.deleteFramebuffer(S.__webglFramebuffer[oe]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)e.deleteFramebuffer(S.__webglFramebuffer[oe]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)if(S.__webglColorRenderbuffer[oe])e.deleteRenderbuffer(S.__webglColorRenderbuffer[oe])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let he=R.textures;for(let oe=0,ye=he.length;oe<ye;oe++){let we=i.get(he[oe]);if(we.__webglTexture)e.deleteTexture(we.__webglTexture),a.memory.textures--;i.remove(he[oe])}i.remove(R)}let q=0;function j(){q=0}function fe(){return q}function ue(R){q=R}function ne(){let R=q;if(R>=s.maxTextures)$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,R}function ae(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){let W=i.get(R);if(R.isVideoTexture)Ge(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let he=R.image;if(he===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(W,R,S);return}}else if(R.isExternalTexture)W.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+S)}function me(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){pt(W,R,S);return}else if(R.isExternalTexture)W.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+S)}function de(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){pt(W,R,S);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+S)}function pe(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){nt(W,R,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+S)}let Y={[xr]:e.REPEAT,[zs]:e.CLAMP_TO_EDGE,[iu]:e.MIRRORED_REPEAT},re={[En]:e.NEAREST,[ga]:e.NEAREST_MIPMAP_NEAREST,[Vo]:e.NEAREST_MIPMAP_LINEAR,[Pn]:e.LINEAR,[su]:e.LINEAR_MIPMAP_NEAREST,[ti]:e.LINEAR_MIPMAP_LINEAR},xe={[fu]:e.NEVER,[Nl]:e.ALWAYS,[pu]:e.LESS,[Ll]:e.LEQUAL,[mu]:e.EQUAL,[Dl]:e.GEQUAL,[gu]:e.GREATER,[xu]:e.NOTEQUAL};function Fe(R,S){let{magFilter:W,minFilter:he}=S;if(S.type===Ln&&S.format!==es&&S.format!==Hn&&t.has("OES_texture_float_linear")===!1){if(W!==En||he!==En&&he!==ga)Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=En,he=he!==En&&he!==Pn&&S.mipmaps.length>0?ga:En}if(e.texParameteri(R,e.TEXTURE_WRAP_S,Y[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Y[S.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,Y[S.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,re[W]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,re[he]),S.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,xe[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===En)return;if(S.minFilter!==Vo&&S.minFilter!==ti)return;if(S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let oe=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function De(R,S){let W=!1;if(R.__webglInit===void 0)R.__webglInit=!0,S.addEventListener("dispose",P),A(S);let he=S.source,oe=m.get(he);if(oe===void 0)oe={},m.set(he,oe);let ye=ae(S);if(ye!==R.__cacheKey){if(oe[ye]===void 0)oe[ye]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;oe[ye].usedTimes++;let we=oe[R.__cacheKey];if(we!==void 0){if(oe[R.__cacheKey].usedTimes--,we.usedTimes===0)F(S)}R.__cacheKey=ye,R.__webglTexture=oe[ye].texture}return W}function Ke(R,S,W){return Math.floor(Math.floor(R/W)/S)}function rt(R,S,W,he){let ye=R.updateRanges;if(ye.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,W,he,S.data);else{ye.sort((ke,N)=>ke.start-N.start);let we=0;for(let ke=1;ke<ye.length;ke++){let N=ye[we],te=ye[ke],ce=N.start+N.count,ge=Ke(te.start,S.width,4),Ee=Ke(N.start,S.width,4);if(te.start<=ce+1&&ge===Ee&&Ke(te.start+te.count-1,S.width,4)===ge)N.count=Math.max(N.count,te.start+te.count-N.start);else++we,ye[we]=te}ye.length=we+1;let Q=n.getParameter(e.UNPACK_ROW_LENGTH),ie=n.getParameter(e.UNPACK_SKIP_PIXELS),Se=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let ke=0,N=ye.length;ke<N;ke++){let te=ye[ke],ce=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Ee=ce%S.width,Te=Math.floor(ce/S.width),Le=ge,ve=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,Te),n.texSubImage2D(e.TEXTURE_2D,0,Ee,Te,Le,1,W,he,S.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se)}}function pt(R,S,W){let he=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)he=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)he=e.TEXTURE_3D;let oe=De(R,S),ye=S.source;n.bindTexture(he,R.__webglTexture,e.TEXTURE0+W);let we=i.get(ye);if(ye.version!==we.__version||oe===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ve=ot.getPrimaries(ot.workingColorSpace),Ye=S.colorSpace===ns?null:ot.getPrimaries(S.colorSpace),Ce=S.colorSpace===ns||ve===Ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=T(S.image,!1,s.maxTextureSize);ie=Xe(S,ie);let Se=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),N=M(S.internalFormat,Se,ke,S.normalized,S.colorSpace,S.isVideoTexture);Fe(he,S);let te,ce=S.mipmaps,ge=S.isVideoTexture!==!0,Ee=we.__version===void 0||oe===!0,Te=ye.dataReady,Le=y(S,ie);if(S.isDepthTexture){if(N=f(S.format===Hn,S.type),Ee)if(ge)n.texStorage2D(e.TEXTURE_2D,1,N,ie.width,ie.height);else n.texImage2D(e.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,ke,null)}else if(S.isDataTexture)if(ce.length>0){if(ge&&Ee)n.texStorage2D(e.TEXTURE_2D,Le,N,ce[0].width,ce[0].height);for(let ve=0,Ye=ce.length;ve<Ye;ve++)if(te=ce[ve],ge){if(Te)n.texSubImage2D(e.TEXTURE_2D,ve,0,0,te.width,te.height,Se,ke,te.data)}else n.texImage2D(e.TEXTURE_2D,ve,N,te.width,te.height,0,Se,ke,te.data);S.generateMipmaps=!1}else if(ge){if(Ee)n.texStorage2D(e.TEXTURE_2D,Le,N,ie.width,ie.height);if(Te)rt(S,ie,Se,ke)}else n.texImage2D(e.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,ke,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(ge&&Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,N,ce[0].width,ce[0].height,ie.depth);for(let ve=0,Ye=ce.length;ve<Ye;ve++)if(te=ce[ve],S.format!==_i)if(Se!==null)if(ge){if(Te)if(S.layerUpdates.size>0){let Ce=lc(te.width,te.height,S.format,S.type);for(let Re of S.layerUpdates){let je=te.data.subarray(Re*Ce/te.data.BYTES_PER_ELEMENT,(Re+1)*Ce/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,Re,te.width,te.height,1,Se,je)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,0,te.width,te.height,ie.depth,Se,te.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ve,N,te.width,te.height,ie.depth,0,te.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ge){if(Te)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ve,0,0,0,te.width,te.height,ie.depth,Se,ke,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ve,N,te.width,te.height,ie.depth,0,Se,ke,te.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(ge&&Ee)n.texStorage2D(e.TEXTURE_2D,Le,N,ce[0].width,ce[0].height);for(let ve=0,Ye=ce.length;ve<Ye;ve++)if(te=ce[ve],S.format!==_i)if(Se!==null)if(ge){if(Te)n.compressedTexSubImage2D(e.TEXTURE_2D,ve,0,0,te.width,te.height,Se,te.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ve,N,te.width,te.height,0,te.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ge){if(Te)n.texSubImage2D(e.TEXTURE_2D,ve,0,0,te.width,te.height,Se,ke,te.data)}else n.texImage2D(e.TEXTURE_2D,ve,N,te.width,te.height,0,Se,ke,te.data)}else if(S.isDataArrayTexture)if(ge){if(Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,N,ie.width,ie.height,ie.depth);if(Te)if(S.layerUpdates.size>0){let ve=lc(ie.width,ie.height,S.format,S.type);for(let Ye of S.layerUpdates){let Ce=ie.data.subarray(Ye*ve/ie.data.BYTES_PER_ELEMENT,(Ye+1)*ve/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ye,ie.width,ie.height,1,Se,ke,Ce)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,ke,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,ie.width,ie.height,ie.depth,0,Se,ke,ie.data);else if(S.isData3DTexture)if(ge){if(Ee)n.texStorage3D(e.TEXTURE_3D,Le,N,ie.width,ie.height,ie.depth);if(Te)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,ke,ie.data)}else n.texImage3D(e.TEXTURE_3D,0,N,ie.width,ie.height,ie.depth,0,Se,ke,ie.data);else if(S.isFramebufferTexture){if(Ee)if(ge)n.texStorage2D(e.TEXTURE_2D,Le,N,ie.width,ie.height);else{let ve=ie.width,Ye=ie.height;for(let Ce=0;Ce<Le;Ce++)n.texImage2D(e.TEXTURE_2D,Ce,N,ve,Ye,0,Se,ke,null),ve>>=1,Ye>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ve=e.canvas;if(ve.getAttribute("content")!=="drawable")ve.setAttribute("content","drawable");if(!ie.hasAttribute("drawable"))ie.setAttribute("drawable","");if(ie.parentNode!==ve){ve.appendChild(ie),u.add(S),ve.onpaint=(je)=>{let Lt=je.changedElements;for(let It of u)if(Lt.includes(It.image))It.needsUpdate=!0},ve.requestPaint();return}let Ye;try{Ye=ve.getElementImageDefaultSize(ie)}catch(je){if(je.name!=="InvalidStateError")throw je;ve.requestPaint();return}let Ce=Math.ceil(Ye.width),Re=Math.ceil(Ye.height);if(Ce===0||Re===0)return;if(Ee||R.__width!==Ce||R.__height!==Re)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ce,Re,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Ce,R.__height=Re;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ie,{width:Ce,height:Re}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Ee){let ve=jt(ce[0]);n.texStorage2D(e.TEXTURE_2D,Le,N,ve.width,ve.height)}for(let ve=0,Ye=ce.length;ve<Ye;ve++)if(te=ce[ve],ge){if(Te)n.texSubImage2D(e.TEXTURE_2D,ve,0,0,Se,ke,te)}else n.texImage2D(e.TEXTURE_2D,ve,N,Se,ke,te);S.generateMipmaps=!1}else if(ge){if(Ee){let ve=jt(ie);n.texStorage2D(e.TEXTURE_2D,Le,N,ve.width,ve.height)}if(Te)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Se,ke,ie)}else n.texImage2D(e.TEXTURE_2D,0,N,Se,ke,ie);if(E(S)&&S.mipmapsAutoUpdate===!0)w(he);if(we.__version=ye.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function nt(R,S,W){if(S.image.length!==6)return;let he=De(R,S),oe=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+W);let ye=i.get(oe);if(oe.version!==ye.__version||he===!0){n.activeTexture(e.TEXTURE0+W);let we=ot.getPrimaries(ot.workingColorSpace),Q=S.colorSpace===ns?null:ot.getPrimaries(S.colorSpace),ie=S.colorSpace===ns||we===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Se=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Re=0;Re<6;Re++){if(!Se&&!ke)N[Re]=T(S.image[Re],!0,s.maxCubemapSize);else N[Re]=ke?S.image[Re].image:S.image[Re];N[Re]=Xe(S,N[Re])}let te=N[0],ce=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),Ee=M(S.internalFormat,ce,ge,S.normalized,S.colorSpace),Te=S.isVideoTexture!==!0,Le=ye.__version===void 0||he===!0,ve=oe.dataReady,Ye=y(S,te);Fe(e.TEXTURE_CUBE_MAP,S);let Ce;if(S.isDepthTexture){if(Ee=f(S.format===Hn,S.type),Le)if(Te)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,te.width,te.height);else for(let Re=0;Re<6;Re++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,te.width,te.height,0,ce,ge,null)}else if(Se){if(Te&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,Ee,te.width,te.height);for(let Re=0;Re<6;Re++){Ce=N[Re].mipmaps;for(let je=0;je<Ce.length;je++){let Lt=Ce[je];if(S.format!==_i)if(ce!==null)if(Te){if(ve)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je,0,0,Lt.width,Lt.height,ce,Lt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je,Ee,Lt.width,Lt.height,0,Lt.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Te){if(ve)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je,0,0,Lt.width,Lt.height,ce,ge,Lt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je,Ee,Lt.width,Lt.height,0,ce,ge,Lt.data)}}}else{if(Ce=S.mipmaps,Te&&Le){if(Ce.length>0)Ye++;let Re=jt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(ke){if(Te){if(ve)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,N[Re].width,N[Re].height,ce,ge,N[Re].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,N[Re].width,N[Re].height,0,ce,ge,N[Re].data);for(let je=0;je<Ce.length;je++){let It=Ce[je].image[Re].image;if(Te){if(ve)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je+1,0,0,It.width,It.height,ce,ge,It.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je+1,Ee,It.width,It.height,0,ce,ge,It.data)}}else{if(Te){if(ve)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ce,ge,N[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,ce,ge,N[Re]);for(let je=0;je<Ce.length;je++){let Lt=Ce[je];if(Te){if(ve)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je+1,0,0,ce,ge,Lt.image[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,je+1,Ee,ce,ge,Lt.image[Re])}}}if(E(S)&&S.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(ye.__version=oe.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function dt(R,S,W,he,oe,ye){let we=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ie=M(W.internalFormat,we,Q,W.normalized,W.colorSpace),Se=i.get(S),ke=i.get(W);if(ke.__renderTarget=S,!Se.__hasExternalTextures){let N=Math.max(1,S.width>>ye),te=Math.max(1,S.height>>ye);if(oe===e.TEXTURE_3D||oe===e.TEXTURE_2D_ARRAY)n.texImage3D(oe,ye,ie,N,te,S.depth,0,we,Q,null);else n.texImage2D(oe,ye,ie,N,te,0,we,Q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),gt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,oe,ke.__webglTexture,0,_e(S));else if(oe===e.TEXTURE_2D||oe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,he,oe,ke.__webglTexture,ye);n.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(R,S,W){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let he=S.depthTexture,oe=he&&he.isDepthTexture?he.type:null,ye=f(S.stencilBuffer,oe),we=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(gt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(S),ye,S.width,S.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(S),ye,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ye,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,we,e.RENDERBUFFER,R)}else{let he=S.textures;for(let oe=0;oe<he.length;oe++){let ye=he[oe],we=r.convert(ye.format,ye.colorSpace),Q=r.convert(ye.type),ie=M(ye.internalFormat,we,Q,ye.normalized,ye.colorSpace);if(gt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(S),ie,S.width,S.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(S),ie,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ie,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Et(R,S,W){let he=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(S.depthTexture);oe.__renderTarget=S;let ye=he?S.depthTexture.image[0]:S.depthTexture.image;if(!oe.__webglTexture||ye.width!==S.width||ye.height!==S.height)ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0;if(he)pe(S.depthTexture,0);else X(S.depthTexture,0);let we=oe.__webglTexture,Q=_e(S),ie=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Se=S.depthTexture.format===Hn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===es)if(gt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ie,we,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,Se,ie,we,0);else if(S.depthTexture.format===Hn)if(gt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ie,we,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,Se,ie,we,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(he){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",oe)};he.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=he}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)Et(S.__webglFramebuffer[he],R,he);else if(R.texture.mipmaps.length>0)Et(S.__webglFramebuffer[0],R,0);else Et(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=e.createRenderbuffer(),bt(S.__webglDepthbuffer[he],R,!1);else{let oe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ye)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),bt(S.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ye)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(R,S,W){let he=i.get(R);if(S!==void 0)dt(he.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)Xt(R)}function B(R){let S=R.texture,W=i.get(R),he=i.get(S);R.addEventListener("dispose",L),A(R);let oe=R.textures,ye=R.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(!we){if(he.__webglTexture===void 0)he.__webglTexture=e.createTexture();he.__version=S.version,a.memory.textures++}if(ye){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ie=0;ie<S.mipmaps.length;ie++)W.__webglFramebuffer[Q][ie]=e.createFramebuffer()}else W.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[Q]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(we)for(let Q=0,ie=oe.length;Q<ie;Q++){let Se=i.get(oe[Q]);if(Se.__webglTexture===void 0)Se.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&gt(R)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<oe.length;Q++){let ie=oe[Q];W.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Se=r.convert(ie.format,ie.colorSpace),ke=r.convert(ie.type),N=M(ie.internalFormat,Se,ke,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),te=_e(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),bt(W.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ye){n.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),Fe(e.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)dt(W.__webglFramebuffer[Q][ie],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else dt(W.__webglFramebuffer[Q],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(E(S))w(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(we){for(let Q=0,ie=oe.length;Q<ie;Q++){let Se=oe[Q],ke=i.get(Se),N=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,ke.__webglTexture),Fe(N,Se),dt(W.__webglFramebuffer,R,Se,e.COLOR_ATTACHMENT0+Q,N,0),E(Se))w(N)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Q=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,he.__webglTexture),Fe(Q,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)dt(W.__webglFramebuffer[ie],R,S,e.COLOR_ATTACHMENT0,Q,ie);else dt(W.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,Q,0);if(E(S))w(Q);else if(S.mipmaps.length>0)e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Xt(R)}function sn(R){let S=R.textures;for(let W=0,he=S.length;W<he;W++){let oe=S[W];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let ye=v(R),we=i.get(oe).__webglTexture;n.bindTexture(ye,we),w(ye),n.unbindTexture()}}}let mt=[];function Ft(R){if(R.samples>0){if(gt(R)===!1){let{textures:S,width:W,height:he}=R,oe=e.COLOR_BUFFER_BIT,ye=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=i.get(R),Q=S.length>1;if(Q)for(let Se=0;Se<S.length;Se++)n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(R.resolveDepthBuffer){if(R.depthBuffer)oe|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)oe|=e.STENCIL_BUFFER_BIT}if(Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let ke=i.get(S[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}if(e.blitFramebuffer(0,0,W,he,0,0,W,he,oe,e.NEAREST),l===!0){if(mt.length=0,mt.push(e.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)mt.push(ye);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let Se=0;Se<S.length;Se++){n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let ke=i.get(S[Se]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,ke,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(R){let S=a.render.frame;if(h.get(R)!==S)h.set(R,S),R.update()}function Xe(R,S){let{colorSpace:W,format:he,type:oe}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return S;if(W!==Rl&&W!==ns)if(ot.getTransfer(W)===Ct){if(he!==_i||oe!==zn)$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ve("WebGLTextures: Unsupported texture color space:",W);return S}function jt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=ne,this.resetTextureUnits=j,this.getTextureUnits=fe,this.setTextureUnits=ue,this.setTexture2D=X,this.setTexture2DArray=me,this.setTexture3D=de,this.setTextureCube=pe,this.rebindTextures=Ze,this.setupRenderTarget=B,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt,this.dispose=V}function Fx(e,t){function n(i,s=ns){let r,a=ot.getTransfer(s);if(i===zn)return e.UNSIGNED_BYTE;if(i===qo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ru)return e.BYTE;if(i===au)return e.SHORT;if(i===vr)return e.UNSIGNED_SHORT;if(i===Xo)return e.INT;if(i===Ui)return e.UNSIGNED_INT;if(i===Ln)return e.FLOAT;if(i===gn)return e.HALF_FLOAT;if(i===cu)return e.ALPHA;if(i===hu)return e.RGB;if(i===_i)return e.RGBA;if(i===es)return e.DEPTH_COMPONENT;if(i===Hn)return e.DEPTH_STENCIL;if(i===uu)return e.RED;if(i===Yo)return e.RED_INTEGER;if(i===ts)return e.RG;if(i===Zo)return e.RG_INTEGER;if(i===Jo)return e.RGBA_INTEGER;if(i===xa||i===va||i===_a||i===ya)if(a===Ct)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ko||i===jo||i===Qo||i===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===nl||i===il||i===sl||i===rl||i===ba||i===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===nl)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===il)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sl)return r.COMPRESSED_R11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ol)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===El||i===Ma||i===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===vi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class dd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Dn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fd extends yi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",_=new dd,p={},g=t.getContextAttributes(),T=null,E=null,w=[],v=[],M=new We,f=null,y=null,A=new vn;A.viewport=new wt;let I=new vn;I.viewport=new wt;let P=[A,I],L=new rc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ae=w[ne];if(ae===void 0)ae=new br,w[ne]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(ne){let ae=w[ne];if(ae===void 0)ae=new br,w[ne]=ae;return ae.getGripSpace()},this.getHand=function(ne){let ae=w[ne];if(ae===void 0)ae=new br,w[ne]=ae;return ae.getHandSpace()};function V(ne){let ae=v.indexOf(ne.inputSource);if(ae===-1)return;let X=w[ae];if(X!==void 0)X.update(ne.inputSource,ne.frame,l||r),X.dispatchEvent({type:ne.type,data:ne.inputSource})}function J(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",F);for(let ne=0;ne<w.length;ne++){let ae=v[ne];if(ae===null)continue;v[ne]=null,w[ne].disconnect(ae)}C=null,U=null,_.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(T),d=null,u=null,h=null,i=null,E=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(f),e.setSize(M.width,M.height,!1),y!==null){let ne=y.camera;ne.fov=y.fov,ne.zoom=y.zoom,ne.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){if(s=ne,n.isPresenting===!0)$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){if(a=ne,n.isPresenting===!0)$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",J),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0)await t.makeXRCompatible();if(f=e.getPixelRatio(),e.getSize(M),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,X),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new hn(d.framebufferWidth,d.framebufferHeight,{format:_i,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X=null,me=null,de=null;if(g.depth)de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?Hn:es,me=g.stencil?vi:Ui;let pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(pe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new hn(u.textureWidth,u.textureHeight,{format:_i,type:zn,depthTexture:new ii(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(ne){for(let ae=0;ae<ne.removed.length;ae++){let X=ne.removed[ae],me=v.indexOf(X);if(me>=0)v[me]=null,w[me].disconnect(X)}for(let ae=0;ae<ne.added.length;ae++){let X=ne.added[ae],me=v.indexOf(X);if(me===-1){for(let pe=0;pe<w.length;pe++)if(pe>=v.length){v.push(X),me=pe;break}else if(v[pe]===null){v[pe]=X,me=pe;break}if(me===-1)break}let de=w[me];if(de)de.connect(X)}}function ee(ne,ae){if(ae===null)ne.matrixWorld.copy(ne.matrix);else ne.matrixWorld.multiplyMatrices(ae.matrixWorld,ne.matrix);ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let{near:ae,far:X}=ne;if(_.texture!==null){if(_.depthNear>0)ae=_.depthNear;if(_.depthFar>0)X=_.depthFar}if(L.near=I.near=A.near=ae,L.far=I.far=A.far=X,C!==L.near||U!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,U=L.far;L.layers.mask=ne.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let me=ne.parent,de=L.cameras;ee(L,me);for(let pe=0;pe<de.length;pe++)ee(de[pe],me);if(L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),y===null&&ne.isPerspectiveCamera)y={camera:ne,fov:ne.fov,zoom:ne.zoom};q(ne,L,me)};function q(ne,ae,X){if(X===null)ne.matrix.copy(ae.matrixWorld);else ne.matrix.copy(X.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ae.matrixWorld);if(ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ae.projectionMatrix),ne.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ne.isPerspectiveCamera)ne.fov=da*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ne){if(o=ne,u!==null)u.fixedFoveation=ne;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ne},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(ne){return p[ne]};let j=null;function fe(ne,ae){if(c=ae.getViewerPose(l||r),m=ae,c!==null){let X=c.views;if(d!==null)e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E);let me=!1;if(X.length!==L.cameras.length)L.cameras.length=0,me=!0;for(let re=0;re<X.length;re++){let xe=X[re],Fe=null;if(d!==null)Fe=d.getViewport(xe);else{let Ke=h.getViewSubImage(u,xe);if(Fe=Ke.viewport,re===0)e.setRenderTargetTextures(E,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(E)}let De=P[re];if(De===void 0)De=new vn,De.layers.enable(re),De.viewport=new wt,P[re]=De;if(De.matrix.fromArray(xe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(xe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),re===0)L.matrix.copy(De.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(me===!0)L.cameras.push(De)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let re=h.getDepthInformation(X[0]);if(re&&re.isValid&&re.texture)_.init(re,i.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<X.length;re++){let xe=X[re].camera;if(xe){let Fe=p[xe];if(!Fe)Fe=new Pa,p[xe]=Fe;let De=h.getCameraImage(xe);Fe.sourceTexture=De}}}}for(let X=0;X<w.length;X++){let me=v[X],de=w[X];if(me!==null&&de!==void 0)de.update(me,ae,l||r)}if(j)j(ne,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});m=null}let ue=new Ju;ue.setAnimationLoop(fe),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}}var kx=new _t,pd=new Je;pd.set(-1,0,0,0,1,0,0,0,1);function zx(e,t){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Wl(e)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,T,E,w){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),u(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),d(p,g),g.isMeshPhysicalMaterial)m(p,g,w)}else if(g.isMeshMatcapMaterial)r(p,g),x(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),_(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(a(p,g),g.isLineDashedMaterial)o(p,g)}else if(g.isPointsMaterial)l(p,g,T,E);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let T=t.get(g),{envMap:E,envMapRotation:w}=T;if(E){if(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(pd);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function a(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,T,E){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*T,p.scale.value=E*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function u(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function d(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,T){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,g){if(g.matcap)p.matcap.value=g.matcap}function _(p,g){let T=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hx(e,t,n,i){let s={},r={};function a(T,E){let w=E.program;i.uniformBlockBinding(T,w,s[T.id])}function o(T,E){let w=s[T.id];if(w===void 0)x(T),w=l(T),s[T.id]=w,T.addEventListener("dispose",p);let v=E.program;i.updateUBOMapping(T,v);let M=t.render.frame;if(r[T.id]!==M)c(T),r[T.id]=M}function l(T){let E=e.createBuffer(),{__size:w,usage:v}=T;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,w,v),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(T){let E=s[T.id],{uniforms:w,__cache:v}=T;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let M=0,f=w.length;M<f;M++){let y=w[M];if(Array.isArray(y))for(let A=0,I=y.length;A<I;A++)h(y[A],M,A,v);else h(y,M,0,v)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(T,E,w,v){if(d(T,E,w,v)===!0){let{__offset:M,value:f}=T;if(Array.isArray(f)){let y=0;for(let A=0;A<f.length;A++){let I=f[A],P=_(I,!0);u(I,T.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,T.__data)}}function u(T,E,w){if(typeof T==="number"||typeof T==="boolean")E[w]=T;else if(T.isMatrix3)E[w]=T.elements[0],E[w+1]=T.elements[1],E[w+2]=T.elements[2],E[w+3]=0,E[w+4]=T.elements[3],E[w+5]=T.elements[4],E[w+6]=T.elements[5],E[w+7]=0,E[w+8]=T.elements[6],E[w+9]=T.elements[7],E[w+10]=T.elements[8],E[w+11]=0;else if(ArrayBuffer.isView(T))E.set(T.subarray(0,E.length-w),w);else T.toArray(E,w)}function d(T,E,w,v){let M=T.value,f=E+"_"+w;if(Array.isArray(M)){if(v[f]===void 0)v[f]=[];let y=v[f],A=!1;for(let I=0;I<M.length;I++)if(m(M[I],y,I)===!0)A=!0;return A}return m(M,v,f)}function m(T,E,w){if(E[w]===void 0){if(typeof T==="number"||typeof T==="boolean")E[w]=T;else if(ArrayBuffer.isView(T))E[w]=T.slice();else E[w]=T.clone();return!0}else{let v=E[w];if(typeof T==="number"||typeof T==="boolean"){if(v!==T)return E[w]=T,!0}else if(ArrayBuffer.isView(T))return!0;else if(v.equals(T)===!1)return v.copy(T),!0}return!1}function x(T){let E=T.uniforms,w=0,v=16;for(let f=0,y=E.length;f<y;f++){let A=Array.isArray(E[f])?E[f]:[E[f]];for(let I=0,P=A.length;I<P;I++){let L=A[I],C=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(E[f])||Array.isArray(L.value),V=w;for(let F=0,ee=C.length;F<ee;F++){let q=C[F],j=_(q,U),fe=w%v,ue=fe%j.boundary,ne=fe+ue;if(w+=ue,ne!==0&&v-ne<j.storage)w+=v-ne;if(F===0)V=w;w+=j.storage}let J=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new J((w-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let M=w%v;if(M>0)w+=v-M;return T.__size=w,T.__cache={},this}function _(T,E){let w={boundary:0,storage:0};if(typeof T==="number"||typeof T==="boolean")w.boundary=4,w.storage=4;else if(T.isVector2)w.boundary=8,w.storage=8;else if(T.isVector3||T.isColor)w.boundary=16,w.storage=12;else if(T.isVector4)w.boundary=16,w.storage=16;else if(T.isMatrix3)w.boundary=16,w.storage=48;else if(T.isMatrix4)w.boundary=16,w.storage=64;else if(T.isTexture)$e("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(T))w.boundary=16,w.storage=T.byteLength;else $e("WebGLRenderer: Unsupported uniform value type.",T);if(E===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(T){let E=T.target;E.removeEventListener("dispose",p),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let T in s)e.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function Wx(){if(si===null)si=new Sr(Gx,16,16,ts,gn),si.name="DFG_LUT",si.minFilter=Pn,si.magFilter=Pn,si.wrapS=zs,si.wrapT=zs,si.generateMipmaps=!1,si.needsUpdate=!0;return si}class fc{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=d,_=new Set([Jo,Zo,Yo]),p=new Set([zn,Ui,vr,vi,qo,$o]),g=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,M=[],f=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,P=null,L=null,C=null,U=null;this._outputColorSpace=ni;let V=0,J=0,F=null,ee=-1,q=null,j=new wt,fe=new wt,ue=null,ne=new et(0),ae=0,{width:X,height:me}=t,de=1,pe=null,Y=null,re=new wt(0,0,X,me),xe=new wt(0,0,X,me),Fe=!1,De=new Ki,Ke=new Aa,rt=!1,pt=!1,nt=new _t,dt=new H,bt=new wt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Ze(){return F===null?de:1}let B=n;function sn(b,D){return t.getContext(b,D)}let mt,Ft,_e,gt,Ge,Xe,jt,R,S,W,he,oe,ye,we,Q,ie,Se,ke,N,te,ce,ge,Ee;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ah}`);if(t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){if(B=sn("webgl2",b),B===null)if(sn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(b){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ve("WebGLRenderer: "+b.message),b}function Te(){if(mt=new eg(B),mt.init(),ce=new Fx(B,mt),Ft=new W0(B,mt,e,ce),_e=new Nx(B,mt),Ft.reversedDepthBuffer&&u)_e.buffers.depth.setReversed(!0);L=B.createFramebuffer(),C=B.createFramebuffer(),U=B.createFramebuffer(),gt=new ig(B),Ge=new yx,Xe=new Ux(B,mt,_e,Ge,Ft,ce,gt),jt=new Q0(A),R=new np(B),ge=new H0(B,R),S=new tg(B,R,gt,ge),W=new rg(B,S,R,ge,gt),ke=new sg(B,Ft,Xe),Q=new V0(Ge),he=new _x(A,jt,mt,Ft,ge,Q),oe=new zx(A,Ge),ye=new Mx,we=new Rx(mt),Se=new z0(A,jt,_e,W,m,o),ie=new Dx(A,W,Ft),Ee=new Hx(B,gt,Ft,_e),N=new G0(B,mt,gt),te=new ng(B,mt,gt),gt.programs=he.programs,A.capabilities=Ft,A.extensions=mt,A.properties=Ge,A.renderLists=ye,A.shadowMap=ie,A.state=_e,A.info=gt}if(x!==zn)y=new og(x,t.width,t.height,a,i,s);let Le=new fd(A,B);this.xr=Le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=mt.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=mt.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(b){if(b===void 0||b===de)return;de=b,this.setSize(X,me,!1)},this.getSize=function(b){return b.set(X,me)},this.setSize=function(b,D,Z=!0){if(Le.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}if(X=b,me=D,t.width=Math.floor(b*de),t.height=Math.floor(D*de),Z===!0)t.style.width=b+"px",t.style.height=D+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(X*de,me*de).floor()},this.setDrawingBufferSize=function(b,D,Z){if(X=b,me=D,de=Z,t.width=Math.floor(b*Z),t.height=Math.floor(D*Z),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===zn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,D,Z,G){if(b.isVector4)re.set(b.x,b.y,b.z,b.w);else re.set(b,D,Z,G);_e.viewport(j.copy(re).multiplyScalar(Ze()).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,D,Z,G){if(b.isVector4)xe.set(b.x,b.y,b.z,b.w);else xe.set(b,D,Z,G);_e.scissor(fe.copy(xe).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(b){_e.setScissorTest(Fe=b)},this.setOpaqueSort=function(b){pe=b},this.setTransparentSort=function(b){Y=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Z=!0){let G=0;if(b){let z=!1;if(F!==null){let be=F.texture.format;z=_.has(be)}if(z){let be=F.texture.type,Ne=p.has(be),Me=Se.getClearColor(),Ae=Se.getClearAlpha(),{r:He,g:qe,b:at}=Me;if(Ne)g[0]=He,g[1]=qe,g[2]=at,g[3]=Ae,B.clearBufferuiv(B.COLOR,0,g);else T[0]=He,T[1]=qe,T[2]=at,T[3]=Ae,B.clearBufferiv(B.COLOR,0,T)}else G|=B.COLOR_BUFFER_BIT}if(D)G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),y!==null)y.dispose();Se.dispose(),ye.dispose(),we.dispose(),Xe.dispose(),Ge.dispose(),jt.dispose(),W.dispose(),S.dispose(),ge.dispose(),Ee.dispose(),he.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",ys),Le.removeEventListener("sessionend",nr),li.stop()};function ve(b){b.preventDefault(),Ol("WebGLRenderer: Context Lost."),I=!0}function Ye(){Ol("WebGLRenderer: Context Restored."),I=!1;let b=gt.autoReset,D=ie.enabled,Z=ie.autoUpdate,G=ie.needsUpdate,z=ie.type;Te(),gt.autoReset=b,ie.enabled=D,ie.autoUpdate=Z,ie.needsUpdate=G,ie.type=z}function Ce(b){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Re(b){let D=b.target;D.removeEventListener("dispose",Re),je(D)}function je(b){Lt(b),Ge.remove(b)}function Lt(b){let D=Ge.get(b).programs;if(D!==void 0){if(D.forEach(function(Z){he.releaseProgram(Z)}),b.isShaderMaterial||b.isNodeMaterial)he.releaseShaderCache(b)}}this.renderBufferDirect=function(b,D,Z,G,z,be){if(D===null)D=Et;let Ne=z.isMesh&&z.matrixWorld.determinantAffine()<0,Me=yt(b,D,Z,G,z);_e.setMaterial(G,Ne);let Ae=Z.index,He=1;if(G.wireframe===!0){if(Ae=S.getWireframeAttribute(Z),Ae===void 0)return;He=2}let qe=Z.drawRange,at=Z.attributes.position,Be=qe.start*He,it=(qe.start+qe.count)*He;if(be!==null)Be=Math.max(Be,be.start*He),it=Math.min(it,(be.start+be.count)*He);if(Ae!==null)Be=Math.max(Be,0),it=Math.min(it,Ae.count);else if(at!==void 0&&at!==null)Be=Math.max(Be,0),it=Math.min(it,at.count);let zt=it-Be;if(zt<0||zt===1/0)return;ge.setup(z,G,Me,Z,Ae);let Pt,Tt=N;if(Ae!==null)Pt=R.get(Ae),Tt=te,Tt.setIndex(Pt);if(z.isMesh)if(G.wireframe===!0)_e.setLineWidth(G.wireframeLinewidth*Ze()),Tt.setMode(B.LINES);else Tt.setMode(B.TRIANGLES);else if(z.isLine){let rn=G.linewidth;if(rn===void 0)rn=1;if(_e.setLineWidth(rn*Ze()),z.isLineSegments)Tt.setMode(B.LINES);else if(z.isLineLoop)Tt.setMode(B.LINE_LOOP);else Tt.setMode(B.LINE_STRIP)}else if(z.isPoints)Tt.setMode(B.POINTS);else if(z.isSprite)Tt.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(!mt.get("WEBGL_multi_draw")){let{_multiDrawStarts:rn,_multiDrawCounts:Oe,_multiDrawCount:pn}=z,vt=Ae?R.get(Ae).bytesPerElement:1,Vi=Ge.get(G).currentProgram.getUniforms();for(let an=0;an<pn;an++)Vi.setValue(B,"_gl_DrawID",an),Tt.render(rn[an]/vt,Oe[an])}else Tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)Tt.renderInstances(Be,zt,z.count);else if(Z.isInstancedBufferGeometry){let rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,rn);Tt.renderInstances(Be,zt,Oe)}else Tt.render(Be,zt)};function It(b,D,Z,G){if(P!==null&&b.isNodeMaterial)P.setObject(G,b);if(rt===!0)Q.setState(b,Z,!1);if(b.transparent===!0&&b.side===Ht&&b.forceSinglePass===!1)b.side=tn,b.needsUpdate=!0,Pe(b,D,G),b.side=Bs,b.needsUpdate=!0,Pe(b,D,G),b.side=Ht;else Pe(b,D,G)}this.compile=function(b,D,Z=null){if(Z===null)Z=b;if(P!==null)P.renderStart(b,D,Z);if(v=we.get(Z),v.init(D),f.push(v),Z.traverseVisible(function(z){if(z.isLight&&z.layers.test(D.layers)){if(v.pushLight(z),z.castShadow)v.pushShadow(z)}}),b!==Z)b.traverseVisible(function(z){if(z.isLight&&z.layers.test(D.layers)){if(v.pushLight(z),z.castShadow)v.pushShadow(z)}});if(v.setupLights(),P!==null)P.updateLights(v.state.lightsArray);if(pt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,pt),rt===!0)Q.setGlobalState(this.clippingPlanes,D);if(P!==null)ie.render(v.state.shadowsArray,Z,D);let G=new Set;if(b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let be=z.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let Me=be[Ne];It(Me,Z,D,z),G.add(Me)}else It(be,Z,D,z),G.add(be)}),v=f.pop(),P!==null)P.renderEnd();return G},this.compileAsync=function(b,D,Z=null){let G=this.compile(b,D,Z);return new Promise((z)=>{function be(){if(G.forEach(function(Ne){let Ae=Ge.get(Ne).currentProgram;if(Ae===void 0||Ae.isReady())G.delete(Ne)}),G.size===0){z(b);return}setTimeout(be,10)}if(mt.get("KHR_parallel_shader_compile")!==null)be();else setTimeout(be,10)})};let _s=null;function tr(b){if(_s)_s(b)}function ys(){li.stop()}function nr(){li.start()}let li=new Ju;if(li.setAnimationLoop(tr),typeof self<"u")li.setContext(self);this.setAnimationLoop=function(b){_s=b,Le.setAnimationLoop(b),b===null?li.stop():li.start()},Le.addEventListener("sessionstart",ys),Le.addEventListener("sessionend",nr),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P!==null)P.renderStart(b,D);let Z=Le.enabled===!0&&Le.isPresenting===!0,G=y!==null&&(F===null||Z)&&y.begin(A,F);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(D);D=Le.getCamera()}if(b.isScene===!0)b.onBeforeRender(A,b,D,F);if(v=we.get(b,f.length),v.init(D),v.state.textureUnits=Xe.getTextureUnits(),f.push(v),nt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)Ke.setFromArrayCamera(D);else De.setFromProjectionMatrix(nt,Fl,D.reversedDepth);if(pt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,pt),w=ye.get(b,M.length),w.init(),M.push(w),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();if(Ne!==null)ir(Ne,D,-1/0,A.sortObjects)}if(ir(b,D,0,A.sortObjects),w.finish(),P!==null)P.updateLights(v.state.lightsArray);if(A.sortObjects===!0)w.sort(pe,Y);if(Xt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Xt)Se.addToRenderList(w,b);if(this.info.autoReset===!0)this.info.reset();if(rt===!0)Q.beginShadows();let z=v.state.shadowsArray;if(ie.render(z,b,D),rt===!0)Q.endShadows();if((G&&y.hasRenderPass())===!1){let Ne=w.opaque,Me=w.transmissive;if(v.setupLights(),D.isArrayCamera){let Ae=D.cameras;if(Me.length>0)for(let He=0,qe=Ae.length;He<qe;He++){let at=Ae[He];k(Ne,Me,b,at)}if(Xt)Se.render(b);for(let He=0,qe=Ae.length;He<qe;He++){let at=Ae[He];O(w,b,at,at.viewport)}}else{if(Me.length>0)k(Ne,Me,b,D);if(Xt)Se.render(b);O(w,b,D)}}if(F!==null&&J===0)Xe.updateMultisampleRenderTarget(F),Xe.updateRenderTargetMipmap(F);if(G)y.end(A);if(b.isScene===!0)b.onAfterRender(A,b,D);if(ge.resetDefaultState(),ee=-1,q=null,f.pop(),f.length>0){if(v=f[f.length-1],Xe.setTextureUnits(v.state.textureUnits),rt===!0)Q.setGlobalState(A.clippingPlanes,v.state.camera)}else v=null;if(M.pop(),M.length>0)w=M[M.length-1];else w=null;if(P!==null)P.renderEnd()};function ir(b,D,Z,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(D)}else if(b.isLight){if(v.pushLight(b),b.castShadow)v.pushShadow(b)}else if(b.isSprite){let Ne=D.isArrayCamera?Ke:De;if(!b.frustumCulled||b.intersectsFrustum(Ne)){if(G)bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);let Me=W.update(b),Ae=b.material;if(Ae.visible)w.push(b,Me,Ae,Z,bt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Ne=D.isArrayCamera?Ke:De;if(!b.frustumCulled||b.intersectsFrustum(Ne)){let Me=W.update(b),Ae=b.material;if(G){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();bt.copy(b.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();bt.copy(Me.boundingSphere.center)}bt.applyMatrix4(b.matrixWorld).applyMatrix4(nt)}if(Array.isArray(Ae)){let He=Me.groups;for(let qe=0,at=He.length;qe<at;qe++){let Be=He[qe],it=Ae[Be.materialIndex];if(it&&it.visible)w.push(b,Me,it,Z,bt.z,Be,D)}}else if(Ae.visible)w.push(b,Me,Ae,Z,bt.z,null,D)}}}let be=b.children;for(let Ne=0,Me=be.length;Ne<Me;Ne++)ir(be[Ne],D,Z,G)}function O(b,D,Z,G){let{opaque:z,transmissive:be,transparent:Ne}=b;if(v.setupLightsView(Z),rt===!0)Q.setGlobalState(A.clippingPlanes,Z);if(G)_e.viewport(j.copy(G));if(z.length>0)se(z,D,Z);if(be.length>0)se(be,D,Z);if(Ne.length>0)se(Ne,D,Z);_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function k(b,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[G.id]===void 0){let Be=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:Be?gn:zn,minFilter:ti,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let be=v.state.transmissionRenderTarget[G.id],Ne=G.viewport||j;be.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Ae=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();if(A.setRenderTarget(be),A.getClearColor(ne),ae=A.getClearAlpha(),ae<1)A.setClearColor(16777215,0.5);if(A.clear(),Xt)Se.render(Z);let qe=A.toneMapping;A.toneMapping=In;let at=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(v.setupLightsView(G),rt===!0)Q.setGlobalState(A.clippingPlanes,G);if(se(b,Z,G),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let it=0,zt=D.length;it<zt;it++){let Pt=D[it],{object:Tt,geometry:rn,material:Oe,group:pn}=Pt;if(Oe.side===Ht&&Tt.layers.test(G.layers)){let vt=Oe.side;Oe.side=tn,Oe.needsUpdate=!0,K(Tt,Z,G,rn,Oe,pn),Oe.side=vt,Oe.needsUpdate=!0,Be=!0}}if(Be===!0)Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be)}if(A.setRenderTarget(Me,Ae,He),A.setClearColor(ne,ae),at!==void 0)G.viewport=at;A.toneMapping=qe}function se(b,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let z=0,be=b.length;z<be;z++){let Ne=b[z],{object:Me,geometry:Ae,group:He}=Ne,qe=Ne.material;if(qe.allowOverride===!0&&G!==null)qe=G;if(Me.layers.test(Z.layers))K(Me,D,Z,Ae,qe,He)}}function K(b,D,Z,G,z,be){if(P!==null&&z.isNodeMaterial)P.setObject(b,z);if(b.onBeforeRender(A,D,Z,G,z,be),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(A,D,Z,G,b,be),z.transparent===!0&&z.side===Ht&&z.forceSinglePass===!1)z.side=tn,z.needsUpdate=!0,A.renderBufferDirect(Z,D,G,z,b,be),z.side=Bs,z.needsUpdate=!0,A.renderBufferDirect(Z,D,G,z,b,be),z.side=Ht;else A.renderBufferDirect(Z,D,G,z,b,be);b.onAfterRender(A,D,Z,G,z,be)}function le(b){let D=0;for(let Z of b)if(Z.texture!==null)D++;return D}function Pe(b,D,Z){if(D.isScene!==!0)D=Et;let G=Ge.get(b),z=v.state.lights,be=v.state.shadowsArray,Ne=z.state.version,Me=he.getParameters(b,z.state,be,D,Z,v.state.lightProbeGridArray),Ae=he.getProgramCacheKey(Me),He=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(G.envMap=jt.get(b.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,He===void 0)b.addEventListener("dispose",Re),He=new Map,G.programs=He,G.programVariants=new Map;let at=He.get(Ae);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===Ne)return ct(b,Me),at}else{if(Me.uniforms=he.getUniforms(b),P!==null&&b.isNodeMaterial)P.build(b,Z,Me);b.onBeforeCompile(Me,A),at=he.acquireProgram(Me,Ae),He.set(Ae,at),G.uniforms=Me.uniforms}let Be=G.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Be.clippingPlanes=Q.uniform;if(ct(b,Me),G.needsLights=ut(b),G.lightsStateVersion=Ne,G.needsLights)Be.ambientLightColor.value=z.state.ambient,Be.sunLights.value=z.state.sun,Be.sunLightShadows.value=z.state.sunShadow,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.sunShadowMatrix.value=z.state.sunShadowMatrix,Be.sunShadowCascade.value=z.state.sunShadowCascade,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix;return G.numLightProbeGrids=le(v.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function Ue(b,D,Z,G,z){let be=Ge.get(b),Ne=be.currentProgram.id+","+G+","+z,Me=be.programVariants.get(Ne);if(Me===void 0)Me=Pe(b,D,Z),be.programVariants.set(Ne,Me);else be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=G,be.toneMapping=z;return Me}function Qe(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Rr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function ct(b,D){let Z=Ge.get(b);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function yt(b,D,Z,G,z){if(D.isScene!==!0)D=Et;Xe.resetTextureUnits();let be=D.fog,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,Me=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ot.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,He=jt.get(G.envMap||Ne,Ae),qe=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,at=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color,Pt=In;if(G.toneMapped){if(F===null||F.isXRRenderTarget===!0)Pt=A.toneMapping}let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rn=Tt!==void 0?Tt.length:0,Oe=Ge.get(G),pn=v.state.lights;if(rt===!0){if(pt===!0||b!==q){let Dt=b===q&&G.id===ee;Q.setState(G,b,Dt)}}let vt=!1,Vi=!1;if(G.version===Oe.__version){if(Oe.needsLights&&Oe.lightsStateVersion!==pn.state.version)vt=!0;else if(z.isBatchedMesh&&Oe.batching===!1)vt=!0;else if(!z.isBatchedMesh&&Oe.batching===!0)vt=!0;else if(z.isBatchedMesh&&Oe.batchingColor===!0&&z._colorsTexture===null)vt=!0;else if(z.isBatchedMesh&&Oe.batchingColor===!1&&z._colorsTexture!==null)vt=!0;else if(z.isInstancedMesh&&Oe.instancing===!1)vt=!0;else if(!z.isInstancedMesh&&Oe.instancing===!0)vt=!0;else if(z.isSkinnedMesh&&Oe.skinning===!1)vt=!0;else if(!z.isSkinnedMesh&&Oe.skinning===!0)vt=!0;else if(z.isInstancedMesh&&Oe.instancingColor===!0&&z.instanceColor===null)vt=!0;else if(z.isInstancedMesh&&Oe.instancingColor===!1&&z.instanceColor!==null)vt=!0;else if(z.isInstancedMesh&&Oe.instancingMorph===!0&&z.morphTexture===null)vt=!0;else if(z.isInstancedMesh&&Oe.instancingMorph===!1&&z.morphTexture!==null)vt=!0;else if(Oe.envMap!==He)vt=!0;else if(G.fog===!0&&Oe.fog!==be)vt=!0;else if(Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection))vt=!0;else if(Oe.vertexAlphas!==qe)vt=!0;else if(Oe.vertexTangents!==at)vt=!0;else if(Oe.morphTargets!==Be)vt=!0;else if(Oe.morphNormals!==it)vt=!0;else if(Oe.morphColors!==zt)vt=!0;else if(Oe.morphTargetsCount!==rn)vt=!0;else if(Oe.numLightProbeGrids!==le(v.state.lightProbeGridArray))vt=!0;else if(Oe.outputColorSpace!==Me||Oe.toneMapping!==Pt)Vi=!0}else vt=!0,Oe.__version=G.version;let an=Oe.currentProgram;if(vt===!0||Vi===!0){if(an=Vi===!0?Ue(G,D,z,Me,Pt):Pe(G,D,z),P&&G.isNodeMaterial)P.onUpdateProgram(G,an,Oe)}let Ur=!1,Ri=!1,Xi=!1,ft=an.getUniforms(),Qt=Oe.uniforms;if(_e.useProgram(an.program))Ur=!0,Ri=!0,Xi=!0;if(G.id!==ee)ee=G.id,Ri=!0;if(Ur||q!==b){if(_e.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();ft.setValue(B,"projectionMatrix",b.projectionMatrix),ft.setValue(B,"viewMatrix",b.matrixWorldInverse);let $t=ft.map.cameraPosition;if($t!==void 0)$t.setValue(B,dt.setFromMatrixPosition(b.matrixWorld));if(Ft.logarithmicDepthBuffer)ft.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ft.setValue(B,"isOrthographic",b.isOrthographicCamera===!0);if(q!==b)q=b,Ri=!0,Xi=!0}if(Oe.needsLights){if(pn.state.sunShadowMap.length>0)ft.setValue(B,"sunShadowMap",pn.state.sunShadowMap,Xe);if(pn.state.directionalShadowMap.length>0)ft.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,Xe);if(pn.state.spotShadowMap.length>0)ft.setValue(B,"spotShadowMap",pn.state.spotShadowMap,Xe);if(pn.state.pointShadowMap.length>0)ft.setValue(B,"pointShadowMap",pn.state.pointShadowMap,Xe)}if(z.isSkinnedMesh){ft.setOptional(B,z,"bindMatrix"),ft.setOptional(B,z,"bindMatrixInverse");let Dt=z.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();ft.setValue(B,"boneTexture",Dt.boneTexture,Xe)}}if(z.isBatchedMesh){if(ft.setOptional(B,z,"batchingTexture"),ft.setValue(B,"batchingTexture",z._matricesTexture,Xe),ft.setOptional(B,z,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",z._indirectTexture,Xe),ft.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null)ft.setValue(B,"batchingColorTexture",z._colorsTexture,Xe)}let Un=Z.morphAttributes;if(Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)ke.update(z,Z,an);if(Ri||Oe.receiveShadow!==z.receiveShadow)Oe.receiveShadow=z.receiveShadow,ft.setValue(B,"receiveShadow",z.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null)Qt.envMapIntensity.value=D.environmentIntensity;if(Qt.dfgLUT!==void 0)Qt.dfgLUT.value=Wx();if(Ri){if(ft.setValue(B,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights)xt(Qt,Xi);if(be&&G.fog===!0)oe.refreshFogUniforms(Qt,be);if(oe.refreshMaterialUniforms(Qt,G,de,me,v.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dt=E,$t=0;for(let Zn of v.state.lightProbeGridArray){if(Zn.texture===null)continue;Dt.textures[$t]=Zn.texture,Dt.min[$t]=Zn.boundingBox.min,Dt.max[$t]=Zn.boundingBox.max,Dt.resolution[$t]=Zn.resolution,Dt.intensity[$t]=Zn.intensity,$t++}for(let Zn in Dt)Dt[Zn].length=$t;Qt.probesSH.value=Dt.textures,Qt.probesMin.value=Dt.min,Qt.probesMax.value=Dt.max,Qt.probesResolution.value=Dt.resolution,Qt.probesIntensity.value=Dt.intensity}Rr.upload(B,Qe(Oe),Qt,Xe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Rr.upload(B,Qe(Oe),Qt,Xe),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ft.setValue(B,"center",z.center);if(ft.setValue(B,"modelViewMatrix",z.modelViewMatrix),ft.setValue(B,"normalMatrix",z.normalMatrix),ft.setValue(B,"modelMatrix",z.matrixWorld),G.uniformsGroups!==void 0){let Dt=G.uniformsGroups;for(let $t=0,Zn=Dt.length;$t<Zn;$t++){let Bc=Dt[$t];Ee.update(Bc,an),Ee.bind(Bc,an)}}return an}function xt(b,D){b.ambientLightColor.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function ut(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(b,D,Z){let G=Ge.get(b);if(G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Ge.get(b.texture).__webglTexture=D,Ge.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Z=Ge.get(b);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Z=0){F=b,V=D,J=Z;let G=null,z=!1,be=!1;if(b){let Me=Ge.get(b);if(Me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Me.__webglFramebuffer),j.copy(b.viewport),fe.copy(b.scissor),ue=b.scissorTest,_e.viewport(j),_e.scissor(fe),_e.setScissorTest(ue),ee=-1;return}else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(Me.__hasExternalTextures)Xe.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}let Ae=b.texture;if(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)be=!0;let He=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(He[D]))G=He[D][Z];else G=He[D];z=!0}else if(b.samples>0&&Xe.useMultisampledRTT(b)===!1)G=Ge.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(He))G=He[Z];else G=He;j.copy(b.viewport),fe.copy(b.scissor),ue=b.scissorTest}else j.copy(re).multiplyScalar(de).round(),fe.copy(xe).multiplyScalar(de).round(),ue=Fe;if(Z!==0)G=L;if(_e.bindFramebuffer(B.FRAMEBUFFER,G))_e.drawBuffers(b,G);if(_e.viewport(j),_e.scissor(fe),_e.setScissorTest(ue),z){let Me=Ge.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,Z)}else if(be){let Me=D;for(let Ae=0;Ae<b.textures.length;Ae++){let He=Ge.get(b.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,He.__webglTexture,Z,Me)}}else if(b!==null&&Z!==0){let Me=Ge.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,Z)}ee=-1};function kt(b){let D=Ge.get(b);if(D.__readFormat!==b.format||D.__readType!==b.type)D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Ft.textureFormatReadable(b.format),D.__typeReadable=Ft.textureTypeReadable(b.type);return D}if(this.readRenderTargetPixels=function(b,D,Z,G,z,be,Ne,Me=0){if(!(b&&b.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0)Ae=Ae[Ne];if(Array.isArray(Ae))Ae=Ae[0];if(Ae){let He=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ae);try{let qe=b.textures[Me],{format:at,type:Be}=qe;if(b.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Me);let it=kt(qe);if(it.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=b.width-G&&(Z>=0&&Z<=b.height-z))B.readPixels(D,Z,G,z,ce.convert(at),ce.convert(Be),be)}finally{_e.bindFramebuffer(B.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,D,Z,G,z,be,Ne,Me=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0)Ae=Ae[Ne];if(Array.isArray(Ae))Ae=Ae[0];if(Ae)if(D>=0&&D<=b.width-G&&(Z>=0&&Z<=b.height-z)){let He=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ae);let qe=b.textures[Me],{format:at,type:Be}=qe;if(b.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Me);let it=kt(qe);if(it.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.bufferData(B.PIXEL_PACK_BUFFER,be.byteLength,B.STREAM_READ),B.readPixels(D,Z,G,z,ce.convert(at),ce.convert(Be),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(B.READ_FRAMEBUFFER,He);let Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yu(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,be),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(zt),B.deleteSync(Pt),be}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Z=0){let G=Math.pow(2,-Z),z=Math.floor(b.image.width*G),be=Math.floor(b.image.height*G),Ne=D!==null?D.x:0,Me=D!==null?D.y:0;Xe.setTexture2D(b,0),_e.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ne,Me,z,be),_e.unbindTexture()},this.copyTextureToTexture=function(b,D,Z=null,G=null,z=0,be=0){let Ne,Me,Ae,He,qe,at,Be,it,zt,Pt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(Z!==null)Ne=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,qe=Z.min.y,at=Z.isBox3?Z.min.z:0;else{let ft=Math.pow(2,-z);if(Ne=Math.floor(b.width*ft),Me=Math.floor(b.height*ft),b.isDataArrayTexture)Ae=Pt.depth;else if(b.isData3DTexture)Ae=Math.floor(Pt.depth*ft);else Ae=1;He=0,qe=0,at=0}if(G!==null)Be=G.x,it=G.y,zt=G.z;else Be=0,it=0,zt=0;let Tt=ce.convert(D.format),rn=ce.convert(D.type),Oe;if(D.isData3DTexture)Xe.setTexture3D(D,0),Oe=B.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)Xe.setTexture2DArray(D,0),Oe=B.TEXTURE_2D_ARRAY;else Xe.setTexture2D(D,0),Oe=B.TEXTURE_2D;_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let pn=_e.getParameter(B.UNPACK_ROW_LENGTH),vt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),Vi=_e.getParameter(B.UNPACK_SKIP_PIXELS),an=_e.getParameter(B.UNPACK_SKIP_ROWS),Ur=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,He),_e.pixelStorei(B.UNPACK_SKIP_ROWS,qe),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,at);let Ri=b.isDataArrayTexture||b.isData3DTexture,Xi=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ft=Ge.get(b),Qt=Ge.get(D),Un=Ge.get(ft.__renderTarget),Dt=Ge.get(Qt.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<Ae;$t++){if(Ri)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(b).__webglTexture,z,at+$t),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(D).__webglTexture,be,zt+$t);B.blitFramebuffer(He,qe,He+Ne,qe+Me,Be,it,Be+Ne,it+Me,B.DEPTH_BUFFER_BIT,B.NEAREST)}_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Ge.has(b)){let ft=Ge.get(b),Qt=Ge.get(D);_e.bindFramebuffer(B.READ_FRAMEBUFFER,C),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Un=0;Un<Ae;Un++){if(Ri)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,z,at+Un);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,z);if(Xi)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,be,zt+Un);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,be);if(z!==0)B.blitFramebuffer(He,qe,He+Ne,qe+Me,Be,it,Be+Ne,it+Me,B.COLOR_BUFFER_BIT,B.NEAREST);else if(Xi)B.copyTexSubImage3D(Oe,be,Be,it,zt+Un,He,qe,Ne,Me);else B.copyTexSubImage2D(Oe,be,Be,it,He,qe,Ne,Me)}_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Xi)if(b.isDataTexture||b.isData3DTexture)B.texSubImage3D(Oe,be,Be,it,zt,Ne,Me,Ae,Tt,rn,Pt.data);else if(D.isCompressedArrayTexture)B.compressedTexSubImage3D(Oe,be,Be,it,zt,Pt.width,Pt.height,Ae,Tt,Pt.data);else B.texSubImage3D(Oe,be,Be,it,zt,Ne,Me,Ae,Tt,rn,Pt);else if(b.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,be,Be,it,Ne,Me,Tt,rn,Pt.data);else if(b.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,be,Be,it,Pt.width,Pt.height,Tt,Pt.data);else B.texSubImage2D(B.TEXTURE_2D,be,Be,it,Ne,Me,Tt,rn,Pt);if(_e.pixelStorei(B.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Vi),_e.pixelStorei(B.UNPACK_SKIP_ROWS,an),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Ur),be===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)B.generateMipmap(Oe);_e.unbindTexture()},this.initRenderTarget=function(b){if(Ge.get(b).__webglFramebuffer===void 0)Xe.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Xe.setTextureCube(b,0);else if(b.isData3DTexture)Xe.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Xe.setTexture2DArray(b,0);else Xe.setTexture2D(b,0);_e.unbindTexture()},this.resetState=function(){V=0,J=0,F=null,_e.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function pc(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0,m=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;if(r[x]===void 0)r[x]=[];r[x].push(u.attributes[x]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==e[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;if(a[x]===void 0)a[x]=[];a[x].push(u.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(n)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let m=e[d].index;for(let x=0;x<m.count;++x)u.push(m.getX(x)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=md(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][d]);let x=md(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function md(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1)s=u;if(s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Rt(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,m=h.count;d<m;d++)for(let x=0;x<n;x++){let _=h.getComponent(d,x);o.setComponent(d+u,x,_)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var vd=new Float64Array(1),gd=new Int32Array(vd.buffer);function _d(e,t=0.0001){t=Math.max(t,Number.EPSILON);let n=e.getIndex(),i=Object.values(e.attributes),s=0;for(let M of i)s+=M.itemSize;let r=i.length>0?i[0].count:0,a=n?n.count:r,o=t*0.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),u=0;for(let M of i){let f=M.itemSize;for(let y=0;y<r;y++)for(let A=0;A<f;A++){let I=Math.trunc(M.getComponent(y,A)*l+c)+0;h[y*s+u+A]=I===I?I:0.5}u+=f}let d=1;while(d<r*2)d<<=1;let m=d-1,x=new Uint32Array(d).fill(4294967295),_=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),g=new Uint32Array(a),T=0;for(let M=0;M<a;M++){let f=n?n.getX(M):M,y=_[f];if(y===4294967295){let A=f*s,I=-2128831035;for(let L=0;L<s;L++)vd[0]=h[A+L],I^=gd[0]^gd[1],I=Math.imul(I,2654435761),I^=I>>>16;I=Math.imul(I,2246822507),I^=I>>>13,I=Math.imul(I,3266489909),I^=I>>>16;let P=I&m;while(!0){let L=x[P];if(L===4294967295){p[T]=f,y=T++,x[P]=f;break}let C=L*s,U=!0;for(let V=0;V<s;V++)if(h[C+V]!==h[A+V]){U=!1;break}if(U){y=_[L];break}P=P+1&m}_[f]=y}g[M]=y}let E=p.subarray(0,T),w=new Map,v=e.clone();for(let M in e.attributes)v.setAttribute(M,xd(e.attributes[M],E,w));for(let M in e.morphAttributes)v.morphAttributes[M]=e.morphAttributes[M].map((f)=>xd(f,E,w));return v.setIndex(T>65535?new Gs(g.buffer,1):new Hs(g,1)),v}function yd(e,t=Math.PI/3,n=0.0001){n=Math.max(n,Number.EPSILON);let i=e.index?e.toNonIndexed():e,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let v=0;v<r;v++)a[3*v+0]=s.getX(v),a[3*v+1]=s.getY(v),a[3*v+2]=s.getZ(v)}let o=Math.cos(t),l=1.0000000001/n,c=r/3,h=new Float64Array(c*3);for(let v=0;v<c;v++){let M=9*v,f=a[M+0],y=a[M+1],A=a[M+2],I=a[M+3],P=a[M+4],L=a[M+5],C=a[M+6],U=a[M+7],V=a[M+8],J=C-I,F=U-P,ee=V-L,q=f-I,j=y-P,fe=A-L,ue=F*fe-ee*j,ne=ee*q-J*fe,ae=J*j-F*q,X=1/(Math.sqrt(ue*ue+ne*ne+ae*ae)||1);h[3*v+0]=ue*X,h[3*v+1]=ne*X,h[3*v+2]=ae*X}let u=new Int32Array(r),d=new Float64Array(r*3),m=1;while(m<r*2)m<<=1;let x=m-1,_=new Int32Array(m),p=0;for(let v=0;v<r;v++){let M=3*v,f=Math.trunc(a[M+0]*l),y=Math.trunc(a[M+1]*l),A=Math.trunc(a[M+2]*l),I=(Math.imul(f,73856093)^Math.imul(y,19349663)^Math.imul(A,83492791))&x;while(!0){let P=_[I];if(P===0){let C=3*p;d[C+0]=f,d[C+1]=y,d[C+2]=A,_[I]=p+1,u[v]=p++;break}let L=3*(P-1);if(d[L+0]===f&&d[L+1]===y&&d[L+2]===A){u[v]=P-1;break}I=I+1&x}}let g=new Int32Array(p+1);for(let v=0;v<r;v++)g[u[v]+1]++;for(let v=0;v<p;v++)g[v+1]+=g[v];let T=new Int32Array(r),E=g.slice(0,p);for(let v=0;v<c;v++){let M=3*v;T[E[u[M+0]]++]=v,T[E[u[M+1]]++]=v,T[E[u[M+2]]++]=v}let w=new Float32Array(r*3);for(let v=0;v<c;v++){let M=3*v,f=h[M+0],y=h[M+1],A=h[M+2];for(let I=0;I<3;I++){let P=M+I,L=u[P],C=0,U=0,V=0;for(let F=g[L],ee=g[L+1];F<ee;F++){let q=3*T[F],j=h[q+0],fe=h[q+1],ue=h[q+2];if(f*j+y*fe+A*ue>o)C+=j,U+=fe,V+=ue}let J=1/(Math.sqrt(C*C+U*U+V*V)||1);w[3*P+0]=C*J,w[3*P+1]=U*J,w[3*P+2]=V*J}}return i.setAttribute("normal",new Rt(w,3,!1)),i}function xd(e,t,n=new Map){let i=e.isInterleavedBufferAttribute,s=i?e.data:e,r=i?s.stride:e.itemSize,a=i?n.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];if(a=i?new s.constructor(l,r,s.meshPerAttribute):new e.constructor(l,e.itemSize,e.normalized,e.meshPerAttribute),a.setUsage(s.usage),i)n.set(s,a)}let o=i?new e.constructor(a,e.itemSize,e.offset,e.normalized):a;if(o.name=e.name,!i)o.gpuType=e.gpuType;return o}var mc=1.485,gc=-1.314,Vx=0.384,Xx=0.925,Cr=0.43,dn=0.13,Md=[{zr:-2.32,zf:2.42,soft:0.16,round:0.1,bowF:0.27,bowR:0.1,lean:0.1,tuck:0.52,top:[[-2.32,0.93],[-1.5,0.95],[0.9,0.9],[1.7,0.82],[2.2,0.7],[2.42,0.58]],wide:[[-2.32,1],[-1.3,1.07],[0,1.03],[1.4,1.07],[2,1.05],[2.42,0.93]],roof:[[-1.95,0.93],[-0.85,1.26],[-0.4,1.3],[0,1.29],[0.22,1.25],[1.12,0.86]],cab:[[-1.95,0.8],[-0.6,0.9],[0.4,0.9],[1.12,0.84]],front:[0.2,1],rear:[-1.72,-0.86],side:[[-0.3,0.72],[-1.15,-0.4]],rim:[0.05,0.05,0.055],lamps:"schlitz",tail:[[0.66,0.72,0.2]],spoiler:0.17},{zr:-2.36,zf:2.4,soft:0.04,round:0.045,bowF:0.06,bowR:0.03,lean:-0.02,tuck:0.34,top:[[-2.36,0.92],[-1.3,0.95],[1,0.93],[2.3,0.85],[2.4,0.82]],wide:[[-2.36,1.02],[-1.3,1.05],[0,1.03],[1.4,1.05],[2.4,1.01]],roof:[[-1.32,0.93],[-0.86,1.32],[-0.5,1.35],[0.1,1.34],[0.28,1.31],[0.98,0.9]],cab:[[-1.32,0.86],[0,0.91],[0.98,0.88]],front:[0.3,0.92],rear:[-1.25,-0.9],side:[[-0.28,0.66],[-0.92,-0.38]],rim:[0.78,0.78,0.76],lamps:"vier",tail:[[0.72,0.72,0.24]],spoiler:0.13},{zr:-2.36,zf:2.58,soft:0.1,round:0.07,bowF:0.2,bowR:0.05,lean:0.02,tuck:0.44,top:[[-2.36,0.88],[-1.3,0.95],[0.9,0.9],[1.75,0.8],[2.3,0.52],[2.58,0.37]],wide:[[-2.36,1],[-1.3,1.07],[0,1.02],[1.4,1.06],[2,0.99],[2.58,0.74]],roof:[[-1.75,0.93],[-0.75,1.26],[-0.35,1.3],[0.1,1.29],[0.28,1.25],[1.02,0.87]],cab:[[-1.75,0.78],[-0.4,0.9],[1.02,0.86]],front:[0.28,0.94],rear:[-1.6,-0.8],side:[[-0.3,0.68],[-0.95,-0.42]],rim:[0.72,0.56,0.2],lamps:"klappe",tail:[[0.5,0.6,0.34]],spoiler:0,wing:!0},{zr:-2.4,zf:2.38,soft:0.07,round:0.07,bowF:0.13,bowR:0.02,lean:0.03,tuck:0.34,top:[[-2.4,1.02],[0.6,1.03],[1,1],[2.1,0.93],[2.38,0.8]],wide:[[-2.4,1.02],[-1.3,1.06],[0,1.03],[1.4,1.07],[2.38,0.98]],roof:[[-0.64,1.02],[-0.54,1.46],[-0.3,1.51],[0.1,1.5],[0.32,1.46],[1.06,0.96]],cab:[[-0.64,0.9],[0.2,0.92],[1.06,0.89]],front:[0.34,0.98],rear:null,side:[[-0.42,0.72]],rim:[0.05,0.05,0.055],lamps:"block",tail:[[0.93,0.72,0.06]],spoiler:0.15,bed:[-2.25,-0.72]}],Si=(e,t,n)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)},Sd=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[i,s]=[e[n-1],e[n]];return i[1]+(s[1]-i[1])*(t-i[0])/(s[0]-i[0])}return e[e.length-1][1]},Ga=(e,t,n)=>{let i=0;for(let s=-3;s<=3;s++)i+=Sd(e,t+s/3*n);return i/7};function wd(e){let t=e.roof[0][0],n=e.roof[e.roof.length-1][0],i=(o)=>Ga(e.top,o,e.soft),s=(o)=>Ga(e.wide,o,0.15),r=(o)=>Math.max(i(o),Math.min(Ga(e.roof,o,e.soft*0.8),Sd(e.roof,o)+0.05)),a=(o)=>Ga(e.cab,o,0.1);return{cab0:t,cab1:n,top:i,wide:s,roof:r,cab:a,bend:(o,l,c)=>c-Si(e.zf-0.7,e.zf,c)*(e.bowF*o*o+e.lean*((l-0.3)/0.5)**2)+Si(e.zr+0.5,e.zr,c)*e.bowR*o*o,bendCab:(o,l)=>l-0.14*o*o*Si(0,n,l)+0.08*o*o*Si(t+0.8,t,l),cabAt:(o,l)=>a(o)-e.tuck*(l-i(o))}}var ki={col:[1,1,1],rough:0.3,metal:0,kind:1},xn={col:[0.09,0.09,0.1],rough:0.7,metal:0,kind:0},Xa={col:[0.04,0.04,0.045],rough:0.95,metal:0,kind:0,ao:0.35},qx={col:[0.45,0.02,0.02],rough:0.25,metal:0,kind:4};class vc{pos=[];col=[];mat=[];tri(e,t,n,i){for(let s of[e,t,n])this.pos.push(...s),this.col.push(...i.col,i.ao??1),this.mat.push(i.rough,i.metal,i.kind*40/255,0)}quad(e,t,n,i,s){this.tri(e,t,n,s),this.tri(e,n,i,s)}both(e,t,n=!1){let i=(s)=>[-s[0],s[1],s[2]];for(let s=0;s+1<e.length;s++)for(let r=0;r+1<e[s].length;r++){let a=e[s][r],o=e[s+1][r],l=e[s+1][r+1],c=e[s][r+1];if(!n)this.quad(a,c,l,o,t),this.quad(i(a),i(o),i(l),i(c),t);else this.quad(a,o,l,c,t),this.quad(i(a),i(c),i(l),i(o),t)}}box(e,t,n,i=0){let s=Math.cos(i),r=Math.sin(i),a=(o,l,c)=>[e[0]+o*t[0],e[1]+l*t[1]*s-c*t[2]*r,e[2]+l*t[1]*r+c*t[2]*s];for(let[o,l,c,h]of[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]])this.quad(a(...o),a(...l),a(...c),a(...h),n)}done(e){let t=new Nt;t.setAttribute("position",new St(this.pos,3)),t.setAttribute("aCol",new St(this.col,4)),t.setAttribute("aMat",new St(this.mat,4));let n=_d(yd(t,e),0.0001);return t.dispose(),n.computeBoundingSphere(),n}}function $x(e,t){let n=wd(e),i=new vc,s=[0.06,0.13,0.3][t],r=[4,3,1][t],a=[6,4,2][t],o=new Set;for(let E=e.zr;E<e.zf;E+=s)o.add(E);o.add(e.zf);for(let E of[mc,gc])for(let w=0,v=[14,8,4][t];w<=v;w++)o.add(E+Cr*Math.cos(w/v*Math.PI));for(let E of[mc,gc])for(let w of[-1,1])o.add(E+w*(Cr+0.001));let l=[...o].filter((E)=>E>=e.zr&&E<=e.zf).sort((E,w)=>E-w),c=[],h=[],u=[],d=[],m=(E)=>{let w=n.top(E),v=n.wide(E),M=e.round,f=Math.min(Math.abs(E-mc),Math.abs(E-gc)),y=f<Cr?Vx+Math.sqrt(Cr*Cr-f*f)-0.005:dn+0.13*Si(-1.76,-2,E),A=(C)=>v-0.045*Si(0.62,1,(C-dn)/(w-dn))-0.04*Si(0.45,0,(C-dn)/(w-dn))+0.03*Si(0.62,0.42,f)*Si(0.95,0.6,C),I=[],P=[],L=A(w-M);for(let C=0,U=[6,4,2][t];C<=U;C++){let V=Math.min(y,w-M)+(w-M-Math.min(y,w-M))*(C/U);I.push([A(V),V,0])}for(let C=1;C<=r;C++){let U=C/r*Math.PI/2;I.push([L-M+M*Math.cos(U),w-M+M*Math.sin(U),0])}for(let C=1;C<=a;C++){let U=1-C/a;P.push([(L-M)*U,w+0.022*(1-U*U),0])}for(let C of[...I,...P])C[2]=n.bend(C[0],C[1],E);return{edge:I,deck:P}};for(let E of l){let{edge:w,deck:v}=m(E),M=w[0],y=n.bend(0.5,dn,E);c.push([...w,...v]),h.push([[0.5,M[1],n.bend(0.5,M[1],E)],M]),u.push([[0.5,dn,y],[0.5,M[1],n.bend(0.5,M[1],E)]]),d.push([[0,dn,n.bend(0,dn,E)],[0.5,dn,y]])}if(e.bed&&t<2){let[E,w]=e.bed,v=[6,4][t]+r,M=c.map((I)=>I.slice(0,v+1));i.both(M,ki);let f=1.02;for(let[I,P]of[[-9,E],[w,9]]){let L=c.filter((C,U)=>l[U]>=I-s*0.99&&l[U]<=P+s*0.99).map((C)=>C.slice(v));if(L.length>1)i.both(L,ki)}let y=0.86,A=0.84;i.both([E,w].map((I)=>[[y,A,I],[0,A,I]]),xn),i.both([E,w].map((I)=>[[y+0.12,f-0.003,I],[y,f-0.003,I]]),ki),i.quad([y,A,E],[y,A,w],[y,f,w],[y,f,E],xn),i.quad([-y,A,w],[-y,A,E],[-y,f,E],[-y,f,w],xn),i.quad([-y,A,E],[y,A,E],[y,f,E],[-y,f,E],xn),i.quad([y,A,w],[-y,A,w],[-y,f,w],[y,f,w],xn)}else i.both(c,ki);i.both(h,Xa),i.both(u,Xa),i.both(d,Xa);for(let[E,w]of[[e.zf,!1],[e.zr,!0]]){let{edge:v}=m(E),M=n.top(E),f=v[0][1];i.both(v.map(([y,A])=>Array.from({length:a+1},(I,P)=>{let L=1-P/a,C=A+0.022*(1-L*L)*Math.max(0,(A-f)/(M-f));return[y*L,C,n.bend(y*L,C,E)]})),ki,!w)}let x=[30,15,7][t],_=0.07,p=[];for(let E=0;E<=x;E++){let w=n.cab0+(n.cab1-n.cab0)*E/x,v=Math.max(n.roof(w),n.top(w)+0.004),M=n.top(w)-0.03,f=Math.min(_,(v-M)*0.45),y=n.cabAt(w,v-f),A=[];for(let I=0;I<=3;I++){let P=M+(v-f-M)*(I/3);A.push([n.cabAt(w,P)+0.015*Math.sin(I/3*Math.PI),P,0])}for(let I=1;I<=r;I++){let P=I/r*Math.PI/2;A.push([y-f+f*Math.cos(P),v-f+f*Math.sin(P),0])}for(let I=1;I<=a;I++){let P=1-I/a;A.push([(y-f)*P,v+0.03*(1-P*P),0])}for(let I of A)I[2]=n.bendCab(I[0],w);p.push(A)}i.both(p,ki);let g=n.top(e.zr),T=n.wide(e.zr);if(!e.wing){let E=(M,f)=>Array.from({length:7},(y,A)=>{let I=(1-A/6)*(n.wide(e.zf)+0.02);return[I,M,n.bend(I,dn,e.zf)+f]}),w=dn-0.02,v=dn-0.045;i.both([E(w,-0.3),E(w,0.055)],xn),i.both([E(v,0.055),E(w,0.055)],xn,!0),i.both([E(v,0.055),E(v,-0.3)],xn);for(let M of[-1,1])i.box([M*0.99,dn-0.02,0.09],[0.03,0.04,0.95],xn)}if(e.spoiler){if(i.box([0,g+e.spoiler*0.48,e.zr+0.1],[T*0.86,e.spoiler*0.56,0.006],xn,-0.35),t<2)for(let E of[-0.6,-0.2,0.2,0.6])i.box([E,g+e.spoiler*0.3,e.zr+0.17],[0.006,e.spoiler*0.34,0.05],xn)}if(e.wing){i.box([0,1.6,e.zr+0.22],[0.9,0.018,0.17],ki,0.1);for(let E of[-1,1]){let w=E*0.9;i.box([w,1.24,e.zr+0.24],[0.022,0.38,0.14],ki,0.12)}}if(t<2){for(let[E,w,v]of e.tail)for(let M of[-1,1])i.box([M*w,E,n.bend(w,E,e.zr)-0.004-0.004*v],[v,v<0.1?0.13:0.055,0.014],qx);for(let E of[-0.42,0.42]){let w=e.roof[2][0]-0.1,v=e.roof[3][0]+0.05;i.box([E,n.roof((w+v)/2)+0.022,(w+v)/2],[0.007,0.014,(v-w)/2],xn)}for(let E of[-1,1])i.box([E*1,dn+0.03,-0.35-E*0.05],[0.05,0.035,0.07],{col:[0.5,0.47,0.43],rough:0.3,metal:1,kind:0});for(let E of[-1,1])i.box([E*(n.cabAt(0.75,n.top(0.75)+0.1)+0.09),n.top(0.75)+0.1,0.7],[0.07,0.045,0.035],xn);for(let E of[-0.35,0.35])i.box([E,dn+0.1,e.zr+0.2],[0.012,0.05,0.2],xn)}return i.done(0.62)}function Yx(e,t){let n=new vc,i=t?20:40,s=(u,d,m)=>[d,u*Math.cos(m),u*Math.sin(m)],r={col:[0.13,0.13,0.135],rough:0.85,metal:0,kind:0},a={col:e.rim.map((u)=>u**0.45454545454545453),rough:0.28,metal:0.7,kind:0},o=(u,d)=>{for(let m=0;m<i;m++)for(let x=0;x+1<u.length;x++){let _=m/i*6.28319,p=(m+1)/i*6.28319;n.quad(s(u[x][0],u[x][1],_),s(u[x][0],u[x][1],p),s(u[x+1][0],u[x+1][1],p),s(u[x+1][0],u[x+1][1],_),d)}};o([[0.2,-0.13],[0.34,-0.14],[0.376,-0.115],[0.38,0],[0.376,0.115],[0.35,0.138],[0.27,0.142],[0.245,0.13]].reverse(),r),o([[0.05,0.085],[0.12,0.095],[0.19,0.07],[0.222,0.075],[0.23,0.128],[0.248,0.133]].reverse(),a),o([[0,0.12],[0.045,0.118],[0.052,0.085]].reverse(),xn);let l=(u,d,m,x,_)=>{let p=s(u,d,m),g=t?6:10;for(let T=0;T<g;T++){let E=T/g*6.28319,w=(T+1)/g*6.28319,v=(M)=>[d,p[1]+x*Math.cos(M),p[2]+x*Math.sin(M)];n.tri(p,v(E),v(w),_)}};for(let u=0;u<10;u++)l(0.16,0.1,u/10*6.28319,0.03,Xa);for(let u=0;u<5;u++)l(0.078,0.108,u/5*6.28319,0.011,{col:[0.95,0.75,0.1],rough:0.5,metal:0,kind:0});let c={col:[0.93,0.72,0.08],rough:0.7,metal:0,kind:0},h=[1,0,1,1,0,1,1,1,0,1,0,1,1,0,1,1];for(let u of[0,Math.PI])h.forEach((d,m)=>{let x=u+(m-8)*0.085,_=x+(d?0.06:0.03);n.quad(s(0.288,0.1435,x),s(0.332,0.1435,x),s(0.332,0.1435,_),s(0.288,0.1435,_),c)});return n.done(0.7)}var bd=new Map;function Ed(e,t){let n=bd.get(e);if(n)return n;let i=Md[e],s={};for(let a of[0,1,2])s[`body${a}`]=$x(i,a);for(let a of[0,1])s[`wheel${a}`]=Yx(i,a),s[`glass${a}`]=t.geo[`glass${a}`];let r=Object.fromEntries(Object.entries(t.wheels).map(([a,o])=>[a,[Math.sign(o[0])*Xx,o[1],o[2]]]));return bd.set(e,n={geo:s,wheels:r,blob:t.blob}),n}var Vn=2048,xc=-2.6,Ir=5.2,Wa=1.6,hs=1.5,zi=1.15,Td=`uniform sampler2D uSkin;
vec4 livery(vec3 p, vec3 n){
  float a = (p.z + 2.6) / 5.2, h = clamp((1.6 - p.y) / 1.5, .004, .996); vec2 top = vec2(a, (920. + 700. * clamp((1.15 - p.x) / 2.3, .004, .996)) / 2048.), sl = vec2(1. - a, h * 460. / 2048.), sr = vec2(a, (460. + h * 460.) / 2048.);
  float w = clamp((p.x + 1.15) / 2.3, .004, .996), e = (1620. + h * 428.) / 2048.; vec2 fr = vec2(w * .5, e), re = vec2(1. - w * .5, e);
  vec2 uv = top, dx = dFdx(top), dy = dFdy(top);
  if (n.y < .62) { bool end = abs(n.z) > abs(n.x); if (end && n.z > 0.) { uv = fr; dx = dFdx(fr); dy = dFdy(fr); } else if (end) { uv = re; dx = dFdx(re); dy = dFdy(re); } else if (n.x > 0.) { uv = sl; dx = dFdx(sl); dy = dFdy(sl); } else { uv = sr; dx = dFdx(sr); dy = dFdy(sr); } }
  return textureGrad(uSkin, uv, dx, dy);
}`,Zx=[["ASPHALTFIEBER",61],["NORDÖL",35],["Kolbenrad",82],["Zündwerk",74],["TAKTIL",93],["Hagebutt",28],["Brummel & Co",57],["VELANTO",16]],Jx="'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif",Va="#06080b";function Ad(e,t,n,i){let s=Md[e],r=wd(s),a=document.createElement("canvas");a.width=a.height=i;let o=a.getContext("2d"),[l,c]=Zx[t%8];o.scale(i/Vn,i/Vn),o.fillStyle=n.a,o.fillRect(0,0,Vn,Vn),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let h=(Y)=>{let re=parseInt(Y.slice(1),16);return(re>>16)*0.3+(re>>8&255)*0.59+(re&255)*0.11>110},u=h(n.a)?"#141416":"#f6f3ea",d=h(n.a)?"#f6f3ea":"#0d0d0f",m=(Y,re)=>[(1-(Y-xc)/Ir)*Vn,(Wa-re)/hs*460],x=(Y,re)=>[(Y-xc)/Ir*Vn,460+(Wa-re)/hs*460],_=(Y,re)=>[(Y-xc)/Ir*Vn,920+(zi-re)/(2*zi)*700],p=(Y,re)=>[(Y+zi)/(2*zi)*1024,1620+(Wa-re)/hs*428],g=(Y,re)=>[Vn-(Y+zi)/(2*zi)*1024,1620+(Wa-re)/hs*428],T=(Y,re,xe)=>{o.fillStyle=xe,o.beginPath(),re.forEach((Fe)=>o.lineTo(...Y(...Fe))),o.closePath(),o.fill()},E=(Y,re,xe=3,Fe="rgba(0,0,0,.55)")=>{o.strokeStyle=Fe,o.lineWidth=xe,o.beginPath(),re.forEach((De)=>o.lineTo(...Y(...De))),o.stroke()},w=(Y,re,xe,Fe=0,De=Vn)=>{o.save(),o.beginPath(),o.rect(Fe,Y,De,re),o.clip(),xe(),o.restore()},v=(Y,re,xe,Fe,De,Ke,rt=0,pt=Vn/Ir,nt=460/hs,dt=0.09)=>{o.save(),o.translate(...re),o.rotate(rt),o.scale(pt/100,nt/100),o.font=`italic 900 ${xe*138}px ${Jx}`;let bt=Math.min(Fe*100,o.measureText(Y).width);if(o.lineWidth=xe*100*dt*2,o.strokeStyle=Ke,dt)o.strokeText(Y,0,xe*5,bt);o.fillStyle=De,o.fillText(Y,0,xe*5,bt),o.restore()},M=[m,x],f=Vn/Ir,y=700/(2*zi),A=1024/(2*zi),I=428/hs;M.forEach((Y,re)=>w(re*460,460,()=>{if(n.kind===0)T(Y,[[2.6,0],[2.6,0.5],[1,0.34],[-0.9,0.3],[-2.6,0.62],[-2.6,0]],n.b),T(Y,[[2.6,0.5],[2.6,0.57],[1,0.4],[-0.9,0.37],[-2.6,0.72],[-2.6,0.62],[-0.9,0.3],[1,0.34]],n.deco);else if(n.kind===1)T(Y,[[-0.55,0],[-1.05,1.7],[-2.6,1.7],[-2.6,0]],n.deco),T(Y,[[-0.55,0],[-0.4,0],[-0.9,1.7],[-1.05,1.7]],n.b),T(Y,[[2.6,0],[2.6,0.27],[-2.6,0.27],[-2.6,0]],n.b),T(Y,[[-0.3,0],[-0.24,0],[-0.74,1.7],[-0.8,1.7]],n.deco);else{for(let xe=0;xe<9;xe++)for(let Fe=0;Fe<10;Fe++)if((xe+Fe)%2===0&&xe<7+Fe%3)T(Y,[[-2.6+xe*0.17,Fe*0.15],[-2.43+xe*0.17,Fe*0.15],[-2.43+xe*0.17,Fe*0.15+0.15],[-2.6+xe*0.17,Fe*0.15+0.15]],n.deco);T(Y,[[2.6,0],[2.6,0.27],[-2.6,0.27],[-2.6,0]],n.b)}})),w(920,700,()=>{if(n.kind===0)for(let Y of[-1,1])T(_,[[-2.6,Y*0.56],[2.6,Y*0.4],[2.6,Y*0.52],[-2.6,Y*0.72]],n.deco);else if(n.kind===1)T(_,[[-0.95,-1.2],[-0.95,1.2],[-2.6,1.2],[-2.6,-1.2]],n.deco),T(_,[[-0.95,-1.2],[-0.95,1.2],[-0.8,1.2],[-0.8,-1.2]],n.b),T(_,[[2.6,-1.2],[1.75,-1.2],[2.1,0],[1.75,1.2],[2.6,1.2]],n.deco);else for(let Y=0;Y<9;Y++)for(let re=0;re<14;re++)if((Y+re)%2===0&&Y<7+re%3)T(_,[[-2.6+Y*0.17,-1.19+re*0.17],[-2.43+Y*0.17,-1.19+re*0.17],[-2.43+Y*0.17,-1.02+re*0.17],[-2.6+Y*0.17,-1.02+re*0.17]],n.deco)}),T(g,[[-1.2,0],[1.2,0],[1.2,1.7],[-1.2,1.7]],n.a);let P=h(n.kind===1?n.deco:n.a)?"#141416":"#f6f3ea",L=P==="#141416"?"#f6f3ea":"#0d0d0f";T(g,[[-1.2,0],[1.2,0],[1.2,0.36],[-1.2,0.36]],"#101113"),T(g,[[-1.2,0.36],[1.2,0.36],[1.2,0.4],[-1.2,0.4]],n.deco);let C=(Y)=>{let re=M[Y];s.side.forEach(([xe,Fe],De)=>{let Ke=[],rt=[];for(let nt=xe;nt<=Fe+0.000001;nt+=(Fe-xe)/16){let dt=r.top(nt)+0.045,bt=Math.max(dt,r.roof(nt+(nt>0?0.1:nt<-0.6?-0.1:0))-0.085);Ke.push([nt,dt]),rt.unshift([nt,bt])}if(T(re,[...Ke,...rt],Va),De===0&&Y===0){o.save(),o.beginPath(),[...Ke,...rt].forEach((nt)=>o.lineTo(...re(...nt))),o.clip();for(let nt=xe;nt<Fe-0.25;nt+=0.075)E(re,[[nt,0.8],[nt,1.6]],9,"#55585c");for(let nt=0.9;nt<1.6;nt+=0.075)E(re,[[xe,nt],[Fe-0.28,nt]],7,"#4a4d51");o.restore()}E(re,[...Ke,...rt,Ke[0]],5,"#0c0d0f")})};M.forEach((Y,re)=>C(re));let U=(Y,re)=>{let xe=[],Fe=[];for(let Ke=0;Ke<=12;Ke++){let rt=Y+(re-Y)*Ke/12,pt=r.cabAt(rt,r.roof(rt))-0.1;xe.push([r.bendCab(pt,rt),pt]),Fe.unshift([r.bendCab(pt,rt),-pt])}let De=(Ke,rt)=>{let pt=r.cabAt(Ke,r.roof(Ke))-0.1;return Array.from({length:9},(nt,dt)=>{let bt=rt*pt*(1-dt/4);return[r.bendCab(bt,Ke),bt]})};return[...xe,...De(re,1),...Fe,...De(Y,-1)]};T(_,U(...s.front),Va);{let Y=s.front[0]+0.1,re=r.cabAt(Y,r.roof(Y))-0.12;T(_,[[Y-0.07,-re],[Y-0.07,re],[Y+0.055,re],[Y+0.055,-re]],n.deco),v("ASPHALTFIEBER CUP",_(Y-0.005,0),0.085,1,h(n.deco)?"#141416":"#fff",n.deco,-Math.PI/2,y,f,0)}if(s.rear){T(_,U(...s.rear),Va);for(let Y of[-0.22,0.22])E(_,[[s.rear[0],Y],[s.rear[1],Y]],9,"#2c2f33")}let V=r.cab0+0.12,J=(Y)=>r.cabAt(V,Y)-0.1;T(g,s.rear?[]:[[-J(1.1),1.1],[J(1.1),1.1],[J(1.4),1.4],[-J(1.4),1.4]],Va);let F=r.cab1+0.06,ee=Math.min(s.zf-0.28,2.1);E(_,[[F,0.8],[ee,0.72],[ee+0.05,0],[ee,-0.72],[F,-0.8]],4);for(let Y of[-0.5,0,0.5]){let[re,xe]=_(ee-0.05,Y);o.fillStyle="#c9ccd0",o.beginPath(),o.ellipse(re,xe,9,7,0,0,7),o.fill()}if(!s.bed)E(_,[[s.zr+0.06,0.78],[r.cab0-0.03,0.74],[r.cab0-0.03,-0.74],[s.zr+0.06,-0.78]],4);if(!s.bed)for(let Y of[-1,1]){let re=Y*0.3;E(_,[[-0.62,re-0.16],[-0.42,re-0.16],[-0.42,re+0.16],[-0.62,re+0.16],[-0.62,re-0.16]],3)}for(let Y of M)E(Y,[[1.03,0.2],[0.98,0.84]],3),E(Y,[[-1,0.86],[-2.05,0.8],[-2.1,0.2]],3),E(Y,[[1.95,0.2],[1.98,0.75]],3);if(M.forEach((Y)=>{v(String(c),Y(0.6,0.57),0.5,0.72,u,d,0),v(l,Y(-0.3,0.58),0.25,0.98,u,d,0),["#e9b30b","#0c3f8f","#f4f2ec","#c2170c","#0f6b45","#f4f2ec"].forEach((re,xe)=>{let Fe=0.93-xe%3*0.17,De=0.26-Math.floor(xe/3)*0.075;T(Y,[[Fe,De],[Fe-0.14,De],[Fe-0.14,De+0.055],[Fe,De+0.055]],re),v(["KR","NORD","TAKTIL","VEL","ZW","HB"][xe],Y(Fe-0.07,De+0.027),0.045,0.12,h(re)?"#111":"#fff",re,0,f,460/hs,0)})}),v(l,_((F+ee)/2-0.02,0),s.wing?0.3:0.36,1.3,u,d,-Math.PI/2,y,f),v(String(c),_(-0.18,0),0.5,0.75,u,d,Math.PI/2,y,f),!s.bed){let Y=(s.zr+0.18+r.cab0)/2,re=r.cab0-s.zr-0.3;v(l,_(Y,0),Math.min(0.26,Math.max(0.13,re*0.6)),1.2,P,L,Math.PI/2,y,f)}let[q,j,fe]=s.tail[0],ue=fe<0.1?0.13:0.055,ne=j-fe-0.1;for(let Y of[-1,1]){let re=Y*j;T(g,[[re-fe-0.03,q-ue-0.03],[re+fe+0.03,q-ue-0.03],[re+fe+0.03,q+ue+0.03],[re-fe-0.03,q+ue+0.03]],"#0b0c0e")}let ae=Math.min(0.53,q-ue-0.07);E(g,[[-1.1,ae],[1.1,ae]],5),E(g,[[-0.86,r.top(s.zr)-0.05],[0.86,r.top(s.zr)-0.05]],4);for(let Y=0.28;Y<0.36;Y+=0.025)E(g,[[-0.5,Y],[0.5,Y]],3,"#33363b");for(let Y of[-1,1])T(g,[[Y*0.78,0.285],[Y*0.92,0.285],[Y*0.92,0.33],[Y*0.78,0.33]],"#c9301c");let X=s.wing?0.74:s.bed?0.74:q;v(l,g(s.wing?0.12:0,X),s.bed?0.24:0.19,s.wing?1.1:ne*2,u,d,0,A,I,0.06),v(String(c),g(s.wing?-0.72:-0.76,s.wing?0.74:s.bed?0.68:ae-0.065),s.wing?0.19:0.12,0.3,u,d,0,A,I,0.08);let me=(Y,re)=>{for(let xe of[-1,1])T(p,Y.map(([Fe,De])=>[Fe*xe,De]),re)},de=(Y,re,xe,Fe)=>{T(p,[[-Y,re],[Y,re],[Y*0.94,xe],[-Y*0.94,xe]],"#0b0c0e");for(let De=1;De<Fe;De++){let Ke=re+(xe-re)*De/Fe;E(p,[[-Y,Ke],[Y,Ke]],3,"#3a3d42")}};if(T(p,[[-1.2,0],[1.2,0],[1.2,0.2],[-1.2,0.2]],"#101113"),s.lamps==="schlitz")de(0.56,0.2,0.36,4),me([[0.42,0.5],[0.95,0.56],[0.95,0.47],[0.6,0.42]],"#0c0d10"),me([[0.5,0.495],[0.9,0.54],[0.9,0.49],[0.62,0.45]],"#e9f0f6"),v(l,p(0,0.43),0.1,0.6,u,d,0,A,I,0.05);if(s.lamps==="vier"){de(0.5,0.52,0.74,7);for(let Y of[0.53,0.75])me([[Y,0.53],[Y+0.2,0.53],[Y+0.2,0.73],[Y,0.73]],"#b9bcc0"),me([[Y+0.02,0.55],[Y+0.18,0.55],[Y+0.18,0.71],[Y+0.02,0.71]],"#f1ecd8");de(0.62,0.2,0.3,3),v(l,p(0,0.41),0.12,1,u,d,0,A,I,0.05)}if(s.lamps==="klappe"){de(0.4,0.17,0.27,3);for(let Y of[-1,1])E(_,[[1.86,Y*0.42],[2.12,Y*0.42],[2.12,Y*0.72],[1.86,Y*0.74],[1.86,Y*0.42]],4)}if(s.lamps==="block")de(0.56,0.42,0.7,4),me([[0.62,0.48],[0.92,0.5],[0.92,0.72],[0.62,0.7]],"#0c0d10"),me([[0.65,0.52],[0.89,0.54],[0.89,0.69],[0.65,0.67]],"#e9f0f6"),de(0.7,0.2,0.3,3),v("PACKESEL",p(0,0.56),0.13,0.9,"#f6f3ea","#0b0c0e",0,A,I,0);let pe=new Gn(a);return pe.flipY=!1,pe.colorSpace=ni,pe.anisotropy=8,pe.wrapS=pe.wrapT=zs,pe}var yn=[{name:"Glutrot",a:"#b3160c",b:"#101012",deco:"#f2efe8",kind:0},{name:"Kobalt",a:"#0b3f9e",b:"#0e1013",deco:"#e8eef6",kind:1},{name:"Safran",a:"#e3a008",b:"#121212",deco:"#141414",kind:2},{name:"Smaragd",a:"#0b6b3a",b:"#0f1210",deco:"#e9c75a",kind:0},{name:"Violett",a:"#4b1f8f",b:"#111014",deco:"#cfd3da",kind:1},{name:"Magenta",a:"#c22a78",b:"#131114",deco:"#f5e9ef",kind:2},{name:"Petrol",a:"#0a7f80",b:"#0e1213",deco:"#ff7a2a",kind:0},{name:"Perlweiß",a:"#d9d6cd",b:"#141518",deco:"#c01f14",kind:1}];async function Cd(){let e=await(await fetch("assets/car.bin")).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=4+t,i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={};for(let[o,l]of Object.entries(i.meshes)){let c=new Nt,h=new Int16Array(e,n+l.pos,l.n*4),u=new Float32Array(l.n*3);for(let d=0;d<l.n;d++)for(let m=0;m<3;m++)u[d*3+m]=h[d*4+m]/32767*l.scale;c.setAttribute("position",new Rt(u,3)),c.setAttribute("normal",new Rt(new Int8Array(e,n+l.nor,l.n*4),4,!0)),c.setAttribute("aCol",new Rt(new Uint8Array(e,n+l.col,l.n*4),4,!0)),c.setAttribute("aMat",new Rt(new Uint8Array(e,n+l.mat,l.n*4),4,!0)),c.setIndex(new Rt(l.n>65535?new Uint32Array(e,n+l.idx,l.i):new Uint16Array(e,n+l.idx,l.i),1)),c.computeBoundingSphere(),s[o]=c}let r=document.createElement("canvas");r.width=64,r.height=128;let a=r.getContext("2d");if(a.filter="blur(5px)",a.fillStyle="#000",a.beginPath(),a.roundRect(12,13,40,102,9),a.fill(),a.fill(),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,64,128);for(let o=0;o<12;o++)a.fillStyle="rgba(0,0,0,.14)",a.beginPath(),a.roundRect(5+o,5+o,54-2*o,118-2*o,12),a.fill()}return{geo:s,wheels:i.wheels,blob:new Gn(r)}}function Kx(e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#f4f2ec",n.beginPath(),n.arc(64,64,60,0,7),n.fill(),n.fillStyle="#111",n.font="italic 900 78px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(e),61,69);let i=new Gn(t);return i.anisotropy=8,i}function jx(e){let t=document.createElement("canvas");t.width=512,t.height=120;let n=t.getContext("2d");n.fillStyle="#dedcd4",n.beginPath(),n.roundRect(0,0,512,120,14),n.fill(),n.strokeStyle="#17181a",n.lineWidth=5,n.beginPath(),n.roundRect(7,7,498,106,10),n.stroke(),n.fillStyle="#14459c",n.beginPath(),n.roundRect(10,10,46,100,[8,0,0,8]),n.fill(),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e8e6de",n.font="700 34px system-ui, sans-serif",n.fillText("A",33,84),n.font="600 88px 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif",n.fillStyle="rgba(0,0,0,.3)",n.fillText(`AF · R ${e}${(e*37+11)%90+10}`,286,67),n.fillStyle="#141518",n.fillText(`AF · R ${e}${(e*37+11)%90+10}`,284,64);let i=new Gn(t);return i.colorSpace=ni,i.anisotropy=8,i}var _c=null;function Qx(){if(_c)return _c;let e=(s,r,a,o)=>s.translate(r,a,o),t=[],n=[];for(let s of[-1,1])for(let r of[0.44,0.6]){let a=new Er([[0.047,0.16],[0.047,0.01],[0.051,0],[0.057,0],[0.06,0.012],[0.06,0.16]].map(([l,c])=>new We(l,c)),28);a.rotateX(Math.PI/2),t.push(e(a,s*r,0.3,-1.985));let o=new wr(0.048,20);o.rotateY(Math.PI),n.push(e(o,s*r,0.3,-1.93))}for(let s=-3;s<=3;s++)n.push(e(new Wn(0.014,0.13,0.3),s*0.095,0.16,-1.83));n.push(e(new Wn(1.5,0.012,0.3),0,0.225,-1.84),e(new Wn(0.56,0.15,0.02),0,0.555,-1.945));let i=new Dn(0.52,0.12);return i.rotateY(Math.PI),_c={pipes:pc(t),dark:pc(n.map((s)=>s.index?s.toNonIndexed():s)),plate:e(i,0,0.555,-1.957),rain:e(new Wn(0.16,0.045,0.02),0,0.33,-1.94)}}function Rd(e,t,n,i){let s=t&&!n?new La({clearcoat:1,clearcoatRoughness:0.03}):new ss;s.onBeforeCompile=(a)=>{Object.assign(a.uniforms,e),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol, aMat; varying vec4 vCol, vMat; varying vec3 vO, vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol = aCol; vMat = aMat; vO = position; vON = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${i&&!n?Td:""}
varying vec4 vCol, vMat; varying vec3 vO, vON; uniform vec3 uA, uB, uDeco; uniform float uBrake, uBeam, uLit, uKind; uniform sampler2D uNum; uniform samplerCube uRefl; uniform float uReal;
float kindIs(float k){ return step(abs(vMat.z * 6.375 - k), .3); }`).replace("#include <color_fragment>",`
        float decal = 0.; vec3 base = pow(vCol.rgb, vec3(2.2)); float k1 = kindIs(1.), k2 = kindIs(2.), coat = k1 + k2;
        ${n?"":i?"vec4 skin = livery(vO, normalize(vON)); decal = .88; base = mix(base, skin.rgb, k1); base = mix(base, uB, k2);":`
        vec3 paint = uA; float ax = abs(vO.x), deco = 0.;
        if (uKind < .5) { float w = fwidth(ax) + .001; deco = smoothstep(.1 - w, .1 + w, ax) * smoothstep(.31 + w, .31 - w, ax) + smoothstep(.335 - w, .335 + w, ax) * smoothstep(.355 + w, .355 - w, ax); }
        else if (uKind < 1.5) deco = step(.55, ax) * step(abs(vO.y - .54 - vO.z * .055), .055 + .03 * smoothstep(-2.2, 2.2, -vO.z)) * step(.35, abs(vON.x));
        else deco = max(step(.6, vO.z - ax * .55) * step(.35, vON.y), step(.35, abs(vON.x)) * step(vO.y, .36) * step(.55, ax));
        paint = mix(paint, uDeco, deco); decal = deco;
        vec2 q = vec2(vO.z * -sign(vO.x) + .28 * sign(vO.x), vO.y - .66) / .5 + .5;
        if (abs(vON.x) > .5 && ax > .6 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 n = texture2D(uNum, q); paint = mix(paint, n.rgb * n.rgb, n.a); decal = max(decal, n.a); }
        // Fugen am Heck: Klappe und Stoßfänger
        float back = smoothstep(-1.6, -1.72, vO.z) * step(vON.z, -.35), fy = fwidth(vO.y) + .0015, fx = fwidth(ax) + .0015;
        float seam = max(smoothstep(.004 + fy, .003, abs(vO.y - .665 - .05 * ax * ax)) * step(ax, .78), max(smoothstep(.004 + fx, .003, abs(ax - .78 - .2 * (vO.y - .665))) * step(.665, vO.y), smoothstep(.0035 + fy, .003, abs(vO.y - .47)) * .7)) * back;
        paint *= 1. - .85 * seam; base = mix(base, paint, k1); base = mix(base, uB, k2);`}
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(vMat.x, .36, coat);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vMat.y, .72 * (1. - decal), coat);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = vec3(1.,.93,.8) * kindIs(3.) * (.25 + uBeam * 9.) + vec3(1.,.02,.01) * kindIs(4.) * (.12 + uBeam * .7 + uBrake * 7.);").replace("#include <aomap_fragment>",`float ao = vCol.a * mix(.55, 1., smoothstep(-.25, .5, vO.y)); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= mix(ao, 1., .35); reflectedLight.directDiffuse *= uLit * mix(.6, 1., vCol.a); reflectedLight.directSpecular *= uLit;
        #ifdef USE_CLEARCOAT
          if (uReal > .5) { // die echte Umgebung statt des festen Himmels
            vec3 rc = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix), rb = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
            clearcoatSpecularIndirect = min(textureLod(uRefl, rc, .4).rgb, vec3(10.)) * EnvironmentBRDF(geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness) * 1.25;
            reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, min(textureLod(uRefl, rb, 4.2).rgb, vec3(8.)) * EnvironmentBRDF(normal, geometryViewDir, material.specularColor, material.specularF90, material.roughness) * mix(ao, 1., .35), .75 * coat);
          }
          clearcoatSpecularIndirect *= coat * mix(ao, 1., .3); clearcoatSpecularDirect *= coat * uLit; material.clearcoat *= coat;
        #endif`)};let r=s.onBeforeCompile;return s.onBeforeCompile=(a,o)=>{r(a,o),a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a = 0.;`)},s.transparent=!1,s.customProgramCacheKey=()=>`car${t}${n}${i}`,s}class yc{light;model;color;fine;root=new cn;body=new cn;wheels=[];u;meshes=[];mats=[];lod=-1;shadow;blob;sunLocal=new H;spin=0;rain;num;sign;extra=new cn;geo;skin=null;kit;constructor(e,t,n,i,s,r,a=!1){this.light=t;this.model=n;this.color=i;this.fine=a;let o=n<bs,l=this.kit=o?Ed(n,e):e,c=yn[i%yn.length],h=(v)=>new et(v);this.num=Kx(s),this.u={uA:{value:h(c.a)},uB:{value:h(c.b)},uDeco:{value:h(c.deco)},uKind:{value:c.kind},uNum:{value:this.num},uBrake:{value:0},uBeam:{value:t.look.lights?1:0},uLit:{value:1},uRefl:{value:null},uReal:{value:0},uSkin:{value:null}},this.paint(i);let u=Rd(this.u,r,!1,o),d=Rd(this.u,r,!0,o),m=new ss({color:329482,roughness:0.04,metalness:0,transparent:!0,opacity:0.62,blending:fa,blendSrc:pa,blendDst:ma,blendSrcAlpha:fr,blendDstAlpha:fr});m.onBeforeCompile=(v)=>{Object.assign(v.uniforms,{uRefl:this.u.uRefl,uReal:this.u.uReal}),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform samplerCube uRefl; uniform float uReal;`).replace("#include <opaque_fragment>",`if (uReal > .5) { vec3 rg = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); totalSpecular = reflectedLight.directSpecular + min(textureLod(uRefl, rg, 0.).rgb, vec3(10.)) * EnvironmentBRDF(normal, geometryViewDir, vec3(.045), 1., .04); } outgoingLight = totalSpecular * 1.6 + totalDiffuse; diffuseColor.a = clamp(.5 + dot(totalSpecular, vec3(.4)), 0., 1.);
#include <opaque_fragment>`)};for(let v of[u,d,m])v.envMap=t.env,v.envMapIntensity=1,this.mats.push(v);let x=(v,M,f)=>{let y=new Ut(v,M);return this.meshes.push(y),f.add(y),y},_=x(l.geo.body1,u,this.body),p=x(l.geo.glass1,m,this.body);p.renderOrder=8,p.visible=!o,this.geo={body:_,glass:p,wheels:[]};for(let[v,M]of Object.entries(l.wheels)){let f=new cn,y=new cn;if(f.position.set(...M),M[0]<0)y.rotation.y=Math.PI;f.add(y),f.name=v,this.geo.wheels.push(x(l.geo.wheel1,d,y)),this.wheels.push(f),this.root.add(f)}let g=Qx(),T=(v)=>{let M=new ss({envMap:t.env,...v});return M.onBeforeCompile=(f)=>{f.uniforms.uLit=this.u.uLit,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <aomap_fragment>","reflectedLight.directDiffuse *= uLit; reflectedLight.directSpecular *= uLit;").replace("#include <dithering_fragment>","gl_FragColor.a = 0.;")},M.customProgramCacheKey=()=>"trim",this.mats.push(M),M};this.sign=jx(s),this.rain=T({color:3802371,roughness:0.25,emissive:16716808,emissiveIntensity:0.3});for(let[v,M]of[[g.pipes,T({color:12169896,metalness:1,roughness:0.2,side:Ht})],[g.dark,T({color:526602,roughness:0.55,side:Ht})],[g.plate,T({map:this.sign,roughness:0.45})],[g.rain,this.rain]])this.extra.add(new Ut(v,M));if(!o)this.body.add(this.extra);this.root.add(this.body);let E=new Vt({transparent:!0,depthWrite:!1,uniforms:{uL:{value:this.sunLocal},uK:this.u.uLit},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:Ht,stencilWrite:!0,stencilRef:1,stencilFunc:Pl,stencilZPass:Il,vertexShader:"uniform vec3 uL; void main(){ vec3 p = position; p -= uL * (max(p.y, 0.) / max(.2, uL.y)); p.y = .012; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform float uK; void main(){ gl_FragColor = vec4(.012, .016, .03, .62 * uK); }"});this.shadow=new Ut(l.geo.body2,E),this.shadow.renderOrder=2,this.shadow.frustumCulled=!1;let w=new Dn(2.75,5.7);w.rotateX(-Math.PI/2),this.blob=new Ut(w,new Mr({map:l.blob,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.blob.position.y=0.01,this.blob.renderOrder=1,this.root.add(this.shadow,this.blob),this.mats.push(E,this.blob.material),this.setLod(1)}reflect(e){this.u.uRefl.value=e,this.u.uReal.value=e?1:0}paint(e){let t=yn[e%yn.length];if(this.u.uA.value.set(t.a),this.u.uB.value.set(t.b),this.u.uDeco.value.set(t.deco),this.u.uKind.value=t.kind,this.model<bs&&(!this.skin||e!==this.color))this.skin?.dispose(),this.u.uSkin.value=this.skin=Ad(this.model,e,t,this.fine?2048:1024);this.color=e}setLod(e){if(e===this.lod)return;this.lod=e;let t=this.kit.geo;this.extra.visible=e<2,this.geo.body.geometry=t[`body${e}`],this.geo.glass.geometry=t[`glass${Math.min(1,e)}`];for(let n of this.geo.wheels)n.geometry=t[`wheel${Math.min(1,e)}`]}update(e){this.body.rotation.set(e.pitch,0,e.roll,"YXZ"),this.spin+=Math.min(e.travel/0.36,1.1);for(let t of this.wheels){let n=t.name.startsWith("WheelFront"),i=t.children[0];t.rotation.y=n?e.steer:0,i.children[0].rotation.x=(i.rotation.y?-1:1)*this.spin}this.u.uBrake.value+=((e.brake?1:0)-this.u.uBrake.value)*0.4,this.u.uLit.value=e.lit,this.rain.emissiveIntensity=0.3+6*this.u.uBrake.value,this.sunLocal.copy(this.light.dir).applyQuaternion(this.root.quaternion.clone().invert())}dispose(){for(let e of this.mats)e.dispose();this.num.dispose(),this.skin?.dispose(),this.sign.dispose(),this.blob.geometry.dispose(),this.root.removeFromParent()}}class bc{last=null;reset(){this.last=null}take(e){if(e.t==="s")return this.last=e.s;return e.t==="d"&&this.last?this.last=Fr(this.last,e.d):null}}function ev(e,t,n){[n.x,n.z,n.h,n.u,n.v,n.r,n.st,n.i]=t,n.in={steer:t[8],gas:t[9],brake:t[10]},n.help=t[11];let i=n.i,s=Math.sin(e.h[i]),r=Math.cos(e.h[i]),a=n.x-e.x[i],o=n.z-e.z[i];n.s=i*e.step+a*s+o*r,n.d=-a*r+o*s}class qa{track;you;send;cars;prev;err;pending=[];q=0;sent=0;debt=0;n=0;live=!1;done=!1;key=Math.random().toString(36).slice(2,10);hits;constructor(e,t,n,i){this.track=e;this.you=t;this.send=i;this.cars=Array.from({length:n},(s,r)=>ao(e,-9-r*8,0)),this.prev=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a})),this.err=this.cars.map(()=>({x:0,z:0,h:0})),this.hits=this.cars.map(()=>0)}get time(){return this.n*mn-ci}snap(e){let t=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a}));e.c.forEach((s,r)=>ev(this.track,s,this.cars[r]));let n=e.c[this.you]?.[17]??0;this.pending=this.pending.filter((s)=>s.q>=n),this.n=e.n;let i=this.cars[this.you];this.done=!!e.c[this.you]?.[15];for(let s of this.pending){if(i&&!this.done)i.in=s.in;Or(this.track,this.cars,++this.n*mn<ci)}this.cars.forEach((s,r)=>{let a=this.err[r],o=t[r].x-s.x,l=t[r].z-s.z;if(!this.live||Math.hypot(o,l)>9){a.x=a.z=a.h=0,Object.assign(this.prev[r],{x:s.x,z:s.z,h:s.h});return}a.x+=o,a.z+=l,a.h=Wt(a.h+Wt(t[r].h-s.h)),this.prev[r].x-=o,this.prev[r].z-=l,this.prev[r].h-=Wt(t[r].h-s.h)}),this.live=!0}run(e,t){if(!this.live)return;this.debt=Math.min(this.debt+e,0.12);while(this.debt>=mn){this.debt-=mn,this.cars.forEach((i,s)=>Object.assign(this.prev[s],{x:i.x,z:i.z,h:i.h}));let n=this.cars[this.you];if(n){let i=t(n),s=(a)=>Math.round(a*100)/100,r={steer:s(i.steer),gas:s(i.gas),brake:s(i.brake)};if(!this.done)n.in=r;if(this.pending.length<60)this.pending.push({q:this.q,in:r});this.q++}if(Or(this.track,this.cars,++this.n*mn<ci),this.cars.forEach((i,s)=>{this.hits[s]=Math.max(this.hits[s],i.hit)}),n&&this.q-this.sent>=2){let i=this.pending.filter((s)=>s.q>=this.sent).map((s)=>[s.in.steer,s.in.gas,s.in.brake]);this.send({t:"in",k:this.key,q:this.sent,l:i}),this.sent=this.q}}this.err.forEach((n,i)=>{let s=Math.exp(-e*(i===this.you?7:6));n.x*=s,n.z*=s,n.h*=s})}pose(e,t){let n=this.cars[e],i=this.prev[e],s=this.err[e],r=this.debt/mn;return t.x=i.x+(n.x-i.x)*r+s.x,t.z=i.z+(n.z-i.z)*r+s.z,t.h=i.h+Wt(n.h-i.h)*r+s.h,t}}var $a={morgen:{sky:"morgen",sunU:0.606,sunAz:62,sunEl:21,sun:[5.2,3.7,2.1],amb:[0.42,0.52,0.74],ground:[0.16,0.17,0.1],fog:0.0036,exposure:0.92,haze:0.9,grass:[0.98,1.16,0.6],dry:0.1,trees:[4,5,6,0,4,3,2,1,5,4],tint:[1.05,1,0.8],sea:!1,lights:!0},nachmittag:{sky:"nachmittag",sunU:0.6,sunAz:118,sunEl:34,sun:[6,5.2,3.9],amb:[0.5,0.66,0.86],ground:[0.3,0.26,0.18],fog:0.0009,exposure:0.74,haze:0.75,grass:[1.35,1.18,0.66],dry:0.55,trees:[5,6,5,4,6,5,0,6],tint:[1.1,1,0.82],sea:!1,lights:!1},kueste:{sky:"kueste",sunU:0.056,sunAz:215,sunEl:25,sun:[4.6,3.6,2.5],amb:[0.62,0.7,0.86],ground:[0.24,0.23,0.18],fog:0.0012,exposure:0.74,haze:0.7,grass:[1.15,1.12,0.72],dry:0.4,trees:[5,6,3,6,7,1,5,7],tint:[1,1,0.92],sea:!0,lights:!1}};tt.tonemapping_pars_fragment=tt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
  vec3 c = pow(max(AgXToneMapping(color * 1.9), 0.), vec3(1.22)) * 1.12; float l = dot(c, vec3(.2126, .7152, .0722));
  return clamp(mix(vec3(l), c, 1.16), 0., 1.);
}`);var fn=`
uniform sampler2D uSky, uShade, uNoise; uniform vec4 uShadeBox; uniform vec3 uSunDir, uSun, uAmb, uGround; uniform float uSkyRot, uFog, uHaze;
vec3 skyTex(vec3 d, float lod){ vec2 q = vec2(fract((atan(d.z, d.x) - uSkyRot) / 6.2831853 + .5), clamp((asin(clamp(d.y, -1., 1.)) * 57.29578 + 6.) / 96., .004, .996)); vec3 c = textureLod(uSky, q, lod).rgb; c *= c; return c * c * 16.; }
float shadeAt(vec2 p){ return texture2D(uShade, (p - uShadeBox.xy) * uShadeBox.zw).r; }
vec3 airColor(vec3 d){ d = normalize(vec3(d.x, .035, d.z)); return skyTex(d, 5.) * uHaze; }
float airAmount(float dist, float y){ return 1. - exp(-uFog * dist * exp(-max(0., y) * .012)); }
`,Xn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,tv=(e)=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>n(Error(e)),i.src=e}),Id=new Map,Ya=(e)=>{let t=Id.get(e);if(!t)Id.set(e,t=tv(`assets/${e}`));return t};async function ai(e,t=!1,n=!0,i=8){let s=await(await fetch(`assets/${e}`)).blob(),r=new Zt(await createImageBitmap(s,{premultiplyAlpha:"none",imageOrientation:"flipY",colorSpaceConversion:"none"}));if(r.flipY=!1,t)r.colorSpace=ni;if(n)r.wrapS=r.wrapT=xr;return r.anisotropy=i,r.generateMipmaps=!0,r.minFilter=ti,r.needsUpdate=!0,r}var nv=()=>{let e=new Sr(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e},iv="varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }";async function Pd(e,t){let n=$a[t],i=await ai(`sky-${n.sky}.webp`,!1,!1,1),s=await ai("noise.webp");i.wrapS=xr;let r=n.sunAz*Math.PI/180,a=n.sunEl*Math.PI/180,o=new H(Math.sin(r)*Math.cos(a),Math.sin(a),Math.cos(r)*Math.cos(a)),l=(_)=>new H(..._),c={uSky:{value:i},uNoise:{value:s},uShade:{value:nv()},uShadeBox:{value:new wt(0,0,1,1)},uSunDir:{value:o},uSun:{value:l(n.sun)},uAmb:{value:l(n.amb)},uGround:{value:l(n.ground)},uSkyRot:{value:Math.atan2(o.z,o.x)-(n.sunU-0.5)*Math.PI*2},uFog:{value:n.fog},uHaze:{value:n.haze}},h=new Ut(new Vs(10,48,32),new Vt({side:tn,uniforms:c,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`${fn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); float a = atan(d.z, d.x), t = .05 + .11 * texture2D(uNoise, vec2(a * .9, .3)).r + .05 * texture2D(uNoise, vec2(a * 4., .7)).g;
      vec3 c = min(skyTex(d, 1.), vec3(9.)); c = mix(uGround * .5 + uAmb * .05, c, smoothstep(t - .015, t + .02, d.y)); vec3 g = uAmb * .22 + uSun * .035; c = mix(g * (1. + d.y * .4), c, smoothstep(-.02, .015, d.y));
      gl_FragColor = vec4(c, 1.); }`})),u=new Fi,d=new qs(e);u.add(h);let m=e.toneMapping;e.toneMapping=In;let x=d.fromScene(u,0,0.1,100);return e.toneMapping=m,d.dispose(),h.geometry.dispose(),h.material.dispose(),{look:n,uniforms:c,sky:i,env:x.texture,dir:o,dispose(){i.dispose(),s.dispose(),c.uShade.value.dispose(),x.dispose()}}}function Ld(e){let t=new Ut(new Vs(50,32,24),new Vt({side:tn,depthWrite:!1,uniforms:e.uniforms,vertexShader:iv,fragmentShader:`${fn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d, 0.); c = mix(airColor(d), c, smoothstep(-.02, .07, d.y)); float s = max(0., dot(d, uSunDir)); c += uSun * (.05 * pow(s, 8.) + .12 * pow(s, 90.)); gl_FragColor = vec4(c, 1.); ${Xn} }`}));return t.frustumCulled=!1,t.renderOrder=5,t}var us=360,Za=900;class Mc{group=new cn;p=new Float32Array(us*4);v=new Float32Array(us*3);life=new Float32Array(us*2);col=new Float32Array(us*4);at=0;pts;sp=new Float32Array(Za*12);sa=new Float32Array(Za*4);sk=0;skid;last=new Map;dirty=!1;constructor(e){let t=new Nt;t.setAttribute("position",new Rt(new Float32Array(us*3),3)),t.setAttribute("aP",new Rt(this.p,4)),t.setAttribute("aC",new Rt(this.col,4)),this.pts=new Ra(t,new Vt({transparent:!0,depthWrite:!1,uniforms:{...e.uniforms,uH:{value:600}},vertexShader:"attribute vec4 aP, aC; varying vec4 vC; uniform float uH; void main(){ vC = aC; vec4 m = viewMatrix * vec4(aP.xyz, 1.); gl_Position = aC.a > .002 ? projectionMatrix * m : vec4(2., 2., 2., 1.); gl_PointSize = min(uH * aP.w / max(.4, -m.z), 420.); }",fragmentShader:`${fn} varying vec4 vC; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1.) discard; bool spark = vC.r > 1.5; float a = spark ? 1. - r : (1. - r * r) * (.55 + .9 * texture2D(uNoise, gl_PointCoord * .35 + vC.rg).r); vec3 c = spark ? vC.rgb * 5. : vC.rgb * (uAmb + uSun * (.18 - q.y * .16)); gl_FragColor = vec4(c, clamp(a * vC.a, 0., 1.)); ${Xn} }`})),this.pts.frustumCulled=!1,this.pts.renderOrder=9;let n=new Nt,i=[];for(let s=0;s<Za;s++)i.push(s*4,s*4+1,s*4+3,s*4,s*4+3,s*4+2);n.setAttribute("position",new Rt(this.sp,3)),n.setAttribute("aA",new Rt(this.sa,1)),n.setIndex(i),this.skid=new Ut(n,new Vt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Ht,vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(.006, .006, .007, vA); }"})),this.skid.frustumCulled=!1,this.skid.renderOrder=0,this.group.add(this.skid,this.pts)}emit(e,t,n,i,s,r,a,o,l,c,h,u){let d=this.at;this.at=(d+1)%us,this.p.set([e,t,n,a],d*4),this.v.set([i,s,r],d*3),this.life.set([o,o],d*2),this.col.set([l,c,h,u],d*4)}smoke(e,t,n,i,s,r){this.emit(e,t+0.15,n,i*0.25+(Math.random()-0.5),0.5+Math.random()*0.6,s*0.25+(Math.random()-0.5),0.7,0.9+Math.random()*0.5,0.75,0.76,0.8,0.28*r)}dust(e,t,n,i,s,r){this.emit(e,t+0.1,n,i*0.35+(Math.random()-0.5)*2,0.8+Math.random()*1.6,s*0.35+(Math.random()-0.5)*2,0.8,0.8+Math.random()*0.6,...r?[0.52,0.45,0.34]:[0.3,0.27,0.16],0.42)}spark(e,t,n,i,s){for(let r=0;r<12;r++)this.emit(e,t+0.4,n,i*0.6+(Math.random()-0.5)*7,1+Math.random()*4,s*0.6+(Math.random()-0.5)*7,0.07,0.25+Math.random()*0.35,2,1.1,0.4,1)}mark(e,t,n,i,s,r,a){let o=this.last.get(e);if(a<=0.02){if(o)this.last.delete(e);return}if(o){let l=Math.hypot(t-o.x,i-o.z);if(l<0.45)return;if(l<6){let c=this.sk;this.sk=(c+1)%Za;let h=0.13;this.sp.set([o.x-s*h,o.y,o.z-r*h,o.x+s*h,o.y,o.z+r*h,t-s*h,n,i-r*h,t+s*h,n,i+r*h],c*12),this.sa.set([o.w,o.w,a,a],c*4),this.dirty=!0}}this.last.set(e,{x:t,y:n,z:i,w:a})}update(e,t){for(let i=0;i<us;i++){if(this.life[i*2]<=0){this.col[i*4+3]=0;continue}this.life[i*2]-=e;let s=this.col[i*4]>1.5,r=Math.exp(-e*(s?0.8:2.2));for(let a=0;a<3;a++)this.v[i*3+a]*=r,this.p[i*4+a]+=this.v[i*3+a]*e;if(s)this.v[i*3+1]-=12*e;else this.p[i*4+3]+=e*2.4,this.col[i*4+3]*=Math.exp(-e*2.4)}let n=this.pts.geometry.attributes;if(n.aP.needsUpdate=n.aC.needsUpdate=!0,this.pts.material.uniforms.uH.value=t*1.1,this.dirty)this.skid.geometry.attributes.position.needsUpdate=this.skid.geometry.attributes.aA.needsUpdate=!0,this.dirty=!1}dispose(){for(let e of[this.pts,this.skid])e.geometry.dispose(),e.material.dispose();this.group.removeFromParent()}}var sv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Pr=(e,t,n={})=>new Vt({vertexShader:sv,fragmentShader:`varying vec2 vUv;
${e}`,uniforms:Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}])),defines:n,depthTest:!1,depthWrite:!1}),wi=()=>new We,Sc="uniform highp sampler2D z; uniform vec2 nf; float eye(vec2 q){ float d = texture2D(z, q).r * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - d * (nf.y - nf.x)); }",Dd="vec3 clean(vec3 c){ return c.r + c.g + c.b < 1e5 ? max(c, 0.) : vec3(0.); }";class wc{ultra;main;half;ao=[];scene=new Fi;cam=new Xs(-1,1,1,-1,0,1);quad;down;blur;out;occ;soft;before=new _t;fresh=!0;n=0;constructor(e){this.ultra=e;let t={type:gn,depthBuffer:!1};if(this.main=new hn(4,4,{type:gn,samples:4,stencilBuffer:!0}),e){let n=new ii(4,4,vi);n.format=Hn,this.main.depthTexture=n,this.ao=[0,1].map(()=>new hn(4,4,{depthBuffer:!1}))}this.half=Array.from({length:e?4:2},()=>new hn(4,4,t)),this.down=Pr(`${Dd} uniform sampler2D t; uniform vec2 px; uniform float cut; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 q = min(clean(texture2D(t, vUv + px * (vec2(i & 1, i >> 1) * 2. - 1.)).rgb), vec3(14.)); c += q / (1. + max(q.r, max(q.g, q.b))); } c *= .25; c = c / max(.05, 1. - max(c.r, max(c.g, c.b))); gl_FragColor = vec4(max(c - cut, 0.) * (cut > 0. ? .8 : 1.), 1.); }`,{t:null,px:wi(),cut:1.15}),this.blur=Pr("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * .316; c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:wi()}),this.occ=Pr(`${Sc} uniform vec2 px, fov; vec3 at(vec2 q){ float e = eye(q); return vec3((q * 2. - 1.) * fov * e, -e); }
      void main(){ vec3 p = at(vUv); if (-p.z > 70.) { gl_FragColor = vec4(1.); return; }
        vec3 a = at(vUv + vec2(px.x, 0.)) - p, b = p - at(vUv - vec2(px.x, 0.)), c = at(vUv + vec2(0., px.y)) - p, d = p - at(vUv - vec2(0., px.y));
        vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283, sum = 0.;
        float R = .75, r = clamp(R / (fov.y * -p.z) * .5, px.y * 3., .16);
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., g = turn + float(i) * 2.39996; vec2 q = vUv + vec2(cos(g) * fov.y / fov.x, sin(g)) * r * sqrt(k); vec3 v = at(q) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .012 * -p.z * .25 - .01) / (l + .02) * smoothstep(R * R * 2., 0., l) * .62; }
        gl_FragColor = vec4(vec3(clamp(1. - sum / 12. * 2.4, 0., 1.)), 1.); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), smoothstep(30., 70., -p.z)); }`,{z:null,nf:wi(),px:wi(),fov:wi()}),this.soft=Pr(`${Sc} uniform sampler2D t; uniform vec2 px; void main(){ float e = eye(vUv), s = 0., w = 0.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 q = vUv + (vec2(x, y) + .5) * px; float k = max(0., 1. - abs(eye(q) - e) / (.04 * e + .05)) + .001; s += texture2D(t, q).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.); }`,{t:null,z:null,nf:wi(),px:wi()}),this.out=Pr(`${Dd} uniform sampler2D t, g; uniform float k, time; uniform vec2 mid;
      #ifdef ULTRA
      ${Sc} uniform sampler2D ao, wide; uniform mat4 back; uniform vec2 px; uniform float shut;
      #endif
      float dither(vec2 q){ return fract(52.9829 * fract(dot(q, vec2(.06711, .00584)))); }
      void main(){ vec2 c0 = vUv - .5; vec3 c;
      #ifdef ULTRA
        vec4 m = texture2D(t, vUv); c = clean(m.rgb) * mix(1., texture2D(ao, vUv).r, .85);
        // Wohin ist dieser Punkt seit dem letzten Bild gewandert? Entlang dieses Wegs mitteln, die Autos auslassen
        vec4 was = back * vec4(vec3(vUv, texture2D(z, vUv).r) * 2. - 1., 1.); vec2 v = (vUv - (was.xy / was.w * .5 + .5)) * shut * m.a; float l = length(v); v *= min(1., .055 / max(l, 1e-5));
        if (l > px.x) { float n = dither(gl_FragCoord.xy), w = 1.; for (int i = 0; i < 10; i++) { vec2 q = vUv + v * ((float(i) + n) / 10. - .5); vec4 s = texture2D(t, q); s.rgb = clean(s.rgb) * mix(1., texture2D(ao, q).r, .85); c += s.rgb * s.a; w += s.a; } c /= w; }
        c += texture2D(g, vUv).rgb * .75 + texture2D(wide, vUv).rgb * .5;
      #else
        vec2 d = vUv - mid; float r = smoothstep(.16, .75, length(d * vec2(1., .8))) * k; c = clean(texture2D(t, vUv).rgb); if (r > .01) { float n = dither(gl_FragCoord.xy); for (int i = 1; i < 6; i++) c += clean(texture2D(t, vUv - d * r * .075 * (float(i) - .5 + n * .8) / 5.).rgb); c /= 6.; }
        c += texture2D(g, vUv).rgb;
      #endif
        c *= 1. - .3 * smoothstep(.35, .95, length(c0)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
        float lum = dot(gl_FragColor.rgb, vec3(.3, .6, .1)); gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .028 * (1. - lum * .7);
      }`,{t:null,g:null,k:0,time:0,mid:new We(0.5,0.55),...e?{z:null,nf:wi(),ao:null,wide:null,back:new _t,px:wi(),shut:0}:{}},e?{ULTRA:1}:{}),this.quad=new Ut(new Dn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad)}cut(){this.fresh=!0}render(e,t,n,i,s,r,a){let[o,l,c,h]=this.half,u=(_)=>_.uniforms;if(this.main.width!==i||this.main.height!==s){this.main.setSize(i,s),o.setSize(i>>2,s>>2),l.setSize(i>>2,s>>2),c?.setSize(i>>4,s>>4),h?.setSize(i>>4,s>>4);for(let _ of this.ao)_.setSize(i>>1,s>>1)}e.setRenderTarget(this.main),e.clear(),e.render(t,n);let d=(_,p)=>{this.quad.material=_,e.setRenderTarget(p),e.render(this.scene,this.cam)},m=(_,p,g)=>{for(let T=0;T<g;T++){let E=1+T*1.6;u(this.blur).t.value=_.texture,u(this.blur).px.value.set(E/_.width,0),d(this.blur,p),u(this.blur).t.value=p.texture,u(this.blur).px.value.set(0,E/_.height),d(this.blur,_)}};if(u(this.down).t.value=this.main.texture,u(this.down).px.value.set(1/i,1/s),u(this.down).cut.value=1.15,d(this.down,o),c)u(this.down).t.value=o.texture,u(this.down).px.value.set(4/i,4/s),u(this.down).cut.value=0,d(this.down,c),m(c,h,2);m(o,l,c?1:2);let x=u(this.out);if(this.ultra){let _=this.main.depthTexture,p=Math.tan(n.fov*Math.PI/360),g=new _t().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);for(let T of[this.occ,this.soft,this.out])u(T).z.value=_,u(T).nf.value.set(n.near,n.far);u(this.occ).px.value.set(1/i,1/s),u(this.occ).fov.value.set(p*n.aspect,p),d(this.occ,this.ao[0]),u(this.soft).t.value=this.ao[0].texture,u(this.soft).px.value.set(2/i,2/s),d(this.soft,this.ao[1]),x.ao.value=this.ao[1].texture,x.wide.value=c.texture,x.px.value.set(1/i,1/s),x.back.value.copy(this.fresh?g:this.before).multiply(g.clone().invert()),x.shut.value=a>0?ze(0.008333333333333333/a*1.15,0,1):0,this.before.copy(g),this.fresh=!1}x.t.value=this.main.texture,x.g.value=o.texture,x.k.value=ze((r-22)/55,0,1),x.time.value=(this.n=(this.n+1)%97)*7.3,d(this.out,null)}dispose(){this.main.depthTexture?.dispose();for(let e of[this.main,...this.half,...this.ao,this.down,this.blur,this.occ,this.soft,this.out,this.quad.geometry])e.dispose()}}var rv=(e)=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Hi=(e,t,n)=>{let i=ze((n-e)/(t-e),0,1);return i*i*(3-2*i)};class ds{sizes;data={};idx=[];n=0;constructor(e){this.sizes=e;for(let t in e)this.data[t]=[]}v(e){for(let t in this.sizes)this.data[t].push(...e[t]);return this.n++}quad(e,t,n,i){this.idx.push(e,t,n,e,n,i)}geometry(e=0,t=this.idx.length){let n=new Nt;for(let i in this.sizes)n.setAttribute(i,new St(this.data[i],this.sizes[i]));return n.setIndex(this.idx.slice(e,t)),n.computeBoundingSphere(),n}}var Ja=`
varying vec3 vW, vN, vAir; varying float vFog;
void air(vec3 w){ vec3 d = w - cameraPosition; float l = length(d); vFog = airAmount(l, w.y); vAir = airColor(d / max(l, .01)); }`,Nd=`uniform vec3 uTint; uniform float uDry;
vec3 turf(vec3 g, vec2 p, float lod){ vec3 n1 = textureLod(uNoise, p / 47., lod).rgb, n2 = textureLod(uNoise, p.yx / 13., lod).rgb, n3 = textureLod(uNoise, p / 230., lod).rgb; float l = dot(g, vec3(.3, .6, .1)); vec3 col = mix(vec3(l), g, .78) * uTint * (.62 + .75 * n1.r) * (.8 + .4 * n3.g);
  return mix(col, l * vec3(1.6, 1.38, .86), clamp(uDry * 1.25 * smoothstep(.3, .75, n1.g * .6 + n3.r * .55) + .22 * smoothstep(.55, .8, n2.b), 0., .85)); }`;async function Fd(e,t,n){let i=new cn,s=rv(e.id.length*977+e.n),r=t.look,a=[],o=(O)=>(a.push(O),O),[l,c,h,u,d,m,x]=await Promise.all([ai("asphalt.webp"),ai("grass.webp",!0),ai("gravel.webp",!0),ai("forest.webp",!0),ai(n>1?"trees-hd.webp":"trees.webp",!0,!1,4),ai("trees-n.webp",!1,!1,2),ai("tufts.webp",!0,!1,2)]);[l,c,h,u,d,m,x].forEach(o);let _=t.uniforms,p=e.n,g=(O)=>(O%p+p)%p,T=(O)=>o(new Vt({...O,uniforms:{..._,...O.uniforms}})),E=(O,k,se=0)=>{let K=new Ut(o(O),k);return K.renderOrder=se,K.matrixAutoUpdate=!1,i.add(K),K},w=(O,k)=>{let se=1e9,K=0;for(let Qe=0;Qe<p;Qe++){let ct=(e.x[Qe]-O)**2+(e.z[Qe]-k)**2;if(ct<se)se=ct,K=Qe}let le=Math.cos(e.h[K]),Pe=Math.sin(e.h[K]),Ue=-(O-e.x[K])*le+(k-e.z[K])*Pe;return{i:K,dist:Math.sqrt(se),d:Ue,edge:Ue>0?e.right[K]:e.left[K]}},v={x0:Math.min(...e.x),x1:Math.max(...e.x),z0:Math.min(...e.z),z1:Math.max(...e.z)},M=(O,k)=>Math.sin(O*0.011+1.3)*Math.cos(k*0.0093-0.4)*0.5+Math.sin(O*0.027+k*0.021)*0.25+Math.sin(k*0.041-O*0.013)*0.14,f=(O,k,se)=>{let K=0,le=0;for(let Qe=0;Qe<p;Qe+=6){let ct=1/((e.x[Qe]-O)**2+(e.z[Qe]-k)**2+60)**1.6;K+=e.y[Qe]*ct,le+=ct}let Pe=Hi(se.edge+4,se.edge+150,se.dist);K=Yt(e.y[se.i],K/le,Hi(se.edge,se.edge+50,se.dist));let Ue=K+Pe*(M(O,k)*16+7);if(r.sea)Ue=Yt(Ue,-16,Hi(26,120,se.dist)*Hi(20,90,O-60-18*M(k,O)));return Ue},y=(O,k)=>{let se=0;for(let K of e.corners){let le=e.length,Pe=((O-K.from)%le+le)%le,Ue=((K.to-K.from)%le+le)%le;if(k===-K.dir?Pe>Ue*0.55&&Pe<Ue+30:Pe<Ue)se=1}return se},A=new ds({position:3,normal:3,aR:4,aC:2}),I=[-1,-0.999,-0.5,0,0.5,0.999,1];for(let O=0;O<=p;O++){let k=O*e.step,se=g(O),K=new H(Math.cos(e.h[se])*e.bank[se],1,-Math.sin(e.h[se])*e.bank[se]).normalize(),le=y(k,-1),Pe=y(k,1),Ue=ze((e.speed[g(O-3)]-e.speed[g(O+3)])/3,0,1);I.forEach((Qe,ct)=>{let yt=ct===0||ct===6,xt=Math.sign(Qe)*(yt?e.half+Mn:e.half*Math.abs(Qe)),ut=At(e,k,xt);A.v({position:[ut.x,ut.y+0.02+(yt?0.03*(Qe<0?le:Pe):0),ut.z],normal:K.toArray(),aR:[xt,k,e.line[se],Ue],aC:[le,Pe]})})}let P=I.length,L=T({uniforms:{uMap:{value:l},uHalf:{value:e.half},uLen:{value:e.length},uBlur:{value:new We}},vertexShader:`${fn}${Ja} attribute vec4 aR; attribute vec2 aC; varying vec4 vR; varying vec2 vC; void main(){ vW = position; vN = normal; vR = aR; vC = aC; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${fn} varying vec3 vW, vN, vAir; varying float vFog; varying vec4 vR; varying vec2 vC; uniform sampler2D uMap; uniform float uHalf, uLen; uniform vec2 uBlur;
      float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
      void main(){
        float d = vR.x, s = vR.y, e = abs(d); vec2 uv = vW.xz / 3.4, gx = dFdx(uv), gy = dFdy(uv);
        // Bewegungsunschärfe: entlang der Fahrt über mehr Textur mitteln (kostet nichts, das macht der Texturfilter)
        vec2 mb = uBlur / 3.4; gy += mb * sign(dot(gy, mb) + 1e-5);
        vec3 a = textureGrad(uMap, uv, gx, gy).xyz, big = texture2D(uNoise, vW.xz / 61.).rgb, mid = texture2D(uNoise, vec2(d / 9., s / 34.)).rgb;
        float w = max(fwidth(d), .004), ws = fwidth(s) + length(uBlur) * .5;
        float dist = length(vW - cameraPosition), sharp = 1. - smoothstep(12., 70., dist);
        float tone = mix(.052, .098, a.z) * (.78 + .5 * big.r); tone *= .82 + .32 * mid.g;
        // Gummi auf der Ideallinie, zwei Spuren, beim Bremsen dunkler
        float q = d - vR.z, q2 = abs(q) - .82, lane = exp(-q * q / 2.2), two = exp(-q2 * q2 / .09); float rub = lane * .34 + two * (.16 + .4 * vR.w) * (.6 + .8 * mid.b);
        tone *= 1. - clamp(rub, 0., .72);
        // Fugen und Flicken
        float seam = band(abs(d + .4), -.01, .018, w); tone *= 1. - .45 * seam;
        float patchy = step(.77, texture2D(uNoise, vec2(floor(d / 3.2) * .37, floor(s / 23.) * .13)).b); tone *= 1. - .16 * patchy;
        vec3 col = vec3(tone, tone * .985, tone * .96); float rough = mix(.62, .5, clamp(rub, 0., 1.)), gloss = .5 + .5 * rub;
        // Linien, Startfeld, Randsteine
        float line = band(e, uHalf - .34, uHalf - .18, w), wear = .72 + .28 * smoothstep(.3, .6, a.z + big.g * .3);
        float ss = mod(s + 60., uLen) - 60.;
        if (ss > -1.6 && ss < 1.6 && e < uHalf - .34) { float ch = step(.5, fract((d + 20.) / 1.1)) == step(.5, fract((ss + 20.) / 1.1 + .25)) ? 1. : 0.; line = max(line, mix(.5, ch, smoothstep(.8, .1, w)) * step(abs(ss), 1.1)); }
        float gs = mod(-ss - 6.6, 8.), gi = floor((-ss - 6.6) / 8.); // Startplätze, abwechselnd links und rechts
        if (ss < -6. && gi < 8. && gi >= 0.) { float gd = d - (mod(gi, 2.) > .5 ? 2.7 : -2.7); line = max(line, max(band(gs, .0, .16, ws * .5) * step(abs(gd), 1.25), band(abs(gd), 1.13, 1.27, w) * step(gs, 1.6))); }
        col = mix(col, vec3(.62, .61, .58) * wear, line * .92);
        float curb = (d < 0. ? vC.x : vC.y), out1 = smoothstep(uHalf - w, uHalf + w, e);
        float stripe = smoothstep(.5 - ws * .35, .5 + ws * .35, abs(fract(s / 3.) * 2. - 1.)); vec3 kerb = mix(vec3(.5, .022, .016), vec3(.6, .59, .56), mix(stripe, .5, smoothstep(.6, 2., ws))) * (.62 + .6 * a.z) * (1. - .35 * mid.r);
        col = mix(col, mix(vec3(.085, .083, .075) * (.7 + a.z), kerb, smoothstep(.45, .55, curb)), out1); gloss = mix(gloss, .8 * curb, out1);
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN + vec3((a.x - .5), 0., (a.y - .5)) * 1.1 * sharp * (1. - out1 * .6));
        float sh = shadeAt(vW.xz), nl = max(0., dot(N, uSunDir));
        vec3 H = normalize(V + uSunDir); float nh = max(0., dot(N, H)), r2 = rough * rough, dd = nh * nh * (r2 * r2 - 1.) + 1., spec = r2 * r2 / (3.1416 * dd * dd);
        float fr = .035 + .55 * pow(1. - clamp(dot(normalize(vN), V), 0., 1.), 5.);
        vec3 lit = col * (uSun * nl * sh * .3183 * 1.7 + uAmb * mix(.62, 1., sh));
        lit += uSun * spec * fr * nl * sh * .32 * gloss; vec3 rd = reflect(-V, normalize(mix(vN, N, .35))); rd.y = abs(rd.y) + .04; lit += skyTex(normalize(rd), 5.) * fr * .42 * gloss * mix(.45, 1., sh);
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${Xn} }`});for(let O=0;O<p;O++)for(let k=0;k<P-1;k++)A.quad(O*P+k,O*P+k+1,(O+1)*P+k+1,(O+1)*P+k);let C=40,U=(O,k,se,K=0)=>{for(let le=0;le<p;le+=C){let Pe=O.geometry(le*k*6,Math.min(p,le+C)*k*6),Ue=Ud(Pe);Pe.dispose(),E(Ue,se,K)}},V=new ds({position:3,normal:3,aG:2}),J=[0,0.12,0.5,1,1.5];for(let O=0;O<=p;O++){let k=g(O),se=O*e.step;for(let K of[-1,1]){let le=e.half+Mn-0.02,Pe=K>0?e.right[k]:e.left[k],Ue=Pe-le,Qe=Hi(8,12,Ue),ct=new H(Math.cos(e.h[k])*e.bank[k],1,-Math.sin(e.h[k])*e.bank[k]).normalize();J.forEach((yt,xt)=>{let ut=xt===4?Pe+7:le+Ue*yt,kt=At(e,se,K*ut),b=0.72/Math.max(0.0001,-K*e.k[k]),D=kt.y;if(xt===4){let Z=w(kt.x,kt.z);D=Math.min(kt.y,f(kt.x,kt.z,Z))-0.05}V.v({position:[kt.x,D-(xt===0?0:0.03),kt.z],normal:ct.toArray(),aG:[xt>0&&xt<3&&b>ut?Qe:0,xt===4?1:0]})})}}let F=J.length,ee=T({uniforms:{uMap:{value:c},uStone:{value:h},uWood:{value:u},uTint:{value:new H(...r.grass)},uDry:{value:r.dry}},vertexShader:`${fn}${Ja} attribute vec2 aG; varying vec2 vG; void main(){ vW = position; vN = normal; vG = aG; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${fn} varying vec3 vW, vN, vAir; varying float vFog; varying vec2 vG; uniform sampler2D uMap, uStone, uWood; ${Nd}
      void main(){
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz;
        vec3 n2 = texture2D(uNoise, p.yx / 13.).rgb, g = texture2D(uMap, p / 3.1).rgb, gf = texture2D(uMap, p.yx / 17.).rgb; g = mix(g, gf, smoothstep(10., 70., dist) * .7) * 1.35;
        vec3 col = turf(g, p, 0.);
        // Waldboden hinter der Leitplanke: Nadeln und Laub, dazwischen Gras
        float wood = smoothstep(.42, .74, vG.y * .75 + (n2.g - .5) * .5 + (texture2D(uNoise, p / 61.).b - .5) * .6); vec3 wd = mix(texture2D(uWood, p / 3.7).rgb, texture2D(uWood, p.yx / 11.).rgb, .35); col = mix(col, wd * vec3(.44, .43, .33) * (.7 + .6 * n2.r), wood * .85);
        // Kiesbett
        vec3 st = mix(texture2D(uStone, p / 1.9).rgb, texture2D(uStone, p.yx / 7.3).rgb, .3 + .4 * smoothstep(15., 60., dist)); float gr = smoothstep(.42, .58, vG.x * 1.15 + (n2.r - .5) * .35); vec3 kies = st * vec3(1.02, .9, .72) * (.72 + .4 * n2.g); col = mix(col, kies, gr);
        float sh = shadeAt(p); vec3 N = normalize(vN + (vec3(n2.r, .5, n2.g) - .5) * .35 * (1. - gr) );
        float nl = max(0., dot(N, uSunDir)), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.) * (1. - gr);
        vec3 lit = col * (uSun * (nl * .8 + .13 + back * .55) * sh * .3183 * 1.7 + uAmb * mix(.55, 1., sh));
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${Xn} }`});for(let O=0;O<p;O++)for(let k=0;k<2;k++)for(let se=0;se<F-1;se++){let K=(O*2+k)*F+se,le=((O+1)*2+k)*F+se;if(k)V.quad(K,K+1,le+1,le);else V.quad(K+1,K,le,le+1)}let q=14,j=330,fe=Math.ceil((v.x1-v.x0+2*j)/q),ue=Math.ceil((v.z1-v.z0+2*j)/q),ne=new ds({position:3,aG:2}),ae=[];for(let O=0;O<=ue;O++)for(let k=0;k<=fe;k++){let se=v.x0-j+k*q,K=v.z0-j+O*q,le=w(se,K);ae.push(le);let Pe=f(se,K,le);Pe-=1.4*(1-Hi(le.edge+3,le.edge+17,le.dist))+0.1,ne.v({position:[se,Pe,K],aG:[0,r.sea&&se>60?0.2:1]})}for(let O=0;O<ue;O++)for(let k=0;k<fe;k++){let se=O*(fe+1)+k;if(![se,se+1,se+fe+1,se+fe+2].every((le)=>ae[le].dist<ae[le].edge-6))ne.quad(se,se+fe+1,se+fe+2,se+1)}let X=ne.geometry();X.computeVertexNormals();let me=(O,k)=>{let se=ze((O-v.x0+j)/q,0,fe-0.001),K=ze((k-v.z0+j)/q,0,ue-0.001),le=Math.floor(se),Pe=Math.floor(K),Ue=ne.data.position,Qe=(ct,yt)=>Ue[(yt*(fe+1)+ct)*3+1];return Yt(Yt(Qe(le,Pe),Qe(le+1,Pe),se-le),Yt(Qe(le,Pe+1),Qe(le+1,Pe+1),se-le),K-Pe)};U(A,P-1,L,-3),U(V,2*(F-1),ee,-2),E(X,ee,-1);let de=new ds({position:3,normal:3,aG:2}),pe=(v.x0+v.x1)/2,Y=(v.z0+v.z1)/2,re=Math.max(v.x1-v.x0,v.z1-v.z0)/2+j;for(let O=0;O<=96;O++){let k=O/96*Math.PI*2,se=r.sea?Hi(0.1,0.45,Math.cos(k)):0;[[0.86,-4],[1.25,14+26*Math.abs(M(Math.cos(k)*700,Math.sin(k)*700))*1.6],[1.9,40+60*Math.abs(M(Math.cos(k)*1300+90,Math.sin(k)*1300))],[2,-20]].forEach(([K,le])=>de.v({position:[pe+Math.cos(k)*re*K,Yt(le,-30,se),Y+Math.sin(k)*re*K],normal:[-Math.cos(k)*0.5,0.85,-Math.sin(k)*0.5],aG:[0,0]}))}for(let O=0;O<96;O++)for(let k=0;k<3;k++)de.quad(O*4+k,O*4+k+4,O*4+k+5,O*4+k+1);let xe=ee.clone();o(xe),xe.uniforms={...ee.uniforms,uTint:{value:new H(0.42,0.55,0.36)}},xe.side=Ht,E(de.geometry(),xe,-1);let Fe={value:0};if(r.sea){let O=new Dn(5200,5200);O.rotateX(-Math.PI/2),O.translate(1500,-7,Y),E(O,T({uniforms:{uT:Fe},vertexShader:`${fn} varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${fn} varying vec3 vW; uniform float uT;
      void main(){ vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz; vec3 a = texture2D(uNoise, p / 38. + uT * .012).rgb, b = texture2D(uNoise, p.yx / 17. - uT * .02).rgb; vec2 w = (a.rg + b.rg - 1.) * .16 / (1. + dist * .0015);
        vec3 N = normalize(vec3(w.x, 1., w.y)); float f = .02 + .98 * pow(1. - clamp(dot(N, V), 0., 1.), 5.); vec3 r = reflect(-V, N); r.y = abs(r.y);
        vec3 c = mix(vec3(.012, .05, .06), skyTex(r, 3.), min(f, .85)); c += uSun * pow(max(0., dot(normalize(V + uSunDir), N)), 420.) * 2.5; c += vec3(.5) * smoothstep(.71, .8, a.b * .55 + b.g * .5) * .35;
        gl_FragColor = vec4(mix(c, airColor(-V), 1. - exp(-dist * uFog * .8)), 1.); ${Xn} }`}),-1)}let De=new ds({position:3,normal:3,aCol:3,aS:3}),Ke=(O,k,se,K,le=[-1,0])=>De.v({position:O,normal:k,aCol:se,aS:[le[0],le[1],K]}),rt=[0.24,0.245,0.25],pt=[[0.42,0],[0.47,0.07],[0.55,0.075],[0.585,0],[0.62,0],[0.655,0.075],[0.735,0.07],[0.78,0]],nt=[],dt=0,bt=()=>{if(De.idx.length>dt)nt.push([dt,De.idx.length]),dt=De.idx.length};for(let O=0;O<p;O+=C){for(let k of[-1,1]){let se=-1;for(let K=O;K<=Math.min(p,O+C);K++){let le=g(K),Pe=(k>0?e.right[le]:e.left[le])+0.12,Ue=e.h[le],Qe=-Math.cos(Ue)*k,ct=Math.sin(Ue)*k,yt=At(e,K*e.step,k*Pe),xt=De.n;if(pt.forEach(([D,Z],G)=>{let z=pt[Math.max(0,G-1)],be=pt[Math.min(7,G+1)],Ne=be[0]-z[0],Me=be[1]-z[1],Ae=Math.hypot(Ne,Me);Ke([yt.x-Qe*Z,yt.y+D,yt.z-ct*Z],[-Qe*Ne/Ae,-Me/Ae,-ct*Ne/Ae],rt,1)}),se>=0)for(let D=0;D<7;D++)k>0?De.quad(se+D,se+D+1,xt+D+1,xt+D):De.quad(se+D+1,se+D,xt+D,xt+D+1);se=xt;let ut=De.n,kt=Math.sin(Ue)*0.05,b=Math.cos(Ue)*0.05;for(let D of[-0.4,0.8])for(let Z of[-1,1])Ke([yt.x+kt*Z+Qe*0.05,yt.y+D,yt.z+b*Z+ct*0.05],[-Qe,0,-ct],[0.2,0.2,0.2],0.3);k>0?De.quad(ut,ut+1,ut+3,ut+2):De.quad(ut+1,ut,ut+2,ut+3),De.quad(ut,ut+2,ut+3,ut+1)}}bt()}let Et=(O,k,se,K,le=0.2,Pe)=>{let Ue=Math.sin(se),Qe=Math.cos(se),ct=(yt,xt,ut,kt)=>[O[0]*kt+yt*Qe+ut*Ue,O[1]*kt+xt,O[2]*kt-yt*Ue+ut*Qe];for(let[yt,xt]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let ut=[0,0,0];ut[yt]=xt;let kt=(yt+1)%3,b=(yt+2)%3,D=[];for(let[Z,G]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let z=[0,0,0];z[yt]=xt*k[yt],z[kt]=Z*k[kt],z[b]=G*k[b];let be=Pe&&yt===2&&xt===-1?[z[0]>0?Pe[0]:Pe[2],z[1]>0?Pe[3]:Pe[1]]:[-1,0];D.push(Ke(ct(z[0],z[1],z[2],1),ct(ut[0],ut[1],ut[2],0),K,le,be))}xt>0?De.quad(D[0],D[1],D[2],D[3]):De.quad(D[3],D[2],D[1],D[0])}},Xt=document.createElement("canvas");Xt.width=1024,Xt.height=1024;let Ze=Xt.getContext("2d");Ze.fillStyle="#fff",Ze.fillRect(0,0,1024,1024),Ze.textAlign="center",Ze.textBaseline="middle",[["ASPHALTFIEBER","#c2170c","#fff"],["Kolbenrad","#101418","#ffc81e"],["NORDÖL","#0c3f8f","#fff"],["Hagebutt Reifen","#e9b30b","#141414"],["VELANTO","#fff","#b0121c"],["Zündwerk","#0f6b45","#fff"],["Brummel & Co","#1b1b1f","#f2efe8"],["TAKTIL","#e8e6df","#123a7a"]].forEach(([O,k,se],K)=>{let le=K%2*512,Pe=Math.floor(K/2)*64;Ze.fillStyle=k,Ze.fillRect(le,Pe,512,64),Ze.fillStyle=se,Ze.font=`italic 900 ${O.length>12?44:50}px system-ui, sans-serif`,Ze.fillText(O,le+256,Pe+35,480)}),["150","100","50"].forEach((O,k)=>{Ze.fillStyle="#f4f2ec",Ze.fillRect(k*128,256,128,128),Ze.fillStyle="#111",Ze.font="900 66px system-ui, sans-serif",Ze.fillText(O,k*128+64,324,116)});for(let O of[0,1]){if(Ze.save(),Ze.translate(384+O*128+(O?128:0),256),O)Ze.scale(-1,1);Ze.fillStyle="#f4f2ec",Ze.fillRect(0,0,128,128),Ze.fillStyle="#c2170c",Ze.beginPath();for(let[k,se]of[[24,0],[84,64],[24,128],[64,128],[124,64],[64,0]])Ze.lineTo(k,se);Ze.fill(),Ze.restore()}Ze.fillStyle="#23262b",Ze.fillRect(0,384,1024,384);for(let O=0;O<12;O++)for(let k=0;k<90;k++){if(s()<0.14)continue;let se=k*11.4+s()*3,K=388+O*32,le=["#c9a58a","#8d6248","#e0b89a","#5a3d2e"][Math.floor(s()*4)];Ze.fillStyle=`hsl(${Math.floor(s()*360)} ${Math.floor(s()*55)}% ${20+Math.floor(s()*55)}%)`,Ze.beginPath(),Ze.roundRect(se,K+11,9.5,17,3),Ze.fill(),Ze.fillStyle=le,Ze.beginPath(),Ze.arc(se+4.7,K+7,3.9,0,7),Ze.fill()}let sn=(O)=>{let k=O%8;return[k%2*0.5+0.004,1-(Math.floor(k/2)*64+62)/1024,k%2*0.5+0.496,1-(Math.floor(k/2)*64+2)/1024]},mt=(O)=>[O/8+0.002,0.6259765625,(O+1)/8-0.002,0.7490234375],Ft=(O,k,se,K,le=0,Pe=0)=>{let Ue=At(e,O,k);Et([Ue.x,Ue.y+le+se[1],Ue.z],se,Ue.h+Pe,[0.3,0.3,0.3],0.3,K)};for(let O=0;O<22;O++){let k=-120+O*9;if(k>15&&k<40)continue;if(Ft(k,Ot(e.right,e,k)+0.75,[4.3,0.5,0.06],sn(O),0.72,-Math.PI/2),O<6)Ft(k,-(Ot(e.left,e,k)+0.75),[4.3,0.5,0.06],sn(O+3),0.72,Math.PI/2)}e.corners.forEach((O,k)=>{let se=((O.to-O.from)%e.length+e.length)%e.length,K=O.dir;for(let Ue=0;Ue<Math.min(7,Math.floor(se/13));Ue++){let Qe=O.from+12+Ue*13,ct=Ot(K>0?e.right:e.left,e,Qe)+0.8;Ft(Qe,K*ct,[Ue%2?4.2:1.1,Ue%2?0.5:0.75,0.06],Ue%2?sn(k+Ue):mt(K>0?4:3),Ue%2?0.72:0.6,K>0?-Math.PI/2+0.5:Math.PI/2-0.5)}let le=Ot(e.speed,e,O.from-160),Pe=Ot(e.speed,e,O.apex);if(le-Pe>14)[150,100,50].forEach((Ue,Qe)=>{let ct=O.from-Ue,yt=Ot(K>0?e.right:e.left,e,ct)-0.9;Ft(ct,K*yt,[0.5,0.5,0.04],mt(Qe),0.5);let xt=At(e,ct,K*yt);Et([xt.x,xt.y+0.3,xt.z],[0.05,0.5,0.03],xt.h,[0.15,0.15,0.15])})}),bt();let _e=At(e,5,0),gt=Math.max(e.left[1],e.right[1])+1.6;for(let O of[-1,1]){let k=At(e,5,O*gt);Et([k.x,k.y+3.4,k.z],[0.28,3.6,0.28],_e.h,[0.1,0.1,0.11],0.6)}Et([_e.x,_e.y+6.4,_e.z],[gt+0.3,0.75,0.35],_e.h,[0.08,0.08,0.09],0.5,sn(0)),Et([_e.x,_e.y+7.3,_e.z],[gt+0.3,0.08,0.5],_e.h,[0.3,0.3,0.3],0.6);for(let O=0;O<5;O++){let k=At(e,4.5,(O-2)*1.05);Et([k.x,k.y+5.35,k.z],[0.42,0.42,0.14],_e.h,[0.02,0.02,0.02],0.4)}let Ge=-1;for(let O=0;O<3;O++){let k=-95+O*34;for(let K=0;K<6;K++){let le=Ot(e.left,e,k)+5+K*1.7,Pe=At(e,k,Ge*le);Et([Pe.x,e.y[0]+0.7+K*0.95,Pe.z],[15.5,0.75,0.85],Pe.h+Math.PI/2,[0.33,0.33,0.34],0.1,[0,1-(768-K*64)/1024,1,1-(768-K*64-60)/1024])}let se=At(e,k,Ge*(Ot(e.left,e,k)+11));Et([se.x,e.y[0]+10.6,se.z],[16,0.14,7],se.h+Math.PI/2,[0.55,0.56,0.58],0.5);for(let K of[-14,0,14]){let le=At(e,k+K,Ge*(Ot(e.left,e,k)+16));Et([le.x,e.y[0]+5,le.z],[0.15,5.6,0.15],se.h,[0.25,0.25,0.27],0.4)}}{let O=Ot(e.right,e,Kn.s),k=At(e,Kn.s,O+Kn.off);Et([k.x,e.y[0]+3,k.z],[52,3.4,5],k.h+Math.PI*1.5,[0.5,0.5,0.49],0.3),Et([k.x,e.y[0]+6.8,k.z],[Kn.long,0.35,Kn.deep],k.h+Math.PI*1.5,[0.12,0.13,0.15],0.5);for(let se=-5;se<=5;se++){let K=At(e,Kn.s+se*9,O+Kn.off-5.1);Et([K.x,e.y[0]+1.7,K.z],[3.3,1.6,0.12],k.h+Math.PI*1.5,[0.03,0.035,0.04],1),Et([K.x,e.y[0]+5.1,K.z],[3.6,0.8,0.12],k.h+Math.PI*1.5,[0.05,0.08,0.11],1)}}bt();let Xe=o(new Gn(Xt));Xe.colorSpace=ni,Xe.anisotropy=8;let jt=T({side:Ht,uniforms:{uMap:{value:Xe}},vertexShader:`${fn}${Ja} attribute vec3 aCol, aS; varying vec3 vC, vS; void main(){ vW = position; vN = normal; vC = aCol; vS = aS; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${fn} varying vec3 vW, vN, vAir, vC, vS; varying float vFog; uniform sampler2D uMap;
      void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 c = vC; if (vS.x >= 0.) c = texture2D(uMap, vS.xy).rgb * .82;
        float no = texture2D(uNoise, vec2(vW.x + vW.z, vW.y * 3.) / 9.).r; c *= .8 + .4 * no; float sh = mix(shadeAt(vW.xz), 1., clamp((vW.y - 6.) * .1, 0., 1.)), nl = max(0., dot(N, uSunDir)), f = (.05 + .6 * pow(1. - clamp(dot(N, V), 0., 1.), 5.)) * vS.z + .22 * vS.z * step(vS.x, -.5);
        vec3 l = c * (uSun * nl * sh * .54 + mix(uGround * 1.4, uAmb, N.y * .5 + .5)) + skyTex(reflect(-V, N) * vec3(1., 1., 1.) + vec3(0., .12, 0.), 5.) * f * .5; gl_FragColor = vec4(mix(l, vAir, vFog), 1.); ${Xn} }`});for(let[O,k]of nt){let se=De.geometry(O,k),K=Ud(se);se.dispose(),E(K,jt)}let R={value:0},S=new ds({position:3,aL:3});for(let O=0;O<5;O++){let k=At(e,4.3,(O-2)*1.05),se=-Math.cos(k.h),K=Math.sin(k.h),le=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Pe,Ue])=>S.v({position:[k.x+se*Pe*0.55,k.y+5.35+Ue*0.55,k.z+K*Pe*0.55],aL:[Pe,Ue,O]}));S.quad(le[0],le[1],le[2],le[3])}E(S.geometry(),T({side:Ht,transparent:!0,depthWrite:!1,blending:dr,uniforms:{uOn:R},vertexShader:"attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vL; uniform float uOn; void main(){ float r = length(vL.xy), on = uOn > 5.5 ? 1. : step(vL.z + .5, uOn); vec3 c = uOn > 5.5 ? vec3(.1, 6., .8) : vec3(8., .15, .05); gl_FragColor = vec4(c * on * (smoothstep(.55, .42, r) + .25 * pow(max(0., 1. - r), 2.)), 1.); ${Xn} }`}),7);let W=[],he=[11,11,19,12,21,22,17,2.6],oe=[0.3,0.45,0.5,0.45,0.16,0.18,0.22,0.2],ye=(O,k,se,K=1)=>{let le=w(O,k),Pe=se===7;if(le.dist<le.edge+(Pe?1.6:2+he[se]*oe[se])||Math.abs(le.d)<60&&(le.i*e.step>e.length-150||le.i*e.step<(le.d>0?Kn.s+Kn.long+10:40))&&le.dist<le.edge+26)return;let Ue=le.dist<le.edge+7?e.y[le.i]-0.1:me(O,k);if(r.sea&&(Ue<-5.5||O>62+18*M(k,O)&&le.d<0===Math.abs(e.h[le.i])<1.6&&!Pe&&s()<0.94))return;W.push({x:O,y:Ue-0.25,z:k,c:se,h:he[se]*(0.72+s()*0.55)*K,f:s()<0.5?-1:1,w:s()})},we=()=>r.trees[Math.floor(s()*r.trees.length)],Q=r.sea?0.5:e.theme==="nachmittag"?0.72:1;for(let O=0;O<p;O++)for(let k of[-1,1]){let se=Math.sin(O*0.05+k*2)+Math.sin(O*0.021+1+k),K=Q*(se>1.1?0.18:1),le=k>0?e.right[O]:e.left[O];for(let[Pe,Ue,Qe]of[[4.5,9,0.5],[9,18,0.62],[18,34,0.7],[34,60,0.6]])if(s()<Qe*K){let ct=At(e,(O+s())*e.step,k*(le+Pe+s()*(Ue-Pe)));ye(ct.x,ct.z,we())}for(let Pe=0;Pe<2;Pe++)if(s()<0.42){let Ue=At(e,(O+s())*e.step,k*(le+1.7+s()*s()*16));ye(Ue.x,Ue.z,7,0.6+s()*0.7)}}for(let O=0;O<900*Q;O++)ye(v.x0-j*0.9+s()*(v.x1-v.x0+j*1.8),v.z0-j*0.9+s()*(v.z1-v.z0+j*1.8),we()===7?0:we(),1.1);let ie=(O)=>`${fn}${Ja} attribute vec4 iA, iB; varying vec2 vUv; varying vec3 vRight, vBase; varying float vTone, vLow, vFlip;
    void main(){ vec3 to = cameraPosition - iA.xyz; to.y = 0.; to = normalize(to); vRight = vec3(to.z, 0., -to.x); vec3 p = iA.xyz + vRight * position.x * iA.w * iB.z ${O==="tree"?"":"* 1.45"} + vec3(0., position.y * iA.w ${O==="tree"?"":"* .85"}, 0.);
      vW = p; vN = to; vBase = iA.xyz; vTone = iB.w; vFlip = iB.y; vLow = position.y; air(p); vUv = ${O==="tree"?"vec2((mod(iB.x, 4.) + .5 + position.x * iB.y * .995) / 4., (iB.x < 3.5 ? .5 : 0.) + position.y * .4975 + .001)":"vec2((iB.x + .5 + position.x * iB.y * .97) / 4., position.y)"}; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,Se=(O)=>{let k=new Fa;k.setAttribute("position",new St([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),k.setIndex([0,1,2,0,2,3]),k.setAttribute("iA",new Ws(new Float32Array(O.flatMap((K)=>[K.x,K.y,K.z,K.h])),4)),k.setAttribute("iB",new Ws(new Float32Array(O.flatMap((K)=>[K.c,K.f,K.wide??1,K.w])),4)),k.instanceCount=O.length;let se=new Mi;for(let K of O)se.expandByPoint(new H(K.x-K.h/2,K.y,K.z-K.h/2)),se.expandByPoint(new H(K.x+K.h/2,K.y+K.h,K.z+K.h/2));return k.boundingBox=se,k.boundingSphere=se.getBoundingSphere(new Oi),k},ke=(O,k)=>{let se=new Map;for(let K of O){let le=`${Math.floor(K.x/k)},${Math.floor(K.z/k)}`,Pe=se.get(le);if(!Pe)se.set(le,Pe=[]);Pe.push(K)}return[...se.values()]},N=T({side:Ht,alphaToCoverage:!0,uniforms:{uMap:{value:d},uNor:{value:m},uTint:{value:new H(...r.tint)}},vertexShader:ie("tree"),fragmentShader:`${fn} varying vec3 vW, vN, vAir, vRight, vBase; varying float vFog, vTone, vLow, vFlip; varying vec2 vUv; uniform sampler2D uMap, uNor; uniform vec3 uTint;
      void main(){ vec4 c = texture2D(uMap, vUv); vec2 q = vUv * vec2(textureSize(uMap, 0)), dx = dFdx(q), dy = dFdy(q); float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); float a = c.a * (1. + lod * .28);
        a = clamp((a - .42) / max(fwidth(a), .001) + .5, 0., 1.); if (a < .1) discard;
        vec3 nt = texture2D(uNor, vUv).xyz, m = vec3(nt.xy * 2. - 1., 0.); m.z = sqrt(max(0., 1. - dot(m.xy, m.xy))); float ao = nt.z, open = smoothstep(.12, .62, ao); vec3 N = normalize(vRight * m.x * vFlip + vec3(0., m.y, 0.) + vN * max(m.z, .1));
        vec3 V = normalize(cameraPosition - vW); float nl = dot(N, uSunDir), back = pow(max(0., dot(-V, uSunDir)), 4.), low = smoothstep(0., .45, vLow);
        vec3 col = c.rgb * uTint * mix(vec3(.82, .9, .85), vec3(1.25, 1.15, .95), vTone); float sh = mix(.35, 1., low);
        vec3 l = col * (uSun * ((max(0., nl) * .9 + max(0., -nl) * .22 + .04) * open + back * .9 * open) * sh * .62 + mix(uGround, uAmb, N.y * .5 + .5) * 1.5 * mix(.12, 1., ao) * mix(.6, 1., low));
        gl_FragColor = vec4(mix(l, vAir, vFog), a); ${Xn} }`});for(let O of ke(W,130))E(Se(O),N);let te=[0,40,55,75][n],ce=[];if(n>0){let O=[],k=[0,1.3,3,8][n];for(let K=0;K<p;K++)for(let le of[-1,1]){let Pe=e.half+Mn+0.12,Ue=le>0?e.right[K]:e.left[K],Qe=Ue-Pe,ct=Hi(8,12,Qe),yt=0.72/Math.max(0.0001,-le*e.k[K]),xt=(K+1)%p,ut=(b,D,Z=1)=>{if(b>yt)return;let G=s(),z=At(e,(K+G)*e.step,le*b),be=z.y-0.05;if(b>Ue){let Ne=(b-Ue)/7,Me=At(e,(K+G)*e.step,le*(Ue+7)),Ae={i:G<0.5?K:xt,dist:Ue+7,d:le*(Ue+7),edge:Ue};be=Yt(z.y,Math.min(Me.y,f(Me.x,Me.z,Ae))-0.05,Ne)-0.05}O.push({x:z.x,y:be,z:z.z,c:s()<r.dry*0.8?3:Math.floor(s()*3),h:D,f:s()<0.5?-1:1,w:s(),wide:Z})},kt=Math.round(k*e.step*Math.min(Qe,11)*(1-ct));for(let b=0;b<kt;b++){let D=s();ut(Pe+D*Qe,0.2+s()*s()*0.22+0.12*D,2.3)}for(let b=0;b<k*e.step*1.6;b++)ut(Ue-0.5+s()*1.6,0.4+s()*s()*0.9);for(let b=0;b<k*e.step*2.2;b++)ut(Ue+1+s()*s()*5.9,0.35+s()*0.55);if(ct>0.5)for(let b=0;b<k*e.step*0.8;b++)ut(Pe+s()*0.9,0.18+s()*0.24)}let se=T({side:Ht,alphaToCoverage:!0,uniforms:{uMap:{value:x},uGrass:{value:c},uTint:ee.uniforms.uTint,uDry:ee.uniforms.uDry,uT:Fe},vertexShader:ie("tuft").replace("void main(){",`uniform sampler2D uGrass; uniform float uT; ${Nd} varying vec3 vCol; void main(){`).replace("vW = p;","float sway = sin(uT * 1.7 + iA.x * .7 + iA.z * .4) * .06 * position.y; p += vec3(sway, 0., sway * .6) * iA.w; vW = p;").replace(/\}\s*$/,"vec3 gc = textureLod(uGrass, iA.xz / 3.1, 5.).rgb * 1.35; vCol = turf(gc, iA.xz, 2.) * mix(vec3(.85, .9, .85), vec3(1.2, 1.12, 1.), iB.w); }"),fragmentShader:`${fn} varying vec3 vW, vN, vAir, vBase, vCol; varying float vFog, vTone, vLow; varying vec2 vUv; uniform sampler2D uMap;
      void main(){ vec4 c = texture2D(uMap, vUv); float dist = length(vW - cameraPosition), a = clamp((c.a - .36) / max(fwidth(c.a), .001) + .5, 0., 1.) * (1. - smoothstep(${(te*0.6).toFixed(1)}, ${te.toFixed(1)}, dist)); if (a < .1) discard; vec3 V = normalize(cameraPosition - vW); float sh = shadeAt(vBase.xz), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.);
        float l = dot(c.rgb, vec3(.3, .6, .1)) / .1; vec3 col = vCol * mix(1., l, .3) * mix(vec3(1.), c.rgb / max(.001, dot(c.rgb, vec3(.3, .6, .1))), .35) * mix(.85, 1.12, vLow);
        gl_FragColor = vec4(mix(col * (uSun * (.8 * max(.15, uSunDir.y) + .16 + back * .7) * sh * .54 + uAmb * mix(.55, 1., sh)), vAir, vFog), a); ${Xn} }`});for(let K of ke(O,45)){let le=Se(K),Pe=E(le,se);Pe.visible=!1,ce.push({m:Pe,x:le.boundingSphere.center.x,z:le.boundingSphere.center.z})}}let ge=[1024,2048,2048,4096][n],Ee=v.x0-45,Te=v.z0-45,Le=Math.max(v.x1-v.x0,v.z1-v.z0)+90,ve=ge/Le,Ye=document.createElement("canvas");Ye.width=Ye.height=ge;let Ce=Ye.getContext("2d",{willReadFrequently:!0}),Re=await Ya("trees.webp"),je=document.createElement("canvas");je.width=1024,je.height=512;let Lt=je.getContext("2d");Lt.drawImage(Re,0,0,1024,512),Lt.globalCompositeOperation="source-in",Lt.fillStyle="rgba(0,0,0,.86)",Lt.fillRect(0,0,1024,512),Ce.fillStyle="#fff",Ce.fillRect(0,0,ge,ge);let It=t.dir,_s=Math.min(2.4,Math.hypot(It.x,It.z)/It.y);for(let O of W){let k=(O.x-Ee)*ve,se=(O.z-Te)*ve,K=O.h*ve;if(k<-K*3||se<-K*3||k>ge+K*3||se>ge+K*3)continue;Ce.save(),Ce.translate(k,se),Ce.rotate(Math.atan2(-It.z,-It.x)+Math.PI/2),Ce.drawImage(je,O.c%4*256,Math.floor(O.c/4)*256,256,256,-K/2,-K*_s,K,K*_s),Ce.restore()}Ce.strokeStyle="rgba(0,0,0,.75)",Ce.lineWidth=1.4*ve,Ce.beginPath();for(let O of[-1,1]){let k=At(e,5,O*gt);Ce.lineTo((k.x-It.x/It.y*6.4-Ee)*ve,(k.z-It.z/It.y*6.4-Te)*ve)}Ce.stroke();for(let O=0;O<3;O++){let k=-95+O*34;Ce.fillStyle="rgba(0,0,0,.72)",Ce.beginPath();for(let[se,K]of[[-16,4],[16,4],[16,18],[-16,18]]){let le=At(e,k+se,-(Ot(e.left,e,k)+K));Ce.lineTo((le.x-It.x/It.y*10.6-Ee)*ve,(le.z-It.z/It.y*10.6-Te)*ve)}Ce.fill()}let tr=o(new Gn(Ye));tr.flipY=!1,tr.anisotropy=4,_.uShade.value.dispose(),_.uShade.value=tr,_.uShadeBox.value.set(Ee,Te,1/Le,1/Le);let ys=document.createElement("canvas");ys.width=ys.height=512;let nr=ys.getContext("2d");nr.drawImage(Ye,0,0,512,512);let li=nr.getImageData(0,0,512,512).data,ir=L.uniforms.uBlur.value;return{group:i,lamps:R,height:me,shadeAt:(O,k)=>{let se=ze(Math.floor((O-Ee)/Le*512),0,511),K=ze(Math.floor((k-Te)/Le*512),0,511);return li[(K*512+se)*4]/255},update(O,k,se,K){ir.set(se.x,se.z).multiplyScalar(Math.min(0.9,k/95)),Fe.value=K;for(let le of ce)le.m.visible=(le.x-O.x)**2+(le.z-O.z)**2<(te+34)**2},dispose(){for(let O of a)O.dispose();i.removeFromParent()}}}function Ud(e){let t=e.getIndex().array,n=new Map,i=[],s=new Nt;for(let r of t){let a=n.get(r);if(a===void 0)n.set(r,a=n.size);i.push(a)}for(let[r,a]of Object.entries(e.attributes)){let o=new Float32Array(n.size*a.itemSize);for(let[l,c]of n)for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h];s.setAttribute(r,new Rt(o,a.itemSize))}return s.setIndex(i),s.computeBoundingSphere(),s}var av={sparsam:0.75,mittel:1.35,hoch:1.9,ultra:2.5},Lr=["Verfolger","Nah","Haube"],Js={sparsam:0,mittel:1,hoch:2,ultra:3};class Od{rt=new $s(192,{type:gn,generateMipmaps:!0,minFilter:ti});cube=new ls(0.4,900,this.rt);side=0;get map(){return this.rt.texture}update(e,t,n,i,s,r){if(this.cube.position.set(n,i,s),this.cube.coordinateSystem!==e.coordinateSystem)this.cube.coordinateSystem=e.coordinateSystem,this.cube.updateCoordinateSystem();this.cube.updateMatrixWorld();for(let a=r?6:1;a--;){if(this.side=(this.side+1)%6,this.side===3&&!r)this.side=4;e.setRenderTarget(this.rt,this.side),e.clear(),e.render(t,this.cube.children[this.side])}e.setRenderTarget(null)}dispose(){this.rt.dispose()}}class Ec{renderer;scene=new Fi;cam=new vn(52,1,0.12,2600);onDrop=null;pinned=!1;gpu="";note="";level;cam3=0;fps=60;scale=1;kit;light=null;world=null;track=null;bodies=[];fx=null;post=null;mirror=null;newMirror=!0;camWas=-2;job=0;made=null;yaw=0;camY=0;shake=0;w=0;h=0;seen=0;frames=0;slowFor=0;goodFor=0;turn=0;pose={x:0,z:0,h:0};back=5.9;warm=0;checks=0;constructor(e,t){this.level=t;let n={alpha:!1,antialias:!0,stencil:!0,depth:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",n);if(!i)throw Error("WebGL 2 fehlt");this.renderer=new fc({canvas:e,context:i,...n}),this.renderer.toneMapping=pr,this.renderer.info.autoReset=!1;let s=i.getExtension("WEBGL_debug_renderer_info");this.gpu=String(i.getParameter(s?s.UNMASKED_RENDERER_WEBGL:i.RENDERER))}get ready(){return!!this.world}setLevel(e){this.level=e,this.scale=1,this.w=0,this.warm=0,this.checks=0,this.slowFor=0}size(){let e=this.renderer.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight,i=Math.min(devicePixelRatio||1,Math.sqrt(av[this.level]*1e6/(t*n)))*this.scale,s=Math.round(t*i),r=Math.round(n*i);if(s===this.w&&r===this.h)return;this.w=s,this.h=r,this.renderer.setPixelRatio(1),this.renderer.setSize(s,r,!1),this.cam.aspect=s/r}async load(e,t,n){let i=++this.job;if(this.kit??=await Cd(),i!==this.job)return;if(this.track!==e||!this.world||this.made!==this.level){this.clear();let a=await Pd(this.renderer,e.theme),o=Js[this.level],l=await Fd(e,a,o);if(i!==this.job){l.dispose(),a.dispose();return}this.light=a,this.track=e,this.world=l,this.made=this.level,this.renderer.toneMappingExposure=a.look.exposure,this.fx=new Mc(a),this.scene.add(l.group,Ld(a),this.fx.group);let c=new Ua(new et(...a.look.sun),0.62);c.position.copy(a.dir).multiplyScalar(100),this.scene.add(c)}let s=this.light;for(let a of this.bodies)a.view.dispose();if(this.bodies=t.map((a,o)=>{let l=new yc(this.kit,s,a.car,a.color,o+1,this.level!=="sparsam"&&(o===n||Js[this.level]>1),o===n&&this.level!=="sparsam");return this.scene.add(l.root),{view:l,roll:0,pitch:0,u:0,r:0,ax:0,lit:1,y:0}}),this.yaw=e.h[0],this.camY=e.y[0],this.size(),this.newMirror=!0,this.setup(),this.post)this.renderer.setRenderTarget(this.post.main);let r=this.renderer.compileAsync(this.scene,this.cam).catch(()=>{});this.renderer.setRenderTarget(null),await r,this.warm=0,this.checks=0,this.slowFor=0}setup(){let e=Js[this.level];if(this.post&&(e<2||this.post.ultra!==e>2))this.post.dispose(),this.post=null;if(e>1)this.post??=new wc(e>2);if(e>2)this.mirror??=new Od;else this.mirror?.dispose(),this.mirror=null;for(let t of this.bodies)t.view.reflect(this.mirror?.map??null)}paint(e,t){this.bodies[e]?.view.paint(t)}clear(){for(let e of this.bodies)e.view.dispose();this.bodies=[],this.fx?.dispose(),this.fx=null,this.world?.dispose(),this.world=null,this.light?.dispose(),this.light=null;for(let e of[...this.scene.children]){if(e instanceof Ut)e.geometry.dispose(),e.material.dispose();e.removeFromParent()}}seat(e,t,n){let i=this.track,s=Wt(n.h-i.h[t.i]),r=i.n,a=(i.y[(t.i+1)%r]-i.y[(t.i-1+r)%r])/(2*i.step),o=Ot(i.bank,i,t.s),l=a*Math.cos(s)-o*Math.sin(s),c=-a*Math.sin(s)-o*Math.cos(s),h=t.off?Math.sin(t.s*1.7)*0.018*ze(Math.abs(t.u)/12,0,1):0,u=new H(Math.sin(n.h),l,Math.cos(n.h)).normalize(),d=new H(Math.cos(n.h),c,-Math.sin(n.h)).normalize(),m=new H().crossVectors(u,d).normalize();d.crossVectors(m,u),e.y=Ot(i.y,i,t.s)+t.d*o+h+(Math.abs(t.d)>i.half+Mn?-0.01:0.02),e.view.root.position.set(n.x,e.y,n.z),e.view.root.quaternion.setFromRotationMatrix(new _t().makeBasis(d,m,u))}frame(e,t,n,i,s=!1){let r=this.track,a=this.world,o=this.fx;if(!r||!a||!o)return;this.watchSpeed(t),this.size(),this.turn+=t;let l=Math.max(0,e.you),c=this.bodies[l];this.bodies.forEach((A,I)=>{let P=e.cars[I],L=e.pose(I,this.pose);if(this.seat(A,P,L),t>0){let J=ze((P.u-A.u)/t,-18,12),F=1-Math.exp(-t*9);A.u=P.u,A.ax+=(J-A.ax)*F,A.roll+=(ze(-P.u*P.r*0.0021,-0.045,0.045)-A.roll)*F,A.pitch+=(ze(-A.ax*0.0019,-0.022,0.03)-A.pitch)*F}A.lit+=(a.shadeAt(L.x,L.z)-A.lit)*Math.min(1,t*14);let C=Math.hypot(L.x-this.cam.position.x,L.z-this.cam.position.z),U=Js[this.level],V=U===0;if(A.view.setLod(I===l?V?1:0:C<[0,8,14,24][U]?0:C<(V?26:45)?1:2),A.view.update({roll:A.roll,pitch:A.pitch,steer:-P.st*(0.42/(1+(Math.abs(P.u)/17)**1.55)+0.02),travel:Math.abs(P.u)*t,brake:P.in.brake>0.1&&e.time>0||e.time<0,lit:A.lit}),C<90&&t>0)this.tyres(I,P,L,A,o);if(e.hits[I]>2.2){let J=Math.sign(P.d)||1,F=A.view.root.position;if(C<80)o.spark(F.x-Math.cos(L.h)*J,F.y,F.z+Math.sin(L.h)*J,Math.sin(L.h)*P.u,Math.cos(L.h)*P.u);if(I===l)this.shake=Math.min(1,this.shake+e.hits[I]*0.06)}e.hits[I]=0});let h=e.cars[l],u=e.pose(l,this.pose),d=c.y,m=this.cam.aspect<1,x=Math.abs(h.u),_=this.cam;this.shake*=Math.exp(-t*5);let p=this.shake*0.12+(h.off?0.02:0)*ze(x/20,0,1)+Math.max(0,x-55)*0.00018,g=(A)=>Math.sin(this.turn*A)*Math.cos(this.turn*A*0.61+1)*p,T=ze(Math.atan2(h.v,Math.max(6,x)),-0.5,0.5);if(this.yaw+=Wt(u.h+T*0.55-this.yaw)*(1-Math.exp(-t*7.5)),t===0||e.time<-ov)this.yaw=u.h;if(this.camY+=(d-this.camY)*(1-Math.exp(-t*12)),Math.abs(this.camY-d)>3)this.camY=d;let E=Math.sin(this.yaw),w=Math.cos(this.yaw),v=c.view.root;v.visible=!0;let M=(m?66:47)+ze(x*0.16,0,13);if(n!==null){let A=u.h+2.55-n*2.35,I=Yt(5.6,6.6,n)*(s?m?1.55:1.3:1),P=Yt(0.75,1.7,n);M=m?62:40,_.position.set(u.x+Math.sin(A)*I,d+P,u.z+Math.cos(A)*I),_.lookAt(u.x,d+0.62,u.z)}else if(this.cam3===2){let A=new H(0,1.02,0.62).applyQuaternion(v.quaternion).add(v.position);_.position.copy(A),_.position.y+=g(41)*0.5,v.visible=!1,M+=9;let I=new H(h.st*-0.06,-0.035,1).applyQuaternion(v.quaternion);_.up.set(0,1,0).applyQuaternion(v.quaternion),_.lookAt(A.add(I)),_.up.set(0,1,0)}else{let A=this.cam3===1,I=(A?4.7:5.9)+ze(c.ax*0.045,-0.5,0.55)+x*0.008;this.back+=(I-this.back)*(1-Math.exp(-t*5));let P=A?1.28:1.72,L=u.x-E*this.back,C=u.z-w*this.back;_.position.set(L+w*g(37),this.camY+P+g(43),C-E*g(37));let U=h.s+9,V=Ot(r.y,r,U)-d;_.lookAt(u.x+E*6,this.camY+(A?0.78:0.88)+V*0.35,u.z+w*6),_.rotateZ(ze(-h.r*0.022,-0.03,0.03))}if(Math.abs(_.fov-M)>0.02)_.fov=n!==null?M:Yt(_.fov,M,1-Math.exp(-t*6));if(_.updateProjectionMatrix(),_.updateMatrixWorld(),s)_.setViewOffset(this.w,this.h,m?0:this.w*0.28,m?this.h*0.28:0,this.w,this.h);else if(_.view)_.clearViewOffset();a.lamps.value=i,a.update(_.position,n===null?x:0,new H(Math.sin(u.h),0,Math.cos(u.h)),this.turn),o.update(t,this.h/Math.tan(_.fov*Math.PI/360)/2);let f=this.renderer;f.info.reset();let y=n!==null?-1:this.cam3;if(this.mirror){let A=v.visible,I=(P)=>{for(let L of this.bodies)L.view.reflect(P)};v.visible=!1,I(null),this.mirror.update(f,this.scene,u.x,d+0.75,u.z,this.newMirror),this.newMirror=!1,I(this.mirror.map),v.visible=A}if(this.post){if(y!==this.camWas)this.post.cut();this.post.render(f,this.scene,_,this.w,this.h,n===null?x:0,t)}else f.setRenderTarget(null),f.render(this.scene,_);if(this.camWas=y,this.checks<3&&++this.checks===3)this.proof()}tyres(e,t,n,i,s){let r=Math.sin(n.h),a=Math.cos(n.h),o=r*t.u+a*t.v,l=a*t.u-r*t.v,c=Math.abs(t.u);for(let h of[-1,1]){let u=n.x-r*1.31+a*0.98*h,d=n.z-a*1.31-r*0.98*h,m=t.off?0:ze((t.slip-0.22)*1.4,0,0.75);if(s.mark(`${e}${h}`,u,i.y+0.012+h*t.d*0,d,a,-r,m),m>0.12&&Math.random()<m*0.7)s.smoke(u,i.y,d,o,l,m);if(t.off&&c>7&&Math.random()<0.35)s.dust(u,i.y,d,o,l,Math.abs(t.d)<(t.d>0?this.track.right:this.track.left)[t.i]*0.8)}}proof(){let e=this.renderer.getContext(),n=new Uint8Array(4),i=0;this.renderer.setRenderTarget(null);for(let s=0;s<64&&i<12;s++)e.readPixels(Math.floor((s%16+0.5)/16*this.w),Math.floor((Math.floor(s/16)+0.5)/4*this.h),1,1,e.RGBA,e.UNSIGNED_BYTE,n),i=Math.max(i,n[0],n[1],n[2]);if(i>=12||e.isContextLost()||this.level==="sparsam")return;this.note=`Stufe ${this.level} blieb schwarz (Fehler ${e.getError()})`,this.lower()}lower(){let e=["sparsam","sparsam","mittel","hoch"][Js[this.level]];this.setLevel(e),this.made=e,this.setup(),this.onDrop?.(e)}watchSpeed(e){if(e<=0||e>0.3)return;if((this.warm+=e)<4)return;if(this.seen+=e,this.frames++,this.seen<1)return;if(this.fps=this.frames/this.seen,this.seen=this.frames=0,this.fps>=50){if(this.slowFor=0,this.fps>57&&++this.goodFor>12&&this.scale<1)this.scale=Math.min(1,this.scale*1.08),this.goodFor=0;return}if(this.goodFor=0,++this.slowFor<2)return;if(this.slowFor=0,Js[this.level]>1&&!this.pinned&&this.scale<=0.62)this.lower();else this.scale=Math.max(0.6,this.scale*(this.fps<32?0.75:0.88))}}var ov=6.8;var Bd=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;class Tc{canvas;tower;feed;ended=!1;g;t;intro;road;kerbs;rails;traps;skids=[];trees=[];buf=[];cam={x:0,z:0,k:6};img={};grass=null;patch=null;grey=document.createElement("canvas");dark=document.createElement("canvas");news=[];listAt=0;offset=0;first=!0;last=0;constructor(e,t,n){this.canvas=e;this.tower=t;this.feed=n;this.g=e.getContext("2d",{alpha:!1}),Promise.all(["cars-top.webp","trees-top.webp","grass.webp","noise.webp"].map(async(i)=>{this.img[i]=await Ya(i)})).then(()=>{let i=this.dark,s=i.getContext("2d");i.width=1024,i.height=512,s.drawImage(this.img["trees-top.webp"],0,0),s.globalCompositeOperation="source-in",s.fillStyle="#08100c",s.fillRect(0,0,1024,512);let r=this.grey,a=r.getContext("2d");r.width=r.height=512,a.drawImage(this.img["noise.webp"],0,0),a.globalCompositeOperation="saturation",a.fillStyle="#888",a.fillRect(0,0,512,512)})}show(e){if(this.t?.id===e)return;let t=this.t=Jn(e),n=(o,l=0,c=t.n,h=new Path2D)=>{for(let u=l;u<=c;u++){let d=u%t.n,m=o(d),x=t.x[d]-Math.cos(t.h[d])*m,_=t.z[d]+Math.sin(t.h[d])*m;u===l?h.moveTo(-x,-_):h.lineTo(-x,-_)}return h};this.road=n(()=>0),this.road.closePath(),this.rails=new Path2D,n((o)=>t.right[o],0,t.n,this.rails),n((o)=>-t.left[o],0,t.n,this.rails),this.kerbs=new Path2D,this.traps=new Path2D;for(let o of t.corners){let l=Math.round(o.from/t.step),c=Math.round(((o.to-o.from)%t.length+t.length)%t.length/t.step),h=t.half+Mn/2;n(()=>-o.dir*h,l,l+c,this.kerbs),n(()=>o.dir*h,l+Math.round(c*0.55),l+c+8,this.kerbs);let u=(d)=>o.dir>0?t.right[d]:t.left[d];for(let d=l;d<l+c;d++){let m=d%t.n;if(u(m)-t.half>8.6)for(let[_,p]of[[m,t.half+3],[(m+1)%t.n,t.half+3],[(m+1)%t.n,u((m+1)%t.n)-1],[m,u(m)-1]].map(([g,T],E)=>[g,T,E])){let g=At(t,_*t.step,o.dir*p);p===t.half+3&&_===m?this.traps.moveTo(-g.x,-g.z):this.traps.lineTo(-g.x,-g.z)}}}let i=$a[t.theme],s=7,r=()=>((s=s*16807%2147483647)-1)/2147483646,a=[9,9,17,10,7,8,8,3];this.trees=[];for(let o=0;o<t.n;o++)for(let l of[-1,1])for(let c=0;c<4;c++)if(r()<0.62){let h=i.trees[Math.floor(r()*i.trees.length)],u=At(t,(o+r())*t.step,l*((l>0?t.right[o]:t.left[o])+5+r()*55)),d=!(i.sea&&u.x>105+18*Math.sin(u.z/60));for(let m=0;m<t.n&&d;m+=2)if(Math.hypot(t.x[m]-u.x,t.z[m]-u.z)<(l>0?t.right[m]:t.left[m])+a[h]/2-1.5)d=!1;if(d&&!(o>t.n-34&&r()<0.8))this.trees.push({x:-u.x,z:-u.z,r:a[h]*(0.8+r()*0.5),c:h,a:r()*6.3})}this.skids=[],this.first=!0}start(e){this.show(e.track),this.intro=e,this.buf=[],this.news=[],this.first=!0,this.skids=[]}stop(){this.buf=[],this.tower.innerHTML=this.feed.innerHTML="",this.first=!0}snap(e){let t=performance.now(),n=t-e.n/60*1000;if(this.offset=this.buf.length?Math.min(this.offset+0.4,n):n,this.buf.push({at:e.n/60*1000,s:e}),this.buf.length>40)this.buf.shift();let i=(s,r=4500)=>{if(this.news.push({text:s,till:t+r}),this.news.length>3)this.news.shift();this.feed.innerHTML=this.news.map((a)=>`<p>${a.text}</p>`).join("")};for(let[s,r,a]of e.ev){let o=`<b>${Gt(this.intro.seats[r].name)}</b>`;if(s==="fast")i(`${o} fährt die schnellste Runde: ${Bd(a)}`);else if(s==="done")i(a===1?`${o} gewinnt!`:`${o} ist im Ziel, Platz ${a}`,6000);else if(s==="back")i(`${o} kommt zurück auf die Strecke`,2500);else if(s==="hit"&&a>9)i(`${o} schlägt ein`,2500)}if(t-this.listAt>250)this.listAt=t,this.table(e);if(this.news.length&&this.news[0].till<t)this.news=this.news.filter((s)=>s.till>t),this.feed.innerHTML=this.news.map((s)=>`<p>${s.text}</p>`).join("")}table(e){let t=e.c.map((i,s)=>({c:i,i:s})).sort((i,s)=>i.c[14]-s.c[14]),n=t[0].c;this.tower.innerHTML=`<h2>${Math.min(this.intro.laps,n[12]+1)}<small>/${this.intro.laps} Runden</small></h2><ol>${t.map(({c:i,i:s},r)=>`<li style="--c:${yn[this.intro.seats[s].color%8].a}"><b>${r+1}</b><span>${Gt(this.intro.seats[s].name)}</span><i>${i[15]?Bd(i[15]):!r?"":e.n/60<ci?"":`+${(Math.max(0,n[13]-i[13])/Math.max(25,n[3])).toFixed(1)}`}</i></li>`).join("")}</ol>`}draw(){let{g:e,canvas:t,t:n}=this,i=performance.now(),s=Math.min(0.1,(i-this.last)/1000);this.last=i;let r=Math.min(1920,Math.round(innerWidth*Math.min(devicePixelRatio||1,1.5))),a=Math.round(r*innerHeight/innerWidth);if(t.width!==r||t.height!==a)t.width=r,t.height=a,this.grass=this.patch=null;if(!n||!this.img["grass.webp"]||!this.img["cars-top.webp"]||!this.img["trees-top.webp"]||this.grey.width!==512)return;let o=i-this.offset-90,l=this.buf[0],c=l;for(let X of this.buf)if(X.at<=o)l=X,c=X;else{c=X;break}let h=l&&c!==l?ze((o-l.at)/(c.at-l.at),0,1):0,u=l?l.s.c.map((X,me)=>{let de=c.s.c[me];return{i:me,x:-Yt(X[0],de[0],h),z:-Yt(X[1],de[1],h),h:X[2]+Wt(de[2]-X[2])*h,u:X[3],v:X[4],r:X[5],brake:X[10],rank:X[14],way:X[13]}}):[],d=Math.min(...n.x.map((X)=>-X)),m=Math.max(...n.x.map((X)=>-X)),x=Math.min(...n.z.map((X)=>-X)),_=Math.max(...n.z.map((X)=>-X)),p=60,g=this.ended?0.54:0.8;if(u.length){let X=[...u].sort((pe,Y)=>pe.rank-Y.rank),me=X.filter((pe,Y)=>Y<2?X[0].way-pe.way<170:X[0].way-pe.way<110);d=Math.min(...me.map((pe)=>pe.x)),m=Math.max(...me.map((pe)=>pe.x)),x=Math.min(...me.map((pe)=>pe.z)),_=Math.max(...me.map((pe)=>pe.z));let de=X[0];d=Math.min(d,de.x-Math.sin(de.h)*de.u*0.7),m=Math.max(m,de.x-Math.sin(de.h)*de.u*0.7),x=Math.min(x,de.z-Math.cos(de.h)*de.u*0.7),_=Math.max(_,de.z-Math.cos(de.h)*de.u*0.7),p=22}let T=Math.min(r*g/Math.max(75,m-d+p*2),a/Math.max(48,_-x+p*2)),E=this.first?1:1-Math.exp(-s*2.4),w=this.first?1:1-Math.exp(-s*0.9);this.first=!1;let v=this.cam;v.x+=((d+m)/2-v.x)*E,v.z+=((x+_)/2-v.z)*E,v.k+=(T-v.k)*w;let M=this.ended?r*0.72:r*g/2,f=a/2,y=$a[n.theme];e.setTransform(v.k,0,0,v.k,M-v.x*v.k,f-v.z*v.k);let A=v.x-M/v.k,I=v.x+(r-M)/v.k,P=v.z-f/v.k,L=v.z+f/v.k;if(this.grass??=e.createPattern(this.img["grass.webp"],"repeat"),this.patch??=e.createPattern(this.grey,"repeat"),this.patch?.setTransform(new DOMMatrix().scale(0.185546875)),this.grass?.setTransform(new DOMMatrix().scale(0.0087890625)),e.fillStyle=this.grass,e.fillRect(A,P,I-A,L-P),e.globalCompositeOperation="color",e.fillStyle=n.theme==="nachmittag"?"rgba(150,128,72,.6)":n.theme==="kueste"?"rgba(122,128,76,.55)":"rgba(84,110,58,.55)",e.fillRect(A,P,I-A,L-P),e.globalCompositeOperation="soft-light",e.fillStyle=this.patch,e.globalAlpha=0.75,e.fillRect(A,P,I-A,L-P),e.globalAlpha=1,e.globalCompositeOperation="source-over",y.sea)for(let[X,me]of[[0,"#b9a779"],[5,"#7fb3ad"],[9,"#2f7f8c"],[26,"#1b5f75"]]){e.fillStyle=me,e.beginPath(),e.moveTo(A-9,P-9);for(let de=P-9;de<L+12;de+=6)e.lineTo(-(118+X+18*Math.sin(-de/60)+3*Math.sin(de/11)),de);if(e.lineTo(A-9,L+12),A<-90)e.fill()}e.lineJoin="round",e.fillStyle="#a8946b",e.fill(this.traps);let C=(X,me,de=this.road,pe=[])=>{e.lineWidth=X,e.strokeStyle=me,e.setLineDash(pe),e.stroke(de)};C(2*(n.half+Mn),"#4b4a47"),C(Mn,"#d8d6d0",this.kerbs),C(Mn,"#b3221a",this.kerbs,[1.6,1.6]),C(2*n.half-0.3,"#e4e2dc"),C(2*n.half-0.75,"#3f4043"),C(2.6,"rgba(18,18,20,.2)");let U=At(n,0,0);e.save(),e.translate(-U.x,-U.z),e.rotate(-U.h);for(let X=0;X<12;X++)for(let me=0;me<2;me++)e.fillStyle=(X+me)%2?"#f3f1ea":"#16171a",e.fillRect(-n.half+0.35+X*(2*n.half-0.7)/12,me*0.95-0.95,(2*n.half-0.7)/12,0.95);e.restore(),e.lineCap="round",e.lineWidth=0.24,e.setLineDash([]),e.strokeStyle="rgba(12,12,13,.5)",e.beginPath();for(let X of this.skids)e.moveTo(X[0],X[1]),e.lineTo(X[2],X[3]);e.stroke(),C(0.9,"rgba(0,0,0,.25)",this.rails),C(0.35,"#c9ccce",this.rails);let V=y.sunAz*Math.PI/180,J=Math.sin(V),F=Math.cos(V),ee=this.img["trees-top.webp"],q=this.trees.filter((X)=>X.x>A-14&&X.x<I+14&&X.z>P-14&&X.z<L+14),j=v.k>3.2,fe=this.img["cars-top.webp"],ue=Math.max(1.2,22/(v.k*4.6));for(let X of u){if(X.brake>0.5&&X.u>20||Math.abs(X.v)>2.2){for(let me of[-0.95,0.95]){let de=X.x+Math.sin(X.h)*1.3+Math.cos(X.h)*me,pe=X.z+Math.cos(X.h)*1.3-Math.sin(X.h)*me;this.skids.push([de,pe,de+Math.sin(X.h)*X.u*s,pe+Math.cos(X.h)*X.u*s])}while(this.skids.length>900)this.skids.shift()}if(e.save(),e.translate(X.x+J*0.7,X.z+F*0.7),e.rotate(-X.h),e.fillStyle="rgba(0,0,0,.38)",e.beginPath(),e.roundRect(-1.12*ue,-2.35*ue,2.24*ue,4.6*ue,0.6),e.fill(),e.restore(),e.save(),e.translate(X.x,X.z),e.rotate(-X.h),e.drawImage(fe,this.intro.seats[X.i].color%8*128,this.intro.seats[X.i].car*256,128,256,-1.35*ue,-2.7*ue,2.7*ue,5.4*ue),this.intro.seats[X.i].car>=bs)e.globalAlpha=0.9,e.fillStyle=yn[this.intro.seats[X.i].color%8].a,e.beginPath(),e.roundRect(-0.62*ue,-0.75*ue,1.24*ue,1.9*ue,0.35*ue),e.fill(),e.globalAlpha=1;if(X.brake>0.3)e.fillStyle="rgba(255,40,20,.75)",e.fillRect(-0.8*ue,1.95*ue,0.5*ue,0.25*ue),e.fillRect(0.3*ue,1.95*ue,0.5*ue,0.25*ue);e.restore()}let ne=(X,me,de,pe)=>{let Y=me.r/2;if(j)e.save(),e.translate(de,pe),e.rotate(me.a);if(e.drawImage(X,me.c%4*256,Math.floor(me.c/4)*256,256,256,j?-Y:de-Y,j?-Y:pe-Y,me.r,me.r),j)e.restore()};e.globalAlpha=0.45;for(let X of q)ne(this.dark,X,X.x+J*X.r*0.38,X.z+F*X.r*0.38);e.globalAlpha=1;for(let X of q)ne(ee,X,X.x,X.z);e.setTransform(1,0,0,1,0,0);let ae=Math.round(a/46);e.font=`600 ${ae}px Barlow, system-ui, sans-serif`,e.textBaseline="middle",e.textAlign="left";for(let X of[...u].sort((me,de)=>de.rank-me.rank)){let me=(X.x-v.x)*v.k+M,de=(X.z-v.z)*v.k+f;if(me<0||de<0||me>r||de>a)continue;let pe=this.intro.seats[X.i],Y=e.measureText(pe.name).width,re=de-2.9*v.k*ue-ae,xe=me-(Y+ae*2)/2;e.fillStyle="rgba(13,15,18,.82)",e.beginPath(),e.roundRect(xe,re-ae*0.72,Y+ae*2,ae*1.44,4),e.fill(),e.fillStyle=yn[pe.color%8].a,e.fillRect(xe,re-ae*0.72,ae*1.3,ae*1.44),e.fillStyle="#fff",e.textAlign="center",e.fillText(String(X.rank),xe+ae*0.65,re+1),e.textAlign="left",e.fillText(pe.name,xe+ae*1.65,re+1)}if(u.length&&!this.ended)this.plan(u,r,a)}plan(e,t,n){let{g:i,t:s}=this,r=-Math.max(...s.x),a=-Math.min(...s.x),o=-Math.max(...s.z),l=-Math.min(...s.z),c=Math.min(n*0.27/(l-o),t*0.2/(a-r)),h=n*0.045;i.setTransform(c,0,0,c,h-r*c,n-h-l*c),i.lineJoin="round",i.setLineDash([]),i.lineWidth=9/c,i.strokeStyle="rgba(13,15,18,.8)",i.stroke(this.road),i.lineWidth=4/c,i.strokeStyle="#f3f1ea",i.stroke(this.road);for(let u of[...e].sort((d,m)=>m.rank-d.rank))i.fillStyle=yn[this.intro.seats[u.i].color%8].a,i.strokeStyle=u.rank===1?"#ffd23c":"#fff",i.lineWidth=2.5/c,i.beginPath(),i.arc(u.x,u.z,n/95/c,0,7),i.fill(),i.stroke()}get time(){let e=this.buf[this.buf.length-1]?.s;return e?e.n/60-ci:null}}var ht=(e)=>document.querySelector(e),nn={get:(e)=>{try{return localStorage.getItem(`af-${e}`)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(`af-${e}`,t)}catch{}}},Vd=(e,t)=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),Qa=(e)=>{try{if(!Tn)navigator.vibrate?.(e)}catch{}},gs=(e,t=2)=>e?`${Math.floor(e/60)}:${(e%60).toFixed(t).padStart(t+3,"0")}`:"–",kd=["","leicht","mittel","schwer"],er=new URLSearchParams(location.search),Tn=er.get("watch")==="1",Xd=matchMedia("(pointer: coarse)").matches,qd=er.get("pid")??er.get("partyPid")??nn.get("pid")??Vd(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!er.has("pid")&&!er.has("partyPid"))nn.set("pid",qd);var lv=Tn?"tv"+Vd(10,"abcdefghijkmnpqrstuvwxyz"):qd,Wi=(er.get("name")??nn.get("name")??"").slice(0,14),cv=!Xd||devicePixelRatio>=2.5&&(/iPhone|iPad/.test(navigator.userAgent)||(navigator.hardwareConcurrency??4)>=8),ms={hilfe:{label:"Fahrhilfe",values:["viel","etwas","keine"],std:"etwas",hint:"Viel: das Auto lenkt und bremst mit. Etwas: es hält die Spur und bremst, wenn du zu schnell bist."},gas:{label:"Gas",values:["automatisch","selbst"],std:"automatisch",hint:""},lenkung:{label:"Lenkung",values:["ruhig","normal","direkt"],std:"normal",hint:""},kamera:{label:"Kamera",values:[...Lr],std:"Verfolger",hint:""},grafik:{label:"Grafik",values:["sparsam","mittel","hoch","ultra"],std:cv?"ultra":"hoch",hint:"Wird es zu langsam, rechnet das Spiel von selbst mit weniger Bildpunkten. Eine selbst gewählte Stufe bleibt."}},Ai=(e)=>{let t=ms[e];return[e==="grafik"?nn.get("stufe"):nn.get(e),e==="grafik"?nn.get("auto"):null].find((i)=>i&&t.values.includes(i))??t.std};document.body.classList.toggle("tv",Tn);document.body.innerHTML=`<canvas id="view"></canvas><div id="hud" hidden>
    <div id="pos" class="num"><b></b><small></small></div><div id="times"></div><div id="gap"></div><canvas id="mini" width="208" height="208"></canvas>
    <div id="gauge"><svg viewBox="0 0 190 80"><path d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#0009" stroke-width="11"/><path id="arc" d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#f3f1ea" stroke-width="7" pathLength="100" stroke-dasharray="0 200"/><path d="M160.500 42.500A84 84 0 0 1 178 76" fill="none" stroke="#ff3b1f" stroke-width="3" transform="translate(6 -3)"/></svg><b id="speed" class="num"></b><b id="gearN" class="num"></b><small>km/h</small></div></div>
  <div id="lights" class="lights" hidden><i></i><i></i><i></i><i></i><i></i></div><div id="say" class="num" style="position:fixed;pointer-events:none;text-shadow:0 2px 8px #000"></div>
  <div id="pads" hidden><div id="steer"></div><div id="feet"></div></div><div id="ctl" hidden><div id="wheel"><i></i></div><div id="gas" class="pedal">Gas</div><div id="brake" class="pedal">Bremse</div></div>
  <button id="backBtn" hidden data-do="back">Zurück auf die Strecke</button><button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div id="tower"></div><div id="feed"></div><main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;ht("#lights").style.position="fixed";var Lc=ht("#view"),oi=ht("#ui"),Ei=ht("#menu"),hv=ht("#hud"),qn=new oo,lt=null,$n=null,vs="";if(Tn)$n=new Tc(Lc,ht("#tower"),ht("#feed"));else try{lt=new Ec(Lc,Ai("grafik"))}catch{vs="Dieser Browser kann kein WebGL. Bitte Chrome oder Safari in aktueller Fassung nutzen."}var js=null,Yn=null,Bt=null,An=null,en=null,Dc="",Ka=!1,xs=!1,Dr="",Nr=null,Ac=new bc,Gi=(e)=>{if(js?.readyState===1)js.send(JSON.stringify(e))},eo=()=>Math.max(0,zc(nn.get("auto-modell")));function $d(){js=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/asphaltfieber?${new URLSearchParams({pid:lv,name:Wi,...Tn?{watch:"1"}:{}})}`),js.onopen=()=>{if(ht("#net").hidden=!0,!Tn)Gi({t:"car",v:sr[eo()].id})},js.onmessage=(e)=>{let t=JSON.parse(e.data);if(t.t==="lobby"){if(Yn=t,!Yn.running)Ac.reset(),An=null,en=null,Bt=null,$n?.stop();to(),Ti()}else if(t.t==="start"){if(Bt=t,Ac.reset(),en=null,Ka=!1,Qs(""),$n?.start(Bt),lt)An=new qa(Jn(Bt.track),Yn.you,Bt.seats.length,Gi),Fc="",ps=null;to(),Ti()}else{let n=Ac.take(t);if(!n)return;if(en=n,$n?.snap(en),An)An.snap(en),xv(en);if(en.over!==Ka)Ka=en.over,setTimeout(Ti,1800)}},js.onclose=()=>{ht("#net").hidden=!1,setTimeout($d,1000)}}function to(){let e=Yn;if(!e)return;if($n){if(!e.running)$n.show(e.settings.track);return}if(!lt)return;let t=Bt?.track??e.settings.track,n=Bt?Bt.seats:[{color:e.seats[e.you]?.color??0,car:eo()}],i=Bt?e.you:0,s=`${t}|${n.map((a)=>`${a.color}.${a.car}`)}|${i}|${lt.level}|${!!Bt}`;if(s===Dr){Nr=Bt?An:Nr;return}Dr=s,xs=!0,Nc();let r=Bt?An:new qa(Jn(t),0,1,()=>{});if(!Bt)r.snap({n:0,over:!1,ev:[],c:[uv(t)]});lt.load(Jn(t),n,i).then(()=>{if(Dr===s)Nr=r,xs=!1,Nc()}).catch((a)=>{console.error(a),xs=!1,vs="Die Strecke ließ sich nicht laden. Bitte die Seite neu laden.",Ti()})}var uv=(e)=>{let t=Jn(e),n=t.n-4;return[t.x[n]-Math.cos(t.h[n])*-2.7,t.z[n]+Math.sin(t.h[n])*-2.7,t.h[n],0,0,0,0,n,0,0,0,0,0,0,1,0,0,0]};function Nc(){let e=ht("#busy");if(!xs)return e?.remove();if(!e)e=document.createElement("div"),e.id="busy",e.className="busy",document.body.append(e);e.textContent="Strecke wird geladen …"}function Yd(){let e=new URL(location.href);if(Wi)e.searchParams.set("name",Wi),nn.set("name",Wi);history.replaceState(null,"",e),oi.innerHTML='<section class="door"><p>Verbinde …</p></section>',fetch("/api/info").then((t)=>t.json()).then((t)=>{let n=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);Dc=`${location.protocol}//${n&&t.advertisedHost?t.advertisedHost:location.host}/join`,Ti()}).catch(()=>{}),$d()}var Uc=(e)=>`<span class="chip" style="--c:${yn[e%8].a}"></span>`,Zd=()=>`<div class="two">${Object.keys(ms).map((e)=>`<fieldset><legend>${ms[e].label}</legend><div class="pick">${ms[e].values.map((t)=>`<button data-pref="${e}" data-v="${t}" aria-pressed="${Ai(e)===t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div>${ms[e].hint?`<small>${ms[e].hint}</small>`:""}</fieldset>`).join("")}</div>`,dv=()=>{Wi=(ht("#name")?.value??Wi).trim().slice(0,14)};function fv(){oi.innerHTML=`<section class="door"><h1>Asphaltfieber</h1><label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${Gt(Wi)}"></label><button class="go" data-do="join">Mitfahren</button><a href="/">Zur Startseite</a></section>`}var Rc="";function pv(){if(!Rc&&Dc&&"qrcode"in window){let e=window.qrcode(0,"M");e.addData(Dc),e.make(),Rc=e.createSvgTag({cellSize:4,margin:2,scalable:!0})}return Rc}function mv(e){let t=e.seats.find((o)=>!o.bot&&o.on),n=Xc.find((o)=>o.id===e.settings.track);if(Tn){oi.innerHTML=`<section class="tvlobby"><div><h1>Asphalt&shy;fieber</h1><p class="soft">Gefahren wird auf dem Handy. Hier läuft das Rennen von oben.</p></div><ol>${e.seats.map((o)=>`<li>${Uc(o.color)}<span class="who">${Gt(o.name)}</span></li>`).join("")}</ol><div><h2>${Gt(n.name)}</h2><p class="soft">${Gt(n.text)}, ${(Jn(n.id).length/1000).toFixed(1).replace(".",",")} km, ${e.settings.laps} ${e.settings.laps==="1"?"Runde":"Runden"}</p></div><div class="qr">${pv()}<p>Scannen und mitfahren${t?`<br><span class="soft">${Gt(t.name)} startet</span>`:""}</p></div></section>`;return}let i=e.seats[e.you],s=oi.querySelector(".scroll"),r=s?.scrollTop??0,a=[...oi.querySelectorAll("details")].map((o)=>o.open);oi.innerHTML=`${i?`<div class="mine"><button class="chip" data-do="color" style="--c:${yn[i.color].a}" aria-label="Andere Farbe">↻</button><span style="text-shadow:0 1px 4px #000">${yn[i.color].name}</span></div>`:""}<section class="lobby"><div class="scroll"><header><h1>Asphaltfieber</h1></header>
    ${vs?`<p>${vs}</p>`:""}${e.options.map((o)=>`<fieldset${e.boss?"":" disabled"}><legend>${Gt(o.label)}</legend><div class="pick">${o.values.map((l)=>`<button data-do="set" data-key="${o.key}" data-v="${l.v}" aria-pressed="${e.settings[o.key]===l.v}">${Gt(l.label)}</button>`).join("")}</div>${o.key==="track"?`<small>${Gt(n.text)}, ${(Jn(n.id).length/1000).toFixed(1).replace(".",",")} km</small>`:""}</fieldset>`).join("")}
    ${i?`<fieldset><legend>Dein Auto</legend><div class="pick">${sr.map((o,l)=>`<button data-do="car" data-v="${o.id}" aria-pressed="${l===eo()}">${o.name}</button>`).join("")}</div><small>${sr[eo()].text}. Alle Autos fahren gleich schnell.</small></fieldset>`:""}
    <div><h2>Am Start: ${e.seats.length} von ${e.max}</h2></div><ul class="seats">${e.seats.map((o,l)=>`<li class="${l===e.you?"me":""} ${o.on?"":"off"}">${Uc(o.color)}<span class="who">${Gt(o.name)}</span>${o.bot?e.boss?`<button data-do="bot" data-i="${l}" aria-label="Stärke ändern">${kd[o.bot]}</button>`:`<small>${kd[o.bot]}</small>`:""}${e.boss&&l!==e.you?`<button data-do="kick" data-i="${l}" aria-label="${Gt(o.name)} entfernen">×</button>`:""}</li>`).join("")}</ul>${e.boss&&e.seats.length<e.max?'<button class="add" data-do="bot+">+ Computerfahrer</button>':""}
    <details><summary>Meine Einstellungen</summary>${Zd()}</details>
    <details><summary>So wird gefahren</summary><ul><li>Handy quer halten. Linker Daumen: antippen und zur Seite ziehen lenkt.</li><li>Rechter Daumen: Bremse. Gas gibt das Auto von selbst, das lässt sich umstellen.</li><li>Vor der Kurve bremsen, nicht darin. Außen anfahren, innen treffen, außen raus.</li><li>Dicht hinter einem anderen Auto zieht dich der Windschatten.</li><li>Am Computer: Pfeiltasten oder WASD, C wechselt die Kamera, R setzt zurück.</li></ul></details>
    <small>Automodell „Car Concept“ von Eric Chadwick und Unity Fan, CC BY 4.0, verändert.</small></div>
    <footer>${e.boss?'<button class="go" data-do="start">Rennen starten</button>':`<p>${i?t?`${Gt(t.name)} startet das Rennen.`:"Wartet auf Mitspieler.":"Alle Plätze sind belegt. Du schaust zu."}</p>`}</footer></section>`,oi.querySelectorAll("details").forEach((o,l)=>{o.open=!!a[l]}),oi.querySelector(".scroll").scrollTop=r}function Ti(){let e=Yn;if(!e)return;let t=e.running&&!(en?.over&&Ka);if(document.body.classList.toggle("ended",e.running&&!t),$n)$n.ended=e.running&&!t;let n=t&&e.you>=0&&!Tn;if(hv.hidden=!t||Tn,ht("#pads").hidden=ht("#ctl").hidden=!n,ht("#menuBtn").hidden=!e.running||Tn,document.body.classList.toggle("manual",Ai("gas")==="selbst"),ht("#gas").hidden=Ai("gas")!=="selbst",!e.running)return qn.quiet(),Qs(""),ht("#lights").hidden=ht("#backBtn").hidden=!0,mv(e);if(t||!en||!Bt){oi.innerHTML=e.you<0&&!Tn?'<p class="spect">Du schaust zu und fährst beim nächsten Rennen mit.</p>':vs&&!Tn?`<p class="spect">${vs}</p>`:"";return}let i=en.c.map((o,l)=>({c:o,i:l})).sort((o,l)=>o.c[14]-l.c[14]),s=i.findIndex((o)=>o.i===e.you),r=Bt.seats[i[0].i].name,a=Math.min(...i.map((o)=>o.c[16]||1e9));oi.innerHTML=`<section class="result"><h1>${s===0?"Gewonnen!":s>0?`Platz ${s+1}`:`${Gt(r)} gewinnt`}</h1><ol>${i.map(({c:o,i:l},c)=>`<li class="${l===e.you?"me":""}"><b class="num">${c+1}</b>${Uc(Bt.seats[l].color)}<span class="who">${Gt(Bt.seats[l].name)}</span><span>${o[15]?c?`+${(o[15]-i[0].c[15]).toFixed(2)}`:gs(o[15]):"unterwegs"}</span></li>`).join("")}</ol>
    <p class="soft">${s>=0&&en.c[e.you][16]?`Deine beste Runde: ${gs(en.c[e.you][16])}. `:""}Schnellste Runde: ${a<1e9?`${gs(a)} (${Gt(Bt.seats[i.find((o)=>o.c[16]===a).i].name)})`:"keine"}</p>
    ${e.boss?'<div class="btns"><button class="go" data-do="again">Noch ein Rennen</button><button data-do="lobby">Strecke wechseln</button></div>':'<p class="soft">Gleich geht es weiter.</p>'}</section>`}function Cc(){if(Ei.innerHTML=`<h2>Menü</h2>${Zd()}<div class="btns"><button data-do="mute">Ton ${qn.on?"ausschalten":"einschalten"}</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${Yn?.boss?'<button data-do="lobby">Rennen abbrechen</button>':""}<a href="/" style="align-self:center">Spiel verlassen</a></div><small>${lt?`${Math.round(lt.fps)} Bilder pro Sekunde, ${lt.renderer.domElement.width} × ${lt.renderer.domElement.height} Bildpunkte, Stufe ${lt.level}<br>${Gt(lt.gpu)}${lt.note?`<br>${Gt(lt.note)}`:""}`:""}</small><button data-do="close" class="go">Weiterfahren</button>`,!Ei.open)Ei.showModal()}document.addEventListener("click",(e)=>{qn.unlock();let t=e.target.closest("[data-do],[data-pref],#menuBtn");if(!t)return;let n=t.dataset;if(t.id==="menuBtn")return Cc();if(n.pref){if(nn.set(n.pref==="grafik"?"stufe":n.pref,n.v),lt&&n.pref==="grafik")lt.pinned=!0,lt.setLevel(n.v),to();if(lt&&n.pref==="kamera")lt.cam3=Lr.indexOf(n.v);if(Ei.open)Cc(),Ti();else Ti();return}switch(n.do){case"join":return dv(),Yd();case"mute":return qn.set(!qn.on),Cc();case"full":return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),Ei.close();case"close":return Ei.close();case"back":return Gi({t:"in",back:!0});case"set":return Gi({t:"set",key:n.key,v:n.v});case"car":return nn.set("auto-modell",n.v),Gi({t:"car",v:n.v}),to(),Ti();case"start":case"again":Jd();break;case"lobby":Ei.close()}Gi({t:n.do,i:Number(n.i)})});function Jd(){if(!Xd||!document.fullscreenEnabled||document.fullscreenElement)return;document.documentElement.requestFullscreen().then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}var bn={steer:0,gas:!1,brake:!1},no=new Set,Ks=0;{let e=ht("#steer"),t=ht("#wheel i"),n=ht("#feet"),i=-1,s=0,r={ruhig:1.35,normal:1,direkt:0.72},a=()=>{t.style.transform=`translateX(${bn.steer*(Math.min(innerWidth*0.34,250)/2-31)}px)`};e.addEventListener("pointerdown",(h)=>{if(qn.unlock(),Jd(),i>=0)return;i=h.pointerId;try{e.setPointerCapture(i)}catch{}s=h.clientX}),e.addEventListener("pointermove",(h)=>{if(h.pointerId!==i)return;let u=ze(innerWidth*0.1,58,96)*r[Ai("lenkung")],d=h.clientX-s;if(Math.abs(d)>u)s+=d-Math.sign(d)*u,d=Math.sign(d)*u;let m=d/u;bn.steer=Math.sign(m)*Math.abs(m)**1.35,a()});let o=(h)=>{if(h.pointerId!==i)return;i=-1,bn.steer=0,a()};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);let l=new Map,c=()=>{let h=Ai("gas")==="selbst";bn.gas=bn.brake=!1;for(let u of l.values())if(h&&u>innerWidth-116-8)bn.gas=!0;else bn.brake=!0;ht("#gas").classList.toggle("on",bn.gas),ht("#brake").classList.toggle("on",bn.brake)};n.addEventListener("pointerdown",(h)=>{qn.unlock();try{n.setPointerCapture(h.pointerId)}catch{}if(l.set(h.pointerId,h.clientX),c(),bn.brake)Qa(8)}),n.addEventListener("pointermove",(h)=>{if(l.has(h.pointerId))l.set(h.pointerId,h.clientX),c()});for(let h of["pointerup","pointercancel"])n.addEventListener(h,(u)=>{l.delete(u.pointerId),c()})}window.addEventListener("keydown",(e)=>{if(document.activeElement instanceof HTMLInputElement||!Yn?.running||Ei.open)return;if(e.code==="Space"||e.code.startsWith("Arrow"))e.preventDefault();if(e.repeat)return;if(no.add(e.code),e.code==="KeyR")Gi({t:"in",back:!0});if(e.code==="KeyC"&&lt)lt.cam3=(lt.cam3+1)%3,nn.set("kamera",Lr[lt.cam3])});window.addEventListener("keyup",(e)=>no.delete(e.code));window.addEventListener("blur",()=>no.clear());window.addEventListener("contextmenu",(e)=>{if(Yn?.running)e.preventDefault()});document.addEventListener("touchmove",(e)=>{if(Yn?.running&&!Ei.open&&!e.target.closest?.(".result"))e.preventDefault()},{passive:!1});document.addEventListener("dblclick",(e)=>e.preventDefault());function gv(e){let t=(...l)=>l.some((c)=>no.has(c)),n=Number(t("ArrowRight","KeyD"))-Number(t("ArrowLeft","KeyA"));if(Ks+=ze(n-Ks,-0.09,0.07),!n&&Math.abs(Ks)<0.08)Ks=0;let i=n||Ks?Ks:bn.steer,s=bn.brake||t("ArrowDown","KeyS","Space")?1:0,r=Ai("gas")==="automatisch"||bn.gas||t("ArrowUp","KeyW")?1:0,a=Ai("hilfe"),o=a==="keine"?{steer:i,gas:r,brake:s}:Kc(An.track,e,{steer:i,gas:r,brake:s},a);return{...o,gas:o.brake>0.05?0:o.gas}}var ja=0;function Qs(e,t=1600){let n=ht("#say");n.textContent=e,ja=performance.now()+t}function xv(e){let t=An.you;for(let[n,i,s]of e.ev)if(i===t){if(n==="lap"&&e.c[i][12]<Bt.laps)Qs(e.c[i][12]===Bt.laps-1?"Letzte Runde":gs(s));else if(n==="fast")Qs(`Schnellste Runde ${gs(s)}`,2200);else if(n==="done")Qs(s===1?"Sieg!":`Im Ziel: Platz ${s}`,4000),Qa([60,50,120]);else if(n==="hit")qn.bump(s),Qa(Math.min(120,20+s*8))}}var Fc="",zd=0,Hd=-1,ps=null,fs={k:1,x:0,z:0},Oc=1,Ic=0;function Kd(e){return e>=0?e<1.5?6:0:ze(Math.floor(e+5)+1,0,5)*(e>-5?1:0)}function Gd(e){let t=e===null?0:Kd(e);if(t===Hd)return;Hd=t;let n=ht("#lights");if(n.hidden=t===0||t===6,n.querySelectorAll("i").forEach((i,s)=>i.classList.toggle("on",s<t)),t>=1&&t<=5)qn.beep(440,0.14);if(t===6){if(qn.beep(880,0.5),e!==null&&e<0.6)Qs("Los!",900),Qa(60)}}function vv(e,t,n){let i=t.you,s=t.cars[i],r=n.c[i];if(!s||!r)return;let a=Br(s.u,Oc);Oc=a.g;let o=String(Math.round(Math.abs(s.u)*3.6));if(ht("#speed").textContent=o,ht("#arc").setAttribute("stroke-dasharray",`${(a.rpm*100).toFixed(1)} 200`),ht("#arc").setAttribute("stroke",a.rpm>0.93?"#ff5a1f":"#f3f1ea"),ht("#gearN").textContent=s.u<-0.5?"R":String(a.g),e-zd<100)return;zd=e;let l=Math.max(0,t.time),c=Bt.laps,h=n.c.map((v,M)=>({x:v,i:M})).sort((v,M)=>v.x[14]-M.x[14]),u=r[14]-1,d=h[u-1],m=h[u+1],x=(v,M)=>(Math.abs(v[13]-M[13])/Math.max(20,M[3])).toFixed(1),_=(v)=>Gt(Bt.seats[v].name),p=`${r[14]}|${n.c.length}|${Math.min(c,r[12]+1)}|${d?`${_(d.i)} +${x(d.x,r)}`:""}|${m?`${_(m.i)} −${x(r,m.x)}`:""}`;if(p!==Fc)Fc=p,ht("#pos b").textContent=String(r[14]),ht("#pos small").textContent=`/${n.c.length}`,ht("#gap").innerHTML=t.time<0?"":`${d?`<span>vor dir: ${_(d.i)} ${x(d.x,r)} s</span>`:"<span>Du führst</span>"}${m?`<span style="opacity:.75">hinter dir: ${_(m.i)} ${x(m.x,r)} s</span>`:""}`;ht("#times").innerHTML=`<b>Runde ${Math.min(c,r[12]+1)}/${c}</b><br>${gs(l,1)}${r[16]?`<br>Beste ${gs(r[16])}`:""}${s.draft>0.25?"<br>Windschatten":""}`;let g=t.track;Ic=Math.cos(s.h-g.h[s.i])<-0.2&&s.u>2||Math.abs(s.u)<1.5&&t.time>3&&!r[15]?Ic+1:0,ht("#backBtn").hidden=Ic<14;let E=ht("#mini"),w=E.getContext("2d");if(!ps){ps=new Path2D;let v=-Math.max(...g.x),M=-Math.min(...g.x),f=-Math.max(...g.z),y=-Math.min(...g.z),A=184/Math.max(M-v,y-f);fs={k:A,x:104-(v+M)/2*A,z:104-(f+y)/2*A},g.x.forEach((I,P)=>ps.lineTo(-I*A+fs.x,-g.z[P]*A+fs.z)),ps.closePath()}w.clearRect(0,0,208,208),w.lineJoin="round",w.lineWidth=11,w.strokeStyle="#0009",w.stroke(ps),w.lineWidth=5,w.strokeStyle="#f3f1ea",w.stroke(ps);for(let{i:v}of[...h].reverse().sort((M,f)=>Number(M.i===i)-Number(f.i===i))){let M=t.cars[v];w.fillStyle=yn[Bt.seats[v].color%8].a,w.strokeStyle=v===i?"#ff5a1f":"#fff",w.lineWidth=v===i?5:2,w.beginPath(),w.arc(-M.x*fs.k+fs.x,-M.z*fs.k+fs.z,v===i?9:7,0,7),w.fill(),w.stroke()}}function _v(e){let t=e.cars[Math.max(0,e.you)],n=Br(t.u,Oc),i=null,s=60;e.cars.forEach((a,o)=>{if(o===e.you)return;let l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(h<s){s=h;let u=-(l*Math.cos(t.h)-c*Math.sin(t.h))/Math.max(3,h),d=Math.sin(a.h)*a.u-Math.sin(t.h)*t.u,m=Math.cos(a.h)*a.u-Math.cos(t.h)*t.u;i={dist:h,pan:ze(u,-0.9,0.9),rpm:Br(a.u,1).rpm,closing:-(d*l+m*c)/Math.max(1,h)}}});let r=e.time<0;qn.update({rpm:r?0.24+0.4*Math.max(0,Math.sin(e.time*3.1))**3:n.rpm,load:r?0.3:t.in.gas,speed:Math.abs(t.u),slip:t.slip,off:t.off,near:i})}var Wd=performance.now(),Pc=0;function jd(e){requestAnimationFrame(jd);let t=Math.min(0.25,(e-Wd)/1000);if(Wd=e,ja&&e>ja)ht("#say").textContent="",ja=0;if($n){$n.draw(),Gd($n.time);return}if(An)An.run(t,gv),Gd(en?An.time:null);if(!lt||!Nr||xs||!lt.ready)return;Pc+=t;let n=Nr;if(n!==An){if(Yn?.running)return;lt.frame(n,t,0.42+0.4*Math.sin(Pc*0.22),0,!0);return}let s=n.time<-5?ze((n.time+ci)/2,0,1):null,r=!!en?.c[n.you]?.[15];if(lt.frame(n,t,s??(r?0.5+0.45*Math.sin(Pc*0.3):null),Kd(n.time)),en)vv(e,n,en);_v(n)}if(lt)lt.pinned=!!nn.get("stufe");if(lt)lt.onDrop=(e)=>{if(nn.get("stufe"))nn.set("stufe",e);else nn.set("auto",e);Dr=Dr.replace(/\|(mittel|hoch|ultra)\|/,`|${e}|`)};Lc.addEventListener("webglcontextlost",(e)=>{if(!lt)return;e.preventDefault();let t=ms.grafik.values,n=t.indexOf(lt.level),i=()=>setTimeout(()=>location.reload(),300);if(document.hidden)return document.addEventListener("visibilitychange",i,{once:!0});if(!n)return vs="Der Grafikchip ist ausgestiegen. Bitte andere Tabs schließen und die Seite neu laden.",xs=!1,lt=null,Nc(),Ti();nn.set(nn.get("stufe")?"stufe":"auto",t[n-1]),i()});if(lt)lt.cam3=Math.max(0,Lr.indexOf(Ai("kamera")));requestAnimationFrame(jd);window.af={ctl:bn,send:Gi,get drive(){return An},get lobby(){return Yn},get snap(){return en},get stage(){return lt},get loading(){return xs}};if(Tn||Wi)Yd();else fv();
