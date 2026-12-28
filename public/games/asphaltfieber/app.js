var Ut=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),ad={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}};var fx=ad.get("kit-mute")==="1";var _n=1.1,sc=14.5,rc=0.0013,ac=13.5;var Ot=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),Oe=(e,t,n)=>e<t?t:e>n?n:e,Zt=(e,t,n)=>e+(t-e)*n;function xi(e,t,n){let i=e.length;for(let s=0;s<t;s++){let r=0;for(let o=-n;o<=n;o++)r+=e[(o+i)%i];let a=Array(i);for(let o=0;o<i;o++)a[o]=r/(2*n+1),r+=e[(o+n+1)%i]-e[(o-n+i)%i];e=a}return e}function od(e){let t=e.points,n=t.length,i=[];for(let N=0;N<n;N++)for(let C=0;C<80;C++){let P=C/80,X=[-1,0,1,2].map((K)=>t[(N+K+n)%n]);i.push([0,1,2].map((K)=>{let[B,Q,q,ne]=X.map((Se)=>Se[K]);return 0.5*(2*Q+(q-B)*P+(2*B-5*Q+4*q-ne)*P*P+(3*Q-B-3*q+ne)*P*P*P)}))}let s=[0];i.forEach((N,C)=>{let P=i[(C+1)%i.length];s.push(s[C]+Math.hypot(P[0]-N[0],P[1]-N[1]))});let r=s[i.length],a=Math.round(r/4),o=[],l=[],c=[];for(let N=0,C=0;N<a;N++){let P=N/a*r;while(s[C+1]<P)C++;let X=(P-s[C])/(s[C+1]-s[C]),K=i[C],B=i[(C+1)%i.length];o.push(Zt(K[0],B[0],X)),l.push(Zt(K[1],B[1],X)),c.push(Zt(K[2],B[2],X))}o=xi(o,3,3),l=xi(l,3,3),c=xi(c,3,8);let h=0;for(let N=0;N<a;N++)h+=Math.hypot(o[(N+1)%a]-o[N],l[(N+1)%a]-l[N]);let d=h/a,u=o.map((N,C)=>Math.atan2(o[(C+1)%a]-o[(C-1+a)%a],l[(C+1)%a]-l[(C-1+a)%a])),f=xi(u.map((N,C)=>Ot(u[(C+1)%a]-u[(C-1+a)%a])/(2*d)),1,2),x=xi(f.map((N)=>Oe(N*4,-0.07,0.07)),2,4),y=(N)=>{let C=f.map((X,K)=>{let B=-N*X,Q=e.half+(B>0.002?7:X*N>0.004?17:8);if(B>0.0001)Q=Math.min(Q,0.72/B);let q=-Math.cos(u[K])*N,ne=Math.sin(u[K])*N;for(let Se=0;Se<a;Se+=2){if(Math.min(Math.abs(K-Se),a-Math.abs(K-Se))*d<90)continue;let ie=o[Se]-o[K],le=l[Se]-l[K],V=Math.hypot(ie,le);if(V<90&&ie*q+le*ne>V*0.3)Q=Math.min(Q,V/2-2)}return Math.max(Q,e.half+1.1+0.8)}),P=C.map((X,K)=>{let B=99;for(let Q=-5;Q<=5;Q++)B=Math.min(B,C[(K+Q+a)%a]);return B});return xi(P,2,4)},p=y(1),g=y(-1),S=Array(a).fill(0),A=e.half-1.25;for(let N of[16,8,4,2,1])for(let C=0;C<260;C++)for(let P=0;P<a;P++){let X=(P-N+a)%a,K=(P+N)%a,B=Math.cos(u[P]),Q=Math.sin(u[P]),q=o[X]-Math.cos(u[X])*S[X],ne=l[X]+Math.sin(u[X])*S[X],Se=o[K]-Math.cos(u[K])*S[K],he=l[K]+Math.sin(u[K])*S[K];S[P]=Oe(S[P]+0.6*(((q+Se)/2-o[P])*-B+((ne+he)/2-l[P])*Q-S[P]),-A,A)}S=xi(S,2,2);let w=o.map((N,C)=>N-Math.cos(u[C])*S[C]),M=l.map((N,C)=>N+Math.sin(u[C])*S[C]),T=w.map((N,C)=>Math.atan2(w[(C+1)%a]-w[(C-1+a)%a],M[(C+1)%a]-M[(C-1+a)%a])),b=xi(T.map((N,C)=>Math.abs(Ot(T[(C+1)%a]-T[(C-1+a)%a]))/Math.hypot(w[(C+1)%a]-w[(C-1+a)%a],M[(C+1)%a]-M[(C-1+a)%a])),1,2).map((N)=>Math.min(86,Math.sqrt(14.065/Math.max(0.0001,N-0.001261))));for(let N=2*a;N--;){let C=N%a,P=(N+1)%a;b[C]=Math.min(b[C],Math.sqrt(b[P]**2+2*d*(11.61+0.0011*b[P]**2)))}let I=[];for(let N=0;N<a;N++)if(Math.abs(f[N])>0.0075&&Math.abs(f[(N-1+a)%a])<=0.0075){let C=N,P=N;while(Math.abs(f[C%a])>0.0075&&C<N+a){if(Math.abs(f[C%a])>Math.abs(f[P%a]))P=C;C++}if((C-N)*d>14)I.push({from:N*d,to:C%a*d,apex:P%a*d,dir:f[P%a]>0?1:-1,radius:1/Math.abs(f[P%a])})}let{points:O,...D}=e;return{...D,n:a,step:d,length:h,x:o,y:c,z:l,h:u,k:f,bank:x,left:g,right:p,line:S,speed:b,corners:I}}var La=[{id:"nebeltal",name:"Nebeltal",theme:"morgen",text:"Schnelle Bögen durch den Wald im Morgenlicht",half:6,points:[[0,-260,0],[0,-120,0],[0,40,1],[-6,190,3],[-60,290,6],[-170,310,10],[-250,240,14],[-262,130,16],[-330,50,17],[-440,60,15],[-520,0,12],[-515,-110,9],[-430,-160,8],[-330,-130,9],[-245,-165,9],[-225,-260,6],[-265,-350,4],[-240,-440,2],[-140,-470,1],[-40,-430,0],[0,-345,0]]},{id:"steinheide",name:"Steinheide",theme:"nachmittag",text:"Lange Gerade, harte Bremszonen, Kiefern",half:6.5,points:[[0,-340,0],[0,-170,0],[0,0,0],[0,170,1],[-8,330,2],[-60,400,2],[-120,355,3],[-128,270,4],[-180,205,6],[-270,215,8],[-330,290,8],[-420,300,7],[-470,220,5],[-430,120,3],[-330,70,2],[-215,60,1],[-150,0,0],[-170,-90,1],[-270,-120,3],[-370,-150,5],[-400,-250,5],[-340,-330,4],[-240,-320,3],[-165,-375,2],[-90,-450,1],[-18,-430,0]]},{id:"kap-brise",name:"Kap Brise",theme:"kueste",text:"Fließende Straße entlang der Küste",half:6,points:[[0,-300,0],[0,-150,0],[0,0,1],[16,140,3],[80,230,6],[90,340,9],[20,420,12],[-90,420,14],[-150,340,14],[-140,235,12],[-200,150,10],[-310,150,9],[-390,80,8],[-380,-30,7],[-290,-80,6],[-190,-50,5],[-105,-100,4],[-110,-200,4],[-200,-250,4],[-300,-290,3],[-310,-400,2],[-220,-470,1],[-100,-480,0],[-20,-420,0]]}],oc=La,ic=new Map;function Xn(e){let t=La.find((i)=>i.id===e)??La[0],n=ic.get(t.id);if(!n)ic.set(t.id,n=od(t));return n}var It=(e,t,n)=>{let i=(n/t.step%t.n+t.n)%t.n,s=Math.floor(i)%t.n;return Zt(e[s],e[(s+1)%t.n],i-Math.floor(i))},lc=(e,t)=>{let n=(t/e.step%e.n+e.n)%e.n,i=Math.floor(n)%e.n;return e.h[i]+Ot(e.h[(i+1)%e.n]-e.h[i])*(n-Math.floor(n))};function Mt(e,t,n){let i=lc(e,t);return{x:It(e.x,e,t)-Math.cos(i)*n,z:It(e.z,e,t)+Math.sin(i)*n,y:It(e.y,e,t)+n*It(e.bank,e,t),h:i}}function Da(e,t,n,i,s){let r=e.n,a=(x)=>(e.x[x]-t)**2+(e.z[x]-n)**2,o=i;if(o<0){o=0;for(let x=1;x<r;x++)if(a(x)<a(o))o=x}else for(let x=0;x<12;x++){let y=(o+1)%r,p=(o-1+r)%r,g=a(o);if(a(y)<g)o=y;else if(a(p)<g)o=p;else break}let l=Math.cos(e.h[o]),c=Math.sin(e.h[o]),h=t-e.x[o],d=n-e.z[o],u=-h*l+d*c,f=(h*c+d*l)/Oe(1+e.k[o]*u,0.3,2);s.i=o,s.s=o*e.step+Oe(f,-e.step,e.step),s.d=u+0.5*e.k[o]*f*f}var fn=0.016666666666666666,ld=4.6,cc=2.05,cd=83,hc=330,hd=hc/cd**3,ud=2.8,Ua=(e,t,n)=>{let i={x:0,z:0,h:0,u:0,v:0,r:0,st:0,i:0,s:0,d:0,help:0,in:{steer:0,gas:0,brake:0},slip:0,off:!1,draft:0,hit:0};return uc(e,i,t,n),i};function uc(e,t,n,i){let s=(Math.round(n/e.step)%e.n+e.n)%e.n,r=n-Math.round(n/e.step)*e.step;t.h=e.h[s],t.x=e.x[s]+Math.sin(t.h)*r-Math.cos(t.h)*i,t.z=e.z[s]+Math.cos(t.h)*r+Math.sin(t.h)*i,t.u=t.v=t.r=t.st=0,Da(e,t.x,t.z,s,t)}var dc=(e)=>sc+rc*e*e;function dd(e,t,n){let i=t.in,s=Math.abs(t.u),r=Oe(i.steer,-1,1),a=(Math.abs(r)<Math.abs(t.st)||r*t.st<0?5.5:3.6)*fn;t.st+=Oe(r-t.st,-a,a),t.off=Math.abs(t.d)>e.half+_n;let o=t.off?0.5:1,l=dc(t.u)*o,c=-hd*t.u*s*(1-0.42*t.draft)-0.12*Math.sign(t.u),h=e.n,d=(e.y[(t.i+1)%h]-e.y[(t.i-1+h)%h])/(2*e.step);c-=9.8*d*Math.cos(Ot(t.h-e.h[t.i]));let u=n?1:Oe(i.brake,0,1),f=n?0:Oe(i.gas,0,1)*(1-u);if(c+=f*Math.min(9.6*o,hc*(1+t.help)/Math.max(6,s)),t.off)c-=Math.sign(t.u)*Math.min(s*2,2.6+s*0.1);let x=u*0.42,y=u*(ac+0.0011*t.u*t.u)*o;if(y>0){if(t.u>0.4)c-=y;else if(!n&&t.u>-9&&u>0.5)c-=4.5;else if(n)t.u*=0.8}let p=0.42/(1+(s/17)**1.55)+0.012,g=-t.st*p*t.u/ud,S=l*1.07/Math.max(4,s),A=Oe(g,-S,S);t.r+=(A-t.r)*Math.min(1,fn*(t.off?5:9.5));let w=Oe(-t.v*11,-1,1)*Math.min(Math.abs(t.v*11),l*(1-x*0.5));t.slip=Oe((Math.abs(t.u*t.r)+Math.abs(t.v)*2.2)/Math.max(1,l)-0.8,0,1)*(s>4?1:0)+(u>0.85&&s>12?0.18:0),c-=Math.sign(t.u)*Math.abs(t.v)*0.55;let M=t.u+(c+t.v*t.r*0.5)*fn;t.v+=(w-t.u*t.r)*fn,t.v=Oe(t.v,-14,14),t.u=t.u>0.4&&M<0?0:M,t.h=Ot(t.h+t.r*fn);let T=Math.sin(t.h),m=Math.cos(t.h);t.x+=(T*t.u+m*t.v)*fn,t.z+=(m*t.u-T*t.v)*fn}function fd(e,t){Da(e,t.x,t.z,t.i,t);let n=e.h[t.i]+e.k[t.i]*(t.s-t.i*e.step),i=Ot(t.h-n),s=Math.abs(Math.sin(i))*(ld/2)+Math.abs(Math.cos(i))*(cc/2),r=t.d>0?e.right[t.i]-s:e.left[t.i]-s,a=Math.abs(t.d)-r;if(a<=0)return;let o=Math.sign(t.d),l=-Math.cos(n)*o,c=Math.sin(n)*o;t.x-=l*a,t.z-=c*a,t.d-=o*a;let h=Math.sin(t.h),d=Math.cos(t.h),u=h*t.u+d*t.v,f=d*t.u-h*t.v,x=u*l+f*c;if(x>0){u-=l*x*1.25,f-=c*x*1.25;let y=1-Oe(x*0.022,0.0015,0.45);u*=y,f*=y,t.u=h*u+d*f,t.v=d*u-h*f,t.hit=Math.max(t.hit,x);let p=Math.abs(i)<Math.PI/2?-i:Ot(Math.PI-i);t.r+=Oe(p*5,-2.5,2.5)*Math.min(1,0.25+x*0.08)}}function pd(e,t){if((e.x-t.x)**2+(e.z-t.z)**2>30)return;let n=cc/2+0.03,i=[-1.42,0,1.42],s=0,r=0,a=0,o=0,l=0;for(let x of i)for(let y of i){let p=t.x+Math.sin(t.h)*y-e.x-Math.sin(e.h)*x,g=t.z+Math.cos(t.h)*y-e.z-Math.cos(e.h)*x,S=Math.hypot(p,g)||0.01;if(2*n-S>s)s=2*n-S,r=p/S,a=g/S,o=x,l=y}if(s<=0)return;e.x-=r*s*0.5,e.z-=a*s*0.5,t.x+=r*s*0.5,t.z+=a*s*0.5;let c=(x)=>[Math.sin(x.h)*x.u+Math.cos(x.h)*x.v,Math.cos(x.h)*x.u-Math.sin(x.h)*x.v],h=c(e),d=c(t),u=(h[0]-d[0])*r+(h[1]-d[1])*a;if(u<=0)return;let f=u*0.6;for(let[x,y,p,g]of[[e,h,-1,o],[t,d,1,l]]){let S=y[0]+r*f*p,A=y[1]+a*f*p,w=Math.sin(x.h),M=Math.cos(x.h);x.u=w*S+M*A,x.v=M*S-w*A,x.r+=Oe((r*M-a*w)*p*g*f*0.09,-0.5,0.5),x.hit=Math.max(x.hit,u)}}function pr(e,t,n){for(let i of t)if(i.draft=0,i.hit=0,i.u>30){for(let s of t)if(s!==i){let r=s.x-i.x,a=s.z-i.z,o=Math.sin(i.h),l=Math.cos(i.h),c=r*o+a*l,h=Math.abs(r*l-a*o);if(c>4&&c<42&&h<1.2+c*0.03)i.draft=Math.max(i.draft,1-c/46)}}for(let i of t)dd(e,i,n);for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++)pd(t[i],t[s]);for(let i of t)fd(e,i)}var Na=[0,17,28,40,53,67,90];function mr(e,t){let n=Math.abs(e),i=Oe(t||1,1,6);while(i<6&&n>Na[i]*0.97)i++;while(i>1&&n<Na[i-1]*0.8)i--;return{g:i,rpm:Oe(0.16+0.84*(n/Na[i]),0.16,1)}}function md(e,t,n){let i=Oe(7+Math.abs(t.u)*0.42,9,38),s=Mt(e,t.s+i,n),r=s.x-t.x,a=s.z-t.z,o=Ot(Math.atan2(r,a)-t.h-Math.atan2(t.v,Math.max(3,t.u))*0.3),l=Math.hypot(r,a),c=2*Math.sin(o)/Math.max(3,l),h=Math.abs(t.u),d=0.42/(1+(h/17)**1.55)+0.012;return Oe(-c*2.8/d,-1,1)}var gd=(e,t)=>It(e.speed,e,t.s+2+t.u*0.06);function fc(e,t,n,i){if(t.u<=6||Math.abs(Ot(t.h-e.h[t.i]))>1.2)return n;let s=i==="viel",r=e.half-1.2,a=s?It(e.line,e,t.s+t.u*0.4)*0.8:Oe(t.d,-r,r),o=md(e,t,Oe(a+n.steer*(s?3.4:0),-r,r)),l=s?Oe(o*0.8+n.steer*0.55,-1,1):Oe(n.steer+o*(1-Math.abs(n.steer)*0.8),-1,1),c=t.u-gd(e,t)*(s?0.93:1);return c>0?{steer:l,gas:0,brake:Math.max(n.brake,Oe(c*0.3,0,s?1:0.85))}:{...n,steer:l}}var Qn=7;var pc={get:()=>{try{return localStorage.getItem("af-ton")}catch{return null}},set:(e)=>{try{localStorage.setItem("af-ton",e)}catch{}}};class Fa{on=pc.get()!=="aus";ctx=null;main;me;other;noise;wind;tyre;dirt;rpm=0.2;unlock(){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();t.connect(e.destination),this.main=e.createGain(),this.main.gain.value=0,this.main.connect(t),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;let i=(s,r,a)=>{let o=e.createBufferSource(),l=e.createBiquadFilter(),c=e.createGain();return o.buffer=this.noise,o.loop=!0,l.type=s,l.frequency.value=r,l.Q.value=a,c.gain.value=0,o.connect(l).connect(c).connect(this.main),o.start(),{f:l,g:c}};this.wind=i("bandpass",700,0.6),this.tyre=i("bandpass",1150,5),this.dirt=i("lowpass",260,0.8),this.me=this.voice(),this.other=this.voice()}if(this.ctx.state!=="running")this.ctx.resume()}voice(){let e=this.ctx,t=e.createGain(),n=e.createWaveShaper(),i=e.createBiquadFilter(),s=e.createGain(),r="createStereoPanner"in e?e.createStereoPanner():null,a=new Float32Array([0,0.7,1,0.55,0.62,0.3,0.34,0.16,0.2,0.1,0.1,0.05,0.07]),o=e.createPeriodicWave(a,new Float32Array(a.length)),l=(f,x)=>{let y=e.createOscillator(),p=e.createGain();return x?y.setPeriodicWave(o):y.type="sawtooth",p.gain.value=f,y.connect(p).connect(t),y.start(),y},c=l(0.5,!0),h=l(0.34,!1),d=l(0.16,!1),u=new Float32Array(257);for(let f=0;f<257;f++){let x=f/128-1;u[f]=Math.tanh(x*2.6+0.25)-0.24}if(n.curve=u,i.type="lowpass",i.Q.value=0.9,s.gain.value=0,t.connect(n).connect(i).connect(s),r)s.connect(r).connect(this.main);else s.connect(this.main);return{a:c,b:h,c:d,low:i,out:s,pan:r}}set(e){if(this.on=e,pc.set(e?"an":"aus"),!e)this.quiet()}quiet(){if(this.ctx)this.main.gain.setTargetAtTime(0,this.ctx.currentTime,0.08)}rev(e,t,n,i,s=1){let r=this.ctx.currentTime,a=(1100+t*6900)/60*3*s,o=(l,c,h=0.03)=>l.setTargetAtTime(c,r,h);o(e.a.frequency,a/2),o(e.b.frequency,a),o(e.c.frequency,a*1.503),o(e.low.frequency,260+t*1500+n*2300),o(e.out.gain,i*(0.35+0.4*n+0.25*t),0.04)}update(e){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let t=this.ctx.currentTime;this.main.gain.setTargetAtTime(0.75,t,0.1),this.rpm+=(e.rpm-this.rpm)*0.35,this.rev(this.me,this.rpm,e.load,0.2);let n=e.near;if(this.rev(this.other,n?.rpm??0.3,0.8,n?0.16/(1+(n.dist/9)**2):0,0.94*(1+(n?.closing??0)/340)),n&&this.other.pan)this.other.pan.pan.setTargetAtTime(n.pan,t,0.05);let i=e.speed/80;this.wind.g.gain.setTargetAtTime(i*i*0.22,t,0.1),this.wind.f.frequency.setTargetAtTime(400+i*900,t,0.1),this.tyre.g.gain.setTargetAtTime(e.off?0:Math.max(0,e.slip-0.15)*0.42,t,0.05),this.tyre.f.frequency.setTargetAtTime(950+e.slip*420,t,0.05),this.dirt.g.gain.setTargetAtTime(e.off?Math.min(0.7,e.speed/30):0,t,0.05)}beep(e,t,n=0.16){this.hitTone("square",e,e,t,n)}bump(e){if(this.hitTone("triangle",130,38,0.22,Math.min(0.7,0.12+e*0.05)),!this.ctx||!this.on)return;let t=this.ctx,n=t.createBufferSource(),i=t.createGain(),s=t.createBiquadFilter();n.buffer=this.noise,s.type="bandpass",s.frequency.value=1800,i.gain.setValueAtTime(Math.min(0.5,e*0.05),t.currentTime),i.gain.exponentialRampToValueAtTime(0.001,t.currentTime+0.3),n.connect(s).connect(i).connect(this.main),n.start(t.currentTime,Math.random()),n.stop(t.currentTime+0.3)}hitTone(e,t,n,i,s){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let r=this.ctx,a=r.createOscillator(),o=r.createGain(),l=r.currentTime;this.main.gain.setTargetAtTime(0.75,l,0.02),a.type=e,a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(n,l+i),o.gain.setValueAtTime(s,l),o.gain.exponentialRampToValueAtTime(0.001,l+i),a.connect(o).connect(this.main),a.start(l),a.stop(l+i)}}var Wc="188";var Vc=0,lo=1,Xc=2;var Xs=1,qc=2,bs=3,Ms=0,jt=1,Gt=2,Hi=0,qs=1,$s=2,co=3,ho=4,$c=5;var Ss=100,Yc=101,Zc=102,Jc=103,Kc=104,jc=200,Qc=201,eh=202,th=203,nh=204,ih=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,fh=0,ph=1,mh=2,uo=3,gh=4,xh=5,vh=6,_h=7,yh=0,bh=1,Mh=2,Cn=0,fo=1,po=2,mo=3,go=4,Ys=5,xo=6,vo=7;var Gi=301,Mi=302,Zs=303,Js=304,Ks=1000,Vr=1001,Sh=1002,Mn=1003,Xr=1004;var _o=1005;var In=1006,wh=1007;var Si=1008;var Bn=1009,Eh=1010,Th=1011,js=1012,yo=1013,wi=1014,Zn=1015,Sn=1016,bo=1017,Mo=1018,Wi=1020,Ah=35902,Rh=35899,Ch=1021,Ih=1022,li=1023,Vi=1026,ci=1027,Ph=1028,So=1029,Xi=1030,wo=1031;var Eo=1033,qr=33776,$r=33777,Yr=33778,Zr=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,Jr=37490,Uo=37491,Fo=37808,Oo=37809,Bo=37810,ko=37811,zo=37812,Ho=37813,Go=37814,Wo=37815,Vo=37816,Xo=37817,qo=37818,$o=37819,Yo=37820,Zo=37821,Jo=36492,Ko=36494,jo=36495,Qo=36283,el=36284,Kr=36285,tl=36286;var nl=0,Lh=1,qi="",ws="srgb",il="srgb-linear",sl="linear",yt="srgb";var rl=7681;var al=517;var Dh=512,Nh=513,Uh=514,ol=515,Fh=516,Oh=517,ll=518,cl=519;var hl="300 es",ul=2000;function xd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")vd.Float16Array=Float16Array;function _d(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Bh(){let e=Vs("canvas");return e.style.display="block",e}var mc={},ys=null;function dl(...e){let t="THREE."+e.shift();if(ys)ys("log",t,...e);else console.log(t,...e)}function kh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ge(...e){e=kh(e);let t="THREE."+e.shift();if(ys)ys("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ke(...e){e=kh(e);let t="THREE."+e.shift();if(ys)ys("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Rn(...e){let t=e.join(" ");if(t in mc)return;mc[t]=!0,Ge(...e)}function zh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Hh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class hi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,Wr=180/Math.PI;function Qs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function tt(e,t,n){return Math.max(t,Math.min(n,e))}function yd(e,t){return(e%t+t)%t}function Ba(e,t,n){return(1-n)*e+n*t}function jr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function fl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Md(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class Ye{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ui{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],x=s[r+3];if(h!==x||o!==d||l!==u||c!==f){let y=o*d+l*u+c*f+h*x;if(y<0)d=-d,u=-u,f=-f,x=-x,y=-y;let p=1-a;if(y<0.9995){let g=Math.acos(y),S=Math.sin(g);p=Math.sin(p*g)/S,a=Math.sin(a*g)/S,o=o*p+d*a,l=l*p+u*a,c=c*p+f*a,h=h*p+x*a}else{o=o*p+d*a,l=l*p+u*a,c=c*p+f*a,h=h*p+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-a*u,e[t+2]=l*f+c*u+a*d-o*h,e[t+3]=c*f-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ka=new H,gc=new ui;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],x=i[0],y=i[3],p=i[6],g=i[1],S=i[4],A=i[7],w=i[2],M=i[5],T=i[8];return s[0]=r*x+a*g+o*w,s[3]=r*y+a*S+o*M,s[6]=r*p+a*A+o*T,s[1]=l*x+c*g+h*w,s[4]=l*y+c*S+h*M,s[7]=l*p+c*A+h*T,s[2]=d*x+u*g+f*w,s[5]=d*y+u*S+f*M,s[8]=d*p+u*A+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var za=new $e,xc=new $e().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),vc=new $e().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Sd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:xc,fromXYZ:vc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:xc,fromXYZ:vc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var st=Sd();function ai(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function _s(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var as;class pl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(as===void 0)as=Vs("canvas");as.width=e.width,as.height=e.height;let i=as.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ai(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ai(t[n]/255)*255);else t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var wd=0;class er{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ha(i[r].image));else s.push(Ha(i[r]))}else s=Ha(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ha(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return pl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ge("Texture: Unable to serialize Texture."),{}}var Ed=0,Ga=new H;class Vt extends hi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Vt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Qs(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=300;Vt.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],f=o[9],x=o[2],y=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-x)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+x)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(u+1)/2,w=(p+1)/2,M=(c+d)/4,T=(h+x)/4,m=(f+y)/4;if(S>A&&S>w)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=M/n,s=T/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=M/i,s=m/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=T/s,i=m/s;return this.set(n,i,s,t),this}let g=Math.sqrt((y-f)*(y-f)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-f)/g,this.y=(h-x)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ml extends hi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Vt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new er(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends ml{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Qr extends Vt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gl extends Vt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=f,p[11]=x,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/os.setFromMatrixColumn(e,0).length(),s=1/os.setFromMatrixColumn(e,1).length(),r=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,f=a*c,x=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+f*l,t[5]=d-x*l,t[9]=-a*o,t[2]=x-d*l,t[6]=f+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,f=l*c,x=l*h;t[0]=d+x*a,t[4]=f*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-f,t[6]=x+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,f=l*c,x=l*h;t[0]=d-x*a,t[4]=-r*h,t[8]=f+u*a,t[1]=u+f*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,f=a*c,x=a*h;t[0]=o*c,t[4]=f*l-u,t[8]=d*l+x,t[1]=o*h,t[5]=x*l+d,t[9]=u*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=x-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*o,u=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+x,t[5]=r*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=a*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,Ad)}lookAt(e,t,n){let i=this.elements;if(yn.subVectors(e,t),yn.lengthSq()===0)yn.z=1;if(yn.normalize(),vi.crossVectors(n,yn),vi.lengthSq()===0){if(Math.abs(n.z)===1)yn.x+=0.0001;else yn.z+=0.0001;yn.normalize(),vi.crossVectors(n,yn)}return vi.normalize(),gr.crossVectors(yn,vi),i[0]=vi.x,i[4]=gr.x,i[8]=yn.x,i[1]=vi.y,i[5]=gr.y,i[9]=yn.y,i[2]=vi.z,i[6]=gr.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],x=n[6],y=n[10],p=n[14],g=n[3],S=n[7],A=n[11],w=n[15],M=i[0],T=i[4],m=i[8],b=i[12],I=i[1],O=i[5],D=i[9],N=i[13],C=i[2],P=i[6],X=i[10],K=i[14],B=i[3],Q=i[7],q=i[11],ne=i[15];return s[0]=r*M+a*I+o*C+l*B,s[4]=r*T+a*O+o*P+l*Q,s[8]=r*m+a*D+o*X+l*q,s[12]=r*b+a*N+o*K+l*ne,s[1]=c*M+h*I+d*C+u*B,s[5]=c*T+h*O+d*P+u*Q,s[9]=c*m+h*D+d*X+u*q,s[13]=c*b+h*N+d*K+u*ne,s[2]=f*M+x*I+y*C+p*B,s[6]=f*T+x*O+y*P+p*Q,s[10]=f*m+x*D+y*X+p*q,s[14]=f*b+x*N+y*K+p*ne,s[3]=g*M+S*I+A*C+w*B,s[7]=g*T+S*O+A*P+w*Q,s[11]=g*m+S*D+A*X+w*q,s[15]=g*b+S*N+A*K+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],f=e[3],x=e[7],y=e[11],p=e[15],g=o*u-l*d,S=a*u-l*h,A=a*d-o*h,w=r*u-l*c,M=r*d-o*c,T=r*h-a*c;return t*(x*g-y*S+p*A)-n*(f*g-y*w+p*M)+i*(f*S-x*w+p*T)-s*(f*A-x*M+y*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],x=e[13],y=e[14],p=e[15],g=t*a-n*r,S=t*o-i*r,A=t*l-s*r,w=n*o-i*a,M=n*l-s*a,T=i*l-s*o,m=c*x-h*f,b=c*y-d*f,I=c*p-u*f,O=h*y-d*x,D=h*p-u*x,N=d*p-u*y,C=g*N-S*D+A*O+w*I-M*b+T*m;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(a*N-o*D+l*O)*P,e[1]=(i*D-n*N-s*O)*P,e[2]=(x*T-y*M+p*w)*P,e[3]=(d*M-h*T-u*w)*P,e[4]=(o*I-r*N-l*b)*P,e[5]=(t*N-i*I+s*b)*P,e[6]=(y*A-f*T-p*S)*P,e[7]=(c*T-d*A+u*S)*P,e[8]=(r*D-a*I+l*m)*P,e[9]=(n*I-t*D-s*m)*P,e[10]=(f*M-x*A+p*g)*P,e[11]=(h*A-c*M-u*g)*P,e[12]=(a*b-r*O-o*m)*P,e[13]=(t*O-n*b+i*m)*P,e[14]=(x*S-f*w-y*g)*P,e[15]=(c*w-h*S+d*g)*P,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,f=s*h,x=r*c,y=r*h,p=a*h,g=o*l,S=o*c,A=o*h,{x:w,y:M,z:T}=n;return i[0]=(1-(x+p))*w,i[1]=(u+A)*w,i[2]=(f-S)*w,i[3]=0,i[4]=(u-A)*M,i[5]=(1-(d+p))*M,i[6]=(y+g)*M,i[7]=0,i[8]=(f+S)*T,i[9]=(y-g)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=os.set(i[0],i[1],i[2]).length(),a=os.set(i[4],i[5],i[6]).length(),o=os.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Nn.copy(this);let l=1/r,c=1/a,h=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=c,Nn.elements[5]*=c,Nn.elements[6]*=c,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,x;if(o)f=s/(r-s),x=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,x;if(o)f=1/(r-s),x=r/(r-s);else if(a===2000)f=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var os=new H,Nn=new vt,Td=new H(0,0,0),Ad=new H(1,1,1),vi=new H,gr=new H,yn=new H,_c=new vt,yc=new ui;class oi{constructor(e=0,t=0,n=0,i=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class ea{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Rd=0,bc=new H,ls=new ui,ei=new vt,xr=new H,zs=new H,Cd=new H,Id=new ui,Mc=new H(1,0,0),Sc=new H(0,1,0),wc=new H(0,0,1),Ec={type:"added"},Pd={type:"removed"},cs={type:"childadded",child:null},Wa={type:"childremoved",child:null},Va=!0,Xa=!0;class gn extends hi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();let e=new H,t=new oi,n=new ui,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new $e}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Va,this.matrixWorldAutoUpdate=Xa,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)xr.copy(e);else xr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ei.lookAt(zs,xr,this.up);else ei.lookAt(xr,zs,this.up);if(this.quaternion.setFromRotationMatrix(ei),i)ei.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(ei),this.quaternion.premultiply(ls.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ke("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),cs.child=e,this.dispatchEvent(cs),cs.child=null;else ke("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld);return e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Va}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Va=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xa=e}}gn.DEFAULT_UP=new H(0,1,0);class pn extends gn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ld={type:"move"};class tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,f=0.005;if(l.inputState.pinching&&d>u+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Ld)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function qa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=yd(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=qa(r,s,e+0.3333333333333333),this.g=qa(r,s,e),this.b=qa(r,s,e-0.3333333333333333)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Gh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ge("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return st.workingToColorSpace(an.copy(this),e),Math.round(tt(an.r*255,0,255))*65536+Math.round(tt(an.g*255,0,255))*256+Math.round(tt(an.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(an.copy(this),t);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e="srgb"){st.workingToColorSpace(an.copy(this),e);let{r:t,g:n,b:i}=an;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Un),e.getHSL(Ui),Un.s===0)Un.h=Ui.h;if(Ui.s===0)Ui.h=Un.h;let n=Ba(Un.h,Ui.h,t),i=Ba(Un.s,Ui.s,t),s=Ba(Un.l,Ui.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new Je;Je.NAMES=Gh;class $i extends gn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Fn=new H,ti=new H,$a=new H,ni=new H,hs=new H,us=new H,Tc=new H,Ya=new H,Za=new H,Ja=new H,Ka=new _t,ja=new _t,Qa=new _t;class ri{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fn.subVectors(i,t),ti.subVectors(n,t),$a.subVectors(e,t);let r=Fn.dot(Fn),a=Fn.dot(ti),o=Fn.dot($a),l=ti.dot(ti),c=ti.dot($a),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,f=(r*c-a*o)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ni)===null)return!1;return ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ni)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ni.x),o.addScaledVector(r,ni.y),o.addScaledVector(a,ni.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Ka.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ka,s.x),r.addScaledVector(ja,s.y),r.addScaledVector(Qa,s.z),r}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),ti.subVectors(e,t),Fn.cross(ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Fn.cross(ti).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;hs.subVectors(i,n),us.subVectors(s,n),Ya.subVectors(e,n);let o=hs.dot(Ya),l=us.dot(Ya);if(o<=0&&l<=0)return t.copy(n);Za.subVectors(e,i);let c=hs.dot(Za),h=us.dot(Za);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(hs,r);Ja.subVectors(e,s);let u=hs.dot(Ja),f=us.dot(Ja);if(f>=0&&u<=f)return t.copy(s);let x=u*l-o*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(us,a);let y=c*f-u*h;if(y<=0&&h-c>=0&&u-f>=0)return Tc.subVectors(s,i),a=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector(Tc,a);let p=1/(y+x+d);return r=x*p,a=d*p,t.copy(n).addScaledVector(hs,r).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,On);else On.fromBufferAttribute(s,r);On.applyMatrix4(e.matrixWorld),this.expandByPoint(On)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();vr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();vr.copy(n.boundingBox)}vr.applyMatrix4(e.matrixWorld),this.union(vr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Hs),_r.subVectors(this.max,Hs),ds.subVectors(e.a,Hs),fs.subVectors(e.b,Hs),ps.subVectors(e.c,Hs),!eo(Dd,ds,fs,ps,_r))return!1;_i.subVectors(fs,ds),yi.subVectors(ps,fs),Fi.subVectors(ds,ps);let t=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];if(!eo(t,ds,fs,ps,_r))return!1;return yr.crossVectors(_i,yi),t=[yr.x,yr.y,yr.z],eo(t,ds,fs,ps,_r)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(On).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ii=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,vr=new di,ds=new H,fs=new H,ps=new H,_i=new H,yi=new H,Fi=new H,Hs=new H,_r=new H,yr=new H,Oi=new H,Dd=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Oi.fromArray(e,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=n.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new H,br=new Ye,Nd=0;class At extends hi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}}class ta extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class na extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Ud=new di,Gs=new H,to=new H;class Ei{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Ud.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(to)),this.expandByPoint(Gs.copy(e.center).sub(to));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Fd=0,An=new vt,no=new gn,ms=new H,bn=new di,Ws=new di,qn=new H,Mr=new H,Sr=new H;class Xt extends hi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((xd(e))?na:ta)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(bn.setFromBufferAttribute(s),this.morphTargetsRelative)Mr.addVectors(this.boundingBox.min,bn.min),Sr.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Mr),this.boundingBox.expandByPoint(Sr);else this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ei;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ws.setFromBufferAttribute(a),this.morphTargetsRelative)Mr.addVectors(bn.min,Ws.min),Sr.addVectors(bn.max,Ws.max),bn.expandByPoint(Mr),bn.expandByPoint(Sr);else bn.expandByPoint(Ws.min),bn.expandByPoint(Ws.max)}bn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)qn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(qn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(qn.fromBufferAttribute(a,l),o)ms.fromBufferAttribute(e,l),qn.add(ms);i=Math.max(i,n.distanceToSquared(qn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new H,o[b]=new H;let c=new H,h=new H,d=new H,u=new Ye,f=new Ye,x=new Ye,y=new H,p=new H;function g(b,I,O){l[b]=l[I]=l[O]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,b),f.fromBufferAttribute(s,I),x.fromBufferAttribute(s,O),h.sub(c),d.sub(c),f.sub(u),x.sub(u);let D=1/(f.x*x.y-x.x*f.y);if(!isFinite(D))return;y.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(D),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),a[b].add(y),a[I].add(y),a[O].add(y),o[b].add(p),o[I].add(p),o[O].add(p)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let b=0,I=S.length;b<I;++b){let O=S[b],{start:D,count:N}=O;for(let C=D,P=Math.min(e.count,D+N);C<P;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let A=new H,w=new H,M=new H,T=new H;function m(b){M.fromBufferAttribute(i,b),T.copy(M);let I=a[b];if(A.copy(I),A.sub(M.multiplyScalar(M.dot(I))).normalize(),A.lengthSq()===0){if(Math.abs(T.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(T,A).normalize()}w.crossVectors(T,I);let D=w.dot(o[b])<0?-1:1;r.setXYZW(b,A.x,A.y,A.z,D)}for(let b=0,I=n.count;b<I;++b)if(l[b])m(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),x=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,f=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let p=0;p<c;p++)d[f++]=l[u++]}return new At(d,c,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Xt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var io=new H,Od=new H,Bd=new $e;class Yn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=io.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(io),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bd.getNormalMatrix(e),i=this.coplanarPoint(io).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var kd=0;class Ti extends hi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Je().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Yn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ye().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var si=new H,so=new H,wr=new H,Er=new H;class ia{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){so.copy(e).add(t).multiplyScalar(0.5),wr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(so);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(wr),a=Er.dot(this.direction),o=-Er.dot(wr),l=Er.lengthSq(),c=Math.abs(1-r*r),h,d,u,f;if(c>0)if(h=r*o-a,d=r*a-o,f=s*c,h>=0)if(d>=-f)if(d<=f){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-f)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=f)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(so).addScaledVector(wr,d);return u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,x=t.y-r.y,y=t.z-r.z,p=n.x-r.x,g=n.y-r.y,S=n.z-r.z,A=Math.abs(o),w=Math.abs(l),M=Math.abs(c),T,m,b,I,O,D,N,C,P,X,K,B;if(A>=w&&A>=M)if(b=o,D=h,P=f,B=p,o>=0)T=l,m=c,I=d,O=u,N=x,C=y,X=g,K=S;else T=c,m=l,I=u,O=d,N=y,C=x,X=S,K=g;else if(w>=M)if(b=l,D=d,P=x,B=g,l>=0)T=c,m=o,I=u,O=h,N=y,C=f,X=S,K=p;else T=o,m=c,I=h,O=u,N=f,C=y,X=p,K=S;else if(b=c,D=u,P=y,B=S,c>=0)T=o,m=l,I=h,O=d,N=f,C=x,X=p,K=g;else T=l,m=o,I=d,O=h,N=x,C=f,X=g,K=p;if(b===0)return null;let Q=T/b,q=m/b,ne=1/b,Se=I-Q*D,he=O-q*D,ie=N-Q*P,le=C-q*P,V=X-Q*B,ge=K-q*B,ue=V*le-ge*ie,fe=Se*ge-he*V,Ve=ie*he-le*Se;if(i){if(ue<0||fe<0||Ve<0)return null}else if((ue<0||fe<0||Ve<0)&&(ue>0||fe>0||Ve>0))return null;let Xe=ue+fe+Ve;if(Xe===0)return null;let Le=ne*(ue*D+fe*P+Ve*B);if(Xe>0?Le<0:Le>0)return null;return this.at(Le/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nr extends Ti{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ac=new vt,Bi=new ia,Tr=new Ei,Rc=new H,Ar=new H,Rr=new H,Cr=new H,Cc=new H,Ic=new H,Pc=new H,Ir=new Ye,Pr=new Ye,Lr=new Ye,ro=new _t,Dr=new _t,Lc=new H,Nr=new H;class Pt extends gn{constructor(e=new Xt,t=new nr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(ro.fromBufferAttribute(r[l],t),a)Dr.addScaledVector(ro,h);else Dr.addScaledVector(ro.sub(n),h)}n.add(Dr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),Tr.containsPoint(Bi.origin)===!1){if(Bi.intersectSphere(Tr,Rc)===null)return;if(Bi.origin.distanceToSquared(Rc)>(e.far-e.near)**2)return}if(Ac.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(Ac),n.boundingBox!==null){if(Bi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Bi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let y=d[f],p=r[y.materialIndex],g=Math.max(y.start,u.start),S=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let A=g,w=S;A<w;A+=3){let M=a.getX(A),T=a.getX(A+1),m=a.getX(A+2);if(i=Ur(this,p,e,n,l,c,h,M,T,m),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let y=f,p=x;y<p;y+=3){let g=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);if(i=Ur(this,r,e,n,l,c,h,g,S,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let y=d[f],p=r[y.materialIndex],g=Math.max(y.start,u.start),S=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let A=g,w=S;A<w;A+=3){let M=A,T=A+1,m=A+2;if(i=Ur(this,p,e,n,l,c,h,M,T,m),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let y=f,p=x;y<p;y+=3){let g=y,S=y+1,A=y+2;if(i=Ur(this,r,e,n,l,c,h,g,S,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function zd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Nr.copy(o),Nr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Nr);if(c<n.near||c>n.far)return null;return{distance:c,point:Nr.clone(),object:e}}function Ur(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ar),e.getVertexAttribute("position",l,Rr),e.getVertexAttribute("position",c,Cr);let h=zd(e,t,n,i,Ar,Rr,Cr,Lc);if(h){let d=new H;if(ri.getBarycoord(Lc,Ar,Rr,Cr,d),s)e.getVertexAttribute("uv",o,Ir),e.getVertexAttribute("uv",l,Pr),e.getVertexAttribute("uv",c,Lr),h.uv=new Ye().addScaledVector(Ir,d.x).addScaledVector(Pr,d.y).addScaledVector(Lr,d.z);if(r)e.getVertexAttribute("uv1",o,Ir),e.getVertexAttribute("uv1",l,Pr),e.getVertexAttribute("uv1",c,Lr),h.uv1=new Ye().addScaledVector(Ir,d.x).addScaledVector(Pr,d.y).addScaledVector(Lr,d.z);if(a){if(e.getVertexAttribute("normal",o,Cc),e.getVertexAttribute("normal",l,Ic),e.getVertexAttribute("normal",c,Pc),h.normal=new H().addScaledVector(Cc,d.x).addScaledVector(Ic,d.y).addScaledVector(Pc,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new H,materialIndex:0};ri.getNormal(Ar,Rr,Cr,u.normal),h.face=u,h.barycoord=d}return h}class ir extends Vt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sr extends At{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ki=new Ei,Hd=new Ye(0.5,0.5),Fr=new H;class zi{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,s=new Yn,r=new Yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],x=s[9],y=s[10],p=s[11],g=s[12],S=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,p-f,w-g).normalize(),i[1].setComponents(l+r,u+c,p+f,w+g).normalize(),i[2].setComponents(l+a,u+h,p+x,w+S).normalize(),i[3].setComponents(l-a,u-h,p-x,w-S).normalize(),n)i[4].setComponents(o,d,y,A).normalize(),i[5].setComponents(l-o,u-d,p-y,w-A).normalize();else if(i[4].setComponents(l-o,u-d,p-y,w-A).normalize(),t===2000)i[5].setComponents(l+o,u+d,p+y,w+A).normalize();else if(t===2001)i[5].setComponents(o,d,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=Hd.distanceTo(e.center);return ki.radius=0.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fr.x=i.normal.x>0?e.max.x:e.min.x,Fr.y=i.normal.y>0?e.max.y:e.min.y,Fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Dc=new vt;class sa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Dc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new zi;n[i].setFromProjectionMatrix(Dc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new zi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new sa().copy(this)}}class xl extends Ti{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Nc=new vt,oo=new ia,Or=new Ei,Br=new H;class ra extends gn{constructor(e=new Xt,t=new xl){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=s,e.ray.intersectsSphere(Or)===!1)return;Nc.copy(i).invert(),oo.copy(e.ray).applyMatrix4(Nc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let f=d,x=u;f<x;f++){let y=l.getX(f);Br.fromBufferAttribute(h,y),Uc(Br,y,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,x=u;f<x;f++)Br.fromBufferAttribute(h,f),Uc(Br,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Uc(e,t,n,i,s,r,a){let o=oo.distanceSqToPoint(e);if(o<n){let l=new H;oo.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class aa extends Vt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ai extends Vt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends Vt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oa extends Ri{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class la extends Vt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Es extends Xt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2));function f(x,y,p,g,S,A,w,M,T,m,b){let I=A/T,O=w/m,D=A/2,N=w/2,C=M/2,P=T+1,X=m+1,K=0,B=0,Q=new H;for(let q=0;q<X;q++){let ne=q*O-N;for(let Se=0;Se<P;Se++){let he=Se*I-D;Q[x]=he*g,Q[y]=ne*S,Q[p]=C,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[y]=0,Q[p]=M>0?1:-1,c.push(Q.x,Q.y,Q.z),h.push(Se/T),h.push(1-q/m),K+=1}}for(let q=0;q<m;q++)for(let ne=0;ne<T;ne++){let Se=d+ne+P*q,he=d+ne+P*(q+1),ie=d+(ne+1)+P*(q+1),le=d+(ne+1)+P*q;o.push(Se,he,le),o.push(he,ie,le),B+=6}a.addGroup(u,B,b),u+=B,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kn extends Xt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],f=[],x=[],y=[];for(let p=0;p<c;p++){let g=p*d-r;for(let S=0;S<l;S++){let A=S*h-s;f.push(A,-g,0),x.push(0,0,1),y.push(S/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let S=g+l*p,A=g+l*(p+1),w=g+1+l*(p+1),M=g+1+l*p;u.push(S,A,M),u.push(A,w,M)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ts extends Xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new H,d=new H,u=[],f=[],x=[],y=[];for(let p=0;p<=n;p++){let g=[],S=p/n,A=r+S*a,w=e*Math.cos(A),M=Math.sqrt(e*e-w*w),T=0;if(p===0&&r===0)T=0.5/t;else if(p===n&&o===Math.PI)T=-0.5/t;for(let m=0;m<=t;m++){let b=m/t,I=i+b*s;h.x=-M*Math.cos(I),h.y=w,h.z=M*Math.sin(I),f.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),y.push(b+T,1-S),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let S=c[p][g+1],A=c[p][g],w=c[p+1][g],M=c[p+1][g+1];if(p!==0||r>0)u.push(S,A,M);if(p!==n-1||o<Math.PI)u.push(A,w,M)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Yi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Fc(s))if(s.isRenderTargetTexture)Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function ln(e){let t={};for(let n=0;n<e.length;n++){let i=Yi(e[n]);for(let s in i)t[s]=i[s]}return t}function Fc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Gd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return st.workingColorSpace}var Wh={clone:Yi,merge:ln},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Ti{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class _l extends Bt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class As extends Ti{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ca extends As{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yl extends Ti{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bl extends Ti{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function gs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function kr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Zi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ml extends Zi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),x=f*f,y=x*f,p=-d*y+2*d*x-d*f,g=(1+d)*y+(-1.5-2*d)*x+(-0.5+d)*f+1,S=(-1-u)*y+(1.5+u)*x+0.5*f,A=u*y-u*x;for(let w=0;w!==a;++w)s[w]=p*r[c+w]+g*r[l+w]+S*r[o+w]+A*r[h+w];return s}}class Sl extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class wl extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class El extends Zi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),x=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let x=r[l+f],y=r[o+f],p=u*d+f*2,g=h[p],S=h[p+1],A=e*d+f*2,w=c[A],M=c[A+1],T=qd(n,t,g,w,i);s[f]=Vh(T,x,S,M,y)}return s}}function Vh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Xd(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function qd(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Vh(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Xd(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Pn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(kr(e.settings))n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(kr(this.settings))Oc(this.settings.inTangents,e),Oc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(kr(this.settings))Bc(this.settings.inTangents,e),Bc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ke("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ke("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ke("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ke("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(_d(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let x=t[h+f];if(x!==t[d+f]||x!==t[u+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,kr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Oc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Bc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=2301;class Ji extends Pn{constructor(e,t,n){super(e,t,n)}}Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=2300;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Tl extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}Tl.prototype.ValueTypeName="color";class Al extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}Al.prototype.ValueTypeName="number";class Rl extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ui.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ha extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}}ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Ki extends Pn{constructor(e,t,n){super(e,t,n)}}Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=2300;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Cl extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}Cl.prototype.ValueTypeName="vector";class Il{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Xh=new Il;class Pl{constructor(e){if(this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ll extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var ao=new vt,kc=new H,zc=new H;class Dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(kc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ao,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var zr=new H,Hr=new ui,$n=new H;class ua extends gn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,Hr,$n),$n.x===1&&$n.y===1&&$n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(zr,Hr,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(zr,Hr,$n),$n.x===1&&$n.y===1&&$n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(zr,Hr,$n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var bi=new H,Hc=new Ye,Gc=new Ye;class mn extends ua{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Oa*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Gc),t.subVectors(Gc,Hc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Rs extends ua{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class qh extends Dl{constructor(){super(new Rs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class da extends Ll{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class fa extends Xt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var xs=-90,vs=1;class rr extends gn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(xs,vs,e,t);i.layers=this.layers,this.add(i);let s=new mn(xs,vs,e,t);s.layers=this.layers,this.add(s);let r=new mn(xs,vs,e,t);r.layers=this.layers,this.add(r);let a=new mn(xs,vs,e,t);a.layers=this.layers,this.add(a);let o=new mn(xs,vs,e,t);o.layers=this.layers,this.add(o);let l=new mn(xs,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Nl extends mn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Ul="\\[\\]\\.:\\/",$d=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",Yd="[^"+Ul.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",Fl),Jd=/(WCOD+)?/.source.replace("WCOD",Yd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),Qd=new RegExp("^"+Zd+Jd+Kd+jd+"$"),ef=["material","materials","bones","map"],Gr=["__proto__","constructor","prototype"];class $h{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=Qd.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ef.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gr.includes(n)||Gr.includes(t.objectIndex)||Gr.includes(i)||Gr.includes(s)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=$h;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);class Yh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Ol(e,t,n,i){let s=tf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ge("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function nf(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let y=u[f],p=u[x];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++f,u[f]=p}u.length=f+1;for(let x=0,y=u.length;x<y;x++){let p=u[x];e.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zf=`#ifdef USE_ANISOTROPY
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,tp=`uniform sampler2D dfgLUT;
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform float backgroundBlurriness;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:af,alphamap_pars_fragment:of,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:xf,bumpmap_pars_fragment:vf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:wf,color_pars_vertex:Ef,color_vertex:Tf,common:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:Df,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Zf,envmap_vertex:kf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Gf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:$f,lights_pars_begin:Yf,lights_toon_fragment:Jf,lights_toon_pars_fragment:Kf,lights_phong_fragment:jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:ep,lights_physical_pars_fragment:tp,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:_p,morphtarget_vertex:yp,normal_fragment_begin:bp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Ep,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:zp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Vp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:$p,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distance_vert:um,distance_frag:dm,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:_m,meshlambert_frag:ym,meshmatcap_vert:bm,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Em,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Dm,shadow_frag:Nm,sprite_vert:Um,sprite_frag:Fm};class xa extends on{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Es(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Hi});s.uniforms.tEquirect.value=t;let r=new Pt(i,s),a=t.minFilter;if(t.minFilter===Si)t.minFilter=In;return new rr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Hl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Pt(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Gi||e.mapping===Mi){if(this._cubemapMaterial===null)this._cubemapMaterial=Jh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Zh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Jh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Zh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ga(e,t,n){return new xa(e,{minFilter:Si,generateMipmaps:t,type:Sn,colorSpace:il,depthBuffer:n})}function Is(e,t,n){return new Bt({name:e,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:n,side:jt,blending:Hi,depthTest:!1,depthWrite:!1})}function Zh(e){return Is(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jh(e){return Is(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Om=256,Kh=256,Bm=512;class xu{constructor(e){this._cubeMapGenerator=new Hl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(jr(6/s),16),Om),a=Math.min(2*r,Kh),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ga(r,!1,!1),n.texture.minFilter=In;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=km();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Gi||e.mapping===Mi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(jr(i),Kh),Bm);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ga(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function km(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ye(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:ln([Ee.common,Ee.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:ln([Ee.lights,Ee.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var pa={r:0,b:0,g:0},zm=new vt,vu=new $e;vu.set(-1,0,0,0,1,0,0,0,1);function Hm(e,t,n,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function y(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let m=T.mapping;if((m===Gi||m===Mi||m===Zs||m===Js)&&M.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=p(M);else T=t.get(T)}return T}function p(M){let T=M.background,m=f.get(M);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(M,m);let b=M.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==b){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(x===null)x=new xu(e);if(m.renderTarget=x.fromTexture(T,b,m.renderTarget),m.texture!==T){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);T.addEventListener("dispose",m.onTextureDispose),m.texture=T}m.version=T.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function g(M){let T=!1,m=y(M);if(m===null)A(a,o);else if(m&&m.isColor)A(m,1),T=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(M,T){let m=y(T);if(m&&m.isCubeTexture){if(c===void 0)c=new Pt(new Es(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Yi(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(vu);if(c.material.toneMapped=st.getTransfer(m.colorSpace)!==yt,h!==m||d!==m.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=m,d=m.version,u=e.toneMapping;c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Pt(new kn(2,2),new Bt({name:"BackgroundMaterial",uniforms:Yi(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(m.colorSpace)!==yt,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||d!==m.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=m,d=m.version,u=e.toneMapping;l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)}}function A(M,T){M.getRGB(pa,vl(e)),n.buffers.color.setClear(pa.r,pa.g,pa.b,T,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,A(a,o)},render:g,addToRenderList:S,dispose:w}}function Gm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,N,C,P,X){let K=!1,B=d(D,P,C,N);if(r!==B)r=B,c(r.object);if(K=f(D,P,C,X),K)x(D,P,C,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,w(D,N,C,P),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function d(D,N,C,P){let X=P.wireframe===!0,K=i[N.id];if(K===void 0)K={},i[N.id]=K;let B=D.isInstancedMesh===!0?D.id:0,Q=K[B];if(Q===void 0)Q={},K[B]=Q;let q=Q[C.id];if(q===void 0)q={},Q[C.id]=q;let ne=q[X];if(ne===void 0)ne=u(l()),q[X]=ne;return ne}function u(D){let N=[],C=[],P=[];for(let X=0;X<n;X++)N[X]=0,C[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,N,C,P){let X=r.attributes,K=N.attributes,B=0,Q=C.getAttributes();for(let q in Q)if(Q[q].location>=0){let Se=X[q],he=K[q];if(he===void 0){if(q==="instanceMatrix"&&D.instanceMatrix)he=D.instanceMatrix;if(q==="instanceColor"&&D.instanceColor)he=D.instanceColor}if(Se===void 0)return!0;if(Se.attribute!==he)return!0;if(he&&Se.data!==he.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==P)return!0;return!1}function x(D,N,C,P){let X={},K=N.attributes,B=0,Q=C.getAttributes();for(let q in Q)if(Q[q].location>=0){let Se=K[q];if(Se===void 0){if(q==="instanceMatrix"&&D.instanceMatrix)Se=D.instanceMatrix;if(q==="instanceColor"&&D.instanceColor)Se=D.instanceColor}let he={};if(he.attribute=Se,Se&&Se.data)he.data=Se.data;X[q]=he,B++}r.attributes=X,r.attributesNum=B,r.index=P}function y(){let D=r.newAttributes;for(let N=0,C=D.length;N<C;N++)D[N]=0}function p(D){g(D,0)}function g(D,N){let C=r.newAttributes,P=r.enabledAttributes,X=r.attributeDivisors;if(C[D]=1,P[D]===0)e.enableVertexAttribArray(D),P[D]=1;if(X[D]!==N)e.vertexAttribDivisor(D,N),X[D]=N}function S(){let D=r.newAttributes,N=r.enabledAttributes;for(let C=0,P=N.length;C<P;C++)if(N[C]!==D[C])e.disableVertexAttribArray(C),N[C]=0}function A(D,N,C,P,X,K,B){if(B===!0)e.vertexAttribIPointer(D,N,C,X,K);else e.vertexAttribPointer(D,N,C,P,X,K)}function w(D,N,C,P){y();let X=P.attributes,K=C.getAttributes(),B=N.defaultAttributeValues;for(let Q in K){let q=K[Q];if(q.location>=0){let ne=X[Q];if(ne===void 0){if(Q==="instanceMatrix"&&D.instanceMatrix)ne=D.instanceMatrix;if(Q==="instanceColor"&&D.instanceColor)ne=D.instanceColor}if(ne!==void 0){let Se=ne.normalized,he=ne.itemSize,ie=t.get(ne);if(ie===void 0)continue;let{buffer:le,type:V,bytesPerElement:ge}=ie,ue=V===e.INT||V===e.UNSIGNED_INT||ne.gpuType===yo;if(ne.isInterleavedBufferAttribute){let fe=ne.data,Ve=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Xe=ne.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)g(q.location+Le,fe.meshPerAttribute);if(D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Le=0;Le<q.locationSize;Le++)A(q.location+Le,he/q.locationSize,V,Se,Ve*ge,(Xe+he/q.locationSize*Le)*ge,ue)}else{if(ne.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)g(q.location+fe,ne.meshPerAttribute);if(D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=ne.meshPerAttribute*ne.count}else for(let fe=0;fe<q.locationSize;fe++)p(q.location+fe);e.bindBuffer(e.ARRAY_BUFFER,le);for(let fe=0;fe<q.locationSize;fe++)A(q.location+fe,he/q.locationSize,V,Se,he*ge,he/q.locationSize*fe*ge,ue)}}else if(B!==void 0){let Se=B[Q];if(Se!==void 0)switch(Se.length){case 2:e.vertexAttrib2fv(q.location,Se);break;case 3:e.vertexAttrib3fv(q.location,Se);break;case 4:e.vertexAttrib4fv(q.location,Se);break;default:e.vertexAttrib1fv(q.location,Se)}}}}S()}function M(){I();for(let D in i){let N=i[D];for(let C in N){let P=N[C];for(let X in P){let K=P[X];for(let B in K)h(K[B].object),delete K[B];delete P[X]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let C in N){let P=N[C];for(let X in P){let K=P[X];for(let B in K)h(K[B].object),delete K[B];delete P[X]}}delete i[D.id]}function m(D){for(let N in i){let C=i[N];for(let P in C){let X=C[P];if(X[D.id]===void 0)continue;let K=X[D.id];for(let B in K)h(K[B].object),delete K[B];delete X[D.id]}}}function b(D){for(let N in i){let C=i[N],P=D.isInstancedMesh===!0?D.id:0,X=C[P];if(X===void 0)continue;for(let K in X){let B=X[K];for(let Q in B)h(B[Q].object),delete B[Q];delete X[K]}if(delete C[P],Object.keys(C).length===0)delete i[N]}}function I(){if(O(),a=!0,r===s)return;r=s,c(r.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:O,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Wm(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==li&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let b=m===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==Bn&&m!==Zn&&!b&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:M,samples:T}}function Xm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Yn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:x,clipIntersection:y,clipShadows:p}=d,g=e.get(d);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let S=r?0:i,A=S*4,w=g.clippingState||null;l.value=w,w=h(x,u,A,f);for(let M=0;M!==A;++M)w[M]=n[M];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let g=f+y*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),p===null||p.length<g)p=new Float32Array(g);for(let A=0,w=f;A!==y;++A,w+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var jh=256,qm=3,$m=20,_u=256,yu=16,Ym=3,Zm=new H,Jm=new Je;class Cs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Zm}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Jm);let y=new rr(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=f,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,jr(e))}_fromTexture(e,t){if(e.mapping===Gi||e.mapping===Mi)this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ga(e,!1,!1),n=Math.log2(e)-qm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ga(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Km(),this._integrationMaterial=jm();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yu);for(let r=0;r<=n;r++){let a=Cs.lodToRoughness(r,n);if(r>n-Ym)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(_u*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Qm();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Km(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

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
	`)}function jm(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yu}},`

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
	`)}function Qm(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$m}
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
	`)}function eg(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zs||f===Js)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new xa(x.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Zs||f===Js,y=f===Gi||f===Mi;if(x||y){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new Cs(e);return p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let S=u.image;if(x&&S&&S.height>0||y&&S&&l(S)){if(i===null)i=new Cs(e);return p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function o(u,f){if(f===Zs)u.mapping=Gi;else if(f===Js)u.mapping=Mi;return u}function l(u){let f=0,x=6;for(let y=0;y<x;y++)if(u[y]!==void 0)f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);if(x!==void 0)t.delete(f),x.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function tg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Rn("WebGLRenderer: "+i+" extension not supported.");return s}}}function ng(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)t.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],e.ARRAY_BUFFER)}function d(x){let y=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,w=new(p.count>=65535?na:ta)(Math.ceil(S/3)*6,1),M=w.array;if(y!==null){let m=y.array;g=y.version;for(let b=0,I=0;b<S;b+=3){let O=m[b+0],D=m[b+1],N=m[b+2];M[I++]=O,M[I++]=D,M[I++]=D,M[I++]=N,M[I++]=N,M[I++]=O}}else{g=p.version;for(let m=0,b=0;m<S;m+=3){let I=m+0,O=m+1,D=m+2;M[b++]=I,M[b++]=O,M[b++]=O,M[b++]=D,M[b++]=D,M[b++]=I}}w.version=g;let T=r.get(x);if(T)t.remove(T);r.set(x,w)}function u(x){let y=r.get(x);if(y){let p=x.index;if(p!==null){if(y.version<p.version)d(x)}}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ig(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function rg(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(u!==void 0)u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;if(f===!0)A=1;if(x===!0)A=2;if(y===!0)A=3;let w=o.attributes.position.count*A,M=1;if(w>t.maxTextureSize)M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let T=new Float32Array(w*M*4*d),m=new Qr(T,w,M,d);m.type=Zn,m.needsUpdate=!0;let b=A*4;for(let O=0;O<d;O++){let D=p[O],N=g[O],C=S[O],P=w*M*4*O;for(let X=0;X<D.count;X++){let K=X*b;if(f===!0)s.fromBufferAttribute(D,X),T[P+K+0]=s.x,T[P+K+1]=s.y,T[P+K+2]=s.z,T[P+K+3]=0;if(x===!0)s.fromBufferAttribute(N,X),T[P+K+4]=s.x,T[P+K+5]=s.y,T[P+K+6]=s.z,T[P+K+7]=0;if(y===!0)s.fromBufferAttribute(C,X),T[P+K+8]=s.x,T[P+K+9]=s.y,T[P+K+10]=s.z,T[P+K+11]=C.itemSize===4?s.w:1}}u={count:d,texture:m,size:new Ye(w,M)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function ag(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var og={[fo]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[Ys]:"CUSTOM_TONE_MAPPING"};function lg(e,t,n,i,s,r){let a=new on(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(h,d),f=new Rs(-1,1,1,-1,0,1),x=null,y=null,p=!1,g,S=null,A=[],w=!1,M=performance.now();this.setSize=function(T,m){if(a.setSize(T,m),o!==null)o.setSize(T,m);if(l!==null)l.setSize(T,m);for(let b=0;b<A.length;b++){let I=A[b];if(I.setSize)I.setSize(T,m)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let{width:m,height:b}=a;if(A.length>0&&o===null)o=new on(m,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new on(m,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1});let I=s===!0&&A.some((O)=>O.needsDepthTexture===!0);if(I!==(a.depthTexture!==null)){if(I===!0&&c===null){if(c=new Ri(m,b),r===!0)c.format=ci,c.type=Wi}a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I}for(let O=0;O<A.length;O++){let D=A[O];if(D.setSize)D.setSize(m,b);if(I&&D.needsDepthTexture===!0&&D.setDepthTexture)D.setDepthTexture(c)}},this.begin=function(T,m){if(p)return!1;if(T.toneMapping===Cn&&A.length===0)return!1;if(S=m,m!==null){let{width:b,height:I}=m;if(a.width!==b||a.height!==I)this.setSize(b,I)}if(w===!1)T.setRenderTarget(a);return g=T.toneMapping,T.toneMapping=Cn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,p=!0;let m=performance.now(),b=(m-M)/1000;M=m;let I=a,O=o;for(let D=0;D<A.length;D++){let N=A[D];if(N.enabled===!1)continue;if(N.render(T,O,I,b),N.needsSwap!==!1)I=O,O=O===o?l:o}if(x!==T.outputColorSpace||y!==T.toneMapping){if(x=T.outputColorSpace,y=T.toneMapping,d.defines={},st.getTransfer(x)===yt)d.defines.SRGB_TRANSFER="";let D=og[y];if(D)d.defines[D]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(S),T.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var bu=new Vt,Mu=new Ri(1,1),Su=new oa(1),wu=new Qr,Eu=new gl,Tu=new aa,Qh=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function Ps(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Qh[s];if(r===void 0)r=new Float32Array(s),Qh[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function qt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $t(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function va(e,t){let n=eu[t];if(n===void 0)n=new Int32Array(t),eu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function hg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2fv(this.addr,t),$t(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(qt(n,t))return;e.uniform3fv(this.addr,t),$t(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4fv(this.addr,t),$t(n,t)}}function fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$t(n,t)}else{if(qt(n,i))return;iu.set(i),e.uniformMatrix2fv(this.addr,!1,iu),$t(n,i)}}function pg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$t(n,t)}else{if(qt(n,i))return;nu.set(i),e.uniformMatrix3fv(this.addr,!1,nu),$t(n,i)}}function mg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$t(n,t)}else{if(qt(n,i))return;tu.set(i),e.uniformMatrix4fv(this.addr,!1,tu),$t(n,i)}}function gg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2iv(this.addr,t),$t(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3iv(this.addr,t),$t(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4iv(this.addr,t),$t(n,t)}}function yg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2uiv(this.addr,t),$t(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3uiv(this.addr,t),$t(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4uiv(this.addr,t),$t(n,t)}}function _a(e){if(e.version===0)e.compareFunction=cl,e.needsUpdate=!0;return e}function wg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=_a(Mu);else r=bu;n.setTexture2D(t||r,s)}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Eu,s)}function Tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=_a(Su);else r=Tu;n.setTextureCube(t||r,s)}function Ag(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||wu,s)}function Rg(e){switch(e){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return bg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(e,t){e.uniform1fv(this.addr,t)}function Ig(e,t){let n=Ps(t,this.size,2);e.uniform2fv(this.addr,n)}function Pg(e,t){let n=Ps(t,this.size,3);e.uniform3fv(this.addr,n)}function Lg(e,t){let n=Ps(t,this.size,4);e.uniform4fv(this.addr,n)}function Dg(e,t){let n=Ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ng(e,t){let n=Ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ug(e,t){let n=Ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fg(e,t){e.uniform1iv(this.addr,t)}function Og(e,t){e.uniform2iv(this.addr,t)}function Bg(e,t){e.uniform3iv(this.addr,t)}function kg(e,t){e.uniform4iv(this.addr,t)}function zg(e,t){e.uniform1uiv(this.addr,t)}function Hg(e,t){e.uniform2uiv(this.addr,t)}function Gg(e,t){e.uniform3uiv(this.addr,t)}function Wg(e,t){e.uniform4uiv(this.addr,t)}function Vg(e,t,n){let i=this.cache,s=t.length,r=va(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),$t(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=_a(Mu);else a=bu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Xg(e,t,n){let i=this.cache,s=t.length,r=va(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),$t(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Eu,r[a])}function qg(e,t,n){let i=this.cache,s=t.length,r=va(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),$t(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=_a(Su);else a=Tu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function $g(e,t,n){let i=this.cache,s=t.length,r=va(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),$t(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||wu,r[a])}function Yg(e){switch(e){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Hg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return $g}}class Au{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}}class Ru{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class Cu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Bl=/(\w+)(\])?(\[|\.)?/g;function su(e,t){e.seq.push(t),e.map[t.id]=t}function Zg(e,t,n){let i=e.name,s=i.length;Bl.lastIndex=0;while(!0){let r=Bl.exec(i),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){su(n,c===void 0?new Au(o,e,t):new Ru(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Cu(o),su(n,d);n=d}}}class lr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Zg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ru(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jg=37297,Kg=0;function jg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var au=new $e;function Qg(e){st._getMatrix(au,st.workingColorSpace,e);let t=`mat3( ${au.elements.map((n)=>n.toFixed(4))} )`;switch(st.getTransfer(e)){case sl:return[t,"LinearTransferOETF"];case yt:return[t,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ou(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+jg(e.getShaderSource(t),o)}else return r}function e0(e,t){let n=Qg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t0={[fo]:"Linear",[po]:"Reinhard",[mo]:"Cineon",[go]:"ACESFilmic",[xo]:"AgX",[vo]:"Neutral",[Ys]:"Custom"};function n0(e,t){let n=t0[t];if(n===void 0)return Ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ma=new H;function i0(){st.getLuminanceCoefficients(ma);let e=ma.x.toFixed(4),t=ma.y.toFixed(4),n=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function s0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function r0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function a0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function or(e){return e!==""}function lu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(e){return e.replace(o0,l0)}function l0(e,t){let n=Ke[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zl(n)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(e){return e.replace(c0,h0)}function h0(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var u0={[Xs]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function d0(e){return u0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f0={[Mi]:"ENVMAP_MODE_REFRACTION"};function p0(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return f0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m0={[yh]:"ENVMAP_BLENDING_MULTIPLY",[bh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function g0(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return m0[e.combine]||"ENVMAP_BLENDING_NONE"}function x0(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=d0(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p0(n),d=g0(n),u=s0(n),f=r0(r),x=s.createProgram(),y,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(or).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(or).join(`
`),p.length>0)p+=`
`}else y=[uu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[uu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cn?"#define TONE_MAPPING":"",n.toneMapping!==Cn?Ke.tonemapping_pars_fragment:"",n.toneMapping!==Cn?n0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,e0("linearToOutputTexel",n.outputColorSpace),i0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(or).join(`
`);if(a=zl(a),a=lu(a,n),a=cu(a,n),o=zl(o),o=lu(o,n),o=cu(o,n),a=hu(a),o=hu(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=g+y+a,A=g+p+o,w=ru(s,s.VERTEX_SHADER,S),M=ru(s,s.FRAGMENT_SHADER,A);if(s.attachShader(x,w),s.attachShader(x,M),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function T(O){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(M)||"",P=D.trim(),X=N.trim(),K=C.trim(),B=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,w,M);else{let q=ou(s,w,"vertex"),ne=ou(s,M,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+P+`
`+q+`
`+ne)}else if(P!=="")Ge("WebGLProgram: Program Info Log:",P);else if(X===""||K==="")Q=!1;if(Q)O.diagnostics={runnable:B,programLog:P,vertexShader:{log:X,prefix:y},fragmentShader:{log:K,prefix:p}}}s.deleteShader(w),s.deleteShader(M),m=new lr(s,x),b=a0(s,x)}let m;this.getUniforms=function(){if(m===void 0)T(this);return m};let b;this.getAttributes=function(){if(b===void 0)T(this);return b};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(x,Jg);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var v0=0;class Iu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Pu(e),t.set(e,n);return n}}class Pu{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}}function _0(e){return e===Xi||e===Jr||e===Kr}function y0(e,t,n,i,s,r){let a=new ea,o=new Iu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function x(m,b,I,O,D,N){let C=O.fog,P=D.geometry,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?O.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||X,K),Q=u[m.type],q=i.precision;if(m.precision!==null){if(q=i.getMaxPrecision(m.precision),q!==m.precision)Ge("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead.")}let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Se=ne!==void 0?ne.length:0,he=0;if(P.morphAttributes.position!==void 0)he=1;if(P.morphAttributes.normal!==void 0)he=2;if(P.morphAttributes.color!==void 0)he=3;let ie,le,V,ge;if(Q){let we=Kn[Q];ie=we.vertexShader,le=we.fragmentShader}else{ie=m.vertexShader,le=m.fragmentShader;let we=o.getVertexShaderStage(m),Ze=o.getFragmentShaderStage(m);o.update(m,we,Ze),V=we.id,ge=Ze.id}let ue=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ve=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,Le=!!m.map,pt=!!m.matcap,ct=!!B,wt=ct&&B.isPMREMTexture===!0,Rt=!!m.aoMap,Ft=!!m.lightMap,hn=!!m.bumpMap&&m.wireframe===!1,at=!!m.normalMap,Dt=!!m.displacementMap,ze=!!m.emissiveMap,Qt=!!m.metalnessMap,en=!!m.roughnessMap,F=m.anisotropy>0,tn=m.clearcoat>0,Qe=m.diffuseRoughness>0,Ct=m.dispersion>0,_e=m.retroreflectivity>0,ft=m.iridescence>0,Be=m.sheen>0,We=m.transmission>0,kt=F&&!!m.anisotropyMap,E=tn&&!!m.clearcoatMap,_=tn&&!!m.clearcoatNormalMap,z=tn&&!!m.clearcoatRoughnessMap,oe=Qe&&!!m.diffuseRoughnessMap,se=ft&&!!m.iridescenceMap,me=ft&&!!m.iridescenceThicknessMap,ve=Be&&!!m.sheenColorMap,J=Be&&!!m.sheenRoughnessMap,ee=!!m.specularMap,xe=!!m.specularColorMap,De=!!m.specularIntensityMap,R=We&&!!m.transmissionMap,j=We&&!!m.thicknessMap,re=!!m.gradientMap,ce=!!m.alphaMap,ye=m.alphaTest>0,de=!!m.alphaHash,Ce=!!m.extensions,pe=Cn;if(m.toneMapped){if(ue===null||ue.isXRRenderTarget===!0)pe=e.toneMapping}let qe=wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Te={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:ie,fragmentShader:le,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:ge,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&D.instanceColor!==null,instancingMorph:Ve&&D.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Le,matcap:pt,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:wt,envMapMaxLod:wt?qe.length-1:null,envMapSize:wt?qe[0].width:null,aoMap:Rt,lightMap:Ft,bumpMap:hn,normalMap:at,displacementMap:Dt,emissiveMap:ze,normalMapObjectSpace:at&&m.normalMapType===Lh,normalMapTangentSpace:at&&m.normalMapType===nl,packedNormalMap:at&&m.normalMapType===nl&&_0(m.normalMap.format),metalnessMap:Qt,roughnessMap:en,anisotropy:F,anisotropyMap:kt,clearcoat:tn,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:Qe,diffuseRoughnessMap:oe,dispersion:Ct,retroreflection:_e,iridescence:ft,iridescenceMap:se,iridescenceThicknessMap:me,sheen:Be,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:ee,specularColorMap:xe,specularIntensityMap:De,transmission:We,transmissionMap:R,thicknessMap:j,gradientMap:re,opaque:m.transparent===!1&&m.blending===qs&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:de,combine:m.combine,mapUv:Le&&f(m.map.channel),aoMapUv:Rt&&f(m.aoMap.channel),lightMapUv:Ft&&f(m.lightMap.channel),bumpMapUv:hn&&f(m.bumpMap.channel),normalMapUv:at&&f(m.normalMap.channel),displacementMapUv:Dt&&f(m.displacementMap.channel),emissiveMapUv:ze&&f(m.emissiveMap.channel),metalnessMapUv:Qt&&f(m.metalnessMap.channel),roughnessMapUv:en&&f(m.roughnessMap.channel),anisotropyMapUv:kt&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(m.sheenRoughnessMap.channel),specularMapUv:ee&&f(m.specularMap.channel),specularColorMapUv:xe&&f(m.specularColorMap.channel),specularIntensityMapUv:De&&f(m.specularIntensityMap.channel),transmissionMapUv:R&&f(m.transmissionMap.channel),thicknessMapUv:j&&f(m.thicknessMap.channel),alphaMapUv:ce&&f(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(at||F),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Le||ce),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&at===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:he,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter((we)=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:pe,decodeVideoTexture:Le&&m.map.isVideoTexture===!0&&st.getTransfer(m.map.colorSpace)===yt,decodeVideoTextureEmissive:ze&&m.emissiveMap.isVideoTexture===!0&&st.getTransfer(m.emissiveMap.colorSpace)===yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Gt,flipSided:m.side===jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ce&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&m.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function y(m){let b=[];if(m.shaderID)b.push(m.shaderID);else b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let I in m.defines)b.push(I),b.push(m.defines[I]);if(m.isRawShaderMaterial===!1)p(b,m),g(b,m);return b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function g(m,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);m.push(a.mask)}function S(m){let b=u[m.type],I;if(b){let O=Kn[b];I=Wh.clone(O.uniforms)}else I=m.uniforms;return I}function A(m,b){let I=h.get(b);if(I!==void 0)++I.usedTimes;else I=new x0(e,b,m,s),c.push(I),h.set(b,I);return I}function w(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function M(m){o.remove(m)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:T}}function b0(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function M0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function du(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function fu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function o(u,f,x,y,p,g){let S=e[t];if(S===void 0)S={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},e[t]=S;else S.id=u.id,S.object=u,S.geometry=f,S.material=x,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=p,S.group=g;return t++,S}function l(u,f,x,y,p,g,S){if(S.reversedDepth===!0)p=-p;let A=o(u,f,x,y,p,g);if(x.transmission>0)i.push(A);else if(x.transparent===!0)s.push(A);else n.push(A)}function c(u,f,x,y,p,g){let S=o(u,f,x,y,p,g);if(x.transmission>0)i.unshift(S);else if(x.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,f){if(n.length>1)n.sort(u||M0);if(i.length>1)i.sort(f||du);if(s.length>1)s.sort(f||du)}function d(){for(let u=t,f=e.length;u<f;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function S0(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new fu,e.set(i,[a]);else if(s>=r.length)a=new fu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function w0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Je};break;case"SpotLight":n={position:new H,direction:new H,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":n={color:new Je,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function E0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var T0=0;function A0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function R0(e){let t=new w0,n=E0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new vt,a=new vt;function o(c){let h=0,d=0,u=0,f=0,x=0,y=0,p=0,g=0,S=0,A=0,w=0,M=0,T=0,m=0,b=0,I=0;c.sort(A0);for(let D=0,N=c.length;D<N;D++){let C=c[D],{color:P,intensity:X,distance:K}=C,B=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===Xi)B=C.shadow.map.texture;else B=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=P.r*X,d+=P.g*X,u+=P.b*X;else if(C.isSunLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,ne=n.get(C);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=ne,i.sunShadowMap[x]=B;let Se=q.getViewportCount();for(let he=0;he<Se;he++)i.sunShadowMatrix[y+he]=q.getMatrix(he),i.sunShadowCascade[y+he]=q._cascadeData[he];y+=Se,x++}i.sun[f]=Q,f++}else if(C.isDirectionalLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,ne=n.get(C);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=C.shadow.matrix,M++}i.directional[p]=Q,p++}else if(C.isSpotLight){let Q=t.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(P).multiplyScalar(X),Q.distance=K,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[S]=Q;let q=C.shadow;if(C.map){if(i.spotLightMap[b]=C.map,b++,q.updateMatrices(C),C.castShadow)I++}if(i.spotLightMatrix[S]=q.matrix,C.castShadow){let ne=n.get(C);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[S]=ne,i.spotShadowMap[S]=B,m++}S++}else if(C.isRectAreaLight){let Q=t.get(C);Q.color.copy(P).multiplyScalar(X),Q.halfWidth.set(C.width*0.5,0,0),Q.halfHeight.set(0,C.height*0.5,0),i.rectArea[A]=Q,A++}else if(C.isPointLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let q=C.shadow,ne=n.get(C);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=C.shadow.matrix,T++}i.point[g]=Q,g++}else if(C.isHemisphereLight){let Q=t.get(C);Q.skyColor.copy(C.color).multiplyScalar(X),Q.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[w]=Q,w++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2;else i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;if(O.sunLength!==f||O.directionalLength!==p||O.pointLength!==g||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==w||O.numSunShadows!==x||O.numDirectionalShadows!==M||O.numPointShadows!==T||O.numSpotShadows!==m||O.numSpotMaps!==b)i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,O.sunLength=f,O.directionalLength=p,O.pointLength=g,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=w,O.numSunShadows=x,O.numDirectionalShadows=M,O.numPointShadows=T,O.numSpotShadows=m,O.numSpotMaps=b,i.version=T0++}function l(c,h){let d=0,u=0,f=0,x=0,y=0,p=0,g=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let w=c[S];if(w.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(w.isSpotLight){let M=i.spot[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(w.width*0.5,0,0),M.halfHeight.set(0,w.height*0.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function pu(e){let t=new R0(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C0(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new pu(e),t.set(s,[o]);else if(r>=a.length)o=new pu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
}`,L0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],D0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],mu=new vt,ar=new H,kl=new H;function N0(e,t,n){let i=new zi,s=new Ye,r=new Ye,a=new _t,o=new yl,l=new bl,c={},h=n.maxTextureSize,d={[Ms]:jt,[jt]:Ms,[Gt]:Gt},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:I0,fragmentShader:P0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new At(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Pt(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(T,m,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;if(this.type===qc)Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs;let I=e.getRenderTarget(),O=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),N=e.state;if(N.setBlending(Hi),N.buffers.depth.getReversed()===!0)N.buffers.color.setClear(0,0,0,0);else N.buffers.color.setClear(1,1,1,1);N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=g!==this.type;if(C)m.traverse(function(P){if(P.material)if(Array.isArray(P.material))P.material.forEach((X)=>X.needsUpdate=!0);else P.material.needsUpdate=!0});for(let P=0,X=T.length;P<X;P++){let K=T[P],B=K.shadow;if(B===void 0){Ge("WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||C===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===bs){if(K.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new on(s.x,s.y,{format:Xi,type:Sn,minFilter:In,magFilter:In,generateMipmaps:!1}),B.map.texture.name=K.name+".shadowMap",B.map.depthTexture=new Ri(s.x,s.y,Zn),B.map.depthTexture.name=K.name+".shadowMapDepth",B.map.depthTexture.format=Vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn}else{if(K.isPointLight)B.map=new xa(s.x),B.map.depthTexture=new oa(s.x,wi);else B.map=new on(s.x,s.y),B.map.depthTexture=new Ri(s.x,s.y,wi);if(B.map.depthTexture.name=K.name+".shadowMap",B.map.depthTexture.format=Vi,this.type===Xs)B.map.depthTexture.compareFunction=q?ll:ol,B.map.depthTexture.minFilter=In,B.map.depthTexture.magFilter=In;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let ne=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(K.isPointLight!==!0)B.updateMatrices(K,b);let Se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let he=0;he<ne;he++){let ie=B.getCamera(he);if(K.isPointLight){let{camera:le,matrix:V}=B,ge=K.distance||le.far;if(ge!==le.far)le.far=ge,le.updateProjectionMatrix();ar.setFromMatrixPosition(K.matrixWorld),le.position.copy(ar),kl.copy(le.position),kl.add(L0[he]),le.up.copy(D0[he]),le.lookAt(kl),le.updateMatrixWorld(),V.makeTranslation(-ar.x,-ar.y,-ar.z),mu.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),B._frustum.setFromProjectionMatrix(mu,le.coordinateSystem,le.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,he),e.clear();else{if(he===0)e.setRenderTarget(B.map),e.clear();let le=B.getViewport(he);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),N.viewport(a)}i=B.getFrustum(he),w(m,b,ie,K,Se,this.type)}if(B.isPointLightShadow!==!0&&this.type===bs)S(B,b);B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,e.setRenderTarget(I,O,D)};function S(T,m){let b=t.update(y);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new on(s.x,s.y,{format:Xi,type:Sn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(m,null,b,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(m,null,b,f,y,null)}function A(T,m,b,I){let O=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)O=D;else if(O=b.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=O.uuid,C=m.uuid,P=c[N];if(P===void 0)P={},c[N]=P;let X=P[C];if(X===void 0)X=O.clone(),P[C]=X,m.addEventListener("dispose",M);O=X}if(O.visible=m.visible,O.wireframe=m.wireframe,I===bs)O.side=m.shadowSide!==null?m.shadowSide:m.side;else O.side=m.shadowSide!==null?m.shadowSide:d[m.side];if(O.alphaMap=m.alphaMap,O.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,O.map=m.map,O.clipShadows=m.clipShadows,O.clippingPlanes=m.clippingPlanes,O.clipIntersection=m.clipIntersection,O.displacementMap=m.displacementMap,O.displacementScale=m.displacementScale,O.displacementBias=m.displacementBias,O.wireframeLinewidth=m.wireframeLinewidth,O.linewidth=m.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let N=e.properties.get(O);N.light=b}return O}function w(T,m,b,I,O,D){if(T.visible===!1)return;if(T.layers.test(O)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&D===bs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),X=T.material;if(Array.isArray(X)){let K=P.groups;for(let B=0,Q=K.length;B<Q;B++){let q=K[B],ne=X[q.materialIndex];if(ne&&ne.visible){let Se=A(T,ne,I,D);T.onBeforeShadow(e,T,m,b,P,Se,q),e.renderBufferDirect(b,null,P,Se,T,q),T.onAfterShadow(e,T,m,b,P,Se,q)}}}else if(X.visible){let K=A(T,X,I,D);T.onBeforeShadow(e,T,m,b,P,K,null),e.renderBufferDirect(b,null,P,K,T,null),T.onAfterShadow(e,T,m,b,P,K,null)}}}let C=T.children;for(let P=0,X=C.length;P<X;P++)w(C[P],m,b,I,O,D)}function M(T){T.target.removeEventListener("dispose",M);for(let b in c){let I=c[b],O=T.target.uuid;if(O in I)I[O].dispose(),delete I[O]}}}function U0(e,t){function n(){let R=!1,j=new _t,re=null,ce=new _t(0,0,0,0);return{setMask:function(ye){if(re!==ye&&!R)e.colorMask(ye,ye,ye,ye),re=ye},setLocked:function(ye){R=ye},setClear:function(ye,de,Ce,pe,qe){if(qe===!0)ye*=pe,de*=pe,Ce*=pe;if(j.set(ye,de,Ce,pe),ce.equals(j)===!1)e.clearColor(ye,de,Ce,pe),ce.copy(j)},reset:function(){R=!1,re=null,ce.set(-1,0,0,0)}}}function i(){let R=!1,j=!1,re=null,ce=null,ye=null;return{setReversed:function(de){if(j!==de){let Ce=t.get("EXT_clip_control");if(de)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);j=de;let pe=ye;ye=null,this.setClear(pe)}},getReversed:function(){return j},setTest:function(de){if(de)fe(e.DEPTH_TEST);else Ve(e.DEPTH_TEST)},setMask:function(de){if(re!==de&&!R)e.depthMask(de),re=de},setFunc:function(de){if(j)de=Hh[de];if(ce!==de){switch(de){case fh:e.depthFunc(e.NEVER);break;case ph:e.depthFunc(e.ALWAYS);break;case mh:e.depthFunc(e.LESS);break;case uo:e.depthFunc(e.LEQUAL);break;case gh:e.depthFunc(e.EQUAL);break;case xh:e.depthFunc(e.GEQUAL);break;case vh:e.depthFunc(e.GREATER);break;case _h:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=de}},setLocked:function(de){R=de},setClear:function(de){if(ye!==de){if(ye=de,j)de=1-de;e.clearDepth(de)}},reset:function(){R=!1,re=null,ce=null,ye=null,j=!1}}}function s(){let R=!1,j=null,re=null,ce=null,ye=null,de=null,Ce=null,pe=null,qe=null;return{setTest:function(Te){if(!R)if(Te)fe(e.STENCIL_TEST);else Ve(e.STENCIL_TEST)},setMask:function(Te){if(j!==Te&&!R)e.stencilMask(Te),j=Te},setFunc:function(Te,we,Ze){if(re!==Te||ce!==we||ye!==Ze)e.stencilFunc(Te,we,Ze),re=Te,ce=we,ye=Ze},setOp:function(Te,we,Ze){if(de!==Te||Ce!==we||pe!==Ze)e.stencilOp(Te,we,Ze),de=Te,Ce=we,pe=Ze},setLocked:function(Te){R=Te},setClear:function(Te){if(qe!==Te)e.clearStencil(Te),qe=Te},reset:function(){R=!1,j=null,re=null,ce=null,ye=null,de=null,Ce=null,pe=null,qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],y=null,p=!1,g=null,S=null,A=null,w=null,M=null,T=null,m=null,b=new Je(0,0,0),I=0,O=!1,D=null,N=null,C=null,P=null,X=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Q>=1;else if(q.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Q>=2;let ne=null,Se={},he=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),le=new _t().fromArray(he),V=new _t().fromArray(ie);function ge(R,j,re,ce){let ye=new Uint8Array(4),de=e.createTexture();e.bindTexture(R,de),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<re;Ce++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,ye);else e.texImage2D(j+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return de}let ue={};ue[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(e.DEPTH_TEST),a.setFunc(uo),at(!1),Dt(lo),fe(e.CULL_FACE),Ft(Hi);function fe(R){if(h[R]!==!0)e.enable(R),h[R]=!0}function Ve(R){if(h[R]!==!1)e.disable(R),h[R]=!1}function Xe(R,j){if(R===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===j&&u[e.READ_FRAMEBUFFER]===j)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,j),u[e.DRAW_FRAMEBUFFER]=j,u[e.READ_FRAMEBUFFER]=j,!0}if(u[R]===j)return!1;return e.bindFramebuffer(R,j),u[R]=j,!0}function Le(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return u[R]||null}function pt(R,j){let re=x,ce=!1;if(R){if(re=f.get(j),re===void 0)re=[],f.set(j,re);let ye=R.textures;if(re.length!==ye.length||re[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ce=ye.length;de<Ce;de++)re[de]=e.COLOR_ATTACHMENT0+de;re.length=ye.length,ce=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,ce=!0;if(ce)e.drawBuffers(re)}function ct(R){if(y!==R)return e.useProgram(R),y=R,!0;return!1}let wt={[Ss]:e.FUNC_ADD,[Yc]:e.FUNC_SUBTRACT,[Zc]:e.FUNC_REVERSE_SUBTRACT};wt[Jc]=e.MIN,wt[Kc]=e.MAX;let Rt={[jc]:e.ZERO,[Qc]:e.ONE,[eh]:e.SRC_COLOR,[nh]:e.SRC_ALPHA,[lh]:e.SRC_ALPHA_SATURATE,[ah]:e.DST_COLOR,[sh]:e.DST_ALPHA,[th]:e.ONE_MINUS_SRC_COLOR,[ih]:e.ONE_MINUS_SRC_ALPHA,[oh]:e.ONE_MINUS_DST_COLOR,[rh]:e.ONE_MINUS_DST_ALPHA,[ch]:e.CONSTANT_COLOR,[hh]:e.ONE_MINUS_CONSTANT_COLOR,[uh]:e.CONSTANT_ALPHA,[dh]:e.ONE_MINUS_CONSTANT_ALPHA};function Ft(R,j,re,ce,ye,de,Ce,pe,qe,Te){if(R===Hi){if(p===!0)Ve(e.BLEND),p=!1;return}if(p===!1)fe(e.BLEND),p=!0;if(R!==$c){if(R!==g||Te!==O){if(S!==Ss||M!==Ss)e.blendEquation(e.FUNC_ADD),S=Ss,M=Ss;if(Te)switch(R){case qs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $s:e.blendFunc(e.ONE,e.ONE);break;case co:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ho:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke("WebGLState: Invalid blending: ",R);break}else switch(R){case qs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $s:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case co:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ho:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",R);break}A=null,w=null,T=null,m=null,b.set(0,0,0),I=0,g=R,O=Te}return}if(ye=ye||j,de=de||re,Ce=Ce||ce,j!==S||ye!==M)e.blendEquationSeparate(wt[j],wt[ye]),S=j,M=ye;if(re!==A||ce!==w||de!==T||Ce!==m)e.blendFuncSeparate(Rt[re],Rt[ce],Rt[de],Rt[Ce]),A=re,w=ce,T=de,m=Ce;if(pe.equals(b)===!1||qe!==I)e.blendColor(pe.r,pe.g,pe.b,qe),b.copy(pe),I=qe;g=R,O=!1}function hn(R,j){R.side===Gt?Ve(e.CULL_FACE):fe(e.CULL_FACE);let re=R.side===jt;if(j)re=!re;at(re),R.blending===qs&&R.transparent===!1?Ft(Hi):Ft(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ce=R.stencilWrite;if(o.setTest(ce),ce)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);Qt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function at(R){if(D!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);D=R}}function Dt(R){if(R!==Vc){if(fe(e.CULL_FACE),R!==N)if(R===lo)e.cullFace(e.BACK);else if(R===Xc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ve(e.CULL_FACE);N=R}function ze(R){if(R!==C){if(B)e.lineWidth(R);C=R}}function Qt(R,j,re){if(R){if(fe(e.POLYGON_OFFSET_FILL),P!==j||X!==re){if(P=j,X=re,a.getReversed())j=-j,re=-re;e.polygonOffset(j,re)}}else Ve(e.POLYGON_OFFSET_FILL)}function en(R){if(R)fe(e.SCISSOR_TEST);else Ve(e.SCISSOR_TEST)}function F(R){if(R===void 0)R=e.TEXTURE0+K-1;if(ne!==R)e.activeTexture(R),ne=R}function tn(R,j,re){if(re===void 0)if(ne===null)re=e.TEXTURE0+K-1;else re=ne;let ce=Se[re];if(ce===void 0)ce={type:void 0,texture:void 0},Se[re]=ce;if(ce.type!==R||ce.texture!==j){if(ne!==re)e.activeTexture(re),ne=re;e.bindTexture(R,j||ue[R]),ce.type=R,ce.texture=j}}function Qe(){let R=Se[ne];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Ct(){try{e.compressedTexImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function ft(){try{e.texSubImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function Be(){try{e.texSubImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function E(){try{e.texStorage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function _(){try{e.texStorage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function z(){try{e.texImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function oe(){try{e.texImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function se(R){if(d[R]!==void 0)return d[R];else return e.getParameter(R)}function me(R,j){if(d[R]!==j)e.pixelStorei(R,j),d[R]=j}function ve(R){if(le.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),le.copy(R)}function J(R){if(V.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),V.copy(R)}function ee(R,j){let re=c.get(j);if(re===void 0)re=new WeakMap,c.set(j,re);let ce=re.get(R);if(ce===void 0)ce=e.getUniformBlockIndex(j,R.name),e.uniformBlockBinding(j,ce,ce),re.set(R,ce)}function xe(R,j,re){let ye=c.get(j).get(R);if(l[ye]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,ye,re),l[ye]=re}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},ne=null,Se={},u={},l={},f=new WeakMap,x=[],y=null,p=!1,g=null,S=null,A=null,w=null,M=null,T=null,m=null,b=new Je(0,0,0),I=0,O=!1,D=null,N=null,C=null,P=null,X=null,le.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ve,bindFramebuffer:Xe,getBoundFramebuffer:Le,drawBuffers:pt,useProgram:ct,setBlending:Ft,setMaterial:hn,setFlipSided:at,setCullFace:Dt,setLineWidth:ze,setPolygonOffset:Qt,setScissorTest:en,activeTexture:F,bindTexture:tn,unbindTexture:Qe,compressedTexImage2D:Ct,compressedTexImage3D:_e,texImage2D:z,texImage3D:oe,pixelStorei:me,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:E,texStorage3D:_,texSubImage2D:ft,texSubImage3D:Be,compressedTexSubImage2D:We,compressedTexSubImage3D:kt,scissor:ve,viewport:J,reset:De}}function F0(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,y=new FinalizationRegistry((E)=>x.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,_){return p?new OffscreenCanvas(E,_):Vs("canvas")}function S(E,_,z){let oe=1,se=kt(E);if(se.width>z||se.height>z)oe=z/Math.max(se.width,se.height);if(oe<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(oe*se.width),ve=Math.floor(oe*se.height);if(u===void 0)u=g(me,ve);let J=_?g(me,ve):u;return J.width=me,J.height=ve,J.getContext("2d").drawImage(E,0,0,me,ve),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ve+")."),J}else{if("data"in E)Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return E}return E}function A(E){if(E.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function w(E){e.generateMipmap(E)}function M(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(E,_,z,oe,se,me=!1){if(E!==null){if(e[E]!==void 0)return e[E];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ve;if(oe){if(ve=t.get("EXT_texture_norm16"),!ve)Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=_;if(_===e.RED){if(z===e.FLOAT)J=e.R32F;if(z===e.HALF_FLOAT)J=e.R16F;if(z===e.UNSIGNED_BYTE)J=e.R8;if(z===e.UNSIGNED_SHORT&&ve)J=ve.R16_EXT;if(z===e.SHORT&&ve)J=ve.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)J=e.R8UI;if(z===e.UNSIGNED_SHORT)J=e.R16UI;if(z===e.UNSIGNED_INT)J=e.R32UI;if(z===e.BYTE)J=e.R8I;if(z===e.SHORT)J=e.R16I;if(z===e.INT)J=e.R32I}if(_===e.RG){if(z===e.FLOAT)J=e.RG32F;if(z===e.HALF_FLOAT)J=e.RG16F;if(z===e.UNSIGNED_BYTE)J=e.RG8;if(z===e.UNSIGNED_SHORT&&ve)J=ve.RG16_EXT;if(z===e.SHORT&&ve)J=ve.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)J=e.RG8UI;if(z===e.UNSIGNED_SHORT)J=e.RG16UI;if(z===e.UNSIGNED_INT)J=e.RG32UI;if(z===e.BYTE)J=e.RG8I;if(z===e.SHORT)J=e.RG16I;if(z===e.INT)J=e.RG32I}if(_===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)J=e.RGB8UI;if(z===e.UNSIGNED_SHORT)J=e.RGB16UI;if(z===e.UNSIGNED_INT)J=e.RGB32UI;if(z===e.BYTE)J=e.RGB8I;if(z===e.SHORT)J=e.RGB16I;if(z===e.INT)J=e.RGB32I}if(_===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(z===e.UNSIGNED_INT)J=e.RGBA32UI;if(z===e.BYTE)J=e.RGBA8I;if(z===e.SHORT)J=e.RGBA16I;if(z===e.INT)J=e.RGBA32I}if(_===e.RGB){if(z===e.UNSIGNED_SHORT&&ve)J=ve.RGB16_EXT;if(z===e.SHORT&&ve)J=ve.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(_===e.RGBA){let ee=me?sl:st.getTransfer(se);if(z===e.FLOAT)J=e.RGBA32F;if(z===e.HALF_FLOAT)J=e.RGBA16F;if(z===e.UNSIGNED_BYTE)J=ee===yt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&ve)J=ve.RGBA16_EXT;if(z===e.SHORT&&ve)J=ve.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function m(E,_){let z;if(E){if(_===null||_===wi||_===Wi)z=e.DEPTH24_STENCIL8;else if(_===Zn)z=e.DEPTH32F_STENCIL8;else if(_===js)z=e.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===wi||_===Wi)z=e.DEPTH_COMPONENT24;else if(_===Zn)z=e.DEPTH_COMPONENT32F;else if(_===js)z=e.DEPTH_COMPONENT16;return z}function b(E,_){if(A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mn&&E.minFilter!==In)return Math.log2(Math.max(_.width,_.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return _.mipmaps.length;else return 1}function I(E){let _=new WeakRef(E);i.get(E).__ref=_,x.add(_),y.register(E,_,_)}function O(E){let _=i.get(E).__ref;if(_===void 0)return;x.delete(_),y.unregister(_)}function D(E){C(E.target)}function N(E){P(E.target)}function C(E){if(E.removeEventListener("dispose",D),O(E),K(E),E.isVideoTexture)h.delete(E);if(E.isHTMLTexture)d.delete(E)}function P(E){E.removeEventListener("dispose",N),O(E),Q(E)}function X(){for(let E of x){let _=E.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)P(_);else C(_)}x.clear(),d.clear()}function K(E){let _=i.get(E);if(_.__webglInit===void 0)return;let z=E.source,oe=f.get(z);if(oe){let se=oe[_.__cacheKey];if(se.usedTimes--,se.usedTimes===0)B(E);if(Object.keys(oe).length===0)f.delete(z)}i.remove(E)}function B(E){let _=i.get(E);e.deleteTexture(_.__webglTexture);let z=E.source,oe=f.get(z);delete oe[_.__cacheKey],a.memory.textures--}function Q(E){let _=i.get(E);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E)C(z);if(E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let me=0;me<_.__webglFramebuffer[se].length;me++)e.deleteFramebuffer(_.__webglFramebuffer[se][me]);else e.deleteFramebuffer(_.__webglFramebuffer[se]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)e.deleteFramebuffer(_.__webglFramebuffer[se]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let se=0;se<_.__webglColorRenderbuffer.length;se++)if(_.__webglColorRenderbuffer[se])e.deleteRenderbuffer(_.__webglColorRenderbuffer[se])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=E.textures;for(let se=0,me=oe.length;se<me;se++){let ve=i.get(oe[se]);if(ve.__webglTexture)e.deleteTexture(ve.__webglTexture),a.memory.textures--;i.remove(oe[se])}i.remove(E)}let q=0;function ne(){q=0}function Se(){return q}function he(E){q=E}function ie(){let E=q;if(E>=s.maxTextures)Ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,E}function le(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function V(E,_){let z=i.get(E);if(E.isVideoTexture)Be(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let oe=E.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(z,E,_);return}}else if(E.isExternalTexture)z.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+_)}function ge(E,_){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Ft(z,E,_);return}else if(E.isExternalTexture)z.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+_)}function ue(E,_){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Ft(z,E,_);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+_)}function fe(E,_){let z=i.get(E);if(E.version>0&&z.__version!==E.version){hn(z,E,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+_)}let Ve={[Ks]:e.REPEAT,[Vr]:e.CLAMP_TO_EDGE,[Sh]:e.MIRRORED_REPEAT},Xe={[Mn]:e.NEAREST,[Xr]:e.NEAREST_MIPMAP_NEAREST,[_o]:e.NEAREST_MIPMAP_LINEAR,[In]:e.LINEAR,[wh]:e.LINEAR_MIPMAP_NEAREST,[Si]:e.LINEAR_MIPMAP_LINEAR},Le={[Dh]:e.NEVER,[cl]:e.ALWAYS,[Nh]:e.LESS,[ol]:e.LEQUAL,[Uh]:e.EQUAL,[ll]:e.GEQUAL,[Fh]:e.GREATER,[Oh]:e.NOTEQUAL};function pt(E,_){let{magFilter:z,minFilter:oe}=_;if(_.type===Zn&&_.format!==Vi&&_.format!==ci&&t.has("OES_texture_float_linear")===!1){if(z!==Mn||oe!==Mn&&oe!==Xr)Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=Mn,oe=oe!==Mn&&oe!==In&&_.mipmaps.length>0?Xr:Mn}if(e.texParameteri(E,e.TEXTURE_WRAP_S,Ve[_.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ve[_.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,Ve[_.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,Xe[z]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Xe[oe]),_.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Le[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Mn)return;if(_.minFilter!==_o&&_.minFilter!==Si)return;if(_.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ct(E,_){let z=!1;if(E.__webglInit===void 0)E.__webglInit=!0,_.addEventListener("dispose",D),I(_);let oe=_.source,se=f.get(oe);if(se===void 0)se={},f.set(oe,se);let me=le(_);if(me!==E.__cacheKey){if(se[me]===void 0)se[me]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;se[me].usedTimes++;let ve=se[E.__cacheKey];if(ve!==void 0){if(se[E.__cacheKey].usedTimes--,ve.usedTimes===0)B(_)}E.__cacheKey=me,E.__webglTexture=se[me].texture}return z}function wt(E,_,z){return Math.floor(Math.floor(E/z)/_)}function Rt(E,_,z,oe){let me=E.updateRanges;if(me.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,z,oe,_.data);else{me.sort((De,R)=>De.start-R.start);let ve=0;for(let De=1;De<me.length;De++){let R=me[ve],j=me[De],re=R.start+R.count,ce=wt(j.start,_.width,4),ye=wt(R.start,_.width,4);if(j.start<=re+1&&ce===ye&&wt(j.start+j.count-1,_.width,4)===ce)R.count=Math.max(R.count,j.start+j.count-R.start);else++ve,me[ve]=j}me.length=ve+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),xe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let De=0,R=me.length;De<R;De++){let j=me[De],re=Math.floor(j.start/4),ce=Math.ceil(j.count/4),ye=re%_.width,de=Math.floor(re/_.width),Ce=ce,pe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(e.UNPACK_SKIP_ROWS,de),n.texSubImage2D(e.TEXTURE_2D,0,ye,de,Ce,1,z,oe,_.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function Ft(E,_,z){let oe=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)oe=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)oe=e.TEXTURE_3D;let se=ct(E,_),me=_.source;n.bindTexture(oe,E.__webglTexture,e.TEXTURE0+z);let ve=i.get(me);if(me.version!==ve.__version||se===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let pe=st.getPrimaries(st.workingColorSpace),qe=_.colorSpace===qi?null:st.getPrimaries(_.colorSpace),Te=_.colorSpace===qi||pe===qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=S(_.image,!1,s.maxTextureSize);ee=We(_,ee);let xe=r.convert(_.format,_.colorSpace),De=r.convert(_.type),R=T(_.internalFormat,xe,De,_.normalized,_.colorSpace,_.isVideoTexture);pt(oe,_);let j,re=_.mipmaps,ce=_.isVideoTexture!==!0,ye=ve.__version===void 0||se===!0,de=me.dataReady,Ce=b(_,ee);if(_.isDepthTexture){if(R=m(_.format===ci,_.type),ye)if(ce)n.texStorage2D(e.TEXTURE_2D,1,R,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,xe,De,null)}else if(_.isDataTexture)if(re.length>0){if(ce&&ye)n.texStorage2D(e.TEXTURE_2D,Ce,R,re[0].width,re[0].height);for(let pe=0,qe=re.length;pe<qe;pe++)if(j=re[pe],ce){if(de)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,j.width,j.height,xe,De,j.data)}else n.texImage2D(e.TEXTURE_2D,pe,R,j.width,j.height,0,xe,De,j.data);_.generateMipmaps=!1}else if(ce){if(ye)n.texStorage2D(e.TEXTURE_2D,Ce,R,ee.width,ee.height);if(de)Rt(_,ee,xe,De)}else n.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,xe,De,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(ce&&ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,re[0].width,re[0].height,ee.depth);for(let pe=0,qe=re.length;pe<qe;pe++)if(j=re[pe],_.format!==li)if(xe!==null)if(ce){if(de)if(_.layerUpdates.size>0){let Te=Ol(j.width,j.height,_.format,_.type);for(let we of _.layerUpdates){let Ze=j.data.subarray(we*Te/j.data.BYTES_PER_ELEMENT,(we+1)*Te/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,we,j.width,j.height,1,xe,Ze)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,ee.depth,xe,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,R,j.width,j.height,ee.depth,0,j.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,ee.depth,xe,De,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,pe,R,j.width,j.height,ee.depth,0,xe,De,j.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(ce&&ye)n.texStorage2D(e.TEXTURE_2D,Ce,R,re[0].width,re[0].height);for(let pe=0,qe=re.length;pe<qe;pe++)if(j=re[pe],_.format!==li)if(xe!==null)if(ce){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,j.width,j.height,xe,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,pe,R,j.width,j.height,0,j.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(de)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,j.width,j.height,xe,De,j.data)}else n.texImage2D(e.TEXTURE_2D,pe,R,j.width,j.height,0,xe,De,j.data)}else if(_.isDataArrayTexture)if(ce){if(ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,ee.width,ee.height,ee.depth);if(de)if(_.layerUpdates.size>0){let pe=Ol(ee.width,ee.height,_.format,_.type);for(let qe of _.layerUpdates){let Te=ee.data.subarray(qe*pe/ee.data.BYTES_PER_ELEMENT,(qe+1)*pe/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,qe,ee.width,ee.height,1,xe,De,Te)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,De,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,ee.width,ee.height,ee.depth,0,xe,De,ee.data);else if(_.isData3DTexture)if(ce){if(ye)n.texStorage3D(e.TEXTURE_3D,Ce,R,ee.width,ee.height,ee.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,De,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,R,ee.width,ee.height,ee.depth,0,xe,De,ee.data);else if(_.isFramebufferTexture){if(ye)if(ce)n.texStorage2D(e.TEXTURE_2D,Ce,R,ee.width,ee.height);else{let pe=ee.width,qe=ee.height;for(let Te=0;Te<Ce;Te++)n.texImage2D(e.TEXTURE_2D,Te,R,pe,qe,0,xe,De,null),pe>>=1,qe>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let pe=e.canvas;if(pe.getAttribute("content")!=="drawable")pe.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==pe){pe.appendChild(ee),d.add(_),pe.onpaint=(Ze)=>{let Tt=Ze.changedElements;for(let un of d)if(Tt.includes(un.image))un.needsUpdate=!0},pe.requestPaint();return}let qe;try{qe=pe.getElementImageDefaultSize(ee)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;pe.requestPaint();return}let Te=Math.ceil(qe.width),we=Math.ceil(qe.height);if(Te===0||we===0)return;if(ye||E.__width!==Te||E.__height!==we)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Te,we,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=Te,E.__height=we;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Te,height:we}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&ye){let pe=kt(re[0]);n.texStorage2D(e.TEXTURE_2D,Ce,R,pe.width,pe.height)}for(let pe=0,qe=re.length;pe<qe;pe++)if(j=re[pe],ce){if(de)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,xe,De,j)}else n.texImage2D(e.TEXTURE_2D,pe,R,xe,De,j);_.generateMipmaps=!1}else if(ce){if(ye){let pe=kt(ee);n.texStorage2D(e.TEXTURE_2D,Ce,R,pe.width,pe.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,De,ee)}else n.texImage2D(e.TEXTURE_2D,0,R,xe,De,ee);if(A(_)&&_.mipmapsAutoUpdate===!0)w(oe);if(ve.__version=me.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function hn(E,_,z){if(_.image.length!==6)return;let oe=ct(E,_),se=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+z);let me=i.get(se);if(se.version!==me.__version||oe===!0){n.activeTexture(e.TEXTURE0+z);let ve=st.getPrimaries(st.workingColorSpace),J=_.colorSpace===qi?null:st.getPrimaries(_.colorSpace),ee=_.colorSpace===qi||ve===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=_.isCompressedTexture||_.image[0].isCompressedTexture,De=_.image[0]&&_.image[0].isDataTexture,R=[];for(let we=0;we<6;we++){if(!xe&&!De)R[we]=S(_.image[we],!0,s.maxCubemapSize);else R[we]=De?_.image[we].image:_.image[we];R[we]=We(_,R[we])}let j=R[0],re=r.convert(_.format,_.colorSpace),ce=r.convert(_.type),ye=T(_.internalFormat,re,ce,_.normalized,_.colorSpace),de=_.isVideoTexture!==!0,Ce=me.__version===void 0||oe===!0,pe=se.dataReady,qe=b(_,j);pt(e.TEXTURE_CUBE_MAP,_);let Te;if(_.isDepthTexture){if(ye=m(_.format===ci,_.type),Ce)if(de)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let we=0;we<6;we++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,j.width,j.height,0,re,ce,null)}else if(xe){if(de&&Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,qe,ye,j.width,j.height);for(let we=0;we<6;we++){Te=R[we].mipmaps;for(let Ze=0;Ze<Te.length;Ze++){let Tt=Te[Ze];if(_.format!==li)if(re!==null)if(de){if(pe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,0,0,Tt.width,Tt.height,re,Tt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,ye,Tt.width,Tt.height,0,Tt.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(de){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,0,0,Tt.width,Tt.height,re,ce,Tt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,ye,Tt.width,Tt.height,0,re,ce,Tt.data)}}}else{if(Te=_.mipmaps,de&&Ce){if(Te.length>0)qe++;let we=kt(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,qe,ye,we.width,we.height)}for(let we=0;we<6;we++)if(De){if(de){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,R[we].width,R[we].height,re,ce,R[we].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,R[we].width,R[we].height,0,re,ce,R[we].data);for(let Ze=0;Ze<Te.length;Ze++){let un=Te[Ze].image[we].image;if(de){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,0,0,un.width,un.height,re,ce,un.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,ye,un.width,un.height,0,re,ce,un.data)}}else{if(de){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re,ce,R[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,re,ce,R[we]);for(let Ze=0;Ze<Te.length;Ze++){let Tt=Te[Ze];if(de){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,0,0,re,ce,Tt.image[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,ye,re,ce,Tt.image[we])}}}if(A(_)&&_.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(me.__version=se.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function at(E,_,z,oe,se,me){let ve=r.convert(z.format,z.colorSpace),J=r.convert(z.type),ee=T(z.internalFormat,ve,J,z.normalized,z.colorSpace),xe=i.get(_),De=i.get(z);if(De.__renderTarget=_,!xe.__hasExternalTextures){let R=Math.max(1,_.width>>me),j=Math.max(1,_.height>>me);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,me,ee,R,j,_.depth,0,ve,J,null);else n.texImage2D(se,me,ee,R,j,0,ve,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),ft(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,se,De.__webglTexture,0,_e(_));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,oe,se,De.__webglTexture,me);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(E,_,z){if(e.bindRenderbuffer(e.RENDERBUFFER,E),_.depthBuffer){let oe=_.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,me=m(_.stencilBuffer,se),ve=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ft(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(_),me,_.width,_.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(_),me,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,me,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,E)}else{let oe=_.textures;for(let se=0;se<oe.length;se++){let me=oe[se],ve=r.convert(me.format,me.colorSpace),J=r.convert(me.type),ee=T(me.internalFormat,ve,J,me.normalized,me.colorSpace);if(ft(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(_),ee,_.width,_.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(_),ee,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ze(E,_,z){let oe=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(_.depthTexture);se.__renderTarget=_;let me=oe?_.depthTexture.image[0]:_.depthTexture.image;if(!se.__webglTexture||me.width!==_.width||me.height!==_.height)me.width=_.width,me.height=_.height,_.depthTexture.needsUpdate=!0;if(oe)fe(_.depthTexture,0);else V(_.depthTexture,0);let ve=se.__webglTexture,J=_e(_),ee=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,xe=_.depthTexture.format===ci?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===Vi)if(ft(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,ve,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,ve,0);else if(_.depthTexture.format===ci)if(ft(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,ve,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,ve,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(E){let _=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let oe=E.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(oe){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=oe}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)ze(_.__webglFramebuffer[oe],E,oe);else if(E.texture.mipmaps.length>0)ze(_.__webglFramebuffer[0],E,0);else ze(_.__webglFramebuffer,E,0);else if(z){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=e.createRenderbuffer(),Dt(_.__webglDepthbuffer[oe],E,!1);else{let se=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,me)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Dt(_.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,me)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function en(E,_,z){let oe=i.get(E);if(_!==void 0)at(oe.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)Qt(E)}function F(E){let _=E.texture,z=i.get(E),oe=i.get(_);E.addEventListener("dispose",N),I(E);let se=E.textures,me=E.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(!ve){if(oe.__webglTexture===void 0)oe.__webglTexture=e.createTexture();oe.__version=_.version,a.memory.textures++}if(me){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let ee=0;ee<_.mipmaps.length;ee++)z.__webglFramebuffer[J][ee]=e.createFramebuffer()}else z.__webglFramebuffer[J]=e.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)z.__webglFramebuffer[J]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ve)for(let J=0,ee=se.length;J<ee;J++){let xe=i.get(se[J]);if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&ft(E)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<se.length;J++){let ee=se[J];z.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let xe=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),R=T(ee.internalFormat,xe,De,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),j=_e(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,R,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,z.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),Dt(z.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),pt(e.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)at(z.__webglFramebuffer[J][ee],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else at(z.__webglFramebuffer[J],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(A(_))w(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(ve){for(let J=0,ee=se.length;J<ee;J++){let xe=se[J],De=i.get(xe),R=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)R=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(R,De.__webglTexture),pt(R,xe),at(z.__webglFramebuffer,E,xe,e.COLOR_ATTACHMENT0+J,R,0),A(xe))w(R)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)J=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,oe.__webglTexture),pt(J,_),_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)at(z.__webglFramebuffer[ee],E,_,e.COLOR_ATTACHMENT0,J,ee);else at(z.__webglFramebuffer,E,_,e.COLOR_ATTACHMENT0,J,0);if(A(_))w(J);else if(_.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)Qt(E)}function tn(E){let _=E.textures;for(let z=0,oe=_.length;z<oe;z++){let se=_[z];if(A(se)&&se.mipmapsAutoUpdate===!0){let me=M(E),ve=i.get(se).__webglTexture;n.bindTexture(me,ve),w(me),n.unbindTexture()}}}let Qe=[];function Ct(E){if(E.samples>0){if(ft(E)===!1){let{textures:_,width:z,height:oe}=E,se=e.COLOR_BUFFER_BIT,me=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(E),J=_.length>1;if(J)for(let xe=0;xe<_.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<_.length;xe++){if(E.resolveDepthBuffer){if(E.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let De=i.get(_[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,De,0)}if(e.blitFramebuffer(0,0,z,oe,0,0,z,oe,se,e.NEAREST),l===!0){if(Qe.length=0,Qe.push(e.COLOR_ATTACHMENT0+xe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)Qe.push(me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<_.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let De=i.get(_[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,De,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function _e(E){return Math.min(s.maxSamples,E.samples)}function ft(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Be(E){let _=a.render.frame;if(h.get(E)!==_)h.set(E,_),E.update()}function We(E,_){let{colorSpace:z,format:oe,type:se}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return _;if(z!==il&&z!==qi)if(st.getTransfer(z)===yt){if(oe!==li||se!==Bn)Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ke("WebGLTextures: Unsupported texture color space:",z);return _}function kt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=ie,this.resetTextureUnits=ne,this.getTextureUnits=Se,this.setTextureUnits=he,this.setTexture2D=V,this.setTexture2DArray=ge,this.setTexture3D=ue,this.setTextureCube=fe,this.rebindTextures=en,this.setupRenderTarget=F,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ft,this.dispose=X}function O0(e,t){function n(i,s=qi){let r,a=st.getTransfer(s);if(i===Bn)return e.UNSIGNED_BYTE;if(i===bo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return e.BYTE;if(i===Th)return e.SHORT;if(i===js)return e.UNSIGNED_SHORT;if(i===yo)return e.INT;if(i===wi)return e.UNSIGNED_INT;if(i===Zn)return e.FLOAT;if(i===Sn)return e.HALF_FLOAT;if(i===Ch)return e.ALPHA;if(i===Ih)return e.RGB;if(i===li)return e.RGBA;if(i===Vi)return e.DEPTH_COMPONENT;if(i===ci)return e.DEPTH_STENCIL;if(i===Ph)return e.RED;if(i===So)return e.RED_INTEGER;if(i===Xi)return e.RG;if(i===wo)return e.RG_INTEGER;if(i===Eo)return e.RGBA_INTEGER;if(i===qr||i===$r||i===Yr||i===Zr)if(a===yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Po||i===Lo||i===Do||i===No||i===Jr||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===Po)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Do)return r.COMPRESSED_R11_EAC;if(i===No)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fo||i===Oo||i===Bo||i===ko||i===zo||i===Ho||i===Go||i===Wo||i===Vo||i===Xo||i===qo||i===$o||i===Yo||i===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===Ko||i===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qo||i===el||i===Kr||i===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Wi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`;class Lu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:B0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new kn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Du extends hi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,x=typeof XRWebGLBinding<"u",y=new Lu,p={},g=t.getContextAttributes(),S=null,A=null,w=[],M=[],T=new Ye,m=null,b=null,I=new mn;I.viewport=new _t;let O=new mn;O.viewport=new _t;let D=[I,O],N=new Nl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=w[ie];if(le===void 0)le=new tr,w[ie]=le;return le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=w[ie];if(le===void 0)le=new tr,w[ie]=le;return le.getGripSpace()},this.getHand=function(ie){let le=w[ie];if(le===void 0)le=new tr,w[ie]=le;return le.getHandSpace()};function X(ie){let le=M.indexOf(ie.inputSource);if(le===-1)return;let V=w[le];if(V!==void 0)V.update(ie.inputSource,ie.frame,l||r),V.dispatchEvent({type:ie.type,data:ie.inputSource})}function K(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",B);for(let ie=0;ie<w.length;ie++){let le=M[ie];if(le===null)continue;M[ie]=null,w[ie].disconnect(le)}C=null,P=null,y.reset();for(let ie in p)delete p[ie];if(e.setRenderTarget(S),u=null,d=null,h=null,i=null,A=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(T.width,T.height,!1),b!==null){let ie=b.camera;ie.fov=b.fov,ie.zoom=b.zoom,ie.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(s=ie,n.isPresenting===!0)Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(a=ie,n.isPresenting===!0)Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",K),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(T),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,V),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new on(u.framebufferWidth,u.framebufferHeight,{format:li,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let V=null,ge=null,ue=null;if(g.depth)ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=g.stencil?ci:Vi,ge=g.stencil?Wi:wi;let fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new on(d.textureWidth,d.textureHeight,{format:li,type:Bn,depthTexture:new Ri(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(ie){for(let le=0;le<ie.removed.length;le++){let V=ie.removed[le],ge=M.indexOf(V);if(ge>=0)M[ge]=null,w[ge].disconnect(V)}for(let le=0;le<ie.added.length;le++){let V=ie.added[le],ge=M.indexOf(V);if(ge===-1){for(let fe=0;fe<w.length;fe++)if(fe>=M.length){M.push(V),ge=fe;break}else if(M[fe]===null){M[fe]=V,ge=fe;break}if(ge===-1)break}let ue=w[ge];if(ue)ue.connect(V)}}function Q(ie,le){if(le===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:le,far:V}=ie;if(y.texture!==null){if(y.depthNear>0)le=y.depthNear;if(y.depthFar>0)V=y.depthFar}if(N.near=O.near=I.near=le,N.far=O.far=I.far=V,C!==N.near||P!==N.far)i.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,P=N.far;N.layers.mask=ie.layers.mask|6,I.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let ge=ie.parent,ue=N.cameras;Q(N,ge);for(let fe=0;fe<ue.length;fe++)Q(ue[fe],ge);if(N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),b===null&&ie.isPerspectiveCamera)b={camera:ie,fov:ie.fov,zoom:ie.zoom};q(ie,N,ge)};function q(ie,le,V){if(V===null)ie.matrix.copy(le.matrixWorld);else ie.matrix.copy(V.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(le.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=Wr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return N},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(ie){if(o=ie,d!==null)d.fixedFoveation=ie;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=ie},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(N)},this.getCameraTexture=function(ie){return p[ie]};let ne=null;function Se(ie,le){if(c=le.getViewerPose(l||r),f=le,c!==null){let V=c.views;if(u!==null)e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A);let ge=!1;if(V.length!==N.cameras.length)N.cameras.length=0,ge=!0;for(let Xe=0;Xe<V.length;Xe++){let Le=V[Xe],pt=null;if(u!==null)pt=u.getViewport(Le);else{let wt=h.getViewSubImage(d,Le);if(pt=wt.viewport,Xe===0)e.setRenderTargetTextures(A,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(A)}let ct=D[Xe];if(ct===void 0)ct=new mn,ct.layers.enable(Xe),ct.viewport=new _t,D[Xe]=ct;if(ct.matrix.fromArray(Le.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Le.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(pt.x,pt.y,pt.width,pt.height),Xe===0)N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);if(ge===!0)N.cameras.push(ct)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Xe=h.getDepthInformation(V[0]);if(Xe&&Xe.isValid&&Xe.texture)y.init(Xe,i.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<V.length;Xe++){let Le=V[Xe].camera;if(Le){let pt=p[Le];if(!pt)pt=new la,p[Le]=pt;let ct=h.getCameraImage(Le);pt.sourceTexture=ct}}}}for(let V=0;V<w.length;V++){let ge=M[V],ue=w[V];if(ge!==null&&ue!==void 0)ue.update(ge,le,l||r)}if(ne)ne(ie,le);if(le.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:le});f=null}let he=new gu;he.setAnimationLoop(Se),this.setAnimationLoop=function(ie){ne=ie},this.dispose=function(){}}}var z0=new vt,Nu=new $e;Nu.set(-1,0,0,0,1,0,0,0,1);function H0(e,t){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,vl(e)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,S,A,w){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),d(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)f(p,g,w)}else if(g.isMeshMatcapMaterial)r(p,g),x(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),y(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(a(p,g),g.isLineDashedMaterial)o(p,g)}else if(g.isPointsMaterial)l(p,g,S,A);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===jt)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===jt)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let S=t.get(g),{envMap:A,envMapRotation:w}=S;if(A){if(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Nu);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function a(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,A){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=A*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function d(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function f(p,g,S){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,g){if(g.matcap)p.matcap.value=g.matcap}function y(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G0(e,t,n,i){let s={},r={};function a(S,A){let w=A.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,A){let w=s[S.id];if(w===void 0)x(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p);let M=A.program;i.updateUBOMapping(S,M);let T=t.render.frame;if(r[S.id]!==T)c(S),r[S.id]=T}function l(S){let A=e.createBuffer(),{__size:w,usage:M}=S;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,M),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],{uniforms:w,__cache:M}=S;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let T=0,m=w.length;T<m;T++){let b=w[T];if(Array.isArray(b))for(let I=0,O=b.length;I<O;I++)h(b[I],T,I,M);else h(b,T,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,A,w,M){if(u(S,A,w,M)===!0){let{__offset:T,value:m}=S;if(Array.isArray(m)){let b=0;for(let I=0;I<m.length;I++){let O=m[I],D=y(O,!0);d(O,S.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,w){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(S.isMatrix3)A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(S))A.set(S.subarray(0,A.length-w),w);else S.toArray(A,w)}function u(S,A,w,M){let T=S.value,m=A+"_"+w;if(Array.isArray(T)){if(M[m]===void 0)M[m]=[];let b=M[m],I=!1;for(let O=0;O<T.length;O++)if(f(T[O],b,O)===!0)I=!0;return I}return f(T,M,m)}function f(S,A,w){if(A[w]===void 0){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(ArrayBuffer.isView(S))A[w]=S.slice();else A[w]=S.clone();return!0}else{let M=A[w];if(typeof S==="number"||typeof S==="boolean"){if(M!==S)return A[w]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function x(S){let A=S.uniforms,w=0,M=16;for(let m=0,b=A.length;m<b;m++){let I=Array.isArray(A[m])?A[m]:[A[m]];for(let O=0,D=I.length;O<D;O++){let N=I[O],C=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(A[m])||Array.isArray(N.value),X=w;for(let B=0,Q=C.length;B<Q;B++){let q=C[B],ne=y(q,P),Se=w%M,he=Se%ne.boundary,ie=Se+he;if(w+=he,ie!==0&&M-ie<ne.storage)w+=M-ie;if(B===0)X=w;w+=ne.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((w-X)/Float32Array.BYTES_PER_ELEMENT),N.__offset=X}}let T=w%M;if(T>0)w+=M-T;return S.__size=w,S.__cache={},this}function y(S,A){let w={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")w.boundary=4,w.storage=4;else if(S.isVector2)w.boundary=8,w.storage=8;else if(S.isVector3||S.isColor)w.boundary=16,w.storage=12;else if(S.isVector4)w.boundary=16,w.storage=16;else if(S.isMatrix3)w.boundary=16,w.storage=48;else if(S.isMatrix4)w.boundary=16,w.storage=64;else if(S.isTexture)Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))w.boundary=16,w.storage=S.byteLength;else Ge("WebGLRenderer: Unsupported uniform value type.",S);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(S){let A=S.target;A.removeEventListener("dispose",p),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var W0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function V0(){if(Jn===null)Jn=new ir(W0,16,16,Xi,Sn),Jn.name="DFG_LUT",Jn.minFilter=In,Jn.magFilter=In,Jn.wrapS=Vr,Jn.wrapT=Vr,Jn.generateMipmaps=!1,Jn.needsUpdate=!0;return Jn}class Gl{constructor(e={}){let{canvas:t=Bh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Bn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=u,y=new Set([Eo,wo,So]),p=new Set([Bn,wi,js,Wi,bo,Mo]),g=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,T=[],m=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,D=null,N=null,C=null,P=null;this._outputColorSpace=ws;let X=0,K=0,B=null,Q=-1,q=null,ne=new _t,Se=new _t,he=null,ie=new Je(0),le=0,{width:V,height:ge}=t,ue=1,fe=null,Ve=null,Xe=new _t(0,0,V,ge),Le=new _t(0,0,V,ge),pt=!1,ct=new zi,wt=new sa,Rt=!1,Ft=!1,hn=new vt,at=new H,Dt=new _t,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function en(){return B===null?ue:1}let F=n;function tn(v,L){return t.getContext(v,L)}let Qe,Ct,_e,ft,Be,We,kt,E,_,z,oe,se,me,ve,J,ee,xe,De,R,j,re,ce,ye;try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Wc}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){if(F=tn("webgl2",v),F===null)if(tn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(v){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ke("WebGLRenderer: "+v.message),v}function de(){if(Qe=new tg(F),Qe.init(),re=new O0(F,Qe),Ct=new Vm(F,Qe,e,re),_e=new U0(F,Qe),Ct.reversedDepthBuffer&&d)_e.buffers.depth.setReversed(!0);N=F.createFramebuffer(),C=F.createFramebuffer(),P=F.createFramebuffer(),ft=new sg(F),Be=new b0,We=new F0(F,Qe,_e,Be,Ct,re,ft),kt=new eg(I),E=new nf(F),ce=new Gm(F,E),_=new ng(F,E,ft,ce),z=new ag(F,_,E,ce,ft),De=new rg(F,Ct,We),J=new Xm(Be),oe=new y0(I,kt,Qe,Ct,ce,J),se=new H0(I,Be),me=new S0,ve=new C0(Qe),xe=new Hm(I,kt,_e,z,f,o),ee=new N0(I,z,Ct),ye=new G0(F,ft,Ct,_e),R=new Wm(F,Qe,ft),j=new ig(F,Qe,ft),ft.programs=oe.programs,I.capabilities=Ct,I.extensions=Qe,I.properties=Be,I.renderLists=me,I.shadowMap=ee,I.state=_e,I.info=ft}if(x!==Bn)b=new lg(x,t.width,t.height,a,i,s);let Ce=new Du(I,F);this.xr=Ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=Qe.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=Qe.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(v){if(v===void 0||v===ue)return;ue=v,this.setSize(V,ge,!1)},this.getSize=function(v){return v.set(V,ge)},this.setSize=function(v,L,Y=!0){if(Ce.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}if(V=v,ge=L,t.width=Math.floor(v*ue),t.height=Math.floor(L*ue),Y===!0)t.style.width=v+"px",t.style.height=L+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(V*ue,ge*ue).floor()},this.setDrawingBufferSize=function(v,L,Y){if(V=v,ge=L,ue=Y,t.width=Math.floor(v*Y),t.height=Math.floor(L*Y),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,v,L)},this.setEffects=function(v){if(x===Bn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ne)},this.getViewport=function(v){return v.copy(Xe)},this.setViewport=function(v,L,Y,G){if(v.isVector4)Xe.set(v.x,v.y,v.z,v.w);else Xe.set(v,L,Y,G);_e.viewport(ne.copy(Xe).multiplyScalar(en()).round())},this.getScissor=function(v){return v.copy(Le)},this.setScissor=function(v,L,Y,G){if(v.isVector4)Le.set(v.x,v.y,v.z,v.w);else Le.set(v,L,Y,G);_e.scissor(Se.copy(Le).multiplyScalar(en()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(v){_e.setScissorTest(pt=v)},this.setOpaqueSort=function(v){fe=v},this.setTransparentSort=function(v){Ve=v},this.getClearColor=function(v){return v.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,Y=!0){let G=0;if(v){let W=!1;if(B!==null){let be=B.texture.format;W=y.has(be)}if(W){let be=B.texture.type,Ie=p.has(be),Me=xe.getClearColor(),Ae=xe.getClearAlpha(),{r:Fe,g:He,b:it}=Me;if(Ie)g[0]=Fe,g[1]=He,g[2]=it,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g);else S[0]=Fe,S[1]=He,S[2]=it,S[3]=Ae,F.clearBufferiv(F.COLOR,0,S)}else G|=F.COLOR_BUFFER_BIT}if(L)G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),D=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),b!==null)b.dispose();xe.dispose(),me.dispose(),ve.dispose(),We.dispose(),Be.dispose(),kt.dispose(),z.dispose(),_.dispose(),ce.dispose(),ye.dispose(),oe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",U),Ce.removeEventListener("sessionend",k),te.stop()};function pe(v){v.preventDefault(),dl("WebGLRenderer: Context Lost."),O=!0}function qe(){dl("WebGLRenderer: Context Restored."),O=!1;let v=ft.autoReset,L=ee.enabled,Y=ee.autoUpdate,G=ee.needsUpdate,W=ee.type;de(),ft.autoReset=v,ee.enabled=L,ee.autoUpdate=Y,ee.needsUpdate=G,ee.type=W}function Te(v){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function we(v){let L=v.target;L.removeEventListener("dispose",we),Ze(L)}function Ze(v){Tt(v),Be.remove(v)}function Tt(v){let L=Be.get(v).programs;if(L!==void 0){if(L.forEach(function(Y){oe.releaseProgram(Y)}),v.isShaderMaterial||v.isNodeMaterial)oe.releaseShaderCache(v)}}this.renderBufferDirect=function(v,L,Y,G,W,be){if(L===null)L=ze;let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,Me=mi(v,L,Y,G,W);_e.setMaterial(G,Ie);let Ae=Y.index,Fe=1;if(G.wireframe===!0){if(Ae=_.getWireframeAttribute(Y),Ae===void 0)return;Fe=2}let He=Y.drawRange,it=Y.attributes.position,Ue=He.start*Fe,et=(He.start+He.count)*Fe;if(be!==null)Ue=Math.max(Ue,be.start*Fe),et=Math.min(et,(be.start+be.count)*Fe);if(Ae!==null)Ue=Math.max(Ue,0),et=Math.min(et,Ae.count);else if(it!==void 0&&it!==null)Ue=Math.max(Ue,0),et=Math.min(et,it.count);let Nt=et-Ue;if(Nt<0||Nt===1/0)return;ce.setup(W,G,Me,Y,Ae);let bt,xt=R;if(Ae!==null)bt=E.get(Ae),xt=j,xt.setIndex(bt);if(W.isMesh)if(G.wireframe===!0)_e.setLineWidth(G.wireframeLinewidth*en()),xt.setMode(F.LINES);else xt.setMode(F.TRIANGLES);else if(W.isLine){let nn=G.linewidth;if(nn===void 0)nn=1;if(_e.setLineWidth(nn*en()),W.isLineSegments)xt.setMode(F.LINES);else if(W.isLineLoop)xt.setMode(F.LINE_LOOP);else xt.setMode(F.LINE_STRIP)}else if(W.isPoints)xt.setMode(F.POINTS);else if(W.isSprite)xt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(!Qe.get("WEBGL_multi_draw")){let{_multiDrawStarts:nn,_multiDrawCounts:Pe,_multiDrawCount:dn}=W,dt=Ae?E.get(Ae).bytesPerElement:1,Di=Be.get(G).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)Di.setValue(F,"_gl_DrawID",sn),xt.render(nn[sn]/dt,Pe[sn])}else xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)xt.renderInstances(Ue,Nt,W.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,nn);xt.renderInstances(Ue,Nt,Pe)}else xt.render(Ue,Nt)};function un(v,L,Y,G){if(D!==null&&v.isNodeMaterial)D.setObject(G,v);if(Rt===!0)J.setState(v,Y,!1);if(v.transparent===!0&&v.side===Gt&&v.forceSinglePass===!1)v.side=jt,v.needsUpdate=!0,ot(v,L,G),v.side=Ms,v.needsUpdate=!0,ot(v,L,G),v.side=Gt;else ot(v,L,G)}this.compile=function(v,L,Y=null){if(Y===null)Y=v;if(D!==null)D.renderStart(v,L,Y);if(M=ve.get(Y),M.init(L),m.push(M),Y.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(M.pushLight(W),W.castShadow)M.pushShadow(W)}}),v!==Y)v.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(M.pushLight(W),W.castShadow)M.pushShadow(W)}});if(M.setupLights(),D!==null)D.updateLights(M.state.lightsArray);if(Ft=this.localClippingEnabled,Rt=J.init(this.clippingPlanes,Ft),Rt===!0)J.setGlobalState(this.clippingPlanes,L);if(D!==null)ee.render(M.state.shadowsArray,Y,L);let G=new Set;if(v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let be=W.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){let Me=be[Ie];un(Me,Y,L,W),G.add(Me)}else un(be,Y,L,W),G.add(be)}),M=m.pop(),D!==null)D.renderEnd();return G},this.compileAsync=function(v,L,Y=null){let G=this.compile(v,L,Y);return new Promise((W)=>{function be(){if(G.forEach(function(Ie){let Ae=Be.get(Ie).currentProgram;if(Ae===void 0||Ae.isReady())G.delete(Ie)}),G.size===0){W(v);return}setTimeout(be,10)}if(Qe.get("KHR_parallel_shader_compile")!==null)be();else setTimeout(be,10)})};let ks=null;function Pa(v){if(ks)ks(v)}function U(){te.stop()}function k(){te.start()}let te=new gu;if(te.setAnimationLoop(Pa),typeof self<"u")te.setContext(self);this.setAnimationLoop=function(v){ks=v,Ce.setAnimationLoop(v),v===null?te.stop():te.start()},Ce.addEventListener("sessionstart",U),Ce.addEventListener("sessionend",k),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(D!==null)D.renderStart(v,L);let Y=Ce.enabled===!0&&Ce.isPresenting===!0,G=b!==null&&(B===null||Y)&&b.begin(I,B);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(L);L=Ce.getCamera()}if(v.isScene===!0)v.onBeforeRender(I,v,L,B);if(M=ve.get(v,m.length),M.init(L),M.state.textureUnits=We.getTextureUnits(),m.push(M),hn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)wt.setFromArrayCamera(L);else ct.setFromProjectionMatrix(hn,ul,L.reversedDepth);if(Ft=this.localClippingEnabled,Rt=J.init(this.clippingPlanes,Ft),w=me.get(v,T.length),w.init(),T.push(w),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ie=I.xr.getDepthSensingMesh();if(Ie!==null)Z(Ie,L,-1/0,I.sortObjects)}if(Z(v,L,0,I.sortObjects),w.finish(),D!==null)D.updateLights(M.state.lightsArray);if(I.sortObjects===!0)w.sort(fe,Ve);if(Qt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Qt)xe.addToRenderList(w,v);if(this.info.autoReset===!0)this.info.reset();if(Rt===!0)J.beginShadows();let W=M.state.shadowsArray;if(ee.render(W,v,L),Rt===!0)J.endShadows();if((G&&b.hasRenderPass())===!1){let Ie=w.opaque,Me=w.transmissive;if(M.setupLights(),L.isArrayCamera){let Ae=L.cameras;if(Me.length>0)for(let Fe=0,He=Ae.length;Fe<He;Fe++){let it=Ae[Fe];Re(Ie,Me,v,it)}if(Qt)xe.render(v);for(let Fe=0,He=Ae.length;Fe<He;Fe++){let it=Ae[Fe];ae(w,v,it,it.viewport)}}else{if(Me.length>0)Re(Ie,Me,v,L);if(Qt)xe.render(v);ae(w,v,L)}}if(B!==null&&K===0)We.updateMultisampleRenderTarget(B),We.updateRenderTargetMipmap(B);if(G)b.end(I);if(v.isScene===!0)v.onAfterRender(I,v,L);if(ce.resetDefaultState(),Q=-1,q=null,m.pop(),m.length>0){if(M=m[m.length-1],We.setTextureUnits(M.state.textureUnits),Rt===!0)J.setGlobalState(I.clippingPlanes,M.state.camera)}else M=null;if(T.pop(),T.length>0)w=T[T.length-1];else w=null;if(D!==null)D.renderEnd()};function Z(v,L,Y,G){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)Y=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(L)}else if(v.isLight){if(M.pushLight(v),v.castShadow)M.pushShadow(v)}else if(v.isSprite){let Ie=L.isArrayCamera?wt:ct;if(!v.frustumCulled||v.intersectsFrustum(Ie)){if(G)Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(hn);let Me=z.update(v),Ae=v.material;if(Ae.visible)w.push(v,Me,Ae,Y,Dt.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Ie=L.isArrayCamera?wt:ct;if(!v.frustumCulled||v.intersectsFrustum(Ie)){let Me=z.update(v),Ae=v.material;if(G){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Dt.copy(v.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();Dt.copy(Me.boundingSphere.center)}Dt.applyMatrix4(v.matrixWorld).applyMatrix4(hn)}if(Array.isArray(Ae)){let Fe=Me.groups;for(let He=0,it=Fe.length;He<it;He++){let Ue=Fe[He],et=Ae[Ue.materialIndex];if(et&&et.visible)w.push(v,Me,et,Y,Dt.z,Ue,L)}}else if(Ae.visible)w.push(v,Me,Ae,Y,Dt.z,null,L)}}}let be=v.children;for(let Ie=0,Me=be.length;Ie<Me;Ie++)Z(be[Ie],L,Y,G)}function ae(v,L,Y,G){let{opaque:W,transmissive:be,transparent:Ie}=v;if(M.setupLightsView(Y),Rt===!0)J.setGlobalState(I.clippingPlanes,Y);if(G)_e.viewport(ne.copy(G));if(W.length>0)Ne(W,L,Y);if(be.length>0)Ne(be,L,Y);if(Ie.length>0)Ne(Ie,L,Y);_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Re(v,L,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ue=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:Ue?Sn:Bn,minFilter:Si,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let be=M.state.transmissionRenderTarget[G.id],Ie=G.viewport||ne;be.setSize(Ie.z*I.transmissionResolutionScale,Ie.w*I.transmissionResolutionScale);let Me=I.getRenderTarget(),Ae=I.getActiveCubeFace(),Fe=I.getActiveMipmapLevel();if(I.setRenderTarget(be),I.getClearColor(ie),le=I.getClearAlpha(),le<1)I.setClearColor(16777215,0.5);if(I.clear(),Qt)xe.render(Y);let He=I.toneMapping;I.toneMapping=Cn;let it=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(M.setupLightsView(G),Rt===!0)J.setGlobalState(I.clippingPlanes,G);if(Ne(v,Y,G),We.updateMultisampleRenderTarget(be),We.updateRenderTargetMipmap(be),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let et=0,Nt=L.length;et<Nt;et++){let bt=L[et],{object:xt,geometry:nn,material:Pe,group:dn}=bt;if(Pe.side===Gt&&xt.layers.test(G.layers)){let dt=Pe.side;Pe.side=jt,Pe.needsUpdate=!0,je(xt,Y,G,nn,Pe,dn),Pe.side=dt,Pe.needsUpdate=!0,Ue=!0}}if(Ue===!0)We.updateMultisampleRenderTarget(be),We.updateRenderTargetMipmap(be)}if(I.setRenderTarget(Me,Ae,Fe),I.setClearColor(ie,le),it!==void 0)G.viewport=it;I.toneMapping=He}function Ne(v,L,Y){let G=L.isScene===!0?L.overrideMaterial:null;for(let W=0,be=v.length;W<be;W++){let Ie=v[W],{object:Me,geometry:Ae,group:Fe}=Ie,He=Ie.material;if(He.allowOverride===!0&&G!==null)He=G;if(Me.layers.test(Y.layers))je(Me,L,Y,Ae,He,Fe)}}function je(v,L,Y,G,W,be){if(D!==null&&W.isNodeMaterial)D.setObject(v,W);if(v.onBeforeRender(I,L,Y,G,W,be),v.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(I,L,Y,G,v,be),W.transparent===!0&&W.side===Gt&&W.forceSinglePass===!1)W.side=jt,W.needsUpdate=!0,I.renderBufferDirect(Y,L,G,W,v,be),W.side=Ms,W.needsUpdate=!0,I.renderBufferDirect(Y,L,G,W,v,be),W.side=Gt;else I.renderBufferDirect(Y,L,G,W,v,be);v.onAfterRender(I,L,Y,G,W,be)}function nt(v){let L=0;for(let Y of v)if(Y.texture!==null)L++;return L}function ot(v,L,Y){if(L.isScene!==!0)L=ze;let G=Be.get(v),W=M.state.lights,be=M.state.shadowsArray,Ie=W.state.version,Me=oe.getParameters(v,W.state,be,L,Y,M.state.lightProbeGridArray),Ae=oe.getProgramCacheKey(Me),Fe=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let He=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(G.envMap=kt.get(v.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Fe===void 0)v.addEventListener("dispose",we),Fe=new Map,G.programs=Fe,G.programVariants=new Map;let it=Fe.get(Ae);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Ie)return zt(v,Me),it}else{if(Me.uniforms=oe.getUniforms(v),D!==null&&v.isNodeMaterial)D.build(v,Y,Me);v.onBeforeCompile(Me,I),it=oe.acquireProgram(Me,Ae),Fe.set(Ae,it),G.uniforms=Me.uniforms}let Ue=G.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Ue.clippingPlanes=J.uniform;if(zt(v,Me),G.needsLights=Ln(v),G.lightsStateVersion=Ie,G.needsLights)Ue.ambientLightColor.value=W.state.ambient,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix;return G.numLightProbeGrids=nt(M.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function ut(v,L,Y,G,W){let be=Be.get(v),Ie=be.currentProgram.id+","+G+","+W,Me=be.programVariants.get(Ie);if(Me===void 0)Me=ot(v,L,Y),be.programVariants.set(Ie,Me);else be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=G,be.toneMapping=W;return Me}function lt(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=lr.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function zt(v,L){let Y=Be.get(v);Y.outputColorSpace=L.outputColorSpace,Y.batching=L.batching,Y.batchingColor=L.batchingColor,Y.instancing=L.instancing,Y.instancingColor=L.instancingColor,Y.instancingMorph=L.instancingMorph,Y.skinning=L.skinning,Y.morphTargets=L.morphTargets,Y.morphNormals=L.morphNormals,Y.morphColors=L.morphColors,Y.morphTargetsCount=L.morphTargetsCount,Y.numClippingPlanes=L.numClippingPlanes,Y.numIntersection=L.numClipIntersection,Y.vertexAlphas=L.vertexAlphas,Y.vertexTangents=L.vertexTangents,Y.toneMapping=L.toneMapping}function mi(v,L,Y,G,W){if(L.isScene!==!0)L=ze;We.resetTextureUnits();let be=L.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,Me=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:st.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=kt.get(G.envMap||Ie,Ae),He=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color,bt=Cn;if(G.toneMapped){if(B===null||B.isXRRenderTarget===!0)bt=I.toneMapping}let xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=xt!==void 0?xt.length:0,Pe=Be.get(G),dn=M.state.lights;if(Rt===!0){if(Ft===!0||v!==q){let Et=v===q&&G.id===Q;J.setState(G,v,Et)}}let dt=!1,Di=!1;if(G.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==dn.state.version)dt=!0;else if(W.isBatchedMesh&&Pe.batching===!1)dt=!0;else if(!W.isBatchedMesh&&Pe.batching===!0)dt=!0;else if(W.isBatchedMesh&&Pe.batchingColor===!0&&W._colorsTexture===null)dt=!0;else if(W.isBatchedMesh&&Pe.batchingColor===!1&&W._colorsTexture!==null)dt=!0;else if(W.isInstancedMesh&&Pe.instancing===!1)dt=!0;else if(!W.isInstancedMesh&&Pe.instancing===!0)dt=!0;else if(W.isSkinnedMesh&&Pe.skinning===!1)dt=!0;else if(!W.isSkinnedMesh&&Pe.skinning===!0)dt=!0;else if(W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null)dt=!0;else if(W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null)dt=!0;else if(W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null)dt=!0;else if(W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null)dt=!0;else if(Pe.envMap!==Fe)dt=!0;else if(G.fog===!0&&Pe.fog!==be)dt=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection))dt=!0;else if(Pe.vertexAlphas!==He)dt=!0;else if(Pe.vertexTangents!==it)dt=!0;else if(Pe.morphTargets!==Ue)dt=!0;else if(Pe.morphNormals!==et)dt=!0;else if(Pe.morphColors!==Nt)dt=!0;else if(Pe.morphTargetsCount!==nn)dt=!0;else if(Pe.numLightProbeGrids!==nt(M.state.lightProbeGridArray))dt=!0;else if(Pe.outputColorSpace!==Me||Pe.toneMapping!==bt)Di=!0}else dt=!0,Pe.__version=G.version;let sn=Pe.currentProgram;if(dt===!0||Di===!0){if(sn=Di===!0?ut(G,L,W,Me,bt):ot(G,L,W),D&&G.isNodeMaterial)D.onUpdateProgram(G,sn,Pe)}let fr=!1,gi=!1,Ni=!1,ht=sn.getUniforms(),Yt=Pe.uniforms;if(_e.useProgram(sn.program))fr=!0,gi=!0,Ni=!0;if(G.id!==Q)Q=G.id,gi=!0;if(fr||q!==v){if(_e.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ht.setValue(F,"projectionMatrix",v.projectionMatrix),ht.setValue(F,"viewMatrix",v.matrixWorldInverse);let Wt=ht.map.cameraPosition;if(Wt!==void 0)Wt.setValue(F,at.setFromMatrixPosition(v.matrixWorld));if(Ct.logarithmicDepthBuffer)ht.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ht.setValue(F,"isOrthographic",v.isOrthographicCamera===!0);if(q!==v)q=v,gi=!0,Ni=!0}if(Pe.needsLights){if(dn.state.sunShadowMap.length>0)ht.setValue(F,"sunShadowMap",dn.state.sunShadowMap,We);if(dn.state.directionalShadowMap.length>0)ht.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,We);if(dn.state.spotShadowMap.length>0)ht.setValue(F,"spotShadowMap",dn.state.spotShadowMap,We);if(dn.state.pointShadowMap.length>0)ht.setValue(F,"pointShadowMap",dn.state.pointShadowMap,We)}if(W.isSkinnedMesh){ht.setOptional(F,W,"bindMatrix"),ht.setOptional(F,W,"bindMatrixInverse");let Et=W.skeleton;if(Et){if(Et.boneTexture===null)Et.computeBoneTexture();ht.setValue(F,"boneTexture",Et.boneTexture,We)}}if(W.isBatchedMesh){if(ht.setOptional(F,W,"batchingTexture"),ht.setValue(F,"batchingTexture",W._matricesTexture,We),ht.setOptional(F,W,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",W._indirectTexture,We),ht.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null)ht.setValue(F,"batchingColorTexture",W._colorsTexture,We)}let Dn=Y.morphAttributes;if(Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)De.update(W,Y,sn);if(gi||Pe.receiveShadow!==W.receiveShadow)Pe.receiveShadow=W.receiveShadow,ht.setValue(F,"receiveShadow",W.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null)Yt.envMapIntensity.value=L.environmentIntensity;if(Yt.dfgLUT!==void 0)Yt.dfgLUT.value=V0();if(gi){if(ht.setValue(F,"toneMappingExposure",I.toneMappingExposure),Pe.needsLights)mt(Yt,Ni);if(be&&G.fog===!0)se.refreshFogUniforms(Yt,be);if(se.refreshMaterialUniforms(Yt,G,ue,ge,M.state.transmissionRenderTarget[v.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Et=A,Wt=0;for(let Vn of M.state.lightProbeGridArray){if(Vn.texture===null)continue;Et.textures[Wt]=Vn.texture,Et.min[Wt]=Vn.boundingBox.min,Et.max[Wt]=Vn.boundingBox.max,Et.resolution[Wt]=Vn.resolution,Et.intensity[Wt]=Vn.intensity,Wt++}for(let Vn in Et)Et[Vn].length=Wt;Yt.probesSH.value=Et.textures,Yt.probesMin.value=Et.min,Yt.probesMax.value=Et.max,Yt.probesResolution.value=Et.resolution,Yt.probesIntensity.value=Et.intensity}lr.upload(F,lt(Pe),Yt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)lr.upload(F,lt(Pe),Yt,We),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ht.setValue(F,"center",W.center);if(ht.setValue(F,"modelViewMatrix",W.modelViewMatrix),ht.setValue(F,"normalMatrix",W.normalMatrix),ht.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Et=G.uniformsGroups;for(let Wt=0,Vn=Et.length;Wt<Vn;Wt++){let nc=Et[Wt];ye.update(nc,sn),ye.bind(nc,sn)}}return sn}function mt(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Ln(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(v,L,Y){let G=Be.get(v);if(G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Be.get(v.texture).__webglTexture=L,Be.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let Y=Be.get(v);Y.__webglFramebuffer=L,Y.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,Y=0){B=v,X=L,K=Y;let G=null,W=!1,be=!1;if(v){let Me=Be.get(v);if(Me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),ne.copy(v.viewport),Se.copy(v.scissor),he=v.scissorTest,_e.viewport(ne),_e.scissor(Se),_e.setScissorTest(he),Q=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(v);else if(Me.__hasExternalTextures)We.rebindTextures(v,Be.get(v.texture).__webglTexture,Be.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let He=v.depthTexture;if(Me.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(v.width!==He.image.width||v.height!==He.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(v)}}let Ae=v.texture;if(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)be=!0;let Fe=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Fe[L]))G=Fe[L][Y];else G=Fe[L];W=!0}else if(v.samples>0&&We.useMultisampledRTT(v)===!1)G=Be.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))G=Fe[Y];else G=Fe;ne.copy(v.viewport),Se.copy(v.scissor),he=v.scissorTest}else ne.copy(Xe).multiplyScalar(ue).round(),Se.copy(Le).multiplyScalar(ue).round(),he=pt;if(Y!==0)G=N;if(_e.bindFramebuffer(F.FRAMEBUFFER,G))_e.drawBuffers(v,G);if(_e.viewport(ne),_e.scissor(Se),_e.setScissorTest(he),W){let Me=Be.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,Y)}else if(be){let Me=L;for(let Ae=0;Ae<v.textures.length;Ae++){let Fe=Be.get(v.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,Y,Me)}}else if(v!==null&&Y!==0){let Me=Be.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,Y)}Q=-1};function Li(v){let L=Be.get(v);if(L.__readFormat!==v.format||L.__readType!==v.type)L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=Ct.textureFormatReadable(v.format),L.__typeReadable=Ct.textureTypeReadable(v.type);return L}if(this.readRenderTargetPixels=function(v,L,Y,G,W,be,Ie,Me=0){if(!(v&&v.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)Ae=Ae[Ie];if(Array.isArray(Ae))Ae=Ae[0];if(Ae){let Fe=_e.getBoundFramebuffer(F.READ_FRAMEBUFFER);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let He=v.textures[Me],{format:it,type:Ue}=He;if(v.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Me);let et=Li(He);if(et.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=v.width-G&&(Y>=0&&Y<=v.height-W))F.readPixels(L,Y,G,W,re.convert(it),re.convert(Ue),be)}finally{_e.bindFramebuffer(F.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,L,Y,G,W,be,Ie,Me=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)Ae=Ae[Ie];if(Array.isArray(Ae))Ae=Ae[0];if(Ae)if(L>=0&&L<=v.width-G&&(Y>=0&&Y<=v.height-W)){let Fe=_e.getBoundFramebuffer(F.READ_FRAMEBUFFER);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let He=v.textures[Me],{format:it,type:Ue}=He;if(v.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Me);let et=Li(He);if(et.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(L,Y,G,W,re.convert(it),re.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);let bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zh(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Nt),F.deleteSync(bt),be}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(v.image.width*G),be=Math.floor(v.image.height*G),Ie=L!==null?L.x:0,Me=L!==null?L.y:0;We.setTexture2D(v,0),_e.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ie,Me,W,be),_e.unbindTexture()},this.copyTextureToTexture=function(v,L,Y=null,G=null,W=0,be=0){let Ie,Me,Ae,Fe,He,it,Ue,et,Nt,bt=v.isCompressedTexture?v.mipmaps[be]:v.image;if(Y!==null)Ie=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,He=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let ht=Math.pow(2,-W);if(Ie=Math.floor(v.width*ht),Me=Math.floor(v.height*ht),v.isDataArrayTexture)Ae=bt.depth;else if(v.isData3DTexture)Ae=Math.floor(bt.depth*ht);else Ae=1;Fe=0,He=0,it=0}if(G!==null)Ue=G.x,et=G.y,Nt=G.z;else Ue=0,et=0,Nt=0;let xt=re.convert(L.format),nn=re.convert(L.type),Pe;if(L.isData3DTexture)We.setTexture3D(L,0),Pe=F.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)We.setTexture2DArray(L,0),Pe=F.TEXTURE_2D_ARRAY;else We.setTexture2D(L,0),Pe=F.TEXTURE_2D;_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let dn=_e.getParameter(F.UNPACK_ROW_LENGTH),dt=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),Di=_e.getParameter(F.UNPACK_SKIP_PIXELS),sn=_e.getParameter(F.UNPACK_SKIP_ROWS),fr=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),_e.pixelStorei(F.UNPACK_SKIP_ROWS,He),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,it);let gi=v.isDataArrayTexture||v.isData3DTexture,Ni=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let ht=Be.get(v),Yt=Be.get(L),Dn=Be.get(ht.__renderTarget),Et=Be.get(Yt.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Wt=0;Wt<Ae;Wt++){if(gi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(v).__webglTexture,W,it+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,be,Nt+Wt);F.blitFramebuffer(Fe,He,Fe+Ie,He+Me,Ue,et,Ue+Ie,et+Me,F.DEPTH_BUFFER_BIT,F.NEAREST)}_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Be.has(v)){let ht=Be.get(v),Yt=Be.get(L);_e.bindFramebuffer(F.READ_FRAMEBUFFER,C),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,P);for(let Dn=0;Dn<Ae;Dn++){if(gi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.__webglTexture,W,it+Dn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,W);if(Ni)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,be,Nt+Dn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,be);if(W!==0)F.blitFramebuffer(Fe,He,Fe+Ie,He+Me,Ue,et,Ue+Ie,et+Me,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Ni)F.copyTexSubImage3D(Pe,be,Ue,et,Nt+Dn,Fe,He,Ie,Me);else F.copyTexSubImage2D(Pe,be,Ue,et,Fe,He,Ie,Me)}_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Ni)if(v.isDataTexture||v.isData3DTexture)F.texSubImage3D(Pe,be,Ue,et,Nt,Ie,Me,Ae,xt,nn,bt.data);else if(L.isCompressedArrayTexture)F.compressedTexSubImage3D(Pe,be,Ue,et,Nt,bt.width,bt.height,Ae,xt,bt.data);else F.texSubImage3D(Pe,be,Ue,et,Nt,Ie,Me,Ae,xt,nn,bt);else if(v.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,be,Ue,et,Ie,Me,xt,nn,bt.data);else if(v.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,be,Ue,et,bt.width,bt.height,xt,bt.data);else F.texSubImage2D(F.TEXTURE_2D,be,Ue,et,Ie,Me,xt,nn,bt);if(_e.pixelStorei(F.UNPACK_ROW_LENGTH,dn),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Di),_e.pixelStorei(F.UNPACK_SKIP_ROWS,sn),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,fr),be===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)F.generateMipmap(Pe);_e.unbindTexture()},this.initRenderTarget=function(v){if(Be.get(v).__webglFramebuffer===void 0)We.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)We.setTextureCube(v,0);else if(v.isData3DTexture)We.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)We.setTexture2DArray(v,0);else We.setTexture2D(v,0);_e.unbindTexture()},this.resetState=function(){X=0,K=0,B=null,_e.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ul}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}var xn=[{name:"Glutrot",a:"#b3160c",b:"#101012",deco:"#f2efe8",kind:0},{name:"Kobalt",a:"#0b3f9e",b:"#0e1013",deco:"#e8eef6",kind:1},{name:"Safran",a:"#e3a008",b:"#121212",deco:"#141414",kind:2},{name:"Smaragd",a:"#0b6b3a",b:"#0f1210",deco:"#e9c75a",kind:0},{name:"Violett",a:"#4b1f8f",b:"#111014",deco:"#cfd3da",kind:1},{name:"Magenta",a:"#c22a78",b:"#131114",deco:"#f5e9ef",kind:2},{name:"Petrol",a:"#0a7f80",b:"#0e1213",deco:"#ff7a2a",kind:0},{name:"Perlweiß",a:"#d9d6cd",b:"#141518",deco:"#c01f14",kind:1}];async function Fu(){let e=await(await fetch("assets/car.bin")).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=4+t,i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={};for(let[o,l]of Object.entries(i.meshes)){let c=new Xt,h=new Int16Array(e,n+l.pos,l.n*4),d=new Float32Array(l.n*3);for(let u=0;u<l.n;u++)for(let f=0;f<3;f++)d[u*3+f]=h[u*4+f]/32767*l.scale;c.setAttribute("position",new At(d,3)),c.setAttribute("normal",new At(new Int8Array(e,n+l.nor,l.n*4),4,!0)),c.setAttribute("aCol",new At(new Uint8Array(e,n+l.col,l.n*4),4,!0)),c.setAttribute("aMat",new At(new Uint8Array(e,n+l.mat,l.n*4),4,!0)),c.setIndex(new At(l.n>65535?new Uint32Array(e,n+l.idx,l.i):new Uint16Array(e,n+l.idx,l.i),1)),c.computeBoundingSphere(),s[o]=c}let r=document.createElement("canvas");r.width=64,r.height=128;let a=r.getContext("2d");if(a.filter="blur(5px)",a.fillStyle="#000",a.beginPath(),a.roundRect(12,13,40,102,9),a.fill(),a.fill(),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,64,128);for(let o=0;o<12;o++)a.fillStyle="rgba(0,0,0,.14)",a.beginPath(),a.roundRect(5+o,5+o,54-2*o,118-2*o,12),a.fill()}return{geo:s,wheels:i.wheels,blob:new Ai(r)}}function X0(e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#f4f2ec",n.beginPath(),n.arc(64,64,60,0,7),n.fill(),n.fillStyle="#111",n.font="italic 900 78px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(e),61,69);let i=new Ai(t);return i.anisotropy=8,i}function Uu(e,t,n){let i=t&&!n?new ca({clearcoat:1,clearcoatRoughness:0.03}):new As;return i.onBeforeCompile=(s)=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol, aMat; varying vec4 vCol, vMat; varying vec3 vO, vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol = aCol; vMat = aMat; vO = position; vON = normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vCol, vMat; varying vec3 vO, vON; uniform vec3 uA, uB, uDeco; uniform float uBrake, uBeam, uLit, uKind; uniform sampler2D uNum;
float kindIs(float k){ return step(abs(vMat.z * 6.375 - k), .3); }`).replace("#include <color_fragment>",`
        float decal = 0.; vec3 base = pow(vCol.rgb, vec3(2.2)); float k1 = kindIs(1.), k2 = kindIs(2.), coat = k1 + k2;
        ${n?"":`
        vec3 paint = uA; float ax = abs(vO.x), deco = 0.;
        if (uKind < .5) deco = step(.11, ax) * step(ax, .36) * step(.3, vON.y + .3 * step(vO.z, -1.9));
        else if (uKind < 1.5) deco = step(.55, ax) * step(abs(vO.y - .54 - vO.z * .055), .055 + .03 * smoothstep(-2.2, 2.2, -vO.z)) * step(.35, abs(vON.x));
        else deco = max(step(.6, vO.z - ax * .55) * step(.35, vON.y), step(.35, abs(vON.x)) * step(vO.y, .36) * step(.55, ax));
        paint = mix(paint, uDeco, deco); decal = deco;
        vec2 q = vec2(vO.z * -sign(vO.x) + .28 * sign(vO.x), vO.y - .66) / .5 + .5;
        if (abs(vON.x) > .5 && ax > .6 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 n = texture2D(uNum, q); paint = mix(paint, n.rgb * n.rgb, n.a); decal = max(decal, n.a); }
        base = mix(base, paint, k1); base = mix(base, uB, k2);`}
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(vMat.x, .36, coat);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vMat.y, .72 * (1. - decal), coat);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = vec3(1.,.93,.8) * kindIs(3.) * (.25 + uBeam * 9.) + vec3(1.,.02,.01) * kindIs(4.) * (.12 + uBeam * .7 + uBrake * 7.);").replace("#include <aomap_fragment>",`float ao = vCol.a * mix(.55, 1., smoothstep(-.25, .5, vO.y)); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= mix(ao, 1., .35); reflectedLight.directDiffuse *= uLit * mix(.6, 1., vCol.a); reflectedLight.directSpecular *= uLit;
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= coat * mix(ao, 1., .3); clearcoatSpecularDirect *= coat * uLit; material.clearcoat *= coat;
        #endif`)},i.customProgramCacheKey=()=>`car${t}${n}`,i}class Wl{kit;light;root=new pn;body=new pn;wheels=[];u;meshes=[];mats=[];lod=-1;shadow;blob;sunLocal=new H;spin=0;num;geo;constructor(e,t,n,i,s){this.kit=e;this.light=t;let r=xn[n%xn.length],a=(y)=>new Je(y);this.num=X0(i),this.u={uA:{value:a(r.a)},uB:{value:a(r.b)},uDeco:{value:a(r.deco)},uKind:{value:r.kind},uNum:{value:this.num},uBrake:{value:0},uBeam:{value:t.look.lights?1:0},uLit:{value:1}};let o=Uu(this.u,s,!1),l=Uu(this.u,s,!0),c=new As({color:329482,roughness:0.04,metalness:0,transparent:!0,opacity:0.62});c.onBeforeCompile=(y)=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = totalSpecular * 1.6 + totalDiffuse; diffuseColor.a = clamp(.5 + dot(totalSpecular, vec3(.4)), 0., 1.);
#include <opaque_fragment>`)};for(let y of[o,l,c])y.envMap=t.env,y.envMapIntensity=1,this.mats.push(y);let h=(y,p,g)=>{let S=new Pt(y,p);return this.meshes.push(S),g.add(S),S},d=h(e.geo.body1,o,this.body),u=h(e.geo.glass1,c,this.body);u.renderOrder=8,this.geo={body:d,glass:u,wheels:[]};for(let[y,p]of Object.entries(e.wheels)){let g=new pn,S=new pn;if(g.position.set(...p),p[0]<0)S.rotation.y=Math.PI;g.add(S),g.name=y,this.geo.wheels.push(h(e.geo.wheel1,l,S)),this.wheels.push(g),this.root.add(g)}this.root.add(this.body);let f=new Bt({transparent:!0,depthWrite:!1,uniforms:{uL:{value:this.sunLocal},uK:this.u.uLit},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:Gt,stencilWrite:!0,stencilRef:1,stencilFunc:al,stencilZPass:rl,vertexShader:"uniform vec3 uL; void main(){ vec3 p = position; p -= uL * (max(p.y, 0.) / max(.2, uL.y)); p.y = .012; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform float uK; void main(){ gl_FragColor = vec4(.012, .016, .03, .62 * uK); }"});this.shadow=new Pt(e.geo.body2,f),this.shadow.renderOrder=2,this.shadow.frustumCulled=!1;let x=new kn(2.75,5.7);x.rotateX(-Math.PI/2),this.blob=new Pt(x,new nr({map:e.blob,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.blob.position.y=0.01,this.blob.renderOrder=1,this.root.add(this.shadow,this.blob),this.mats.push(f,this.blob.material),this.setLod(1)}paint(e){let t=xn[e%xn.length];this.u.uA.value.set(t.a),this.u.uB.value.set(t.b),this.u.uDeco.value.set(t.deco),this.u.uKind.value=t.kind}setLod(e){if(e===this.lod)return;this.lod=e;let t=this.kit.geo;this.geo.body.geometry=t[`body${e}`],this.geo.glass.geometry=t[`glass${Math.min(1,e)}`];for(let n of this.geo.wheels)n.geometry=t[`wheel${Math.min(1,e)}`]}update(e){this.body.rotation.set(e.pitch,0,e.roll,"YXZ"),this.spin+=Math.min(e.travel/0.36,1.1);for(let t of this.wheels){let n=t.name.startsWith("WheelFront"),i=t.children[0];t.rotation.y=n?e.steer:0,i.children[0].rotation.x=(i.rotation.y?-1:1)*this.spin}this.u.uBrake.value+=((e.brake?1:0)-this.u.uBrake.value)*0.4,this.u.uLit.value=e.lit,this.sunLocal.copy(this.light.dir).applyQuaternion(this.root.quaternion.clone().invert())}dispose(){for(let e of this.mats)e.dispose();this.num.dispose(),this.blob.geometry.dispose(),this.root.removeFromParent()}}function q0(e,t,n){[n.x,n.z,n.h,n.u,n.v,n.r,n.st,n.i]=t,n.in={steer:t[8],gas:t[9],brake:t[10]},n.help=t[11];let i=n.i,s=Math.sin(e.h[i]),r=Math.cos(e.h[i]),a=n.x-e.x[i],o=n.z-e.z[i];n.s=i*e.step+a*s+o*r,n.d=-a*r+o*s}class ya{track;you;send;cars;prev;err;pending=[];q=0;sent=0;debt=0;n=0;live=!1;done=!1;key=Math.random().toString(36).slice(2,10);hits;constructor(e,t,n,i){this.track=e;this.you=t;this.send=i;this.cars=Array.from({length:n},(s,r)=>Ua(e,-9-r*8,0)),this.prev=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a})),this.err=this.cars.map(()=>({x:0,z:0,h:0})),this.hits=this.cars.map(()=>0)}get time(){return this.n*fn-Qn}snap(e){let t=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a}));e.c.forEach((s,r)=>q0(this.track,s,this.cars[r]));let n=e.c[this.you]?.[17]??0;this.pending=this.pending.filter((s)=>s.q>=n),this.n=e.n;let i=this.cars[this.you];this.done=!!e.c[this.you]?.[15];for(let s of this.pending){if(i&&!this.done)i.in=s.in;pr(this.track,this.cars,++this.n*fn<Qn)}this.cars.forEach((s,r)=>{let a=this.err[r],o=t[r].x-s.x,l=t[r].z-s.z;if(!this.live||Math.hypot(o,l)>9){a.x=a.z=a.h=0,Object.assign(this.prev[r],{x:s.x,z:s.z,h:s.h});return}a.x+=o,a.z+=l,a.h=Ot(a.h+Ot(t[r].h-s.h)),this.prev[r].x-=o,this.prev[r].z-=l,this.prev[r].h-=Ot(t[r].h-s.h)}),this.live=!0}run(e,t){if(!this.live)return;this.debt=Math.min(this.debt+e,0.12);while(this.debt>=fn){this.debt-=fn,this.cars.forEach((i,s)=>Object.assign(this.prev[s],{x:i.x,z:i.z,h:i.h}));let n=this.cars[this.you];if(n){let i=t(n),s=(a)=>Math.round(a*100)/100,r={steer:s(i.steer),gas:s(i.gas),brake:s(i.brake)};if(!this.done)n.in=r;if(this.pending.length<60)this.pending.push({q:this.q,in:r});this.q++}if(pr(this.track,this.cars,++this.n*fn<Qn),this.cars.forEach((i,s)=>{this.hits[s]=Math.max(this.hits[s],i.hit)}),n&&this.q-this.sent>=2){let i=this.pending.filter((s)=>s.q>=this.sent).map((s)=>[s.in.steer,s.in.gas,s.in.brake]);this.send({t:"in",k:this.key,q:this.sent,l:i}),this.sent=this.q}}this.err.forEach((n,i)=>{let s=Math.exp(-e*(i===this.you?7:6));n.x*=s,n.z*=s,n.h*=s})}pose(e,t){let n=this.cars[e],i=this.prev[e],s=this.err[e],r=this.debt/fn;return t.x=i.x+(n.x-i.x)*r+s.x,t.z=i.z+(n.z-i.z)*r+s.z,t.h=i.h+Ot(n.h-i.h)*r+s.h,t}}var ba={morgen:{sky:"morgen",sunU:0.606,sunAz:62,sunEl:21,sun:[5.2,3.7,2.1],amb:[0.42,0.52,0.74],ground:[0.16,0.17,0.1],fog:0.0036,exposure:0.92,haze:0.9,grass:[1.05,1.12,0.62],dry:0.18,trees:[0,1,3,0,1,2,5,7],tint:[1.05,1,0.8],sea:!1,lights:!0},nachmittag:{sky:"nachmittag",sunU:0.6,sunAz:118,sunEl:34,sun:[6,5.2,3.9],amb:[0.5,0.66,0.86],ground:[0.3,0.26,0.18],fog:0.0009,exposure:0.74,haze:0.75,grass:[1.35,1.18,0.66],dry:0.55,trees:[4,5,6,4,5,6,5,7],tint:[1.1,1,0.82],sea:!1,lights:!1},kueste:{sky:"kueste",sunU:0.056,sunAz:215,sunEl:25,sun:[4.6,3.6,2.5],amb:[0.62,0.7,0.86],ground:[0.24,0.23,0.18],fog:0.0012,exposure:0.74,haze:0.7,grass:[1.15,1.12,0.72],dry:0.4,trees:[4,5,6,7,7,0,5,7],tint:[1,1,0.92],sea:!0,lights:!1}};Ke.tonemapping_pars_fragment=Ke.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  color = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * color;
  color = (color * (color + .0245786) - .000090537) / (color * (.983729 * color + .4329510) + .238081);
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * color, 0., 1.);
}`);var cn=`
uniform sampler2D uSky, uShade, uNoise; uniform vec4 uShadeBox; uniform vec3 uSunDir, uSun, uAmb, uGround; uniform float uSkyRot, uFog, uHaze;
vec3 skyTex(vec3 d, float lod){ vec2 q = vec2(fract((atan(d.z, d.x) - uSkyRot) / 6.2831853 + .5), clamp((asin(clamp(d.y, -1., 1.)) * 57.29578 + 6.) / 96., .004, .996)); vec3 c = textureLod(uSky, q, lod).rgb; c *= c; return c * c * 16.; }
float shadeAt(vec2 p){ return texture2D(uShade, (p - uShadeBox.xy) * uShadeBox.zw).r; }
vec3 airColor(vec3 d){ d = normalize(vec3(d.x, .035, d.z)); return skyTex(d, 5.) * uHaze; }
float airAmount(float dist, float y){ return 1. - exp(-uFog * dist * exp(-max(0., y) * .012)); }
`,zn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,$0=(e)=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>n(Error(e)),i.src=e}),Ou=new Map,Ma=(e)=>{let t=Ou.get(e);if(!t)Ou.set(e,t=$0(`assets/${e}`));return t};async function Ci(e,t=!1,n=!0,i=8){let s=await(await fetch(`assets/${e}`)).blob(),r=new Vt(await createImageBitmap(s,{premultiplyAlpha:"none",imageOrientation:"flipY",colorSpaceConversion:"none"}));if(r.flipY=!1,t)r.colorSpace=ws;if(n)r.wrapS=r.wrapT=Ks;return r.anisotropy=i,r.generateMipmaps=!0,r.minFilter=Si,r.needsUpdate=!0,r}var Y0=()=>{let e=new ir(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e},Z0="varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }";async function Bu(e,t){let n=ba[t],i=await Ci(`sky-${n.sky}.webp`,!1,!1,1),s=await Ci("noise.webp");i.wrapS=Ks;let r=n.sunAz*Math.PI/180,a=n.sunEl*Math.PI/180,o=new H(Math.sin(r)*Math.cos(a),Math.sin(a),Math.cos(r)*Math.cos(a)),l=(y)=>new H(...y),c={uSky:{value:i},uNoise:{value:s},uShade:{value:Y0()},uShadeBox:{value:new _t(0,0,1,1)},uSunDir:{value:o},uSun:{value:l(n.sun)},uAmb:{value:l(n.amb)},uGround:{value:l(n.ground)},uSkyRot:{value:Math.atan2(o.z,o.x)-(n.sunU-0.5)*Math.PI*2},uFog:{value:n.fog},uHaze:{value:n.haze}},h=new Pt(new Ts(10,48,32),new Bt({side:jt,uniforms:c,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`${cn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); float a = atan(d.z, d.x), t = .05 + .11 * texture2D(uNoise, vec2(a * .9, .3)).r + .05 * texture2D(uNoise, vec2(a * 4., .7)).g;
      vec3 c = min(skyTex(d, 1.), vec3(9.)); c = mix(uGround * .5 + uAmb * .05, c, smoothstep(t - .015, t + .02, d.y)); vec3 g = uAmb * .22 + uSun * .035; c = mix(g * (1. + d.y * .4), c, smoothstep(-.02, .015, d.y));
      gl_FragColor = vec4(c, 1.); }`})),d=new $i,u=new Cs(e);d.add(h);let f=e.toneMapping;e.toneMapping=Cn;let x=u.fromScene(d,0,0.1,100);return e.toneMapping=f,u.dispose(),h.geometry.dispose(),h.material.dispose(),{look:n,uniforms:c,sky:i,env:x.texture,dir:o,dispose(){i.dispose(),s.dispose(),c.uShade.value.dispose(),x.dispose()}}}function ku(e){let t=new Pt(new Ts(50,32,24),new Bt({side:jt,depthWrite:!1,uniforms:e.uniforms,vertexShader:Z0,fragmentShader:`${cn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d, 0.); c = mix(airColor(d), c, smoothstep(-.02, .07, d.y)); float s = max(0., dot(d, uSunDir)); c += uSun * (.05 * pow(s, 8.) + .12 * pow(s, 90.)); gl_FragColor = vec4(c, 1.); ${zn} }`}));return t.frustumCulled=!1,t.renderOrder=5,t}var ji=360,Sa=900;class Vl{group=new pn;p=new Float32Array(ji*4);v=new Float32Array(ji*3);life=new Float32Array(ji*2);col=new Float32Array(ji*4);at=0;pts;sp=new Float32Array(Sa*12);sa=new Float32Array(Sa*4);sk=0;skid;last=new Map;dirty=!1;constructor(e){let t=new Xt;t.setAttribute("position",new At(new Float32Array(ji*3),3)),t.setAttribute("aP",new At(this.p,4)),t.setAttribute("aC",new At(this.col,4)),this.pts=new ra(t,new Bt({transparent:!0,depthWrite:!1,uniforms:{...e.uniforms,uH:{value:600}},vertexShader:"attribute vec4 aP, aC; varying vec4 vC; uniform float uH; void main(){ vC = aC; vec4 m = viewMatrix * vec4(aP.xyz, 1.); gl_Position = aC.a > .002 ? projectionMatrix * m : vec4(2., 2., 2., 1.); gl_PointSize = min(uH * aP.w / max(.4, -m.z), 420.); }",fragmentShader:`${cn} varying vec4 vC; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1.) discard; bool spark = vC.r > 1.5; float a = spark ? 1. - r : (1. - r * r) * (.55 + .9 * texture2D(uNoise, gl_PointCoord * .35 + vC.rg).r); vec3 c = spark ? vC.rgb * 5. : vC.rgb * (uAmb + uSun * (.18 - q.y * .16)); gl_FragColor = vec4(c, clamp(a * vC.a, 0., 1.)); ${zn} }`})),this.pts.frustumCulled=!1,this.pts.renderOrder=9;let n=new Xt,i=[];for(let s=0;s<Sa;s++)i.push(s*4,s*4+1,s*4+3,s*4,s*4+3,s*4+2);n.setAttribute("position",new At(this.sp,3)),n.setAttribute("aA",new At(this.sa,1)),n.setIndex(i),this.skid=new Pt(n,new Bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Gt,vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(.006, .006, .007, vA); }"})),this.skid.frustumCulled=!1,this.skid.renderOrder=0,this.group.add(this.skid,this.pts)}emit(e,t,n,i,s,r,a,o,l,c,h,d){let u=this.at;this.at=(u+1)%ji,this.p.set([e,t,n,a],u*4),this.v.set([i,s,r],u*3),this.life.set([o,o],u*2),this.col.set([l,c,h,d],u*4)}smoke(e,t,n,i,s,r){this.emit(e,t+0.15,n,i*0.25+(Math.random()-0.5),0.5+Math.random()*0.6,s*0.25+(Math.random()-0.5),0.7,0.9+Math.random()*0.5,0.75,0.76,0.8,0.28*r)}dust(e,t,n,i,s,r){this.emit(e,t+0.1,n,i*0.35+(Math.random()-0.5)*2,0.8+Math.random()*1.6,s*0.35+(Math.random()-0.5)*2,0.8,0.8+Math.random()*0.6,...r?[0.52,0.45,0.34]:[0.3,0.27,0.16],0.42)}spark(e,t,n,i,s){for(let r=0;r<12;r++)this.emit(e,t+0.4,n,i*0.6+(Math.random()-0.5)*7,1+Math.random()*4,s*0.6+(Math.random()-0.5)*7,0.07,0.25+Math.random()*0.35,2,1.1,0.4,1)}mark(e,t,n,i,s,r,a){let o=this.last.get(e);if(a<=0.02){if(o)this.last.delete(e);return}if(o){let l=Math.hypot(t-o.x,i-o.z);if(l<0.45)return;if(l<6){let c=this.sk;this.sk=(c+1)%Sa;let h=0.13;this.sp.set([o.x-s*h,o.y,o.z-r*h,o.x+s*h,o.y,o.z+r*h,t-s*h,n,i-r*h,t+s*h,n,i+r*h],c*12),this.sa.set([o.w,o.w,a,a],c*4),this.dirty=!0}}this.last.set(e,{x:t,y:n,z:i,w:a})}update(e,t){for(let i=0;i<ji;i++){if(this.life[i*2]<=0){this.col[i*4+3]=0;continue}this.life[i*2]-=e;let s=this.col[i*4]>1.5,r=Math.exp(-e*(s?0.8:2.2));for(let a=0;a<3;a++)this.v[i*3+a]*=r,this.p[i*4+a]+=this.v[i*3+a]*e;if(s)this.v[i*3+1]-=12*e;else this.p[i*4+3]+=e*2.4,this.col[i*4+3]*=Math.exp(-e*2.4)}let n=this.pts.geometry.attributes;if(n.aP.needsUpdate=n.aC.needsUpdate=!0,this.pts.material.uniforms.uH.value=t*1.1,this.dirty)this.skid.geometry.attributes.position.needsUpdate=this.skid.geometry.attributes.aA.needsUpdate=!0,this.dirty=!1}dispose(){for(let e of[this.pts,this.skid])e.geometry.dispose(),e.material.dispose();this.group.removeFromParent()}}var J0=(e)=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Qi=(e,t,n)=>{let i=Oe((n-e)/(t-e),0,1);return i*i*(3-2*i)};class es{sizes;data={};idx=[];n=0;constructor(e){this.sizes=e;for(let t in e)this.data[t]=[]}v(e){for(let t in this.sizes)this.data[t].push(...e[t]);return this.n++}quad(e,t,n,i){this.idx.push(e,t,n,e,n,i)}geometry(e=0,t=this.idx.length){let n=new Xt;for(let i in this.sizes)n.setAttribute(i,new Kt(this.data[i],this.sizes[i]));return n.setIndex(this.idx.slice(e,t)),n.computeBoundingSphere(),n}}var wa=`
varying vec3 vW, vN, vAir; varying float vFog;
void air(vec3 w){ vec3 d = w - cameraPosition; float l = length(d); vFog = airAmount(l, w.y); vAir = airColor(d / max(l, .01)); }`;async function Hu(e,t,n){let i=new pn,s=J0(e.id.length*977+e.n),r=t.look,a=[],o=(U)=>(a.push(U),U),[l,c,h,d,u]=await Promise.all([Ci("asphalt.webp"),Ci("grass.webp",!0),Ci("trees.webp",!0,!1,4),Ci("trees-n.webp",!1,!1,2),Ci("tufts.webp",!0,!1,2)]);[l,c,h,d,u].forEach(o);let f=t.uniforms,x=e.n,y=(U)=>(U%x+x)%x,p=(U)=>o(new Bt({...U,uniforms:{...f,...U.uniforms}})),g=(U,k,te=0)=>{let Z=new Pt(o(U),k);return Z.renderOrder=te,Z.matrixAutoUpdate=!1,i.add(Z),Z},S=(U,k)=>{let te=1e9,Z=0;for(let je=0;je<x;je++){let nt=(e.x[je]-U)**2+(e.z[je]-k)**2;if(nt<te)te=nt,Z=je}let ae=Math.cos(e.h[Z]),Re=Math.sin(e.h[Z]),Ne=-(U-e.x[Z])*ae+(k-e.z[Z])*Re;return{i:Z,dist:Math.sqrt(te),d:Ne,edge:Ne>0?e.right[Z]:e.left[Z]}},A={x0:Math.min(...e.x),x1:Math.max(...e.x),z0:Math.min(...e.z),z1:Math.max(...e.z)},w=(U,k)=>Math.sin(U*0.011+1.3)*Math.cos(k*0.0093-0.4)*0.5+Math.sin(U*0.027+k*0.021)*0.25+Math.sin(k*0.041-U*0.013)*0.14,M=(U,k,te)=>{let Z=0,ae=0;for(let je=0;je<x;je+=6){let nt=1/((e.x[je]-U)**2+(e.z[je]-k)**2+60)**1.6;Z+=e.y[je]*nt,ae+=nt}let Re=Qi(te.edge+4,te.edge+150,te.dist);Z=Zt(e.y[te.i],Z/ae,Qi(te.edge,te.edge+50,te.dist));let Ne=Z+Re*(w(U,k)*16+7);if(r.sea)Ne=Zt(Ne,-16,Qi(26,120,te.dist)*Qi(20,90,U-60-18*w(k,U)));return Ne},T=(U,k)=>{let te=0;for(let Z of e.corners){let ae=e.length,Re=((U-Z.from)%ae+ae)%ae,Ne=((Z.to-Z.from)%ae+ae)%ae;if(k===-Z.dir?Re>Ne*0.55&&Re<Ne+30:Re<Ne)te=1}return te},m=new es({position:3,normal:3,aR:4,aC:2}),b=[-1,-0.999,-0.5,0,0.5,0.999,1];for(let U=0;U<=x;U++){let k=U*e.step,te=y(U),Z=new H(Math.cos(e.h[te])*e.bank[te],1,-Math.sin(e.h[te])*e.bank[te]).normalize(),ae=T(k,-1),Re=T(k,1),Ne=Oe((e.speed[y(U-3)]-e.speed[y(U+3)])/3,0,1);b.forEach((je,nt)=>{let ot=nt===0||nt===6,ut=Math.sign(je)*(ot?e.half+_n:e.half*Math.abs(je)),lt=Mt(e,k,ut);m.v({position:[lt.x,lt.y+0.02+(ot?0.03*(je<0?ae:Re):0),lt.z],normal:Z.toArray(),aR:[ut,k,e.line[te],Ne],aC:[ae,Re]})})}let I=b.length,O=p({uniforms:{uMap:{value:l},uHalf:{value:e.half},uLen:{value:e.length},uBlur:{value:new Ye}},vertexShader:`${cn}${wa} attribute vec4 aR; attribute vec2 aC; varying vec4 vR; varying vec2 vC; void main(){ vW = position; vN = normal; vR = aR; vC = aC; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${cn} varying vec3 vW, vN, vAir; varying float vFog; varying vec4 vR; varying vec2 vC; uniform sampler2D uMap; uniform float uHalf, uLen; uniform vec2 uBlur;
      float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
      void main(){
        float d = vR.x, s = vR.y, e = abs(d); vec2 uv = vW.xz / 2.6, gx = dFdx(uv), gy = dFdy(uv);
        // Bewegungsunschärfe: entlang der Fahrt über mehr Textur mitteln (kostet nichts, das macht der Texturfilter)
        vec2 mb = uBlur / 2.6; gy += mb * sign(dot(gy, mb) + 1e-5);
        vec3 a = textureGrad(uMap, uv, gx, gy).xyz, big = texture2D(uNoise, vW.xz / 61.).rgb, mid = texture2D(uNoise, vec2(d / 9., s / 34.)).rgb;
        float w = max(fwidth(d), .004), ws = fwidth(s) + length(uBlur) * .5;
        float dist = length(vW - cameraPosition), sharp = 1. - smoothstep(12., 70., dist);
        float tone = mix(.052, .098, a.z) * (.78 + .5 * big.r); tone *= .82 + .32 * mid.g;
        // Gummi auf der Ideallinie, zwei Spuren, beim Bremsen dunkler
        float q = d - vR.z, lane = exp(-q * q / 2.2), two = exp(-pow(abs(q) - .82, 2.) / .09); float rub = lane * .34 + two * (.16 + .4 * vR.w) * (.6 + .8 * mid.b);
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
        float fr = .035 + .55 * pow(1. - max(0., dot(normalize(vN), V)), 5.);
        vec3 lit = col * (uSun * nl * sh * .3183 * 1.7 + uAmb * mix(.62, 1., sh));
        lit += uSun * spec * fr * nl * sh * .32 * gloss; vec3 rd = reflect(-V, normalize(mix(vN, N, .35))); rd.y = abs(rd.y) + .04; lit += skyTex(normalize(rd), 5.) * fr * .42 * gloss * mix(.45, 1., sh);
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${zn} }`});for(let U=0;U<x;U++)for(let k=0;k<I-1;k++)m.quad(U*I+k,U*I+k+1,(U+1)*I+k+1,(U+1)*I+k);let D=40,N=(U,k,te,Z=0)=>{for(let ae=0;ae<x;ae+=D){let Re=U.geometry(ae*k*6,Math.min(x,ae+D)*k*6),Ne=zu(Re);Re.dispose(),g(Ne,te,Z)}},C=new es({position:3,normal:3,aG:2}),P=[0,0.12,0.5,1,1.5];for(let U=0;U<=x;U++){let k=y(U),te=U*e.step;for(let Z of[-1,1]){let ae=e.half+_n-0.02,Re=Z>0?e.right[k]:e.left[k],Ne=Re-ae,je=Qi(8,12,Ne),nt=new H(Math.cos(e.h[k])*e.bank[k],1,-Math.sin(e.h[k])*e.bank[k]).normalize();P.forEach((ot,ut)=>{let lt=ut===4?Re+7:ae+Ne*ot,zt=Mt(e,te,Z*lt),mi=0.72/Math.max(0.0001,-Z*e.k[k]),mt=zt.y;if(ut===4){let Ln=S(zt.x,zt.z);mt=Math.min(zt.y,M(zt.x,zt.z,Ln))-0.05}C.v({position:[zt.x,mt-(ut===0?0:0.03),zt.z],normal:nt.toArray(),aG:[ut>0&&ut<3&&mi>lt?je:0,0]})})}}let X=P.length,K=p({uniforms:{uMap:{value:c},uStone:{value:l},uTint:{value:new H(...r.grass)},uDry:{value:r.dry}},vertexShader:`${cn}${wa} attribute vec2 aG; varying vec2 vG; void main(){ vW = position; vN = normal; vG = aG; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${cn} varying vec3 vW, vN, vAir; varying float vFog; varying vec2 vG; uniform sampler2D uMap, uStone; uniform vec3 uTint; uniform float uDry;
      void main(){
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz;
        vec3 n1 = texture2D(uNoise, p / 47.).rgb, n2 = texture2D(uNoise, p.yx / 13.).rgb, n3 = texture2D(uNoise, p / 230.).rgb;
        vec3 g = texture2D(uMap, p / 3.1).rgb, gf = texture2D(uMap, p.yx / 17.).rgb; g = mix(g, gf, smoothstep(10., 70., dist) * .7) * 1.35;
        float l = dot(g, vec3(.3, .6, .1)); vec3 col = g * uTint * (.62 + .75 * n1.r) * (.8 + .4 * n3.g);
        col = mix(col, l * vec3(1.75, 1.45, .8), clamp(uDry * 1.25 * smoothstep(.3, .75, n1.g * .6 + n3.r * .55) + .22 * smoothstep(.55, .8, n2.b), 0., .85));
        // Kiesbett
        vec3 st = texture2D(uStone, p / 1.7).xyz; float gr = smoothstep(.42, .58, vG.x * 1.15 + (n2.r - .5) * .35); vec3 kies = vec3(.42, .36, .27) * (.35 + 1.25 * st.z) * (.8 + .35 * n2.g); col = mix(col, kies, gr);
        float sh = shadeAt(p); vec3 N = normalize(vN + (vec3(n2.r, .5, n2.g) - .5) * .35 * (1. - gr) + vec3(st.x - .5, 0., st.y - .5) * gr);
        float nl = max(0., dot(N, uSunDir)), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.) * (1. - gr);
        vec3 lit = col * (uSun * (nl * .8 + .13 + back * .55) * sh * .3183 * 1.7 + uAmb * mix(.55, 1., sh));
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${zn} }`});for(let U=0;U<x;U++)for(let k=0;k<2;k++)for(let te=0;te<X-1;te++){let Z=(U*2+k)*X+te,ae=((U+1)*2+k)*X+te;if(k)C.quad(Z,Z+1,ae+1,ae);else C.quad(Z+1,Z,ae,ae+1)}let B=14,Q=330,q=Math.ceil((A.x1-A.x0+2*Q)/B),ne=Math.ceil((A.z1-A.z0+2*Q)/B),Se=new es({position:3,aG:2}),he=[];for(let U=0;U<=ne;U++)for(let k=0;k<=q;k++){let te=A.x0-Q+k*B,Z=A.z0-Q+U*B,ae=S(te,Z);he.push(ae);let Re=M(te,Z,ae);Re-=1.4*(1-Qi(ae.edge+3,ae.edge+17,ae.dist))+0.1,Se.v({position:[te,Re,Z],aG:[0,0]})}for(let U=0;U<ne;U++)for(let k=0;k<q;k++){let te=U*(q+1)+k;if(![te,te+1,te+q+1,te+q+2].every((ae)=>he[ae].dist<he[ae].edge-6))Se.quad(te,te+q+1,te+q+2,te+1)}let ie=Se.geometry();ie.computeVertexNormals();let le=(U,k)=>{let te=Oe((U-A.x0+Q)/B,0,q-0.001),Z=Oe((k-A.z0+Q)/B,0,ne-0.001),ae=Math.floor(te),Re=Math.floor(Z),Ne=Se.data.position,je=(nt,ot)=>Ne[(ot*(q+1)+nt)*3+1];return Zt(Zt(je(ae,Re),je(ae+1,Re),te-ae),Zt(je(ae,Re+1),je(ae+1,Re+1),te-ae),Z-Re)};N(m,I-1,O,-3),N(C,2*(X-1),K,-2),g(ie,K,-1);let V=new es({position:3,normal:3,aG:2}),ge=(A.x0+A.x1)/2,ue=(A.z0+A.z1)/2,fe=Math.max(A.x1-A.x0,A.z1-A.z0)/2+Q;for(let U=0;U<=96;U++){let k=U/96*Math.PI*2,te=r.sea?Qi(0.1,0.45,Math.cos(k)):0;[[0.86,-4],[1.25,14+26*Math.abs(w(Math.cos(k)*700,Math.sin(k)*700))*1.6],[1.9,40+60*Math.abs(w(Math.cos(k)*1300+90,Math.sin(k)*1300))],[2,-20]].forEach(([Z,ae])=>V.v({position:[ge+Math.cos(k)*fe*Z,Zt(ae,-30,te),ue+Math.sin(k)*fe*Z],normal:[-Math.cos(k)*0.5,0.85,-Math.sin(k)*0.5],aG:[0,0]}))}for(let U=0;U<96;U++)for(let k=0;k<3;k++)V.quad(U*4+k,U*4+k+4,U*4+k+5,U*4+k+1);let Ve=K.clone();o(Ve),Ve.uniforms={...K.uniforms,uTint:{value:new H(0.42,0.55,0.36)}},Ve.side=Gt,g(V.geometry(),Ve,-1);let Xe={value:0};if(r.sea){let U=new kn(5200,5200);U.rotateX(-Math.PI/2),U.translate(1500,-7,ue),g(U,p({uniforms:{uT:Xe},vertexShader:`${cn} varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${cn} varying vec3 vW; uniform float uT;
      void main(){ vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz; vec3 a = texture2D(uNoise, p / 38. + uT * .012).rgb, b = texture2D(uNoise, p.yx / 17. - uT * .02).rgb; vec2 w = (a.rg + b.rg - 1.) * .16 / (1. + dist * .0015);
        vec3 N = normalize(vec3(w.x, 1., w.y)); float f = .02 + .98 * pow(1. - max(0., dot(N, V)), 5.); vec3 r = reflect(-V, N); r.y = abs(r.y);
        vec3 c = mix(vec3(.012, .05, .06), skyTex(r, 3.), min(f, .85)); c += uSun * pow(max(0., dot(normalize(V + uSunDir), N)), 420.) * 2.5; c += vec3(.5) * smoothstep(.71, .8, a.b * .55 + b.g * .5) * .35;
        gl_FragColor = vec4(mix(c, airColor(-V), 1. - exp(-dist * uFog * .8)), 1.); ${zn} }`}),-1)}let Le=new es({position:3,normal:3,aCol:3,aS:3}),pt=(U,k,te,Z,ae=[-1,0])=>Le.v({position:U,normal:k,aCol:te,aS:[ae[0],ae[1],Z]}),ct=[0.24,0.245,0.25],wt=[[0.42,0],[0.47,0.07],[0.55,0.075],[0.585,0],[0.62,0],[0.655,0.075],[0.735,0.07],[0.78,0]],Rt=[],Ft=0,hn=()=>{if(Le.idx.length>Ft)Rt.push([Ft,Le.idx.length]),Ft=Le.idx.length};for(let U=0;U<x;U+=D){for(let k of[-1,1]){let te=-1;for(let Z=U;Z<=Math.min(x,U+D);Z++){let ae=y(Z),Re=(k>0?e.right[ae]:e.left[ae])+0.12,Ne=e.h[ae],je=-Math.cos(Ne)*k,nt=Math.sin(Ne)*k,ot=Mt(e,Z*e.step,k*Re),ut=Le.n;if(wt.forEach(([mt,Ln],Li)=>{let v=wt[Math.max(0,Li-1)],L=wt[Math.min(7,Li+1)],Y=L[0]-v[0],G=L[1]-v[1],W=Math.hypot(Y,G);pt([ot.x-je*Ln,ot.y+mt,ot.z-nt*Ln],[-je*Y/W,-G/W,-nt*Y/W],ct,1)}),te>=0)for(let mt=0;mt<7;mt++)k>0?Le.quad(te+mt,te+mt+1,ut+mt+1,ut+mt):Le.quad(te+mt+1,te+mt,ut+mt,ut+mt+1);te=ut;let lt=Le.n,zt=Math.sin(Ne)*0.05,mi=Math.cos(Ne)*0.05;for(let mt of[-0.4,0.8])for(let Ln of[-1,1])pt([ot.x+zt*Ln+je*0.05,ot.y+mt,ot.z+mi*Ln+nt*0.05],[-je,0,-nt],[0.2,0.2,0.2],0.3);k>0?Le.quad(lt,lt+1,lt+3,lt+2):Le.quad(lt+1,lt,lt+2,lt+3),Le.quad(lt,lt+2,lt+3,lt+1)}}hn()}let at=(U,k,te,Z,ae=0.2,Re)=>{let Ne=Math.sin(te),je=Math.cos(te),nt=(ot,ut,lt,zt)=>[U[0]*zt+ot*je+lt*Ne,U[1]*zt+ut,U[2]*zt-ot*Ne+lt*je];for(let[ot,ut]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let lt=[0,0,0];lt[ot]=ut;let zt=(ot+1)%3,mi=(ot+2)%3,mt=[];for(let[Ln,Li]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=[0,0,0];v[ot]=ut*k[ot],v[zt]=Ln*k[zt],v[mi]=Li*k[mi];let L=Re&&ot===2&&ut===-1?[v[0]>0?Re[0]:Re[2],v[1]>0?Re[3]:Re[1]]:[-1,0];mt.push(pt(nt(v[0],v[1],v[2],1),nt(lt[0],lt[1],lt[2],0),Z,ae,L))}ut>0?Le.quad(mt[0],mt[1],mt[2],mt[3]):Le.quad(mt[3],mt[2],mt[1],mt[0])}},Dt=document.createElement("canvas");Dt.width=1024,Dt.height=1024;let ze=Dt.getContext("2d");ze.fillStyle="#fff",ze.fillRect(0,0,1024,1024),ze.textAlign="center",ze.textBaseline="middle",[["ASPHALTFIEBER","#c2170c","#fff"],["Kolbenrad","#101418","#ffc81e"],["NORDÖL","#0c3f8f","#fff"],["Hagebutt Reifen","#e9b30b","#141414"],["VELANTO","#fff","#b0121c"],["Zündwerk","#0f6b45","#fff"],["Brummel & Co","#1b1b1f","#f2efe8"],["TAKTIL","#e8e6df","#123a7a"]].forEach(([U,k,te],Z)=>{let ae=Z%2*512,Re=Math.floor(Z/2)*64;ze.fillStyle=k,ze.fillRect(ae,Re,512,64),ze.fillStyle=te,ze.font=`italic 900 ${U.length>12?44:50}px system-ui, sans-serif`,ze.fillText(U,ae+256,Re+35,480)}),["150","100","50"].forEach((U,k)=>{ze.fillStyle="#f4f2ec",ze.fillRect(k*128,256,128,128),ze.fillStyle="#111",ze.font="900 66px system-ui, sans-serif",ze.fillText(U,k*128+64,324,116)});for(let U of[0,1]){if(ze.save(),ze.translate(384+U*128+(U?128:0),256),U)ze.scale(-1,1);ze.fillStyle="#f4f2ec",ze.fillRect(0,0,128,128),ze.fillStyle="#c2170c",ze.beginPath();for(let[k,te]of[[24,0],[84,64],[24,128],[64,128],[124,64],[64,0]])ze.lineTo(k,te);ze.fill(),ze.restore()}ze.fillStyle="#23262b",ze.fillRect(0,384,1024,384);for(let U=0;U<12;U++)for(let k=0;k<90;k++){if(s()<0.14)continue;let te=k*11.4+s()*3,Z=388+U*32,ae=["#c9a58a","#8d6248","#e0b89a","#5a3d2e"][Math.floor(s()*4)];ze.fillStyle=`hsl(${Math.floor(s()*360)} ${Math.floor(s()*55)}% ${20+Math.floor(s()*55)}%)`,ze.beginPath(),ze.roundRect(te,Z+11,9.5,17,3),ze.fill(),ze.fillStyle=ae,ze.beginPath(),ze.arc(te+4.7,Z+7,3.9,0,7),ze.fill()}let en=(U)=>{let k=U%8;return[k%2*0.5+0.004,1-(Math.floor(k/2)*64+62)/1024,k%2*0.5+0.496,1-(Math.floor(k/2)*64+2)/1024]},F=(U)=>[U/8+0.002,0.6259765625,(U+1)/8-0.002,0.7490234375],tn=(U,k,te,Z,ae=0,Re=0)=>{let Ne=Mt(e,U,k);at([Ne.x,Ne.y+ae+te[1],Ne.z],te,Ne.h+Re,[0.3,0.3,0.3],0.3,Z)};for(let U=0;U<22;U++){let k=-120+U*9;if(k>15&&k<40)continue;if(tn(k,It(e.right,e,k)+0.75,[4.3,0.5,0.06],en(U),0.72,-Math.PI/2),U<6)tn(k,-(It(e.left,e,k)+0.75),[4.3,0.5,0.06],en(U+3),0.72,Math.PI/2)}e.corners.forEach((U,k)=>{let te=((U.to-U.from)%e.length+e.length)%e.length,Z=U.dir;for(let Ne=0;Ne<Math.min(7,Math.floor(te/13));Ne++){let je=U.from+12+Ne*13,nt=It(Z>0?e.right:e.left,e,je)+0.8;tn(je,Z*nt,[Ne%2?4.2:1.1,Ne%2?0.5:0.75,0.06],Ne%2?en(k+Ne):F(Z>0?4:3),Ne%2?0.72:0.6,Z>0?-Math.PI/2+0.5:Math.PI/2-0.5)}let ae=It(e.speed,e,U.from-160),Re=It(e.speed,e,U.apex);if(ae-Re>14)[150,100,50].forEach((Ne,je)=>{let nt=U.from-Ne,ot=It(Z>0?e.right:e.left,e,nt)-0.9;tn(nt,Z*ot,[0.5,0.5,0.04],F(je),0.5);let ut=Mt(e,nt,Z*ot);at([ut.x,ut.y+0.3,ut.z],[0.05,0.5,0.03],ut.h,[0.15,0.15,0.15])})}),hn();let Qe=Mt(e,5,0),Ct=Math.max(e.left[1],e.right[1])+1.6;for(let U of[-1,1]){let k=Mt(e,5,U*Ct);at([k.x,k.y+3.4,k.z],[0.28,3.6,0.28],Qe.h,[0.1,0.1,0.11],0.6)}at([Qe.x,Qe.y+6.4,Qe.z],[Ct+0.3,0.75,0.35],Qe.h,[0.08,0.08,0.09],0.5,en(0)),at([Qe.x,Qe.y+7.3,Qe.z],[Ct+0.3,0.08,0.5],Qe.h,[0.3,0.3,0.3],0.6);for(let U=0;U<5;U++){let k=Mt(e,4.5,(U-2)*1.05);at([k.x,k.y+5.35,k.z],[0.42,0.42,0.14],Qe.h,[0.02,0.02,0.02],0.4)}let _e=-1;for(let U=0;U<3;U++){let k=-95+U*34;for(let Z=0;Z<6;Z++){let ae=It(e.left,e,k)+5+Z*1.7,Re=Mt(e,k,_e*ae);at([Re.x,e.y[0]+0.7+Z*0.95,Re.z],[15.5,0.75,0.85],Re.h+Math.PI/2,[0.33,0.33,0.34],0.1,[0,1-(768-Z*64)/1024,1,1-(768-Z*64-60)/1024])}let te=Mt(e,k,_e*(It(e.left,e,k)+11));at([te.x,e.y[0]+10.6,te.z],[16,0.14,7],te.h+Math.PI/2,[0.55,0.56,0.58],0.5);for(let Z of[-14,0,14]){let ae=Mt(e,k+Z,_e*(It(e.left,e,k)+16));at([ae.x,e.y[0]+5,ae.z],[0.15,5.6,0.15],te.h,[0.25,0.25,0.27],0.4)}}{let U=It(e.right,e,-62),k=Mt(e,-62,U+14);at([k.x,e.y[0]+3,k.z],[52,3.4,5],k.h+Math.PI*1.5,[0.5,0.5,0.49],0.3),at([k.x,e.y[0]+6.8,k.z],[53,0.35,6.4],k.h+Math.PI*1.5,[0.12,0.13,0.15],0.5);for(let te=-5;te<=5;te++){let Z=Mt(e,-62+te*9,U+8.9);at([Z.x,e.y[0]+1.7,Z.z],[3.3,1.6,0.12],k.h+Math.PI*1.5,[0.03,0.035,0.04],1),at([Z.x,e.y[0]+5.1,Z.z],[3.6,0.8,0.12],k.h+Math.PI*1.5,[0.05,0.08,0.11],1)}}hn();let ft=o(new Ai(Dt));ft.colorSpace=ws,ft.anisotropy=8;let Be=p({side:Gt,uniforms:{uMap:{value:ft}},vertexShader:`${cn}${wa} attribute vec3 aCol, aS; varying vec3 vC, vS; void main(){ vW = position; vN = normal; vC = aCol; vS = aS; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${cn} varying vec3 vW, vN, vAir, vC, vS; varying float vFog; uniform sampler2D uMap;
      void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 c = vC; if (vS.x >= 0.) c = texture2D(uMap, vS.xy).rgb * .82;
        float no = texture2D(uNoise, vec2(vW.x + vW.z, vW.y * 3.) / 9.).r; c *= .8 + .4 * no; float sh = mix(shadeAt(vW.xz), 1., clamp((vW.y - 6.) * .1, 0., 1.)), nl = max(0., dot(N, uSunDir)), f = (.05 + .6 * pow(1. - max(0., dot(N, V)), 5.)) * vS.z + .22 * vS.z * step(vS.x, -.5);
        vec3 l = c * (uSun * nl * sh * .54 + mix(uGround * 1.4, uAmb, N.y * .5 + .5)) + skyTex(reflect(-V, N) * vec3(1., 1., 1.) + vec3(0., .12, 0.), 5.) * f * .5; gl_FragColor = vec4(mix(l, vAir, vFog), 1.); ${zn} }`});for(let[U,k]of Rt){let te=Le.geometry(U,k),Z=zu(te);te.dispose(),g(Z,Be)}let We={value:0},kt=new es({position:3,aL:3});for(let U=0;U<5;U++){let k=Mt(e,4.3,(U-2)*1.05),te=-Math.cos(k.h),Z=Math.sin(k.h),ae=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Re,Ne])=>kt.v({position:[k.x+te*Re*0.55,k.y+5.35+Ne*0.55,k.z+Z*Re*0.55],aL:[Re,Ne,U]}));kt.quad(ae[0],ae[1],ae[2],ae[3])}g(kt.geometry(),p({side:Gt,transparent:!0,depthWrite:!1,blending:$s,uniforms:{uOn:We},vertexShader:"attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vL; uniform float uOn; void main(){ float r = length(vL.xy), on = uOn > 5.5 ? 1. : step(vL.z + .5, uOn); vec3 c = uOn > 5.5 ? vec3(.1, 6., .8) : vec3(8., .15, .05); gl_FragColor = vec4(c * on * (smoothstep(.55, .42, r) + .25 * pow(max(0., 1. - r), 2.)), 1.); ${zn} }`}),7);let E=[],_=[15,14,14,18,18,23,12,2.6],z=(U,k,te,Z=1)=>{let ae=S(U,k),Re=te===7;if(ae.dist<ae.edge+(Re?1.6:4.5)||Math.abs(ae.d)<60&&(ae.i*e.step>e.length-150||ae.i*e.step<40)&&ae.dist<ae.edge+26)return;let Ne=ae.dist<ae.edge+7?e.y[ae.i]-0.1:le(U,k);if(r.sea&&(Ne<-5.5||U>62+18*w(k,U)&&ae.d<0===Math.abs(e.h[ae.i])<1.6&&!Re&&s()<0.94))return;E.push({x:U,y:Ne-0.25,z:k,c:te,h:_[te]*(0.72+s()*0.55)*Z,f:s()<0.5?-1:1,w:s()})},oe=()=>r.trees[Math.floor(s()*r.trees.length)],se=r.sea?0.5:e.theme==="nachmittag"?0.72:1;for(let U=0;U<x;U++)for(let k of[-1,1]){let te=Math.sin(U*0.05+k*2)+Math.sin(U*0.021+1+k),Z=se*(te>1.1?0.18:1),ae=k>0?e.right[U]:e.left[U];for(let[Re,Ne,je]of[[4.5,9,0.5],[9,18,0.62],[18,34,0.7],[34,60,0.6]])if(s()<je*Z){let nt=Mt(e,(U+s())*e.step,k*(ae+Re+s()*(Ne-Re)));z(nt.x,nt.z,oe())}if(s()<0.35){let Re=Mt(e,(U+s())*e.step,k*(ae+1.7+s()*3));z(Re.x,Re.z,7,0.8)}}for(let U=0;U<900*se;U++)z(A.x0-Q*0.9+s()*(A.x1-A.x0+Q*1.8),A.z0-Q*0.9+s()*(A.z1-A.z0+Q*1.8),oe()===7?0:oe(),1.1);let me=(U)=>`${cn}${wa} attribute vec4 iA, iB; varying vec2 vUv; varying vec3 vRight, vBase; varying float vTone, vLow, vFlip;
    void main(){ vec3 to = cameraPosition - iA.xyz; to.y = 0.; to = normalize(to); vRight = vec3(to.z, 0., -to.x); vec3 p = iA.xyz + vRight * position.x * iA.w * iB.z ${U==="tree"?"":"* 1.5"} + vec3(0., position.y * iA.w ${U==="tree"?"":"* .55"}, 0.);
      vW = p; vN = to; vBase = iA.xyz; vTone = iB.w; vFlip = iB.y; vLow = position.y; air(p); vUv = ${U==="tree"?"vec2((mod(iB.x, 4.) + .5 + position.x * iB.y * .995) / 4., (iB.x < 3.5 ? .5 : 0.) + position.y * .4975 + .001)":"vec2((iB.x + .5 + position.x * iB.y * .97) / 4., position.y)"}; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,ve=(U)=>{let k=new fa;k.setAttribute("position",new Kt([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),k.setIndex([0,1,2,0,2,3]),k.setAttribute("iA",new sr(new Float32Array(U.flatMap((Z)=>[Z.x,Z.y,Z.z,Z.h])),4)),k.setAttribute("iB",new sr(new Float32Array(U.flatMap((Z)=>[Z.c,Z.f,1,Z.w])),4)),k.instanceCount=U.length;let te=new di;for(let Z of U)te.expandByPoint(new H(Z.x-Z.h/2,Z.y,Z.z-Z.h/2)),te.expandByPoint(new H(Z.x+Z.h/2,Z.y+Z.h,Z.z+Z.h/2));return k.boundingBox=te,k.boundingSphere=te.getBoundingSphere(new Ei),k},J=(U,k)=>{let te=new Map;for(let Z of U){let ae=`${Math.floor(Z.x/k)},${Math.floor(Z.z/k)}`,Re=te.get(ae);if(!Re)te.set(ae,Re=[]);Re.push(Z)}return[...te.values()]},ee=p({side:Gt,alphaToCoverage:!0,uniforms:{uMap:{value:h},uNor:{value:d},uTint:{value:new H(...r.tint)}},vertexShader:me("tree"),fragmentShader:`${cn} varying vec3 vW, vN, vAir, vRight, vBase; varying float vFog, vTone, vLow, vFlip; varying vec2 vUv; uniform sampler2D uMap, uNor; uniform vec3 uTint;
      void main(){ vec4 c = texture2D(uMap, vUv); vec2 q = vUv * vec2(2048., 1024.), dx = dFdx(q), dy = dFdy(q); float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); float a = c.a * (1. + lod * .28);
        a = clamp((a - .5) / max(fwidth(a), .001) + .5, 0., 1.); if (a < .1) discard;
        vec3 m = texture2D(uNor, vUv).xyz * 2. - 1.; vec3 N = normalize(vRight * m.x * vFlip + vec3(0., m.y, 0.) + vN * max(m.z, .1));
        vec3 V = normalize(cameraPosition - vW); float nl = dot(N, uSunDir), back = pow(max(0., dot(-V, uSunDir)), 4.), low = smoothstep(0., .45, vLow);
        vec3 col = c.rgb * mix(.55, 1., c.a) * uTint * mix(vec3(.72, .78, .7), vec3(1.22, 1.1, .84), vTone); float sh = mix(.35, 1., low);
        vec3 l = col * (uSun * (max(0., nl) * .85 + max(0., -nl) * .16 + .05 + back * .8) * sh * .62 + mix(uGround, uAmb, N.y * .5 + .5) * 1.1 * mix(.6, 1., low));
        gl_FragColor = vec4(mix(l, vAir, vFog), a); ${zn} }`});for(let U of J(E,130))g(ve(U),ee);let xe=[];if(n>0){let U=[],k=n>1?9:5;for(let Z=0;Z<x;Z++)for(let ae of[-1,1]){let Re=e.half+_n+0.3,Ne=ae>0?e.right[Z]:e.left[Z],je=Ne-e.half>10;for(let nt=0;nt<k*2;nt++){let ot=nt<k,ut=ot?Ne-0.7+s()*3.4:Re+(je?0:s()*(Ne-Re))+s()*0.7;if(ae*e.k[Z]<-0.0001&&ut>0.72/Math.abs(e.k[Z]))continue;let lt=Mt(e,(Z+s())*e.step,ae*ut);U.push({x:lt.x,y:lt.y-0.06,z:lt.z,c:s()<r.dry?3:Math.floor(s()*3),h:ot?0.4+s()*0.7:0.16+s()*0.26,f:s()<0.5?-1:1,w:s()})}}let te=p({side:Gt,alphaToCoverage:!0,uniforms:{uMap:{value:u},uTint:{value:new H(...r.grass)}},vertexShader:me("tuft"),fragmentShader:`${cn} varying vec3 vW, vN, vAir, vBase; varying float vFog, vTone, vLow; varying vec2 vUv; uniform sampler2D uMap; uniform vec3 uTint;
      void main(){ vec4 c = texture2D(uMap, vUv); float dist = length(vW - cameraPosition), a = clamp((c.a - .42) / max(fwidth(c.a), .001) + .5, 0., 1.) * (1. - smoothstep(45., 75., dist)); if (a < .1) discard; vec3 V = normalize(cameraPosition - vW); float sh = shadeAt(vBase.xz), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.);
        vec3 col = c.rgb * uTint * (.6 + .5 * vTone) * mix(.8, 1.3, vLow); gl_FragColor = vec4(mix(col * (uSun * (.34 + back * .6) * sh * .54 + uAmb * mix(.6, 1., sh)), vAir, vFog), a); ${zn} }`});for(let Z of J(U,45)){let ae=ve(Z),Re=g(ae,te);Re.visible=!1,xe.push({m:Re,x:ae.boundingSphere.center.x,z:ae.boundingSphere.center.z})}}let De=n>0?2048:1024,R=A.x0-45,j=A.z0-45,re=Math.max(A.x1-A.x0,A.z1-A.z0)+90,ce=De/re,ye=document.createElement("canvas");ye.width=ye.height=De;let de=ye.getContext("2d",{willReadFrequently:!0}),Ce=await Ma("trees.webp"),pe=document.createElement("canvas");pe.width=1024,pe.height=512;let qe=pe.getContext("2d");qe.drawImage(Ce,0,0,1024,512),qe.globalCompositeOperation="source-in",qe.fillStyle="rgba(0,0,0,.86)",qe.fillRect(0,0,1024,512),de.fillStyle="#fff",de.fillRect(0,0,De,De);let Te=t.dir,we=Math.min(2.4,Math.hypot(Te.x,Te.z)/Te.y);for(let U of E){let k=(U.x-R)*ce,te=(U.z-j)*ce,Z=U.h*ce;if(k<-Z*3||te<-Z*3||k>De+Z*3||te>De+Z*3)continue;de.save(),de.translate(k,te),de.rotate(Math.atan2(-Te.z,-Te.x)+Math.PI/2),de.drawImage(pe,U.c%4*256,Math.floor(U.c/4)*256,256,256,-Z/2,-Z*we,Z,Z*we),de.restore()}de.strokeStyle="rgba(0,0,0,.75)",de.lineWidth=1.4*ce,de.beginPath();for(let U of[-1,1]){let k=Mt(e,5,U*Ct);de.lineTo((k.x-Te.x/Te.y*6.4-R)*ce,(k.z-Te.z/Te.y*6.4-j)*ce)}de.stroke();for(let U=0;U<3;U++){let k=-95+U*34;de.fillStyle="rgba(0,0,0,.72)",de.beginPath();for(let[te,Z]of[[-16,4],[16,4],[16,18],[-16,18]]){let ae=Mt(e,k+te,-(It(e.left,e,k)+Z));de.lineTo((ae.x-Te.x/Te.y*10.6-R)*ce,(ae.z-Te.z/Te.y*10.6-j)*ce)}de.fill()}let Ze=o(new Ai(ye));Ze.flipY=!1,Ze.anisotropy=4,f.uShade.value.dispose(),f.uShade.value=Ze,f.uShadeBox.value.set(R,j,1/re,1/re);let Tt=document.createElement("canvas");Tt.width=Tt.height=512;let un=Tt.getContext("2d");un.drawImage(ye,0,0,512,512);let ks=un.getImageData(0,0,512,512).data,Pa=O.uniforms.uBlur.value;return{group:i,lamps:We,height:le,shadeAt:(U,k)=>{let te=Oe(Math.floor((U-R)/re*512),0,511),Z=Oe(Math.floor((k-j)/re*512),0,511);return ks[(Z*512+te)*4]/255},update(U,k,te,Z){Pa.set(te.x,te.z).multiplyScalar(Math.min(0.9,k/95)),Xe.value=Z;for(let ae of xe)ae.m.visible=(ae.x-U.x)**2+(ae.z-U.z)**2<11025},dispose(){for(let U of a)U.dispose();i.removeFromParent()}}}function zu(e){let t=e.getIndex().array,n=new Map,i=[],s=new Xt;for(let r of t){let a=n.get(r);if(a===void 0)n.set(r,a=n.size);i.push(a)}for(let[r,a]of Object.entries(e.attributes)){let o=new Float32Array(n.size*a.itemSize);for(let[l,c]of n)for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h];s.setAttribute(r,new At(o,a.itemSize))}return s.setIndex(i),s.computeBoundingSphere(),s}var K0={sparsam:0.75,mittel:1.35,hoch:1.9},hr=["Verfolger","Nah","Haube"];class Gu{a;b;c;scene=new $i;cam=new Rs(-1,1,1,-1,0,1);quad;down;blur;out;constructor(){let e={type:Sn,depthBuffer:!1};this.a=new on(4,4,{type:Sn,samples:4,stencilBuffer:!0}),this.b=new on(4,4,e),this.c=new on(4,4,e);let t="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",n=(i,s)=>new Bt({vertexShader:t,fragmentShader:i,uniforms:s,depthTest:!1,depthWrite:!1});this.down=n("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 q = min(texture2D(t, vUv + px * (vec2(i & 1, i >> 1) * 2. - 1.)).rgb, vec3(12.)); c += q / (1. + max(q.r, max(q.g, q.b))); } c *= .25; c = c / max(.05, 1. - max(c.r, max(c.g, c.b))); gl_FragColor = vec4(max(c - 1.15, 0.) * .8, 1.); }",{t:{value:null},px:{value:new Ye}}),this.blur=n("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * .316; c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:{value:null},px:{value:new Ye}}),this.out=n(`varying vec2 vUv; uniform sampler2D t, g; uniform float k; uniform vec2 mid; void main(){ vec2 d = vUv - mid; float r = smoothstep(.16, .75, length(d * vec2(1., .8))) * k; vec3 c = texture2D(t, vUv).rgb; if (r > .01) { float n = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))); for (int i = 1; i < 6; i++) c += texture2D(t, vUv - d * r * .075 * (float(i) - .5 + n * .8) / 5.).rgb; c /= 6.; }
      c += texture2D(g, vUv).rgb; c *= 1. - .32 * smoothstep(.35, .95, length(vUv - .5)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,{t:{value:null},g:{value:null},k:{value:0},mid:{value:new Ye(0.5,0.55)}}),this.quad=new Pt(new kn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad)}render(e,t,n,i,s,r){if(this.a.width!==i||this.a.height!==s)this.a.setSize(i,s),this.b.setSize(i>>2,s>>2),this.c.setSize(i>>2,s>>2);e.setRenderTarget(this.a),e.clear(),e.render(t,n);let a=(o,l)=>{this.quad.material=o,e.setRenderTarget(l),e.render(this.scene,this.cam)};this.down.uniforms.t.value=this.a.texture,this.down.uniforms.px.value.set(1/i,1/s),a(this.down,this.b);for(let o=0;o<2;o++){let l=1+o*1.6;this.blur.uniforms.t.value=this.b.texture,this.blur.uniforms.px.value.set(l*4/i,0),a(this.blur,this.c),this.blur.uniforms.t.value=this.c.texture,this.blur.uniforms.px.value.set(0,l*4/s),a(this.blur,this.b)}this.out.uniforms.t.value=this.a.texture,this.out.uniforms.g.value=this.b.texture,this.out.uniforms.k.value=Oe((r-22)/55,0,1),a(this.out,null)}dispose(){for(let e of[this.a,this.b,this.c,this.down,this.blur,this.out,this.quad.geometry])e.dispose()}}class Xl{renderer;scene=new $i;cam=new mn(52,1,0.12,2600);onDrop=null;level;cam3=0;fps=60;scale=1;kit;light=null;world=null;track=null;bodies=[];fx=null;post=null;job=0;made=null;yaw=0;camY=0;shake=0;w=0;h=0;seen=0;frames=0;slowFor=0;goodFor=0;turn=0;pose={x:0,z:0,h:0};back=5.9;constructor(e,t){this.level=t,this.renderer=new Gl({canvas:e,antialias:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ys,this.renderer.info.autoReset=!1}get ready(){return!!this.world}setLevel(e){this.level=e,this.scale=1,this.w=0}size(){let e=this.renderer.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight,i=Math.min(devicePixelRatio||1,Math.sqrt(K0[this.level]*1e6/(t*n)))*this.scale,s=Math.round(t*i),r=Math.round(n*i);if(s===this.w&&r===this.h)return;this.w=s,this.h=r,this.renderer.setPixelRatio(1),this.renderer.setSize(s,r,!1),this.cam.aspect=s/r}async load(e,t,n){let i=++this.job;if(this.kit??=await Fu(),i!==this.job)return;if(this.track!==e||!this.world||this.made!==this.level){this.clear();let r=await Bu(this.renderer,e.theme),a=this.level==="sparsam"?0:this.level==="mittel"?1:2,o=await Hu(e,r,a);if(i!==this.job){o.dispose(),r.dispose();return}this.light=r,this.track=e,this.world=o,this.made=this.level,this.renderer.toneMappingExposure=r.look.exposure,this.fx=new Vl(r),this.scene.add(o.group,ku(r),this.fx.group);let l=new da(new Je(...r.look.sun),0.62);l.position.copy(r.dir).multiplyScalar(100),this.scene.add(l)}let s=this.light;for(let r of this.bodies)r.view.dispose();this.bodies=t.map((r,a)=>{let o=new Wl(this.kit,s,r.color,a+1,this.level!=="sparsam"&&(a===n||this.level==="hoch"));return this.scene.add(o.root),{view:o,roll:0,pitch:0,u:0,r:0,ax:0,lit:1,y:0}}),this.yaw=e.h[0],this.camY=e.y[0],this.size(),await this.renderer.compileAsync(this.scene,this.cam).catch(()=>{})}paint(e,t){this.bodies[e]?.view.paint(t)}clear(){for(let e of this.bodies)e.view.dispose();this.bodies=[],this.fx?.dispose(),this.fx=null,this.world?.dispose(),this.world=null,this.light?.dispose(),this.light=null;for(let e of[...this.scene.children]){if(e instanceof Pt)e.geometry.dispose(),e.material.dispose();e.removeFromParent()}}seat(e,t,n){let i=this.track,s=Ot(n.h-i.h[t.i]),r=i.n,a=(i.y[(t.i+1)%r]-i.y[(t.i-1+r)%r])/(2*i.step),o=It(i.bank,i,t.s),l=a*Math.cos(s)-o*Math.sin(s),c=-a*Math.sin(s)-o*Math.cos(s),h=t.off?Math.sin(t.s*1.7)*0.018*Oe(Math.abs(t.u)/12,0,1):0,d=new H(Math.sin(n.h),l,Math.cos(n.h)).normalize(),u=new H(Math.cos(n.h),c,-Math.sin(n.h)).normalize(),f=new H().crossVectors(d,u).normalize();u.crossVectors(f,d),e.y=It(i.y,i,t.s)+t.d*o+h+(Math.abs(t.d)>i.half+_n?-0.01:0.02),e.view.root.position.set(n.x,e.y,n.z),e.view.root.quaternion.setFromRotationMatrix(new vt().makeBasis(u,f,d))}frame(e,t,n,i,s=!1){let r=this.track,a=this.world,o=this.fx;if(!r||!a||!o)return;this.size(),this.watchSpeed(t),this.turn+=t;let l=Math.max(0,e.you),c=this.bodies[l];this.bodies.forEach((b,I)=>{let O=e.cars[I],D=e.pose(I,this.pose);if(this.seat(b,O,D),t>0){let P=Oe((O.u-b.u)/t,-18,12),X=1-Math.exp(-t*9);b.u=O.u,b.ax+=(P-b.ax)*X,b.roll+=(Oe(-O.u*O.r*0.0021,-0.045,0.045)-b.roll)*X,b.pitch+=(Oe(-b.ax*0.0019,-0.022,0.03)-b.pitch)*X}b.lit+=(a.shadeAt(D.x,D.z)-b.lit)*Math.min(1,t*14);let N=Math.hypot(D.x-this.cam.position.x,D.z-this.cam.position.z),C=this.level==="sparsam";if(b.view.setLod(I===l?C?1:0:N<(C?0:this.level==="hoch"?14:8)?0:N<(C?26:45)?1:2),b.view.update({roll:b.roll,pitch:b.pitch,steer:-O.st*(0.42/(1+(Math.abs(O.u)/17)**1.55)+0.02),travel:Math.abs(O.u)*t,brake:O.in.brake>0.1&&e.time>0||e.time<0,lit:b.lit}),N<90&&t>0)this.tyres(I,O,D,b,o);if(e.hits[I]>2.2){let P=Math.sign(O.d)||1,X=b.view.root.position;if(N<80)o.spark(X.x-Math.cos(D.h)*P,X.y,X.z+Math.sin(D.h)*P,Math.sin(D.h)*O.u,Math.cos(D.h)*O.u);if(I===l)this.shake=Math.min(1,this.shake+e.hits[I]*0.06)}e.hits[I]=0});let h=e.cars[l],d=e.pose(l,this.pose),u=c.y,f=this.cam.aspect<1,x=Math.abs(h.u),y=this.cam;this.shake*=Math.exp(-t*5);let p=this.shake*0.12+(h.off?0.02:0)*Oe(x/20,0,1)+Math.max(0,x-55)*0.00018,g=(b)=>Math.sin(this.turn*b)*Math.cos(this.turn*b*0.61+1)*p,S=Oe(Math.atan2(h.v,Math.max(6,x)),-0.5,0.5);if(this.yaw+=Ot(d.h+S*0.55-this.yaw)*(1-Math.exp(-t*7.5)),t===0||e.time<-j0)this.yaw=d.h;if(this.camY+=(u-this.camY)*(1-Math.exp(-t*12)),Math.abs(this.camY-u)>3)this.camY=u;let A=Math.sin(this.yaw),w=Math.cos(this.yaw),M=c.view.root;M.visible=!0;let T=(f?66:47)+Oe(x*0.16,0,13);if(n!==null){let b=d.h+2.55-n*2.35,I=Zt(5.6,6.6,n)*(s?f?1.55:1.3:1),O=Zt(0.75,1.7,n);T=f?62:40,y.position.set(d.x+Math.sin(b)*I,u+O,d.z+Math.cos(b)*I),y.lookAt(d.x,u+0.62,d.z)}else if(this.cam3===2){let b=new H(0,1.02,0.62).applyQuaternion(M.quaternion).add(M.position);y.position.copy(b),y.position.y+=g(41)*0.5,M.visible=!1,T+=9;let I=new H(h.st*-0.06,-0.035,1).applyQuaternion(M.quaternion);y.up.set(0,1,0).applyQuaternion(M.quaternion),y.lookAt(b.add(I)),y.up.set(0,1,0)}else{let b=this.cam3===1,I=(b?4.7:5.9)+Oe(c.ax*0.045,-0.5,0.55)+x*0.008;this.back+=(I-this.back)*(1-Math.exp(-t*5));let O=b?1.28:1.72,D=d.x-A*this.back,N=d.z-w*this.back;y.position.set(D+w*g(37),this.camY+O+g(43),N-A*g(37));let C=h.s+9,P=It(r.y,r,C)-u;y.lookAt(d.x+A*6,this.camY+(b?0.78:0.88)+P*0.35,d.z+w*6),y.rotateZ(Oe(-h.r*0.022,-0.03,0.03))}if(Math.abs(y.fov-T)>0.02)y.fov=n!==null?T:Zt(y.fov,T,1-Math.exp(-t*6));if(y.updateProjectionMatrix(),y.updateMatrixWorld(),s)y.setViewOffset(this.w,this.h,f?0:this.w*0.28,f?this.h*0.28:0,this.w,this.h);else if(y.view)y.clearViewOffset();a.lamps.value=i,a.update(y.position,n===null?x:0,new H(Math.sin(d.h),0,Math.cos(d.h)),this.turn),o.update(t,this.h/Math.tan(y.fov*Math.PI/360)/2);let m=this.renderer;if(m.info.reset(),this.level==="hoch")this.post??=new Gu,this.post.render(m,this.scene,y,this.w,this.h,n===null?x:0);else m.setRenderTarget(null),m.render(this.scene,y)}tyres(e,t,n,i,s){let r=Math.sin(n.h),a=Math.cos(n.h),o=r*t.u+a*t.v,l=a*t.u-r*t.v,c=Math.abs(t.u);for(let h of[-1,1]){let d=n.x-r*1.31+a*0.98*h,u=n.z-a*1.31-r*0.98*h,f=t.off?0:Oe((t.slip-0.22)*1.4,0,0.75);if(s.mark(`${e}${h}`,d,i.y+0.012+h*t.d*0,u,a,-r,f),f>0.12&&Math.random()<f*0.7)s.smoke(d,i.y,u,o,l,f);if(t.off&&c>7&&Math.random()<0.35)s.dust(d,i.y,u,o,l,Math.abs(t.d)<(t.d>0?this.track.right:this.track.left)[t.i]*0.8)}}watchSpeed(e){if(e<=0||e>0.3)return;if(this.seen+=e,this.frames++,this.seen<1)return;this.fps=this.frames/this.seen,this.seen=this.frames=0;let t=()=>{this.setLevel("mittel"),this.made="mittel",this.onDrop?.()};if(this.fps>=50){if(this.slowFor=0,this.fps>57&&++this.goodFor>12&&this.scale<1)this.scale=Math.min(1,this.scale*1.08),this.goodFor=0;return}if(this.goodFor=0,++this.slowFor<2)return;if(this.slowFor=0,this.level==="hoch"&&(this.fps<32||this.scale<=0.62))t();else this.scale=Math.max(0.6,this.scale*(this.fps<32?0.75:0.88))}}var j0=6.8;var Wu=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;class ql{canvas;tower;feed;ended=!1;g;t;intro;road;kerbs;rails;traps;skids=[];trees=[];buf=[];cam={x:0,z:0,k:6};img={};grass=null;patch=null;grey=document.createElement("canvas");dark=document.createElement("canvas");news=[];listAt=0;offset=0;first=!0;last=0;constructor(e,t,n){this.canvas=e;this.tower=t;this.feed=n;this.g=e.getContext("2d",{alpha:!1}),Promise.all(["cars-top.webp","trees-top.webp","grass.webp","noise.webp"].map(async(i)=>{this.img[i]=await Ma(i)})).then(()=>{let i=this.dark,s=i.getContext("2d");i.width=1024,i.height=512,s.drawImage(this.img["trees-top.webp"],0,0),s.globalCompositeOperation="source-in",s.fillStyle="#08100c",s.fillRect(0,0,1024,512);let r=this.grey,a=r.getContext("2d");r.width=r.height=512,a.drawImage(this.img["noise.webp"],0,0),a.globalCompositeOperation="saturation",a.fillStyle="#888",a.fillRect(0,0,512,512)})}show(e){if(this.t?.id===e)return;let t=this.t=Xn(e),n=(o,l=0,c=t.n,h=new Path2D)=>{for(let d=l;d<=c;d++){let u=d%t.n,f=o(u),x=t.x[u]-Math.cos(t.h[u])*f,y=t.z[u]+Math.sin(t.h[u])*f;d===l?h.moveTo(-x,-y):h.lineTo(-x,-y)}return h};this.road=n(()=>0),this.road.closePath(),this.rails=new Path2D,n((o)=>t.right[o],0,t.n,this.rails),n((o)=>-t.left[o],0,t.n,this.rails),this.kerbs=new Path2D,this.traps=new Path2D;for(let o of t.corners){let l=Math.round(o.from/t.step),c=Math.round(((o.to-o.from)%t.length+t.length)%t.length/t.step),h=t.half+_n/2;n(()=>-o.dir*h,l,l+c,this.kerbs),n(()=>o.dir*h,l+Math.round(c*0.55),l+c+8,this.kerbs);let d=(u)=>o.dir>0?t.right[u]:t.left[u];for(let u=l;u<l+c;u++){let f=u%t.n;if(d(f)-t.half>8.6)for(let[y,p]of[[f,t.half+3],[(f+1)%t.n,t.half+3],[(f+1)%t.n,d((f+1)%t.n)-1],[f,d(f)-1]].map(([g,S],A)=>[g,S,A])){let g=Mt(t,y*t.step,o.dir*p);p===t.half+3&&y===f?this.traps.moveTo(-g.x,-g.z):this.traps.lineTo(-g.x,-g.z)}}}let i=ba[t.theme],s=7,r=()=>((s=s*16807%2147483647)-1)/2147483646,a=[13,13,7,17,11,14,6,3];this.trees=[];for(let o=0;o<t.n;o++)for(let l of[-1,1])for(let c=0;c<4;c++)if(r()<0.62){let h=i.trees[Math.floor(r()*i.trees.length)],d=Mt(t,(o+r())*t.step,l*((l>0?t.right[o]:t.left[o])+5+r()*55)),u=!(i.sea&&d.x>105+18*Math.sin(d.z/60));for(let f=0;f<t.n&&u;f+=2)if(Math.hypot(t.x[f]-d.x,t.z[f]-d.z)<(l>0?t.right[f]:t.left[f])+a[h]/2-1.5)u=!1;if(u&&!(o>t.n-34&&r()<0.8))this.trees.push({x:-d.x,z:-d.z,r:a[h]*(0.8+r()*0.5),c:h,a:r()*6.3})}this.skids=[],this.first=!0}start(e){this.show(e.track),this.intro=e,this.buf=[],this.news=[],this.first=!0,this.skids=[]}stop(){this.buf=[],this.tower.innerHTML=this.feed.innerHTML="",this.first=!0}snap(e){let t=performance.now(),n=t-e.n/60*1000;if(this.offset=this.buf.length?Math.min(this.offset+0.4,n):n,this.buf.push({at:e.n/60*1000,s:e}),this.buf.length>40)this.buf.shift();let i=(s,r=4500)=>{if(this.news.push({text:s,till:t+r}),this.news.length>3)this.news.shift();this.feed.innerHTML=this.news.map((a)=>`<p>${a.text}</p>`).join("")};for(let[s,r,a]of e.ev){let o=`<b>${Ut(this.intro.seats[r].name)}</b>`;if(s==="fast")i(`${o} fährt die schnellste Runde: ${Wu(a)}`);else if(s==="done")i(a===1?`${o} gewinnt!`:`${o} ist im Ziel, Platz ${a}`,6000);else if(s==="back")i(`${o} kommt zurück auf die Strecke`,2500);else if(s==="hit"&&a>9)i(`${o} schlägt ein`,2500)}if(t-this.listAt>250)this.listAt=t,this.table(e);if(this.news.length&&this.news[0].till<t)this.news=this.news.filter((s)=>s.till>t),this.feed.innerHTML=this.news.map((s)=>`<p>${s.text}</p>`).join("")}table(e){let t=e.c.map((i,s)=>({c:i,i:s})).sort((i,s)=>i.c[14]-s.c[14]),n=t[0].c;this.tower.innerHTML=`<h2>${Math.min(this.intro.laps,n[12]+1)}<small>/${this.intro.laps} Runden</small></h2><ol>${t.map(({c:i,i:s},r)=>`<li style="--c:${xn[this.intro.seats[s].color%8].a}"><b>${r+1}</b><span>${Ut(this.intro.seats[s].name)}</span><i>${i[15]?Wu(i[15]):!r?"":e.n/60<Qn?"":`+${(Math.max(0,n[13]-i[13])/Math.max(25,n[3])).toFixed(1)}`}</i></li>`).join("")}</ol>`}draw(){let{g:e,canvas:t,t:n}=this,i=performance.now(),s=Math.min(0.1,(i-this.last)/1000);this.last=i;let r=Math.min(1920,Math.round(innerWidth*Math.min(devicePixelRatio||1,1.5))),a=Math.round(r*innerHeight/innerWidth);if(t.width!==r||t.height!==a)t.width=r,t.height=a,this.grass=this.patch=null;if(!n||!this.img["grass.webp"]||!this.img["cars-top.webp"]||!this.img["trees-top.webp"]||this.grey.width!==512)return;let o=i-this.offset-90,l=this.buf[0],c=l;for(let V of this.buf)if(V.at<=o)l=V,c=V;else{c=V;break}let h=l&&c!==l?Oe((o-l.at)/(c.at-l.at),0,1):0,d=l?l.s.c.map((V,ge)=>{let ue=c.s.c[ge];return{i:ge,x:-Zt(V[0],ue[0],h),z:-Zt(V[1],ue[1],h),h:V[2]+Ot(ue[2]-V[2])*h,u:V[3],v:V[4],r:V[5],brake:V[10],rank:V[14],way:V[13]}}):[],u=Math.min(...n.x.map((V)=>-V)),f=Math.max(...n.x.map((V)=>-V)),x=Math.min(...n.z.map((V)=>-V)),y=Math.max(...n.z.map((V)=>-V)),p=60,g=this.ended?0.54:0.8;if(d.length){let V=[...d].sort((fe,Ve)=>fe.rank-Ve.rank),ge=V.filter((fe,Ve)=>Ve<2?V[0].way-fe.way<170:V[0].way-fe.way<110);u=Math.min(...ge.map((fe)=>fe.x)),f=Math.max(...ge.map((fe)=>fe.x)),x=Math.min(...ge.map((fe)=>fe.z)),y=Math.max(...ge.map((fe)=>fe.z));let ue=V[0];u=Math.min(u,ue.x-Math.sin(ue.h)*ue.u*0.7),f=Math.max(f,ue.x-Math.sin(ue.h)*ue.u*0.7),x=Math.min(x,ue.z-Math.cos(ue.h)*ue.u*0.7),y=Math.max(y,ue.z-Math.cos(ue.h)*ue.u*0.7),p=22}let S=Math.min(r*g/Math.max(75,f-u+p*2),a/Math.max(48,y-x+p*2)),A=this.first?1:1-Math.exp(-s*2.4),w=this.first?1:1-Math.exp(-s*0.9);this.first=!1;let M=this.cam;M.x+=((u+f)/2-M.x)*A,M.z+=((x+y)/2-M.z)*A,M.k+=(S-M.k)*w;let T=this.ended?r*0.72:r*g/2,m=a/2,b=ba[n.theme];e.setTransform(M.k,0,0,M.k,T-M.x*M.k,m-M.z*M.k);let I=M.x-T/M.k,O=M.x+(r-T)/M.k,D=M.z-m/M.k,N=M.z+m/M.k;if(this.grass??=e.createPattern(this.img["grass.webp"],"repeat"),this.patch??=e.createPattern(this.grey,"repeat"),this.patch?.setTransform(new DOMMatrix().scale(0.185546875)),this.grass?.setTransform(new DOMMatrix().scale(0.0087890625)),e.fillStyle=this.grass,e.fillRect(I,D,O-I,N-D),e.globalCompositeOperation="color",e.fillStyle=n.theme==="nachmittag"?"rgba(150,128,72,.6)":n.theme==="kueste"?"rgba(122,128,76,.55)":"rgba(84,110,58,.55)",e.fillRect(I,D,O-I,N-D),e.globalCompositeOperation="soft-light",e.fillStyle=this.patch,e.globalAlpha=0.75,e.fillRect(I,D,O-I,N-D),e.globalAlpha=1,e.globalCompositeOperation="source-over",b.sea)for(let[V,ge]of[[0,"#b9a779"],[5,"#7fb3ad"],[9,"#2f7f8c"],[26,"#1b5f75"]]){e.fillStyle=ge,e.beginPath(),e.moveTo(I-9,D-9);for(let ue=D-9;ue<N+12;ue+=6)e.lineTo(-(118+V+18*Math.sin(-ue/60)+3*Math.sin(ue/11)),ue);if(e.lineTo(I-9,N+12),I<-90)e.fill()}e.lineJoin="round",e.fillStyle="#a8946b",e.fill(this.traps);let C=(V,ge,ue=this.road,fe=[])=>{e.lineWidth=V,e.strokeStyle=ge,e.setLineDash(fe),e.stroke(ue)};C(2*(n.half+_n),"#4b4a47"),C(_n,"#d8d6d0",this.kerbs),C(_n,"#b3221a",this.kerbs,[1.6,1.6]),C(2*n.half-0.3,"#e4e2dc"),C(2*n.half-0.75,"#3f4043"),C(2.6,"rgba(18,18,20,.2)");let P=Mt(n,0,0);e.save(),e.translate(-P.x,-P.z),e.rotate(-P.h);for(let V=0;V<12;V++)for(let ge=0;ge<2;ge++)e.fillStyle=(V+ge)%2?"#f3f1ea":"#16171a",e.fillRect(-n.half+0.35+V*(2*n.half-0.7)/12,ge*0.95-0.95,(2*n.half-0.7)/12,0.95);e.restore(),e.lineCap="round",e.lineWidth=0.24,e.setLineDash([]),e.strokeStyle="rgba(12,12,13,.5)",e.beginPath();for(let V of this.skids)e.moveTo(V[0],V[1]),e.lineTo(V[2],V[3]);e.stroke(),C(0.9,"rgba(0,0,0,.25)",this.rails),C(0.35,"#c9ccce",this.rails);let X=b.sunAz*Math.PI/180,K=Math.sin(X),B=Math.cos(X),Q=this.img["trees-top.webp"],q=this.trees.filter((V)=>V.x>I-14&&V.x<O+14&&V.z>D-14&&V.z<N+14),ne=M.k>3.2,Se=this.img["cars-top.webp"],he=Math.max(1.2,22/(M.k*4.6));for(let V of d){if(V.brake>0.5&&V.u>20||Math.abs(V.v)>2.2){for(let ge of[-0.95,0.95]){let ue=V.x+Math.sin(V.h)*1.3+Math.cos(V.h)*ge,fe=V.z+Math.cos(V.h)*1.3-Math.sin(V.h)*ge;this.skids.push([ue,fe,ue+Math.sin(V.h)*V.u*s,fe+Math.cos(V.h)*V.u*s])}while(this.skids.length>900)this.skids.shift()}if(e.save(),e.translate(V.x+K*0.7,V.z+B*0.7),e.rotate(-V.h),e.fillStyle="rgba(0,0,0,.38)",e.beginPath(),e.roundRect(-1.12*he,-2.35*he,2.24*he,4.6*he,0.6),e.fill(),e.restore(),e.save(),e.translate(V.x,V.z),e.rotate(-V.h),e.drawImage(Se,this.intro.seats[V.i].color%8*128,0,128,256,-1.35*he,-2.7*he,2.7*he,5.4*he),e.globalAlpha=0.9,e.fillStyle=xn[this.intro.seats[V.i].color%8].a,e.beginPath(),e.roundRect(-0.62*he,-0.75*he,1.24*he,1.9*he,0.35*he),e.fill(),e.globalAlpha=1,V.brake>0.3)e.fillStyle="rgba(255,40,20,.75)",e.fillRect(-0.8*he,1.95*he,0.5*he,0.25*he),e.fillRect(0.3*he,1.95*he,0.5*he,0.25*he);e.restore()}let ie=(V,ge,ue,fe)=>{let Ve=ge.r/2;if(ne)e.save(),e.translate(ue,fe),e.rotate(ge.a);if(e.drawImage(V,ge.c%4*256,Math.floor(ge.c/4)*256,256,256,ne?-Ve:ue-Ve,ne?-Ve:fe-Ve,ge.r,ge.r),ne)e.restore()};e.globalAlpha=0.45;for(let V of q)ie(this.dark,V,V.x+K*V.r*0.38,V.z+B*V.r*0.38);e.globalAlpha=1;for(let V of q)ie(Q,V,V.x,V.z);e.setTransform(1,0,0,1,0,0);let le=Math.round(a/46);e.font=`600 ${le}px Barlow, system-ui, sans-serif`,e.textBaseline="middle",e.textAlign="left";for(let V of[...d].sort((ge,ue)=>ue.rank-ge.rank)){let ge=(V.x-M.x)*M.k+T,ue=(V.z-M.z)*M.k+m;if(ge<0||ue<0||ge>r||ue>a)continue;let fe=this.intro.seats[V.i],Ve=e.measureText(fe.name).width,Xe=ue-2.9*M.k*he-le,Le=ge-(Ve+le*2)/2;e.fillStyle="rgba(13,15,18,.82)",e.beginPath(),e.roundRect(Le,Xe-le*0.72,Ve+le*2,le*1.44,4),e.fill(),e.fillStyle=xn[fe.color%8].a,e.fillRect(Le,Xe-le*0.72,le*1.3,le*1.44),e.fillStyle="#fff",e.textAlign="center",e.fillText(String(V.rank),Le+le*0.65,Xe+1),e.textAlign="left",e.fillText(fe.name,Le+le*1.65,Xe+1)}if(d.length&&!this.ended)this.plan(d,r,a)}plan(e,t,n){let{g:i,t:s}=this,r=-Math.max(...s.x),a=-Math.min(...s.x),o=-Math.max(...s.z),l=-Math.min(...s.z),c=Math.min(n*0.27/(l-o),t*0.2/(a-r)),h=n*0.045;i.setTransform(c,0,0,c,h-r*c,n-h-l*c),i.lineJoin="round",i.setLineDash([]),i.lineWidth=9/c,i.strokeStyle="rgba(13,15,18,.8)",i.stroke(this.road),i.lineWidth=4/c,i.strokeStyle="#f3f1ea",i.stroke(this.road);for(let d of[...e].sort((u,f)=>f.rank-u.rank))i.fillStyle=xn[this.intro.seats[d.i].color%8].a,i.strokeStyle=d.rank===1?"#ffd23c":"#fff",i.lineWidth=2.5/c,i.beginPath(),i.arc(d.x,d.z,n/95/c,0,7),i.fill(),i.stroke()}get time(){let e=this.buf[this.buf.length-1]?.s;return e?e.n/60-Qn:null}}var rt=(e)=>document.querySelector(e),Pi={get:(e)=>{try{return localStorage.getItem(`af-${e}`)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(`af-${e}`,t)}catch{}}},Ca=(e,t)=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),Aa=(e)=>{try{if(!wn)navigator.vibrate?.(e)}catch{}},is=(e,t=2)=>e?`${Math.floor(e/60)}:${(e%60).toFixed(t).padStart(t+3,"0")}`:"–",Ku="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Vu=["","leicht","mittel","schwer"],rs=new URLSearchParams(location.search),wn=rs.get("watch")==="1",ju=matchMedia("(pointer: coarse)").matches,Qu=rs.get("pid")??rs.get("partyPid")??Pi.get("pid")??Ca(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!rs.has("pid")&&!rs.has("partyPid"))Pi.set("pid",Qu);var Q0=wn?"tv"+Ca(10,"abcdefghijkmnpqrstuvwxyz"):Qu,Ii=(rs.get("name")??Pi.get("name")??"").slice(0,14),En=(rs.get("room")??"").toUpperCase(),Ds={hilfe:{label:"Fahrhilfe",values:["viel","etwas","keine"],std:"etwas",hint:"Viel: das Auto lenkt und bremst mit. Etwas: es hält die Spur und bremst, wenn du zu schnell bist."},gas:{label:"Gas",values:["automatisch","selbst"],std:"automatisch",hint:""},lenkung:{label:"Lenkung",values:["ruhig","normal","direkt"],std:"normal",hint:""},kamera:{label:"Kamera",values:[...hr],std:"Verfolger",hint:""},grafik:{label:"Grafik",values:["sparsam","mittel","hoch"],std:!ju||devicePixelRatio>=2.5&&(/iPhone|iPad/.test(navigator.userAgent)||(navigator.hardwareConcurrency??4)>=8)?"hoch":"mittel",hint:"Wird es zu langsam, rechnet das Spiel von selbst mit weniger Bildpunkten."}},pi=(e)=>{let t=Pi.get(e),n=Ds[e];return t&&n.values.includes(t)?t:n.std};document.body.classList.toggle("tv",wn);document.body.innerHTML=`<canvas id="view"></canvas><div id="hud" hidden>
    <div id="pos" class="num"><b></b><small></small></div><div id="times"></div><div id="gap"></div><canvas id="mini" width="208" height="208"></canvas>
    <div id="gauge"><svg viewBox="0 0 190 80"><path d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#0009" stroke-width="11"/><path id="arc" d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#f3f1ea" stroke-width="7" pathLength="100" stroke-dasharray="0 200"/><path d="M160.500 42.500A84 84 0 0 1 178 76" fill="none" stroke="#ff3b1f" stroke-width="3" transform="translate(6 -3)"/></svg><b id="speed" class="num"></b><b id="gearN" class="num"></b><small>km/h</small></div></div>
  <div id="lights" class="lights" hidden><i></i><i></i><i></i><i></i><i></i></div><div id="say" class="num" style="position:fixed;pointer-events:none;text-shadow:0 2px 8px #000"></div>
  <div id="pads" hidden><div id="steer"></div><div id="feet"></div></div><div id="ctl" hidden><div id="wheel"><i></i></div><div id="gas" class="pedal">Gas</div><div id="brake" class="pedal">Bremse</div></div>
  <button id="backBtn" hidden data-do="back">Zurück auf die Strecke</button><button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div id="tower"></div><div id="feed"></div><main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;rt("#lights").style.position="fixed";var Xu=rt("#view"),jn=rt("#ui"),fi=rt("#menu"),ex=rt("#hud"),Hn=new Fa,St=null,Gn=null,Bs="";if(wn)Gn=new ql(Xu,rt("#tower"),rt("#feed"));else try{St=new Xl(Xu,pi("grafik"))}catch{Bs="Dieser Browser kann kein WebGL. Bitte Chrome oder Safari in aktueller Fassung nutzen."}var Ns=null,Wn=null,Lt=null,Tn=null,Jt=null,Kl="",Ea=!1,Us=!1,ur="",dr=null,Fs=(e)=>{if(Ns?.readyState===1)Ns.send(JSON.stringify(e))};function ed(){Ns=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/asphaltfieber?${new URLSearchParams({room:En,pid:Q0,name:Ii,...wn?{watch:"1"}:{}})}`),Ns.onopen=()=>{rt("#net").hidden=!0},Ns.onmessage=(e)=>{let t=JSON.parse(e.data);if(t.t==="lobby"){if(Wn=t,!Wn.running)Tn=null,Jt=null,Lt=null,Gn?.stop();jl(),ss()}else if(t.t==="start"){if(Lt=t,Jt=null,Ea=!1,Os(""),Gn?.start(Lt),St)Tn=new ya(Xn(Lt.track),Wn.you,Lt.seats.length,Fs),ec="",ns=null;jl(),ss()}else if(t.t==="s"){if(Jt=t,Gn?.snap(Jt),Tn)Tn.snap(Jt),ax(Jt);if(Jt.over!==Ea)Ea=Jt.over,setTimeout(ss,1800)}},Ns.onclose=()=>{rt("#net").hidden=!1,setTimeout(ed,1000)}}function jl(){let e=Wn;if(!e)return;if(Gn){if(!e.running)Gn.show(e.settings.track);return}if(!St)return;let t=Lt?.track??e.settings.track,n=Lt?Lt.seats:[{color:e.seats[e.you]?.color??0}],i=Lt?e.you:0,s=`${t}|${n.map((a)=>a.color)}|${i}|${St.level}|${!!Lt}`;if(s===ur){dr=Lt?Tn:dr;return}ur=s,Us=!0,qu();let r=Lt?Tn:new ya(Xn(t),0,1,()=>{});if(!Lt)r.snap({n:0,over:!1,ev:[],c:[tx(t)]});St.load(Xn(t),n,i).then(()=>{if(ur===s)dr=r,Us=!1,qu()}).catch((a)=>{console.error(a),Us=!1,Bs="Die Strecke ließ sich nicht laden. Bitte die Seite neu laden.",ss()})}var tx=(e)=>{let t=Xn(e),n=t.n-4;return[t.x[n]-Math.cos(t.h[n])*-2.7,t.z[n]+Math.sin(t.h[n])*-2.7,t.h[n],0,0,0,0,n,0,0,0,0,0,0,1,0,0,0]};function qu(){let e=rt("#busy");if(!Us)return e?.remove();if(!e)e=document.createElement("div"),e.id="busy",e.className="busy",document.body.append(e);e.textContent="Strecke wird geladen …"}function Ra(e){En=e;let t=new URL(location.href);if(t.searchParams.set("room",En),Ii)t.searchParams.set("name",Ii),Pi.set("name",Ii);history.replaceState(null,"",t),jn.innerHTML='<section class="door"><p>Verbinde …</p></section>',fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);Kl=`${location.protocol}//${i&&n.advertisedHost?n.advertisedHost:location.host}/g/asphaltfieber/?room=${En}`,ss()}).catch(()=>{}),ed()}var Ql=(e)=>`<span class="chip" style="--c:${xn[e%8].a}"></span>`,td=()=>`<div class="two">${Object.keys(Ds).map((e)=>`<fieldset><legend>${Ds[e].label}</legend><div class="pick">${Ds[e].values.map((t)=>`<button data-pref="${e}" data-v="${t}" aria-pressed="${pi(e)===t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div>${Ds[e].hint?`<small>${Ds[e].hint}</small>`:""}</fieldset>`).join("")}</div>`,nd=()=>{Ii=(rt("#name")?.value??Ii).trim().slice(0,14)};function nx(){jn.innerHTML=`<section class="door"><h1>Asphaltfieber</h1><label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${Ut(Ii)}"></label><button class="go" data-do="${En?"join":"new"}">${En?`Raum ${Ut(En)} betreten`:"Neue Runde"}</button>
    ${En?"":'<form id="code"><label>Raumcode<input name="c" maxlength="4" autocapitalize="characters" autocomplete="off"></label><button>Beitreten</button></form>'}<a href="/">Zur Startseite</a></section>`,rt("#code")?.addEventListener("submit",(e)=>{e.preventDefault();let t=String(new FormData(e.target).get("c")).toUpperCase();if(/^[A-Z0-9]{4}$/.test(t))nd(),Ra(t)})}var $l="";function ix(){if(!$l&&Kl&&"qrcode"in window){let e=window.qrcode(0,"M");e.addData(Kl),e.make(),$l=e.createSvgTag({cellSize:4,margin:2,scalable:!0})}return $l}function sx(e){let t=e.seats.find((o)=>!o.bot&&o.on),n=oc.find((o)=>o.id===e.settings.track);if(wn){jn.innerHTML=`<section class="tvlobby"><div><h1>Asphalt&shy;fieber</h1><p class="soft">Gefahren wird auf dem Handy. Hier läuft das Rennen von oben.</p></div><ol>${e.seats.map((o)=>`<li>${Ql(o.color)}<span class="who">${Ut(o.name)}</span></li>`).join("")}</ol><div><h2>${Ut(n.name)}</h2><p class="soft">${Ut(n.text)}, ${(Xn(n.id).length/1000).toFixed(1).replace(".",",")} km, ${e.settings.laps} ${e.settings.laps==="1"?"Runde":"Runden"}</p></div><div class="qr">${ix()}<p>Scannen und mitfahren<br><span class="soft">Raum ${Ut(e.code)}${t?`, ${Ut(t.name)} startet`:""}</span></p></div></section>`;return}let i=e.seats[e.you],s=jn.querySelector(".scroll"),r=s?.scrollTop??0,a=[...jn.querySelectorAll("details")].map((o)=>o.open);jn.innerHTML=`${i?`<div class="mine"><button class="chip" data-do="color" style="--c:${xn[i.color].a}" aria-label="Andere Farbe">↻</button><span style="text-shadow:0 1px 4px #000">${xn[i.color].name}</span></div>`:""}<section class="lobby"><div class="scroll"><header><h1>Asphaltfieber</h1><span class="code soft">Raum <b>${Ut(e.code)}</b></span></header>
    ${Bs?`<p>${Bs}</p>`:""}${e.options.map((o)=>`<fieldset${e.boss?"":" disabled"}><legend>${Ut(o.label)}</legend><div class="pick">${o.values.map((l)=>`<button data-do="set" data-key="${o.key}" data-v="${l.v}" aria-pressed="${e.settings[o.key]===l.v}">${Ut(l.label)}</button>`).join("")}</div>${o.key==="track"?`<small>${Ut(n.text)}, ${(Xn(n.id).length/1000).toFixed(1).replace(".",",")} km</small>`:""}</fieldset>`).join("")}
    <div><h2>Am Start: ${e.seats.length} von ${e.max}</h2></div><ul class="seats">${e.seats.map((o,l)=>`<li class="${l===e.you?"me":""} ${o.on?"":"off"}">${Ql(o.color)}<span class="who">${Ut(o.name)}</span>${o.bot?e.boss?`<button data-do="bot" data-i="${l}" aria-label="Stärke ändern">${Vu[o.bot]}</button>`:`<small>${Vu[o.bot]}</small>`:""}${e.boss&&l!==e.you?`<button data-do="kick" data-i="${l}" aria-label="${Ut(o.name)} entfernen">×</button>`:""}</li>`).join("")}</ul>${e.boss&&e.seats.length<e.max?'<button class="add" data-do="bot+">+ Computerfahrer</button>':""}
    <details><summary>Meine Einstellungen</summary>${td()}</details>
    <details><summary>So wird gefahren</summary><ul><li>Handy quer halten. Linker Daumen: antippen und zur Seite ziehen lenkt.</li><li>Rechter Daumen: Bremse. Gas gibt das Auto von selbst, das lässt sich umstellen.</li><li>Vor der Kurve bremsen, nicht darin. Außen anfahren, innen treffen, außen raus.</li><li>Dicht hinter einem anderen Auto zieht dich der Windschatten.</li><li>Am Computer: Pfeiltasten oder WASD, C wechselt die Kamera, R setzt zurück.</li></ul></details>
    <small>Automodell „Car Concept“ von Eric Chadwick und Unity Fan, CC BY 4.0, verändert.</small></div>
    <footer>${e.boss?'<button class="go" data-do="start">Rennen starten</button>':`<p>${i?t?`${Ut(t.name)} startet das Rennen.`:"Wartet auf Mitspieler.":"Alle Plätze sind belegt. Du schaust zu."}</p>`}</footer></section>`,jn.querySelectorAll("details").forEach((o,l)=>{o.open=!!a[l]}),jn.querySelector(".scroll").scrollTop=r}function ss(){let e=Wn;if(!e)return;let t=e.running&&!(Jt?.over&&Ea);if(document.body.classList.toggle("ended",e.running&&!t),Gn)Gn.ended=e.running&&!t;let n=t&&e.you>=0&&!wn;if(ex.hidden=!t||wn,rt("#pads").hidden=rt("#ctl").hidden=!n,rt("#menuBtn").hidden=!e.running||wn,document.body.classList.toggle("manual",pi("gas")==="selbst"),rt("#gas").hidden=pi("gas")!=="selbst",!e.running)return Hn.quiet(),Os(""),rt("#lights").hidden=rt("#backBtn").hidden=!0,sx(e);if(t||!Jt||!Lt){jn.innerHTML=e.you<0&&!wn?'<p class="spect">Du schaust zu und fährst beim nächsten Rennen mit.</p>':Bs&&!wn?`<p class="spect">${Bs}</p>`:"";return}let i=Jt.c.map((o,l)=>({c:o,i:l})).sort((o,l)=>o.c[14]-l.c[14]),s=i.findIndex((o)=>o.i===e.you),r=Lt.seats[i[0].i].name,a=Math.min(...i.map((o)=>o.c[16]||1e9));jn.innerHTML=`<section class="result"><h1>${s===0?"Gewonnen!":s>0?`Platz ${s+1}`:`${Ut(r)} gewinnt`}</h1><ol>${i.map(({c:o,i:l},c)=>`<li class="${l===e.you?"me":""}"><b class="num">${c+1}</b>${Ql(Lt.seats[l].color)}<span class="who">${Ut(Lt.seats[l].name)}</span><span>${o[15]?c?`+${(o[15]-i[0].c[15]).toFixed(2)}`:is(o[15]):"unterwegs"}</span></li>`).join("")}</ol>
    <p class="soft">${s>=0&&Jt.c[e.you][16]?`Deine beste Runde: ${is(Jt.c[e.you][16])}. `:""}Schnellste Runde: ${a<1e9?`${is(a)} (${Ut(Lt.seats[i.find((o)=>o.c[16]===a).i].name)})`:"keine"}</p>
    ${e.boss?'<div class="btns"><button class="go" data-do="again">Noch ein Rennen</button><button data-do="lobby">Strecke wechseln</button></div>':'<p class="soft">Gleich geht es weiter.</p>'}</section>`}function Yl(){if(fi.innerHTML=`<h2>Menü</h2>${td()}<div class="btns"><button data-do="mute">Ton ${Hn.on?"ausschalten":"einschalten"}</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${Wn?.boss?'<button data-do="lobby">Rennen abbrechen</button>':""}<a href="/" style="align-self:center">Spiel verlassen</a></div><small>${St?`${Math.round(St.fps)} Bilder pro Sekunde, ${St.renderer.domElement.width} × ${St.renderer.domElement.height} Bildpunkte`:""}</small><button data-do="close" class="go">Weiterfahren</button>`,!fi.open)fi.showModal()}document.addEventListener("click",(e)=>{Hn.unlock();let t=e.target.closest("[data-do],[data-pref],#menuBtn");if(!t)return;let n=t.dataset;if(t.id==="menuBtn")return Yl();if(n.pref){if(Pi.set(n.pref,n.v),St&&n.pref==="grafik")St.setLevel(n.v),jl();if(St&&n.pref==="kamera")St.cam3=hr.indexOf(n.v);if(fi.open)Yl(),ss();else ss();return}switch(n.do){case"new":case"join":return nd(),Ra(n.do==="join"?En:Ca(4,Ku));case"mute":return Hn.set(!Hn.on),Yl();case"full":return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),fi.close();case"close":return fi.close();case"back":return Fs({t:"in",back:!0});case"set":return Fs({t:"set",key:n.key,v:n.v});case"start":case"again":id();break;case"lobby":fi.close()}Fs({t:n.do,i:Number(n.i)})});function id(){if(!ju||!document.fullscreenEnabled||document.fullscreenElement)return;document.documentElement.requestFullscreen().then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}var vn={steer:0,gas:!1,brake:!1},Ia=new Set,Ls=0;{let e=rt("#steer"),t=rt("#wheel i"),n=rt("#feet"),i=-1,s=0,r={ruhig:1.35,normal:1,direkt:0.72},a=()=>{t.style.transform=`translateX(${vn.steer*(Math.min(innerWidth*0.34,250)/2-31)}px)`};e.addEventListener("pointerdown",(h)=>{if(Hn.unlock(),id(),i>=0)return;i=h.pointerId;try{e.setPointerCapture(i)}catch{}s=h.clientX}),e.addEventListener("pointermove",(h)=>{if(h.pointerId!==i)return;let d=Oe(innerWidth*0.1,58,96)*r[pi("lenkung")],u=h.clientX-s;if(Math.abs(u)>d)s+=u-Math.sign(u)*d,u=Math.sign(u)*d;let f=u/d;vn.steer=Math.sign(f)*Math.abs(f)**1.35,a()});let o=(h)=>{if(h.pointerId!==i)return;i=-1,vn.steer=0,a()};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);let l=new Map,c=()=>{let h=pi("gas")==="selbst";vn.gas=vn.brake=!1;for(let d of l.values())if(h&&d>innerWidth-116-8)vn.gas=!0;else vn.brake=!0;rt("#gas").classList.toggle("on",vn.gas),rt("#brake").classList.toggle("on",vn.brake)};n.addEventListener("pointerdown",(h)=>{Hn.unlock();try{n.setPointerCapture(h.pointerId)}catch{}if(l.set(h.pointerId,h.clientX),c(),vn.brake)Aa(8)}),n.addEventListener("pointermove",(h)=>{if(l.has(h.pointerId))l.set(h.pointerId,h.clientX),c()});for(let h of["pointerup","pointercancel"])n.addEventListener(h,(d)=>{l.delete(d.pointerId),c()})}window.addEventListener("keydown",(e)=>{if(document.activeElement instanceof HTMLInputElement||!Wn?.running||fi.open)return;if(e.code==="Space"||e.code.startsWith("Arrow"))e.preventDefault();if(e.repeat)return;if(Ia.add(e.code),e.code==="KeyR")Fs({t:"in",back:!0});if(e.code==="KeyC"&&St)St.cam3=(St.cam3+1)%3,Pi.set("kamera",hr[St.cam3])});window.addEventListener("keyup",(e)=>Ia.delete(e.code));window.addEventListener("blur",()=>Ia.clear());window.addEventListener("contextmenu",(e)=>{if(Wn?.running)e.preventDefault()});document.addEventListener("touchmove",(e)=>{if(Wn?.running&&!fi.open&&!e.target.closest?.(".result"))e.preventDefault()},{passive:!1});document.addEventListener("dblclick",(e)=>e.preventDefault());function rx(e){let t=(...l)=>l.some((c)=>Ia.has(c)),n=Number(t("ArrowRight","KeyD"))-Number(t("ArrowLeft","KeyA"));if(Ls+=Oe(n-Ls,-0.09,0.07),!n&&Math.abs(Ls)<0.08)Ls=0;let i=n||Ls?Ls:vn.steer,s=vn.brake||t("ArrowDown","KeyS","Space")?1:0,r=pi("gas")==="automatisch"||vn.gas||t("ArrowUp","KeyW")?1:0,a=pi("hilfe"),o=a==="keine"?{steer:i,gas:r,brake:s}:fc(Tn.track,e,{steer:i,gas:r,brake:s},a);return{...o,gas:o.brake>0.05?0:o.gas}}var Ta=0;function Os(e,t=1600){let n=rt("#say");n.textContent=e,Ta=performance.now()+t}function ax(e){let t=Tn.you;for(let[n,i,s]of e.ev)if(i===t){if(n==="lap"&&e.c[i][12]<Lt.laps)Os(e.c[i][12]===Lt.laps-1?"Letzte Runde":is(s));else if(n==="fast")Os(`Schnellste Runde ${is(s)}`,2200);else if(n==="done")Os(s===1?"Sieg!":`Im Ziel: Platz ${s}`,4000),Aa([60,50,120]);else if(n==="hit")Hn.bump(s),Aa(Math.min(120,20+s*8))}}var ec="",$u=0,Yu=-1,ns=null,ts={k:1,x:0,z:0},tc=1,Zl=0;function sd(e){return e>=0?e<1.5?6:0:Oe(Math.floor(e+5)+1,0,5)*(e>-5?1:0)}function Zu(e){let t=e===null?0:sd(e);if(t===Yu)return;Yu=t;let n=rt("#lights");if(n.hidden=t===0||t===6,n.querySelectorAll("i").forEach((i,s)=>i.classList.toggle("on",s<t)),t>=1&&t<=5)Hn.beep(440,0.14);if(t===6){if(Hn.beep(880,0.5),e!==null&&e<0.6)Os("Los!",900),Aa(60)}}function ox(e,t,n){let i=t.you,s=t.cars[i],r=n.c[i];if(!s||!r)return;let a=mr(s.u,tc);tc=a.g;let o=String(Math.round(Math.abs(s.u)*3.6));if(rt("#speed").textContent=o,rt("#arc").setAttribute("stroke-dasharray",`${(a.rpm*100).toFixed(1)} 200`),rt("#arc").setAttribute("stroke",a.rpm>0.93?"#ff5a1f":"#f3f1ea"),rt("#gearN").textContent=s.u<-0.5?"R":String(a.g),e-$u<100)return;$u=e;let l=Math.max(0,t.time),c=Lt.laps,h=n.c.map((M,T)=>({x:M,i:T})).sort((M,T)=>M.x[14]-T.x[14]),d=r[14]-1,u=h[d-1],f=h[d+1],x=(M,T)=>(Math.abs(M[13]-T[13])/Math.max(20,T[3])).toFixed(1),y=(M)=>Ut(Lt.seats[M].name),p=`${r[14]}|${n.c.length}|${Math.min(c,r[12]+1)}|${u?`${y(u.i)} +${x(u.x,r)}`:""}|${f?`${y(f.i)} −${x(r,f.x)}`:""}`;if(p!==ec)ec=p,rt("#pos b").textContent=String(r[14]),rt("#pos small").textContent=`/${n.c.length}`,rt("#gap").innerHTML=t.time<0?"":`${u?`<span>vor dir: ${y(u.i)} ${x(u.x,r)} s</span>`:"<span>Du führst</span>"}${f?`<span style="opacity:.75">hinter dir: ${y(f.i)} ${x(f.x,r)} s</span>`:""}`;rt("#times").innerHTML=`<b>Runde ${Math.min(c,r[12]+1)}/${c}</b><br>${is(l,1)}${r[16]?`<br>Beste ${is(r[16])}`:""}${s.draft>0.25?"<br>Windschatten":""}`;let g=t.track;Zl=Math.cos(s.h-g.h[s.i])<-0.2&&s.u>2||Math.abs(s.u)<1.5&&t.time>3&&!r[15]?Zl+1:0,rt("#backBtn").hidden=Zl<14;let A=rt("#mini"),w=A.getContext("2d");if(!ns){ns=new Path2D;let M=-Math.max(...g.x),T=-Math.min(...g.x),m=-Math.max(...g.z),b=-Math.min(...g.z),I=184/Math.max(T-M,b-m);ts={k:I,x:104-(M+T)/2*I,z:104-(m+b)/2*I},g.x.forEach((O,D)=>ns.lineTo(-O*I+ts.x,-g.z[D]*I+ts.z)),ns.closePath()}w.clearRect(0,0,208,208),w.lineJoin="round",w.lineWidth=11,w.strokeStyle="#0009",w.stroke(ns),w.lineWidth=5,w.strokeStyle="#f3f1ea",w.stroke(ns);for(let{i:M}of[...h].reverse().sort((T,m)=>Number(T.i===i)-Number(m.i===i))){let T=t.cars[M];w.fillStyle=xn[Lt.seats[M].color%8].a,w.strokeStyle=M===i?"#ff5a1f":"#fff",w.lineWidth=M===i?5:2,w.beginPath(),w.arc(-T.x*ts.k+ts.x,-T.z*ts.k+ts.z,M===i?9:7,0,7),w.fill(),w.stroke()}}function lx(e){let t=e.cars[Math.max(0,e.you)],n=mr(t.u,tc),i=null,s=60;e.cars.forEach((a,o)=>{if(o===e.you)return;let l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(h<s){s=h;let d=-(l*Math.cos(t.h)-c*Math.sin(t.h))/Math.max(3,h),u=Math.sin(a.h)*a.u-Math.sin(t.h)*t.u,f=Math.cos(a.h)*a.u-Math.cos(t.h)*t.u;i={dist:h,pan:Oe(d,-0.9,0.9),rpm:mr(a.u,1).rpm,closing:-(u*l+f*c)/Math.max(1,h)}}});let r=e.time<0;Hn.update({rpm:r?0.24+0.4*Math.max(0,Math.sin(e.time*3.1))**3:n.rpm,load:r?0.3:t.in.gas,speed:Math.abs(t.u),slip:t.slip,off:t.off,near:i})}var Ju=performance.now(),Jl=0;function rd(e){requestAnimationFrame(rd);let t=Math.min(0.25,(e-Ju)/1000);if(Ju=e,Ta&&e>Ta)rt("#say").textContent="",Ta=0;if(Gn){Gn.draw(),Zu(Gn.time);return}if(Tn)Tn.run(t,rx),Zu(Jt?Tn.time:null);if(!St||!dr||Us||!St.ready)return;Jl+=t;let n=dr;if(n!==Tn){if(Wn?.running)return;St.frame(n,t,0.42+0.4*Math.sin(Jl*0.22),0,!0);return}let s=n.time<-5?Oe((n.time+Qn)/2,0,1):null,r=!!Jt?.c[n.you]?.[15];if(St.frame(n,t,s??(r?0.5+0.45*Math.sin(Jl*0.3):null),sd(n.time)),Jt)ox(e,n,Jt);lx(n)}if(St)St.onDrop=()=>{Pi.set("grafik","mittel"),ur=ur.replace("|hoch|","|mittel|")};if(St)St.cam3=Math.max(0,hr.indexOf(pi("kamera")));requestAnimationFrame(rd);window.af={ctl:vn,send:Fs,get drive(){return Tn},get lobby(){return Wn},get snap(){return Jt},get stage(){return St},get loading(){return Us}};if(/^[A-Z0-9]{4}$/.test(En)&&(wn||Ii))Ra(En);else{if(!/^[A-Z0-9]{4}$/.test(En))En="";wn?Ra(Ca(4,Ku)):nx()}
