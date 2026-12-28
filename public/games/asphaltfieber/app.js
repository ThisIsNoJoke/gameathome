var bc=(e)=>typeof e==="object"&&e!==null;function wr(e,t){if(t===void 0)return e;if(!bc(t)||Array.isArray(t)||!bc(e))return t;let n=Array.isArray(e)?[...e]:{...e};for(let[i,s]of Object.entries(t))if(s===null)delete n[i];else n[i]=wr(n[i],s);return n}var It=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Md={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}};var qx=Md.get("kit-mute")==="1";var yn=1.1,Sc=14.5,wc=0.0013,Ec=13.5;var Gt=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),Ue=(e,t,n)=>e<t?t:e>n?n:e,$t=(e,t,n)=>e+(t-e)*n;function Si(e,t,n){let i=e.length;for(let s=0;s<t;s++){let r=0;for(let o=-n;o<=n;o++)r+=e[(o+i)%i];let a=Array(i);for(let o=0;o<i;o++)a[o]=r/(2*n+1),r+=e[(o+n+1)%i]-e[(o-n+i)%i];e=a}return e}function Sd(e){let t=e.points,n=t.length,i=[];for(let D=0;D<n;D++)for(let C=0;C<80;C++){let N=C/80,X=[-1,0,1,2].map((J)=>t[(D+J+n)%n]);i.push([0,1,2].map((J)=>{let[F,ee,Z,Q]=X.map((be)=>be[J]);return 0.5*(2*ee+(Z-F)*N+(2*F-5*ee+4*Z-Q)*N*N+(3*ee-F-3*Z+Q)*N*N*N)}))}let s=[0];i.forEach((D,C)=>{let N=i[(C+1)%i.length];s.push(s[C]+Math.hypot(N[0]-D[0],N[1]-D[1]))});let r=s[i.length],a=Math.round(r/4),o=[],l=[],c=[];for(let D=0,C=0;D<a;D++){let N=D/a*r;while(s[C+1]<N)C++;let X=(N-s[C])/(s[C+1]-s[C]),J=i[C],F=i[(C+1)%i.length];o.push($t(J[0],F[0],X)),l.push($t(J[1],F[1],X)),c.push($t(J[2],F[2],X))}o=Si(o,3,3),l=Si(l,3,3),c=Si(c,3,8);let h=0;for(let D=0;D<a;D++)h+=Math.hypot(o[(D+1)%a]-o[D],l[(D+1)%a]-l[D]);let d=h/a,u=o.map((D,C)=>Math.atan2(o[(C+1)%a]-o[(C-1+a)%a],l[(C+1)%a]-l[(C-1+a)%a])),f=Si(u.map((D,C)=>Gt(u[(C+1)%a]-u[(C-1+a)%a])/(2*d)),1,2),x=Si(f.map((D)=>Ue(D*4,-0.07,0.07)),2,4),y=(D)=>{let C=f.map((X,J)=>{let F=-D*X,ee=e.half+(F>0.002?7:X*D>0.004?17:8);if(F>0.0001)ee=Math.min(ee,0.72/F);let Z=-Math.cos(u[J])*D,Q=Math.sin(u[J])*D;for(let be=0;be<a;be+=2){if(Math.min(Math.abs(J-be),a-Math.abs(J-be))*d<90)continue;let ie=o[be]-o[J],oe=l[be]-l[J],V=Math.hypot(ie,oe);if(V<90&&ie*Z+oe*Q>V*0.3)ee=Math.min(ee,V/2-2)}return Math.max(ee,e.half+1.1+0.8)}),N=C.map((X,J)=>{let F=99;for(let ee=-5;ee<=5;ee++)F=Math.min(F,C[(J+ee+a)%a]);return F});return Si(N,2,4)},p=y(1),m=y(-1),S=Array(a).fill(0),A=e.half-1.25;for(let D of[16,8,4,2,1])for(let C=0;C<260;C++)for(let N=0;N<a;N++){let X=(N-D+a)%a,J=(N+D)%a,F=Math.cos(u[N]),ee=Math.sin(u[N]),Z=o[X]-Math.cos(u[X])*S[X],Q=l[X]+Math.sin(u[X])*S[X],be=o[J]-Math.cos(u[J])*S[J],he=l[J]+Math.sin(u[J])*S[J];S[N]=Ue(S[N]+0.6*(((Z+be)/2-o[N])*-F+((Q+he)/2-l[N])*ee-S[N]),-A,A)}S=Si(S,2,2);let w=o.map((D,C)=>D-Math.cos(u[C])*S[C]),b=l.map((D,C)=>D+Math.sin(u[C])*S[C]),T=w.map((D,C)=>Math.atan2(w[(C+1)%a]-w[(C-1+a)%a],b[(C+1)%a]-b[(C-1+a)%a])),M=Si(T.map((D,C)=>Math.abs(Gt(T[(C+1)%a]-T[(C-1+a)%a]))/Math.hypot(w[(C+1)%a]-w[(C-1+a)%a],b[(C+1)%a]-b[(C-1+a)%a])),1,2).map((D)=>Math.min(86,Math.sqrt(14.065/Math.max(0.0001,D-0.001261))));for(let D=2*a;D--;){let C=D%a,N=(D+1)%a;M[C]=Math.min(M[C],Math.sqrt(M[N]**2+2*d*(11.61+0.0011*M[N]**2)))}let R=[];for(let D=0;D<a;D++)if(Math.abs(f[D])>0.0075&&Math.abs(f[(D-1+a)%a])<=0.0075){let C=D,N=D;while(Math.abs(f[C%a])>0.0075&&C<D+a){if(Math.abs(f[C%a])>Math.abs(f[N%a]))N=C;C++}if((C-D)*d>14)R.push({from:D*d,to:C%a*d,apex:N%a*d,dir:f[N%a]>0?1:-1,radius:1/Math.abs(f[N%a])})}let{points:B,...L}=e;return{...L,n:a,step:d,length:h,x:o,y:c,z:l,h:u,k:f,bank:x,left:m,right:p,line:S,speed:M,corners:R}}var Ga=[{id:"nebeltal",name:"Nebeltal",theme:"morgen",text:"Schnelle Bögen durch den Wald im Morgenlicht",half:6,points:[[0,-260,0],[0,-120,0],[0,40,1],[-6,190,3],[-60,290,6],[-170,310,10],[-250,240,14],[-262,130,16],[-330,50,17],[-440,60,15],[-520,0,12],[-515,-110,9],[-430,-160,8],[-330,-130,9],[-245,-165,9],[-225,-260,6],[-265,-350,4],[-240,-440,2],[-140,-470,1],[-40,-430,0],[0,-345,0]]},{id:"steinheide",name:"Steinheide",theme:"nachmittag",text:"Lange Gerade, harte Bremszonen, Kiefern",half:6.5,points:[[0,-340,0],[0,-170,0],[0,0,0],[0,170,1],[-8,330,2],[-60,400,2],[-120,355,3],[-128,270,4],[-180,205,6],[-270,215,8],[-330,290,8],[-420,300,7],[-470,220,5],[-430,120,3],[-330,70,2],[-215,60,1],[-150,0,0],[-170,-90,1],[-270,-120,3],[-370,-150,5],[-400,-250,5],[-340,-330,4],[-240,-320,3],[-165,-375,2],[-90,-450,1],[-18,-430,0]]},{id:"kap-brise",name:"Kap Brise",theme:"kueste",text:"Fließende Straße entlang der Küste",half:6,points:[[0,-300,0],[0,-150,0],[0,0,1],[16,140,3],[80,230,6],[90,340,9],[20,420,12],[-90,420,14],[-150,340,14],[-140,235,12],[-200,150,10],[-310,150,9],[-390,80,8],[-380,-30,7],[-290,-80,6],[-190,-50,5],[-105,-100,4],[-110,-200,4],[-200,-250,4],[-300,-290,3],[-310,-400,2],[-220,-470,1],[-100,-480,0],[-20,-420,0]]}],Tc=Ga,Mc=new Map;function $n(e){let t=Ga.find((i)=>i.id===e)??Ga[0],n=Mc.get(t.id);if(!n)Mc.set(t.id,n=Sd(t));return n}var Dt=(e,t,n)=>{let i=(n/t.step%t.n+t.n)%t.n,s=Math.floor(i)%t.n;return $t(e[s],e[(s+1)%t.n],i-Math.floor(i))},Ac=(e,t)=>{let n=(t/e.step%e.n+e.n)%e.n,i=Math.floor(n)%e.n;return e.h[i]+Gt(e.h[(i+1)%e.n]-e.h[i])*(n-Math.floor(n))};function yt(e,t,n){let i=Ac(e,t);return{x:Dt(e.x,e,t)-Math.cos(i)*n,z:Dt(e.z,e,t)+Math.sin(i)*n,y:Dt(e.y,e,t)+n*Dt(e.bank,e,t),h:i}}function Wa(e,t,n,i,s){let r=e.n,a=(x)=>(e.x[x]-t)**2+(e.z[x]-n)**2,o=i;if(o<0){o=0;for(let x=1;x<r;x++)if(a(x)<a(o))o=x}else for(let x=0;x<12;x++){let y=(o+1)%r,p=(o-1+r)%r,m=a(o);if(a(y)<m)o=y;else if(a(p)<m)o=p;else break}let l=Math.cos(e.h[o]),c=Math.sin(e.h[o]),h=t-e.x[o],d=n-e.z[o],u=-h*l+d*c,f=(h*c+d*l)/Ue(1+e.k[o]*u,0.3,2);s.i=o,s.s=o*e.step+Ue(f,-e.step,e.step),s.d=u+0.5*e.k[o]*f*f}var dn=0.016666666666666666,wd=4.6,Rc=2.05,Ed=83,Cc=330,Td=Cc/Ed**3,Ad=2.8,qa=(e,t,n)=>{let i={x:0,z:0,h:0,u:0,v:0,r:0,st:0,i:0,s:0,d:0,help:0,in:{steer:0,gas:0,brake:0},slip:0,off:!1,draft:0,hit:0};return Ic(e,i,t,n),i};function Ic(e,t,n,i){let s=(Math.round(n/e.step)%e.n+e.n)%e.n,r=n-Math.round(n/e.step)*e.step;t.h=e.h[s],t.x=e.x[s]+Math.sin(t.h)*r-Math.cos(t.h)*i,t.z=e.z[s]+Math.cos(t.h)*r+Math.sin(t.h)*i,t.u=t.v=t.r=t.st=0,Wa(e,t.x,t.z,s,t)}var Pc=(e)=>Sc+wc*e*e;function Rd(e,t,n){let i=t.in,s=Math.abs(t.u),r=Ue(i.steer,-1,1),a=(Math.abs(r)<Math.abs(t.st)||r*t.st<0?5.5:3.6)*dn;t.st+=Ue(r-t.st,-a,a),t.off=Math.abs(t.d)>e.half+yn;let o=t.off?0.5:1,l=Pc(t.u)*o,c=-Td*t.u*s*(1-0.42*t.draft)-0.12*Math.sign(t.u),h=e.n,d=(e.y[(t.i+1)%h]-e.y[(t.i-1+h)%h])/(2*e.step);c-=9.8*d*Math.cos(Gt(t.h-e.h[t.i]));let u=n?1:Ue(i.brake,0,1),f=n?0:Ue(i.gas,0,1)*(1-u);if(c+=f*Math.min(9.6*o,Cc*(1+t.help)/Math.max(6,s)),t.off)c-=Math.sign(t.u)*Math.min(s*2,2.6+s*0.1);let x=u*0.42,y=u*(Ec+0.0011*t.u*t.u)*o;if(y>0){if(t.u>0.4)c-=y;else if(!n&&t.u>-9&&u>0.5)c-=4.5;else if(n)t.u*=0.8}let p=0.42/(1+(s/17)**1.55)+0.012,m=-t.st*p*t.u/Ad,S=l*1.07/Math.max(4,s),A=Ue(m,-S,S);t.r+=(A-t.r)*Math.min(1,dn*(t.off?5:9.5));let w=Ue(-t.v*11,-1,1)*Math.min(Math.abs(t.v*11),l*(1-x*0.5));t.slip=Ue((Math.abs(t.u*t.r)+Math.abs(t.v)*2.2)/Math.max(1,l)-0.8,0,1)*(s>4?1:0)+(u>0.85&&s>12?0.18:0),c-=Math.sign(t.u)*Math.abs(t.v)*0.55;let b=t.u+(c+t.v*t.r*0.5)*dn;t.v+=(w-t.u*t.r)*dn,t.v=Ue(t.v,-14,14),t.u=t.u>0.4&&b<0?0:b,t.h=Gt(t.h+t.r*dn);let T=Math.sin(t.h),g=Math.cos(t.h);t.x+=(T*t.u+g*t.v)*dn,t.z+=(g*t.u-T*t.v)*dn}function Cd(e,t){Wa(e,t.x,t.z,t.i,t);let n=e.h[t.i]+e.k[t.i]*(t.s-t.i*e.step),i=Gt(t.h-n),s=Math.abs(Math.sin(i))*(wd/2)+Math.abs(Math.cos(i))*(Rc/2),r=t.d>0?e.right[t.i]-s:e.left[t.i]-s,a=Math.abs(t.d)-r;if(a<=0)return;let o=Math.sign(t.d),l=-Math.cos(n)*o,c=Math.sin(n)*o;t.x-=l*a,t.z-=c*a,t.d-=o*a;let h=Math.sin(t.h),d=Math.cos(t.h),u=h*t.u+d*t.v,f=d*t.u-h*t.v,x=u*l+f*c;if(x>0){u-=l*x*1.25,f-=c*x*1.25;let y=1-Ue(x*0.022,0.0015,0.45);u*=y,f*=y,t.u=h*u+d*f,t.v=d*u-h*f,t.hit=Math.max(t.hit,x);let p=Math.abs(i)<Math.PI/2?-i:Gt(Math.PI-i);t.r+=Ue(p*5,-2.5,2.5)*Math.min(1,0.25+x*0.08)}}function Id(e,t){if((e.x-t.x)**2+(e.z-t.z)**2>30)return;let n=Rc/2+0.03,i=[-1.42,0,1.42],s=0,r=0,a=0,o=0,l=0;for(let x of i)for(let y of i){let p=t.x+Math.sin(t.h)*y-e.x-Math.sin(e.h)*x,m=t.z+Math.cos(t.h)*y-e.z-Math.cos(e.h)*x,S=Math.hypot(p,m)||0.01;if(2*n-S>s)s=2*n-S,r=p/S,a=m/S,o=x,l=y}if(s<=0)return;e.x-=r*s*0.5,e.z-=a*s*0.5,t.x+=r*s*0.5,t.z+=a*s*0.5;let c=(x)=>[Math.sin(x.h)*x.u+Math.cos(x.h)*x.v,Math.cos(x.h)*x.u-Math.sin(x.h)*x.v],h=c(e),d=c(t),u=(h[0]-d[0])*r+(h[1]-d[1])*a;if(u<=0)return;let f=u*0.6;for(let[x,y,p,m]of[[e,h,-1,o],[t,d,1,l]]){let S=y[0]+r*f*p,A=y[1]+a*f*p,w=Math.sin(x.h),b=Math.cos(x.h);x.u=w*S+b*A,x.v=b*S-w*A,x.r+=Ue((r*b-a*w)*p*m*f*0.09,-0.5,0.5),x.hit=Math.max(x.hit,u)}}function Er(e,t,n){for(let i of t)if(i.draft=0,i.hit=0,i.u>30){for(let s of t)if(s!==i){let r=s.x-i.x,a=s.z-i.z,o=Math.sin(i.h),l=Math.cos(i.h),c=r*o+a*l,h=Math.abs(r*l-a*o);if(c>4&&c<42&&h<1.2+c*0.03)i.draft=Math.max(i.draft,1-c/46)}}for(let i of t)Rd(e,i,n);for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++)Id(t[i],t[s]);for(let i of t)Cd(e,i)}var Va=[0,17,28,40,53,67,90];function Tr(e,t){let n=Math.abs(e),i=Ue(t||1,1,6);while(i<6&&n>Va[i]*0.97)i++;while(i>1&&n<Va[i-1]*0.8)i--;return{g:i,rpm:Ue(0.16+0.84*(n/Va[i]),0.16,1)}}function Pd(e,t,n){let i=Ue(7+Math.abs(t.u)*0.42,9,38),s=yt(e,t.s+i,n),r=s.x-t.x,a=s.z-t.z,o=Gt(Math.atan2(r,a)-t.h-Math.atan2(t.v,Math.max(3,t.u))*0.3),l=Math.hypot(r,a),c=2*Math.sin(o)/Math.max(3,l),h=Math.abs(t.u),d=0.42/(1+(h/17)**1.55)+0.012;return Ue(-c*2.8/d,-1,1)}var Ld=(e,t)=>Dt(e.speed,e,t.s+2+t.u*0.06);function Lc(e,t,n,i){if(t.u<=6||Math.abs(Gt(t.h-e.h[t.i]))>1.2)return n;let s=i==="viel",r=e.half-1.2,a=s?Dt(e.line,e,t.s+t.u*0.4)*0.8:Ue(t.d,-r,r),o=Pd(e,t,Ue(a+n.steer*(s?3.4:0),-r,r)),l=s?Ue(o*0.8+n.steer*0.55,-1,1):Ue(n.steer+o*(1-Math.abs(n.steer)*0.8),-1,1),c=t.u-Ld(e,t)*(s?0.93:1);return c>0?{steer:l,gas:0,brake:Math.max(n.brake,Ue(c*0.3,0,s?1:0.85))}:{...n,steer:l}}var si=7;var Dc={get:()=>{try{return localStorage.getItem("af-ton")}catch{return null}},set:(e)=>{try{localStorage.setItem("af-ton",e)}catch{}}};class Xa{on=Dc.get()!=="aus";ctx=null;main;me;other;noise;wind;tyre;dirt;rpm=0.2;unlock(){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();t.connect(e.destination),this.main=e.createGain(),this.main.gain.value=0,this.main.connect(t),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;let i=(s,r,a)=>{let o=e.createBufferSource(),l=e.createBiquadFilter(),c=e.createGain();return o.buffer=this.noise,o.loop=!0,l.type=s,l.frequency.value=r,l.Q.value=a,c.gain.value=0,o.connect(l).connect(c).connect(this.main),o.start(),{f:l,g:c}};this.wind=i("bandpass",700,0.6),this.tyre=i("bandpass",1150,5),this.dirt=i("lowpass",260,0.8),this.me=this.voice(),this.other=this.voice()}if(this.ctx.state!=="running")this.ctx.resume()}voice(){let e=this.ctx,t=e.createGain(),n=e.createWaveShaper(),i=e.createBiquadFilter(),s=e.createGain(),r="createStereoPanner"in e?e.createStereoPanner():null,a=new Float32Array([0,0.7,1,0.55,0.62,0.3,0.34,0.16,0.2,0.1,0.1,0.05,0.07]),o=e.createPeriodicWave(a,new Float32Array(a.length)),l=(f,x)=>{let y=e.createOscillator(),p=e.createGain();return x?y.setPeriodicWave(o):y.type="sawtooth",p.gain.value=f,y.connect(p).connect(t),y.start(),y},c=l(0.5,!0),h=l(0.34,!1),d=l(0.16,!1),u=new Float32Array(257);for(let f=0;f<257;f++){let x=f/128-1;u[f]=Math.tanh(x*2.6+0.25)-0.24}if(n.curve=u,i.type="lowpass",i.Q.value=0.9,s.gain.value=0,t.connect(n).connect(i).connect(s),r)s.connect(r).connect(this.main);else s.connect(this.main);return{a:c,b:h,c:d,low:i,out:s,pan:r}}set(e){if(this.on=e,Dc.set(e?"an":"aus"),!e)this.quiet()}quiet(){if(this.ctx)this.main.gain.setTargetAtTime(0,this.ctx.currentTime,0.08)}rev(e,t,n,i,s=1){let r=this.ctx.currentTime,a=(1100+t*6900)/60*3*s,o=(l,c,h=0.03)=>l.setTargetAtTime(c,r,h);o(e.a.frequency,a/2),o(e.b.frequency,a),o(e.c.frequency,a*1.503),o(e.low.frequency,260+t*1500+n*2300),o(e.out.gain,i*(0.35+0.4*n+0.25*t),0.04)}update(e){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let t=this.ctx.currentTime;this.main.gain.setTargetAtTime(0.75,t,0.1),this.rpm+=(e.rpm-this.rpm)*0.35,this.rev(this.me,this.rpm,e.load,0.2);let n=e.near;if(this.rev(this.other,n?.rpm??0.3,0.8,n?0.16/(1+(n.dist/9)**2):0,0.94*(1+(n?.closing??0)/340)),n&&this.other.pan)this.other.pan.pan.setTargetAtTime(n.pan,t,0.05);let i=e.speed/80;this.wind.g.gain.setTargetAtTime(i*i*0.22,t,0.1),this.wind.f.frequency.setTargetAtTime(400+i*900,t,0.1),this.tyre.g.gain.setTargetAtTime(e.off?0:Math.max(0,e.slip-0.15)*0.42,t,0.05),this.tyre.f.frequency.setTargetAtTime(950+e.slip*420,t,0.05),this.dirt.g.gain.setTargetAtTime(e.off?Math.min(0.7,e.speed/30):0,t,0.05)}beep(e,t,n=0.16){this.hitTone("square",e,e,t,n)}bump(e){if(this.hitTone("triangle",130,38,0.22,Math.min(0.7,0.12+e*0.05)),!this.ctx||!this.on)return;let t=this.ctx,n=t.createBufferSource(),i=t.createGain(),s=t.createBiquadFilter();n.buffer=this.noise,s.type="bandpass",s.frequency.value=1800,i.gain.setValueAtTime(Math.min(0.5,e*0.05),t.currentTime),i.gain.exponentialRampToValueAtTime(0.001,t.currentTime+0.3),n.connect(s).connect(i).connect(this.main),n.start(t.currentTime,Math.random()),n.stop(t.currentTime+0.3)}hitTone(e,t,n,i,s){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let r=this.ctx,a=r.createOscillator(),o=r.createGain(),l=r.currentTime;this.main.gain.setTargetAtTime(0.75,l,0.02),a.type=e,a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(n,l+i),o.gain.setValueAtTime(s,l),o.gain.exponentialRampToValueAtTime(0.001,l+i),a.connect(o).connect(this.main),a.start(l),a.stop(l+i)}}var lh="188";var ch=0,_o=1,hh=2;var js=1,uh=2,Rs=3,Cs=0,en=1,kt=2,qi=0,Qs=1,er=2,yo=3,bo=4,ta=5;var Is=100,dh=101,fh=102,ph=103,mh=104,tr=200,gh=201,xh=202,vh=203,na=204,ia=205,_h=206,yh=207,bh=208,Mh=209,Sh=210,wh=211,Eh=212,Th=213,Ah=214,Rh=0,Ch=1,Ih=2,Mo=3,Ph=4,Lh=5,Dh=6,Nh=7,Uh=0,Fh=1,Oh=2,Cn=0,So=1,wo=2,Eo=3,To=4,nr=5,Ao=6,Ro=7;var Xi=301,Ri=302,ir=303,sr=304,rr=1000,sa=1001,Bh=1002,Sn=1003,ra=1004;var Co=1005;var In=1006,kh=1007;var Kn=1008;var kn=1009,zh=1010,Hh=1011,ar=1012,Io=1013,Ci=1014,Pn=1015,fn=1016,Po=1017,Lo=1018,fi=1020,Gh=35902,Wh=35899,Vh=1021,qh=1022,pi=1023,$i=1026,zn=1027,Xh=1028,Do=1029,Yi=1030,No=1031;var Uo=1033,aa=33776,oa=33777,la=33778,ca=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,zo=36196,Ho=37492,Go=37496,Wo=37488,Vo=37489,ha=37490,qo=37491,Xo=37808,$o=37809,Yo=37810,Zo=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,ua=36285,ul=36286;var dl=0,$h=1,Zi="",Ii="srgb",fl="srgb-linear",pl="linear",bt="srgb";var ml=7681;var gl=517;var Yh=512,Zh=513,Jh=514,xl=515,Kh=516,jh=517,vl=518,_l=519;var yl="300 es",bl=2000;function Dd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Nd.Float16Array=Float16Array;function Ud(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ks(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qh(){let e=Ks("canvas");return e.style.display="block",e}var Nc={},As=null;function Ml(...e){let t="THREE."+e.shift();if(As)As("log",t,...e);else console.log(t,...e)}function eu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function We(...e){e=eu(e);let t="THREE."+e.shift();if(As)As("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ze(...e){e=eu(e);let t="THREE."+e.shift();if(As)As("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Rn(...e){let t=e.join(" ");if(t in Nc)return;Nc[t]=!0,We(...e)}function tu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var nu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class mi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,ea=180/Math.PI;function or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function tt(e,t,n){return Math.max(t,Math.min(n,e))}function Fd(e,t){return(e%t+t)%t}function Ya(e,t,n){return(1-n)*e+n*t}function da(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Sl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Sl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Bd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Sl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ke{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],x=s[r+3];if(h!==x||o!==d||l!==u||c!==f){let y=o*d+l*u+c*f+h*x;if(y<0)d=-d,u=-u,f=-f,x=-x,y=-y;let p=1-a;if(y<0.9995){let m=Math.acos(y),S=Math.sin(m);p=Math.sin(p*m)/S,a=Math.sin(a*m)/S,o=o*p+d*a,l=l*p+u*a,c=c*p+f*a,h=h*p+x*a}else{o=o*p+d*a,l=l*p+u*a,c=c*p+f*a,h=h*p+x*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-a*u,e[t+2]=l*f+c*u+a*d-o*h,e[t+3]=c*f-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Za=new H,Uc=new gi;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],x=i[0],y=i[3],p=i[6],m=i[1],S=i[4],A=i[7],w=i[2],b=i[5],T=i[8];return s[0]=r*x+a*m+o*w,s[3]=r*y+a*S+o*b,s[6]=r*p+a*A+o*T,s[1]=l*x+c*m+h*w,s[4]=l*y+c*S+h*b,s[7]=l*p+c*A+h*T,s[2]=d*x+u*m+f*w,s[5]=d*y+u*S+f*b,s[8]=d*p+u*A+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ja=new Ye,Fc=new Ye().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Oc=new Ye().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var it=kd();function ui(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ts(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var fs;class wl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(fs===void 0)fs=Ks("canvas");fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ui(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ui(t[n]/255)*255);else t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var zd=0;class lr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ka(i[r].image));else s.push(Ka(i[r]))}else s=Ka(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ka(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return wl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return We("Texture: Unable to serialize Texture."),{}}var Hd=0,ja=new H;class Yt extends mi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Yt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=or(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=300;Yt.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],f=o[9],x=o[2],y=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-x)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+x)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(u+1)/2,w=(p+1)/2,b=(c+d)/4,T=(h+x)/4,g=(f+y)/4;if(S>A&&S>w)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=b/n,s=T/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=b/i,s=g/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=T/s,i=g/s;return this.set(n,i,s,t),this}let m=Math.sqrt((y-f)*(y-f)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(y-f)/m,this.y=(h-x)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class El extends mi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Yt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends El{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class fa extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tl extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,x,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=f,p[11]=x,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),r=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,f=a*c,x=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+f*l,t[5]=d-x*l,t[9]=-a*o,t[2]=x-d*l,t[6]=f+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,f=l*c,x=l*h;t[0]=d+x*a,t[4]=f*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-f,t[6]=x+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,f=l*c,x=l*h;t[0]=d-x*a,t[4]=-r*h,t[8]=f+u*a,t[1]=u+f*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,f=a*c,x=a*h;t[0]=o*c,t[4]=f*l-u,t[8]=d*l+x,t[1]=o*h,t[5]=x*l+d,t[9]=u*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=x-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*o,u=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+x,t[5]=r*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=a*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Wd)}lookAt(e,t,n){let i=this.elements;if(bn.subVectors(e,t),bn.lengthSq()===0)bn.z=1;if(bn.normalize(),wi.crossVectors(n,bn),wi.lengthSq()===0){if(Math.abs(n.z)===1)bn.x+=0.0001;else bn.z+=0.0001;bn.normalize(),wi.crossVectors(n,bn)}return wi.normalize(),Ar.crossVectors(bn,wi),i[0]=wi.x,i[4]=Ar.x,i[8]=bn.x,i[1]=wi.y,i[5]=Ar.y,i[9]=bn.y,i[2]=wi.z,i[6]=Ar.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],x=n[6],y=n[10],p=n[14],m=n[3],S=n[7],A=n[11],w=n[15],b=i[0],T=i[4],g=i[8],M=i[12],R=i[1],B=i[5],L=i[9],D=i[13],C=i[2],N=i[6],X=i[10],J=i[14],F=i[3],ee=i[7],Z=i[11],Q=i[15];return s[0]=r*b+a*R+o*C+l*F,s[4]=r*T+a*B+o*N+l*ee,s[8]=r*g+a*L+o*X+l*Z,s[12]=r*M+a*D+o*J+l*Q,s[1]=c*b+h*R+d*C+u*F,s[5]=c*T+h*B+d*N+u*ee,s[9]=c*g+h*L+d*X+u*Z,s[13]=c*M+h*D+d*J+u*Q,s[2]=f*b+x*R+y*C+p*F,s[6]=f*T+x*B+y*N+p*ee,s[10]=f*g+x*L+y*X+p*Z,s[14]=f*M+x*D+y*J+p*Q,s[3]=m*b+S*R+A*C+w*F,s[7]=m*T+S*B+A*N+w*ee,s[11]=m*g+S*L+A*X+w*Z,s[15]=m*M+S*D+A*J+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],f=e[3],x=e[7],y=e[11],p=e[15],m=o*u-l*d,S=a*u-l*h,A=a*d-o*h,w=r*u-l*c,b=r*d-o*c,T=r*h-a*c;return t*(x*m-y*S+p*A)-n*(f*m-y*w+p*b)+i*(f*S-x*w+p*T)-s*(f*A-x*b+y*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],x=e[13],y=e[14],p=e[15],m=t*a-n*r,S=t*o-i*r,A=t*l-s*r,w=n*o-i*a,b=n*l-s*a,T=i*l-s*o,g=c*x-h*f,M=c*y-d*f,R=c*p-u*f,B=h*y-d*x,L=h*p-u*x,D=d*p-u*y,C=m*D-S*L+A*B+w*R-b*M+T*g;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=(a*D-o*L+l*B)*N,e[1]=(i*L-n*D-s*B)*N,e[2]=(x*T-y*b+p*w)*N,e[3]=(d*b-h*T-u*w)*N,e[4]=(o*R-r*D-l*M)*N,e[5]=(t*D-i*R+s*M)*N,e[6]=(y*A-f*T-p*S)*N,e[7]=(c*T-d*A+u*S)*N,e[8]=(r*L-a*R+l*g)*N,e[9]=(n*R-t*L-s*g)*N,e[10]=(f*b-x*A+p*m)*N,e[11]=(h*A-c*b-u*m)*N,e[12]=(a*M-r*B-o*g)*N,e[13]=(t*B-n*M+i*g)*N,e[14]=(x*S-f*w-y*m)*N,e[15]=(c*w-h*S+d*m)*N,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,f=s*h,x=r*c,y=r*h,p=a*h,m=o*l,S=o*c,A=o*h,{x:w,y:b,z:T}=n;return i[0]=(1-(x+p))*w,i[1]=(u+A)*w,i[2]=(f-S)*w,i[3]=0,i[4]=(u-A)*b,i[5]=(1-(d+p))*b,i[6]=(y+m)*b,i[7]=0,i[8]=(f+S)*T,i[9]=(y-m)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ps.set(i[0],i[1],i[2]).length(),a=ps.set(i[4],i[5],i[6]).length(),o=ps.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Un.copy(this);let l=1/r,c=1/a,h=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,x;if(o)f=s/(r-s),x=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,x;if(o)f=1/(r-s),x=r/(r-s);else if(a===2000)f=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ps=new H,Un=new ft,Gd=new H(0,0,0),Wd=new H(1,1,1),wi=new H,Ar=new H,bn=new H,Bc=new ft,kc=new gi;class di{constructor(e=0,t=0,n=0,i=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kc.setFromEuler(this),this.setFromQuaternion(kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class pa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Vd=0,zc=new H,ms=new gi,ri=new ft,Rr=new H,$s=new H,qd=new H,Xd=new gi,Hc=new H(1,0,0),Gc=new H(0,1,0),Wc=new H(0,0,1),Vc={type:"added"},$d={type:"removed"},gs={type:"childadded",child:null},Qa={type:"childremoved",child:null},eo=!0,to=!0;class xn extends mi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();let e=new H,t=new di,n=new gi,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ye}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=eo,this.matrixWorldAutoUpdate=to,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Rr.copy(e);else Rr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ri.lookAt($s,Rr,this.up);else ri.lookAt(Rr,$s,this.up);if(this.quaternion.setFromRotationMatrix(ri),i)ri.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ri),this.quaternion.premultiply(ms.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ze("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),gs.child=e,this.dispatchEvent(gs),gs.child=null;else ze("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),Qa.child=e,this.dispatchEvent(Qa),Qa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld);return e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),to}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),to=e}}xn.DEFAULT_UP=new H(0,1,0);class on extends xn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Yd={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,f=0.005;if(l.inputState.pinching&&d>u+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Yd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function no(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Fd(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=no(r,s,e+0.3333333333333333),this.g=no(r,s,e),this.b=no(r,s,e-0.3333333333333333)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=iu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else We("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return it.workingToColorSpace(an.copy(this),e),Math.round(tt(an.r*255,0,255))*65536+Math.round(tt(an.g*255,0,255))*256+Math.round(tt(an.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(an.copy(this),t);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e="srgb"){it.workingToColorSpace(an.copy(this),e);let{r:t,g:n,b:i}=an;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Fn),e.getHSL(ki),Fn.s===0)Fn.h=ki.h;if(ki.s===0)ki.h=Fn.h;let n=Ya(Fn.h,ki.h,t),i=Ya(Fn.s,ki.s,t),s=Ya(Fn.l,ki.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new je;je.NAMES=iu;class Pi extends xn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var On=new H,ai=new H,io=new H,oi=new H,xs=new H,vs=new H,qc=new H,so=new H,ro=new H,ao=new H,oo=new xt,lo=new xt,co=new xt;class hi{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){On.subVectors(i,t),ai.subVectors(n,t),io.subVectors(e,t);let r=On.dot(On),a=On.dot(ai),o=On.dot(io),l=ai.dot(ai),c=ai.dot(io),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,f=(r*c-a*o)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,oi)===null)return!1;return oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,oi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,oi.x),o.addScaledVector(r,oi.y),o.addScaledVector(a,oi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,n),co.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(oo,s.x),r.addScaledVector(lo,s.y),r.addScaledVector(co,s.z),r}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),ai.subVectors(e,t),On.cross(ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;xs.subVectors(i,n),vs.subVectors(s,n),so.subVectors(e,n);let o=xs.dot(so),l=vs.dot(so);if(o<=0&&l<=0)return t.copy(n);ro.subVectors(e,i);let c=xs.dot(ro),h=vs.dot(ro);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(xs,r);ao.subVectors(e,s);let u=xs.dot(ao),f=vs.dot(ao);if(f>=0&&u<=f)return t.copy(s);let x=u*l-o*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(vs,a);let y=c*f-u*h;if(y<=0&&h-c>=0&&u-f>=0)return qc.subVectors(s,i),a=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector(qc,a);let p=1/(y+x+d);return r=x*p,a=d*p,t.copy(n).addScaledVector(xs,r).addScaledVector(vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Bn);else Bn.fromBufferAttribute(s,r);Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Cr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Cr.copy(n.boundingBox)}Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ys),Ir.subVectors(this.max,Ys),_s.subVectors(e.a,Ys),ys.subVectors(e.b,Ys),bs.subVectors(e.c,Ys),!ho(Zd,_s,ys,bs,Ir))return!1;Ei.subVectors(ys,_s),Ti.subVectors(bs,ys),zi.subVectors(_s,bs);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-zi.z,zi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,zi.z,0,-zi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-zi.y,zi.x,0];if(!ho(t,_s,ys,bs,Ir))return!1;return Pr.crossVectors(Ei,Ti),t=[Pr.x,Pr.y,Pr.z],ho(t,_s,ys,bs,Ir)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Bn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var li=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,Cr=new xi,_s=new H,ys=new H,bs=new H,Ei=new H,Ti=new H,zi=new H,Ys=new H,Ir=new H,Pr=new H,Hi=new H,Zd=[1,0,0,0,1,0,0,0,1];function ho(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Hi.fromArray(e,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=n.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new H,Lr=new ke,Jd=0;class wt extends mi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}}class hr extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ur extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Kd=new xi,Zs=new H,uo=new H;class Li{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Kd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(uo)),this.expandByPoint(Zs.copy(e.center).sub(uo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var jd=0,An=new ft,fo=new xn,Ms=new H,Mn=new xi,Js=new xi,Yn=new H,Dr=new H,Nr=new H;class Nt extends mi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Dd(e))?ur:hr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new xi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Mn.setFromBufferAttribute(s),this.morphTargetsRelative)Dr.addVectors(this.boundingBox.min,Mn.min),Nr.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Nr);else this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Li;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Js.setFromBufferAttribute(a),this.morphTargetsRelative)Dr.addVectors(Mn.min,Js.min),Nr.addVectors(Mn.max,Js.max),Mn.expandByPoint(Dr),Mn.expandByPoint(Nr);else Mn.expandByPoint(Js.min),Mn.expandByPoint(Js.max)}Mn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Yn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Yn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Yn.fromBufferAttribute(a,l),o)Ms.fromBufferAttribute(e,l),Yn.add(Ms);i=Math.max(i,n.distanceToSquared(Yn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new H,o[M]=new H;let c=new H,h=new H,d=new H,u=new ke,f=new ke,x=new ke,y=new H,p=new H;function m(M,R,B){l[M]=l[R]=l[B]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,B),u.fromBufferAttribute(s,M),f.fromBufferAttribute(s,R),x.fromBufferAttribute(s,B),h.sub(c),d.sub(c),f.sub(u),x.sub(u);let L=1/(f.x*x.y-x.x*f.y);if(!isFinite(L))return;y.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(L),a[M].add(y),a[R].add(y),a[B].add(y),o[M].add(p),o[R].add(p),o[B].add(p)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let M=0,R=S.length;M<R;++M){let B=S[M],{start:L,count:D}=B;for(let C=L,N=Math.min(e.count,L+D);C<N;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let A=new H,w=new H,b=new H,T=new H;function g(M){b.fromBufferAttribute(i,M),T.copy(b);let R=a[M];if(A.copy(R),A.sub(b.multiplyScalar(b.dot(R))).normalize(),A.lengthSq()===0){if(Math.abs(T.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(T,A).normalize()}w.crossVectors(T,R);let L=w.dot(o[M])<0?-1:1;r.setXYZW(M,A.x,A.y,A.z,L)}for(let M=0,R=n.count;M<R;++M)if(l[M])g(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),x=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,f=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let p=0;p<c;p++)d[f++]=l[u++]}return new wt(d,c,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Nt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var po=new H,Qd=new H,ef=new Ye;class Jn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=po.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(po),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ef.getNormalMatrix(e),i=this.coplanarPoint(po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var tf=0;class Di extends mi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=or(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new je().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Jn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ke().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ci=new H,mo=new H,Ur=new H,Fr=new H;class ma{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){mo.copy(e).add(t).multiplyScalar(0.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(mo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ur),a=Fr.dot(this.direction),o=-Fr.dot(Ur),l=Fr.lengthSq(),c=Math.abs(1-r*r),h,d,u,f;if(c>0)if(h=r*o-a,d=r*a-o,f=s*c,h>=0)if(d>=-f)if(d<=f){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-f)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=f)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(mo).addScaledVector(Ur,d);return u}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,x=t.y-r.y,y=t.z-r.z,p=n.x-r.x,m=n.y-r.y,S=n.z-r.z,A=Math.abs(o),w=Math.abs(l),b=Math.abs(c),T,g,M,R,B,L,D,C,N,X,J,F;if(A>=w&&A>=b)if(M=o,L=h,N=f,F=p,o>=0)T=l,g=c,R=d,B=u,D=x,C=y,X=m,J=S;else T=c,g=l,R=u,B=d,D=y,C=x,X=S,J=m;else if(w>=b)if(M=l,L=d,N=x,F=m,l>=0)T=c,g=o,R=u,B=h,D=y,C=f,X=S,J=p;else T=o,g=c,R=h,B=u,D=f,C=y,X=p,J=S;else if(M=c,L=u,N=y,F=S,c>=0)T=o,g=l,R=h,B=d,D=f,C=x,X=p,J=m;else T=l,g=o,R=d,B=h,D=x,C=f,X=m,J=p;if(M===0)return null;let ee=T/M,Z=g/M,Q=1/M,be=R-ee*L,he=B-Z*L,ie=D-ee*N,oe=C-Z*N,V=X-ee*F,xe=J-Z*F,ue=V*oe-xe*ie,fe=be*xe-he*V,Ze=ie*he-oe*be;if(i){if(ue<0||fe<0||Ze<0)return null}else if((ue<0||fe<0||Ze<0)&&(ue>0||fe>0||Ze>0))return null;let qe=ue+fe+Ze;if(qe===0)return null;let Be=Q*(ue*L+fe*N+Ze*F);if(qe>0?Be<0:Be>0)return null;return this.at(Be/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dr extends Di{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Xc=new ft,Gi=new ma,Or=new Li,$c=new H,Br=new H,kr=new H,zr=new H,Yc=new H,Zc=new H,Jc=new H,Hr=new ke,Gr=new ke,Wr=new ke,go=new xt,Vr=new xt,Kc=new H,qr=new H;class Ct extends xn{constructor(e=new Nt,t=new dr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(go.fromBufferAttribute(r[l],t),a)Vr.addScaledVector(go,h);else Vr.addScaledVector(go.sub(n),h)}n.add(Vr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Or.copy(n.boundingSphere),Or.applyMatrix4(s),Gi.copy(e.ray).recast(e.near),Or.containsPoint(Gi.origin)===!1){if(Gi.intersectSphere(Or,$c)===null)return;if(Gi.origin.distanceToSquared($c)>(e.far-e.near)**2)return}if(Xc.copy(s).invert(),Gi.copy(e.ray).applyMatrix4(Xc),n.boundingBox!==null){if(Gi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Gi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let y=d[f],p=r[y.materialIndex],m=Math.max(y.start,u.start),S=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let A=m,w=S;A<w;A+=3){let b=a.getX(A),T=a.getX(A+1),g=a.getX(A+2);if(i=Xr(this,p,e,n,l,c,h,b,T,g),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let y=f,p=x;y<p;y+=3){let m=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);if(i=Xr(this,r,e,n,l,c,h,m,S,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let y=d[f],p=r[y.materialIndex],m=Math.max(y.start,u.start),S=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let A=m,w=S;A<w;A+=3){let b=A,T=A+1,g=A+2;if(i=Xr(this,p,e,n,l,c,h,b,T,g),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let y=f,p=x;y<p;y+=3){let m=y,S=y+1,A=y+2;if(i=Xr(this,r,e,n,l,c,h,m,S,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function nf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;qr.copy(o),qr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(qr);if(c<n.near||c>n.far)return null;return{distance:c,point:qr.clone(),object:e}}function Xr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Br),e.getVertexAttribute("position",l,kr),e.getVertexAttribute("position",c,zr);let h=nf(e,t,n,i,Br,kr,zr,Kc);if(h){let d=new H;if(hi.getBarycoord(Kc,Br,kr,zr,d),s)e.getVertexAttribute("uv",o,Hr),e.getVertexAttribute("uv",l,Gr),e.getVertexAttribute("uv",c,Wr),h.uv=new ke().addScaledVector(Hr,d.x).addScaledVector(Gr,d.y).addScaledVector(Wr,d.z);if(r)e.getVertexAttribute("uv1",o,Hr),e.getVertexAttribute("uv1",l,Gr),e.getVertexAttribute("uv1",c,Wr),h.uv1=new ke().addScaledVector(Hr,d.x).addScaledVector(Gr,d.y).addScaledVector(Wr,d.z);if(a){if(e.getVertexAttribute("normal",o,Yc),e.getVertexAttribute("normal",l,Zc),e.getVertexAttribute("normal",c,Jc),h.normal=new H().addScaledVector(Yc,d.x).addScaledVector(Zc,d.y).addScaledVector(Jc,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new H,materialIndex:0};hi.getNormal(Br,kr,zr,u.normal),h.face=u,h.barycoord=d}return h}class fr extends Yt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps extends wt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Wi=new Li,sf=new ke(0.5,0.5),$r=new H;class Vi{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,s=new Jn,r=new Jn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],x=s[9],y=s[10],p=s[11],m=s[12],S=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,p-f,w-m).normalize(),i[1].setComponents(l+r,u+c,p+f,w+m).normalize(),i[2].setComponents(l+a,u+h,p+x,w+S).normalize(),i[3].setComponents(l-a,u-h,p-x,w-S).normalize(),n)i[4].setComponents(o,d,y,A).normalize(),i[5].setComponents(l-o,u-d,p-y,w-A).normalize();else if(i[4].setComponents(l-o,u-d,p-y,w-A).normalize(),t===2000)i[5].setComponents(l+o,u+d,p+y,w+A).normalize();else if(t===2001)i[5].setComponents(o,d,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=sf.distanceTo(e.center);return Wi.radius=0.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($r.x=i.normal.x>0?e.max.x:e.min.x,$r.y=i.normal.y>0?e.max.y:e.min.y,$r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var jc=new ft;class ga{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(jc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Vi;n[i].setFromProjectionMatrix(jc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Vi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ga().copy(this)}}class Al extends Di{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Qc=new ft,vo=new ma,Yr=new Li,Zr=new H;class xa extends xn{constructor(e=new Nt,t=new Al){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=s,e.ray.intersectsSphere(Yr)===!1)return;Qc.copy(i).invert(),vo.copy(e.ray).applyMatrix4(Qc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let f=d,x=u;f<x;f++){let y=l.getX(f);Zr.fromBufferAttribute(h,y),eh(Zr,y,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,x=u;f<x;f++)Zr.fromBufferAttribute(h,f),eh(Zr,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function eh(e,t,n,i,s,r,a){let o=vo.distanceSqToPoint(e);if(o<n){let l=new H;vo.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class va extends Yt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vi extends Yt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class jn extends Yt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _a extends jn{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ya extends Yt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hn extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2));function f(x,y,p,m,S,A,w,b,T,g,M){let R=A/T,B=w/g,L=A/2,D=w/2,C=b/2,N=T+1,X=g+1,J=0,F=0,ee=new H;for(let Z=0;Z<X;Z++){let Q=Z*B-D;for(let be=0;be<N;be++){let he=be*R-L;ee[x]=he*m,ee[y]=Q*S,ee[p]=C,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[y]=0,ee[p]=b>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(be/T),h.push(1-Z/g),J+=1}}for(let Z=0;Z<g;Z++)for(let Q=0;Q<T;Q++){let be=d+Q+N*Z,he=d+Q+N*(Z+1),ie=d+(Q+1)+N*(Z+1),oe=d+(Q+1)+N*Z;o.push(be,he,oe),o.push(he,ie,oe),F+=6}a.addGroup(u,F,M),u+=F,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pr extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new H,c=new ke;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mr extends Nt{constructor(e=[new ke(0,-0.5),new ke(0.5,0),new ke(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new H,d=new ke,u=new H,f=new H,x=new H,y=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:y=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,u.x=p*1,u.y=-y,u.z=p*0,x.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:y=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,u.x=p*1,u.y=-y,u.z=p*0,f.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),o.push(u.x,u.y,u.z),x.copy(f)}for(let m=0;m<=t;m++){let S=n+m*c*i,A=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*A,h.y=e[b].y,h.z=e[b].x*w,r.push(h.x,h.y,h.z),d.x=m/t,d.y=b/(e.length-1),a.push(d.x,d.y);let T=o[3*b+0]*A,g=o[3*b+1],M=o[3*b+0]*w;l.push(T,g,M)}}for(let m=0;m<t;m++)for(let S=0;S<e.length-1;S++){let A=S+m*e.length,w=A,b=A+e.length,T=A+e.length+1,g=A+1;s.push(w,b,g),s.push(T,g,b)}this.setIndex(s),this.setAttribute("position",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ln extends Nt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],f=[],x=[],y=[];for(let p=0;p<c;p++){let m=p*d-r;for(let S=0;S<l;S++){let A=S*h-s;f.push(A,-m,0),x.push(0,0,1),y.push(S/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let S=m+l*p,A=m+l*(p+1),w=m+1+l*(p+1),b=m+1+l*p;u.push(S,A,b),u.push(A,w,b)}this.setIndex(u),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ls extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new H,d=new H,u=[],f=[],x=[],y=[];for(let p=0;p<=n;p++){let m=[],S=p/n,A=r+S*a,w=e*Math.cos(A),b=Math.sqrt(e*e-w*w),T=0;if(p===0&&r===0)T=0.5/t;else if(p===n&&o===Math.PI)T=-0.5/t;for(let g=0;g<=t;g++){let M=g/t,R=i+M*s;h.x=-b*Math.cos(R),h.y=w,h.z=b*Math.sin(R),f.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),y.push(M+T,1-S),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let S=c[p][m+1],A=c[p][m],w=c[p+1][m],b=c[p+1][m+1];if(p!==0||r>0)u.push(S,A,b);if(p!==n-1||o<Math.PI)u.push(A,w,b)}this.setIndex(u),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ji(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(th(s))if(s.isRenderTargetTexture)We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=Ji(e[n]);for(let s in i)t[s]=i[s]}return t}function th(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Rl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return it.workingColorSpace}var su={clone:Ji,merge:cn},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends Di{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(i.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Cl extends Wt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ki extends Di{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ba extends Ki{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Il extends Di{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pl extends Di{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ss(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Jr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ji{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ll extends ji{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),x=f*f,y=x*f,p=-d*y+2*d*x-d*f,m=(1+d)*y+(-1.5-2*d)*x+(-0.5+d)*f+1,S=(-1-u)*y+(1.5+u)*x+0.5*f,A=u*y-u*x;for(let w=0;w!==a;++w)s[w]=p*r[c+w]+m*r[l+w]+S*r[o+w]+A*r[h+w];return s}}class Dl extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Nl extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ul extends ji{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),x=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let x=r[l+f],y=r[o+f],p=u*d+f*2,m=h[p],S=h[p+1],A=e*d+f*2,w=c[A],b=c[A+1],T=cf(n,t,m,w,i);s[f]=ru(T,x,S,b,y)}return s}}function ru(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function lf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function cf(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=ru(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=lf(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Jr(e.settings))n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Jr(this.settings))nh(this.settings.inTangents,e),nh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Jr(this.settings))ih(this.settings.inTangents,e),ih(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ze("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ze("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ze("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Ud(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let x=t[h+f];if(x!==t[d+f]||x!==t[u+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Jr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function nh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function ih(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=2301;class Qi extends Dn{constructor(e,t,n){super(e,t,n)}}Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=2300;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class Fl extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}Fl.prototype.ValueTypeName="color";class Ol extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}Ol.prototype.ValueTypeName="number";class Bl extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)gi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Ma extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}}Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends Dn{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=2300;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class kl extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}kl.prototype.ValueTypeName="vector";class zl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var au=new zl;class Hl{constructor(e){if(this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Gl extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var xo=new ft,sh=new H,rh=new H;class Wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(sh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Kr=new H,jr=new gi,Zn=new H;class Sa extends xn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,jr,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Kr,jr,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Kr,jr,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Kr,jr,Zn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ai=new H,ah=new ke,oh=new ke;class gn extends Sa{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan($a*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ah,oh),t.subVectors(oh,ah)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ds extends Sa{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class ou extends Wl{constructor(){super(new Ds(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class wa extends Gl{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ea extends Nt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var ws=-90,Es=1;class ts extends xn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(ws,Es,e,t);i.layers=this.layers,this.add(i);let s=new gn(ws,Es,e,t);s.layers=this.layers,this.add(s);let r=new gn(ws,Es,e,t);r.layers=this.layers,this.add(r);let a=new gn(ws,Es,e,t);a.layers=this.layers,this.add(a);let o=new gn(ws,Es,e,t);o.layers=this.layers,this.add(o);let l=new gn(ws,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Vl extends gn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ql="\\[\\]\\.:\\/",hf=new RegExp("["+ql+"]","g"),Xl="[^"+ql+"]",uf="[^"+ql.replace("\\.","")+"]",df=/((?:WC+[\/:])*)/.source.replace("WC",Xl),ff=/(WCOD+)?/.source.replace("WCOD",uf),pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),gf=new RegExp("^"+df+ff+pf+mf+"$"),xf=["material","materials","bones","map"],Qr=["__proto__","constructor","prototype"];class lu{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hf,"")}static parseTrackName(e){let t=gf.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(xf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qr.includes(n)||Qr.includes(t.objectIndex)||Qr.includes(i)||Qr.includes(s)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=lu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);class cu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function $l(e,t,n,i){let s=vf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)We("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Pu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Ef(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let y=u[f],p=u[x];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++f,u[f]=p}u.length=f+1;for(let x=0,y=u.length;x<y;x++){let p=u[x];e.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ANISOTROPY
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,Sp=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform float backgroundBlurriness;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Tf,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:If,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:kf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Vf,color_fragment:qf,color_pars_fragment:Xf,color_pars_vertex:$f,color_vertex:Yf,common:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:xp,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:vp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:wp,lights_fragment_maps:Ep,lights_fragment_end:Tp,lightprobes_pars_fragment:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Pp,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:kp,morphnormal_vertex:zp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Vp,normal_pars_fragment:qp,normal_pars_vertex:Xp,normal_vertex:$p,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:vm,transmission_fragment:_m,transmission_pars_fragment:ym,uv_pars_fragment:bm,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Im,depth_vert:Pm,depth_frag:Lm,distance_vert:Dm,distance_frag:Nm,equirect_vert:Um,equirect_frag:Fm,linedashed_vert:Om,linedashed_frag:Bm,meshbasic_vert:km,meshbasic_frag:zm,meshlambert_vert:Hm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Vm,meshnormal_vert:qm,meshnormal_frag:Xm,meshphong_vert:$m,meshphong_frag:Ym,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg};class Us extends ln{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:qi});s.uniforms.tEquirect.value=t;let r=new Ct(i,s),a=t.minFilter;if(t.minFilter===Kn)t.minFilter=In;return new ts(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Kl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ts(1,10,null),this._boxMesh=new Ct(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Xi||e.mapping===Ri){if(this._cubemapMaterial===null)this._cubemapMaterial=uu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=hu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=uu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ra(e,t,n){return new Us(e,{minFilter:Kn,generateMipmaps:t,type:fn,colorSpace:fl,depthBuffer:n})}function Fs(e,t,n){return new Wt({name:e,uniforms:t,vertexShader:Qe.cube_vert,fragmentShader:n,side:en,blending:qi,depthTest:!1,depthWrite:!1})}function hu(e){return Fs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(e){return Fs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,du=256,ag=512;class Lu{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(da(6/s),16),rg),a=Math.min(2*r,du),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ra(r,!1,!1),n.texture.minFilter=In;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=og();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xi||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(da(i),du),ag);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ra(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function og(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ke(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ei={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ei.physical={uniforms:cn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Ta={r:0,b:0,g:0},lg=new ft,Du=new Ye;Du.set(-1,0,0,0,1,0,0,0,1);function cg(e,t,n,i,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function y(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let g=T.mapping;if((g===Xi||g===Ri||g===ir||g===sr)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=p(b);else T=t.get(T)}return T}function p(b){let T=b.background,g=f.get(b);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g);let M=b.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(x===null)x=new Lu(e);if(g.renderTarget=x.fromTexture(T,M,g.renderTarget),g.texture!==T){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);T.addEventListener("dispose",g.onTextureDispose),g.texture=T}g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function m(b){let T=!1,g=y(b);if(g===null)A(a,o);else if(g&&g.isColor)A(g,1),T=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(b,T){let g=y(T);if(g&&g.isCubeTexture){if(c===void 0)c=new Ct(new Hn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ji(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Du);if(c.material.toneMapped=it.getTransfer(g.colorSpace)!==bt,h!==g||d!==g.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new Ct(new Ln(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ji(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==bt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||d!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function A(b,T){b.getRGB(Ta,Rl(e)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,T,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:m,addToRenderList:S,dispose:w}}function hg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,D,C,N,X){let J=!1,F=d(L,N,C,D);if(r!==F)r=F,c(r.object);if(J=f(L,N,C,X),J)x(L,N,C,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(J||a){if(a=!1,w(L,D,C,N),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function d(L,D,C,N){let X=N.wireframe===!0,J=i[D.id];if(J===void 0)J={},i[D.id]=J;let F=L.isInstancedMesh===!0?L.id:0,ee=J[F];if(ee===void 0)ee={},J[F]=ee;let Z=ee[C.id];if(Z===void 0)Z={},ee[C.id]=Z;let Q=Z[X];if(Q===void 0)Q=u(l()),Z[X]=Q;return Q}function u(L){let D=[],C=[],N=[];for(let X=0;X<n;X++)D[X]=0,C[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,D,C,N){let X=r.attributes,J=D.attributes,F=0,ee=C.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let be=X[Z],he=J[Z];if(he===void 0){if(Z==="instanceMatrix"&&L.instanceMatrix)he=L.instanceMatrix;if(Z==="instanceColor"&&L.instanceColor)he=L.instanceColor}if(be===void 0)return!0;if(be.attribute!==he)return!0;if(he&&be.data!==he.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==N)return!0;return!1}function x(L,D,C,N){let X={},J=D.attributes,F=0,ee=C.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let be=J[Z];if(be===void 0){if(Z==="instanceMatrix"&&L.instanceMatrix)be=L.instanceMatrix;if(Z==="instanceColor"&&L.instanceColor)be=L.instanceColor}let he={};if(he.attribute=be,be&&be.data)he.data=be.data;X[Z]=he,F++}r.attributes=X,r.attributesNum=F,r.index=N}function y(){let L=r.newAttributes;for(let D=0,C=L.length;D<C;D++)L[D]=0}function p(L){m(L,0)}function m(L,D){let C=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;if(C[L]=1,N[L]===0)e.enableVertexAttribArray(L),N[L]=1;if(X[L]!==D)e.vertexAttribDivisor(L,D),X[L]=D}function S(){let L=r.newAttributes,D=r.enabledAttributes;for(let C=0,N=D.length;C<N;C++)if(D[C]!==L[C])e.disableVertexAttribArray(C),D[C]=0}function A(L,D,C,N,X,J,F){if(F===!0)e.vertexAttribIPointer(L,D,C,X,J);else e.vertexAttribPointer(L,D,C,N,X,J)}function w(L,D,C,N){y();let X=N.attributes,J=C.getAttributes(),F=D.defaultAttributeValues;for(let ee in J){let Z=J[ee];if(Z.location>=0){let Q=X[ee];if(Q===void 0){if(ee==="instanceMatrix"&&L.instanceMatrix)Q=L.instanceMatrix;if(ee==="instanceColor"&&L.instanceColor)Q=L.instanceColor}if(Q!==void 0){let be=Q.normalized,he=Q.itemSize,ie=t.get(Q);if(ie===void 0)continue;let{buffer:oe,type:V,bytesPerElement:xe}=ie,ue=V===e.INT||V===e.UNSIGNED_INT||Q.gpuType===Io;if(Q.isInterleavedBufferAttribute){let fe=Q.data,Ze=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,qe=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Be=0;Be<Z.locationSize;Be++)m(Z.location+Be,fe.meshPerAttribute);if(L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let Be=0;Be<Z.locationSize;Be++)p(Z.location+Be);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let Be=0;Be<Z.locationSize;Be++)A(Z.location+Be,he/Z.locationSize,V,be,Ze*xe,(qe+he/Z.locationSize*Be)*xe,ue)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<Z.locationSize;fe++)m(Z.location+fe,Q.meshPerAttribute);if(L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let fe=0;fe<Z.locationSize;fe++)p(Z.location+fe);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let fe=0;fe<Z.locationSize;fe++)A(Z.location+fe,he/Z.locationSize,V,be,he*xe,he/Z.locationSize*fe*xe,ue)}}else if(F!==void 0){let be=F[ee];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(Z.location,be);break;case 3:e.vertexAttrib3fv(Z.location,be);break;case 4:e.vertexAttrib4fv(Z.location,be);break;default:e.vertexAttrib1fv(Z.location,be)}}}}S()}function b(){R();for(let L in i){let D=i[L];for(let C in D){let N=D[C];for(let X in N){let J=N[X];for(let F in J)h(J[F].object),delete J[F];delete N[X]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let C in D){let N=D[C];for(let X in N){let J=N[X];for(let F in J)h(J[F].object),delete J[F];delete N[X]}}delete i[L.id]}function g(L){for(let D in i){let C=i[D];for(let N in C){let X=C[N];if(X[L.id]===void 0)continue;let J=X[L.id];for(let F in J)h(J[F].object),delete J[F];delete X[L.id]}}}function M(L){for(let D in i){let C=i[D],N=L.isInstancedMesh===!0?L.id:0,X=C[N];if(X===void 0)continue;for(let J in X){let F=X[J];for(let ee in F)h(F[ee].object),delete F[ee];delete X[J]}if(delete C[N],Object.keys(C).length===0)delete i[D]}}function R(){if(B(),a=!0,r===s)return;r=s,c(r.object)}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:B,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function ug(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==pi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let M=g===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==kn&&g!==Pn&&!M&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:b,samples:T}}function fg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Jn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:x,clipIntersection:y,clipShadows:p}=d,m=e.get(d);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let S=r?0:i,A=S*4,w=m.clippingState||null;l.value=w,w=h(x,u,A,f);for(let b=0;b!==A;++b)w[b]=n[b];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=f+y*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),p===null||p.length<m)p=new Float32Array(m);for(let A=0,w=f;A!==y;++A,w+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var fu=256,pg=3,mg=20,Nu=256,Uu=16,gg=3,xg=new H,vg=new je;class Ns{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=xg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(vg);let y=new ts(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=f,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fu,da(e))}_fromTexture(e,t){if(e.mapping===Xi||e.mapping===Ri)this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ra(e,!1,!1),n=Math.log2(e)-pg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ra(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=_g(),this._integrationMaterial=yg();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uu);for(let r=0;r<=n;r++){let a=Ns.lodToRoughness(r,n);if(r>n-gg)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Nu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=bg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function _g(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function yg(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function bg(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Mg(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ir||f===sr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new Us(x.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===ir||f===sr,y=f===Xi||f===Ri;if(x||y){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new Ns(e);return p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let S=u.image;if(x&&S&&S.height>0||y&&S&&l(S)){if(i===null)i=new Ns(e);return p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function o(u,f){if(f===ir)u.mapping=Xi;else if(f===sr)u.mapping=Ri;return u}function l(u){let f=0,x=6;for(let y=0;y<x;y++)if(u[y]!==void 0)f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);if(x!==void 0)t.delete(f),x.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Sg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Rn("WebGLRenderer: "+i+" extension not supported.");return s}}}function wg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)t.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],e.ARRAY_BUFFER)}function d(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,w=new(p.count>=65535?ur:hr)(Math.ceil(S/3)*6,1),b=w.array;if(y!==null){let g=y.array;m=y.version;for(let M=0,R=0;M<S;M+=3){let B=g[M+0],L=g[M+1],D=g[M+2];b[R++]=B,b[R++]=L,b[R++]=L,b[R++]=D,b[R++]=D,b[R++]=B}}else{m=p.version;for(let g=0,M=0;g<S;g+=3){let R=g+0,B=g+1,L=g+2;b[M++]=R,b[M++]=B,b[M++]=B,b[M++]=L,b[M++]=L,b[M++]=R}}w.version=m;let T=r.get(x);if(T)t.remove(T);r.set(x,w)}function u(x){let y=r.get(x);if(y){let p=x.index;if(p!==null){if(y.version<p.version)d(x)}}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Eg(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ag(e,t,n){let i=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;if(f===!0)A=1;if(x===!0)A=2;if(y===!0)A=3;let w=o.attributes.position.count*A,b=1;if(w>t.maxTextureSize)b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let T=new Float32Array(w*b*4*d),g=new fa(T,w,b,d);g.type=Pn,g.needsUpdate=!0;let M=A*4;for(let B=0;B<d;B++){let L=p[B],D=m[B],C=S[B],N=w*b*4*B;for(let X=0;X<L.count;X++){let J=X*M;if(f===!0)s.fromBufferAttribute(L,X),T[N+J+0]=s.x,T[N+J+1]=s.y,T[N+J+2]=s.z,T[N+J+3]=0;if(x===!0)s.fromBufferAttribute(D,X),T[N+J+4]=s.x,T[N+J+5]=s.y,T[N+J+6]=s.z,T[N+J+7]=0;if(y===!0)s.fromBufferAttribute(C,X),T[N+J+8]=s.x,T[N+J+9]=s.y,T[N+J+10]=s.z,T[N+J+11]=C.itemSize===4?s.w:1}}u={count:d,texture:g,size:new ke(w,b)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Rg(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Cg={[So]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Ro]:"NEUTRAL_TONE_MAPPING",[nr]:"CUSTOM_TONE_MAPPING"};function Ig(e,t,n,i,s,r){let a=new ln(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Nt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(h,d),f=new Ds(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,S=null,A=[],w=!1,b=performance.now();this.setSize=function(T,g){if(a.setSize(T,g),o!==null)o.setSize(T,g);if(l!==null)l.setSize(T,g);for(let M=0;M<A.length;M++){let R=A[M];if(R.setSize)R.setSize(T,g)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let{width:g,height:M}=a;if(A.length>0&&o===null)o=new ln(g,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(g,M,{type:fn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&A.some((B)=>B.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new jn(g,M),r===!0)c.format=zn,c.type=fi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let B=0;B<A.length;B++){let L=A[B];if(L.setSize)L.setSize(g,M);if(R&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(T,g){if(p)return!1;if(T.toneMapping===Cn&&A.length===0)return!1;if(S=g,g!==null){let{width:M,height:R}=g;if(a.width!==M||a.height!==R)this.setSize(M,R)}if(w===!1)T.setRenderTarget(a);return m=T.toneMapping,T.toneMapping=Cn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=m,p=!0;let g=performance.now(),M=(g-b)/1000;b=g;let R=a,B=o;for(let L=0;L<A.length;L++){let D=A[L];if(D.enabled===!1)continue;if(D.render(T,B,R,M),D.needsSwap!==!1)R=B,B=B===o?l:o}if(x!==T.outputColorSpace||y!==T.toneMapping){if(x=T.outputColorSpace,y=T.toneMapping,d.defines={},it.getTransfer(x)===bt)d.defines.SRGB_TRANSFER="";let L=Cg[y];if(L)d.defines[L]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(S),T.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Fu=new Yt,Ou=new jn(1,1),Bu=new _a(1),ku=new fa,zu=new Tl,Hu=new va,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function Os(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=pu[s];if(r===void 0)r=new Float32Array(s),pu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Zt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Jt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ca(e,t){let n=mu[t];if(n===void 0)n=new Int32Array(t),mu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Pg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Lg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2fv(this.addr,t),Jt(n,t)}}function Dg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Zt(n,t))return;e.uniform3fv(this.addr,t),Jt(n,t)}}function Ng(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4fv(this.addr,t),Jt(n,t)}}function Ug(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;vu.set(i),e.uniformMatrix2fv(this.addr,!1,vu),Jt(n,i)}}function Fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;xu.set(i),e.uniformMatrix3fv(this.addr,!1,xu),Jt(n,i)}}function Og(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;gu.set(i),e.uniformMatrix4fv(this.addr,!1,gu),Jt(n,i)}}function Bg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function kg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2iv(this.addr,t),Jt(n,t)}}function zg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Zt(n,t))return;e.uniform3iv(this.addr,t),Jt(n,t)}}function Hg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4iv(this.addr,t),Jt(n,t)}}function Gg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Wg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2uiv(this.addr,t),Jt(n,t)}}function Vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Zt(n,t))return;e.uniform3uiv(this.addr,t),Jt(n,t)}}function qg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4uiv(this.addr,t),Jt(n,t)}}function Ia(e){if(e.version===0)e.compareFunction=_l,e.needsUpdate=!0;return e}function Xg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ia(Ou);else r=Fu;n.setTexture2D(t||r,s)}function $g(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||zu,s)}function Yg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ia(Bu);else r=Hu;n.setTextureCube(t||r,s)}function Zg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||ku,s)}function Jg(e){switch(e){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Vg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Kg(e,t){e.uniform1fv(this.addr,t)}function jg(e,t){let n=Os(t,this.size,2);e.uniform2fv(this.addr,n)}function Qg(e,t){let n=Os(t,this.size,3);e.uniform3fv(this.addr,n)}function e0(e,t){let n=Os(t,this.size,4);e.uniform4fv(this.addr,n)}function t0(e,t){let n=Os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n0(e,t){let n=Os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function i0(e,t){let n=Os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s0(e,t){e.uniform1iv(this.addr,t)}function r0(e,t){e.uniform2iv(this.addr,t)}function a0(e,t){e.uniform3iv(this.addr,t)}function o0(e,t){e.uniform4iv(this.addr,t)}function l0(e,t){e.uniform1uiv(this.addr,t)}function c0(e,t){e.uniform2uiv(this.addr,t)}function h0(e,t){e.uniform3uiv(this.addr,t)}function u0(e,t){e.uniform4uiv(this.addr,t)}function d0(e,t,n){let i=this.cache,s=t.length,r=Ca(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ia(Ou);else a=Fu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function f0(e,t,n){let i=this.cache,s=t.length,r=Ca(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||zu,r[a])}function p0(e,t,n){let i=this.cache,s=t.length,r=Ca(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ia(Bu);else a=Hu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function m0(e,t,n){let i=this.cache,s=t.length,r=Ca(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||ku,r[a])}function g0(e){switch(e){case 5126:return Kg;case 35664:return jg;case 35665:return Qg;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}class Gu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}}class Wu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}}class Vu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Yl=/(\w+)(\])?(\[|\.)?/g;function _u(e,t){e.seq.push(t),e.map[t.id]=t}function x0(e,t,n){let i=e.name,s=i.length;Yl.lastIndex=0;while(!0){let r=Yl.exec(i),a=Yl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){_u(n,c===void 0?new Gu(o,e,t):new Wu(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Vu(o),_u(n,d);n=d}}}class vr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);x0(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function yu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var v0=37297,_0=0;function y0(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var bu=new Ye;function b0(e){it._getMatrix(bu,it.workingColorSpace,e);let t=`mat3( ${bu.elements.map((n)=>n.toFixed(4))} )`;switch(it.getTransfer(e)){case pl:return[t,"LinearTransferOETF"];case bt:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Mu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+y0(e.getShaderSource(t),o)}else return r}function M0(e,t){let n=b0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S0={[So]:"Linear",[wo]:"Reinhard",[Eo]:"Cineon",[To]:"ACESFilmic",[Ao]:"AgX",[Ro]:"Neutral",[nr]:"Custom"};function w0(e,t){let n=S0[t];if(n===void 0)return We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Aa=new H;function E0(){it.getLuminanceCoefficients(Aa);let e=Aa.x.toFixed(4),t=Aa.y.toFixed(4),n=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function T0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function A0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function R0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xr(e){return e!==""}function Su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(e){return e.replace(C0,I0)}function I0(e,t){let n=Qe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jl(n)}var P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(e){return e.replace(P0,L0)}function L0(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var D0={[js]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function N0(e){return D0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[Ri]:"ENVMAP_MODE_REFRACTION"};function F0(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return U0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function B0(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return O0[e.combine]||"ENVMAP_BLENDING_NONE"}function k0(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=N0(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F0(n),d=B0(n),u=T0(n),f=A0(r),x=s.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(xr).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(xr).join(`
`),p.length>0)p+=`
`}else y=[Tu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[Tu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cn?"#define TONE_MAPPING":"",n.toneMapping!==Cn?Qe.tonemapping_pars_fragment:"",n.toneMapping!==Cn?w0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,M0("linearToOutputTexel",n.outputColorSpace),E0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xr).join(`
`);if(a=Jl(a),a=Su(a,n),a=wu(a,n),o=Jl(o),o=Su(o,n),o=wu(o,n),a=Eu(a),o=Eu(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=m+y+a,A=m+p+o,w=yu(s,s.VERTEX_SHADER,S),b=yu(s,s.FRAGMENT_SHADER,A);if(s.attachShader(x,w),s.attachShader(x,b),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function T(B){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(b)||"",N=L.trim(),X=D.trim(),J=C.trim(),F=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,w,b);else{let Z=Mu(s,w,"vertex"),Q=Mu(s,b,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+Z+`
`+Q)}else if(N!=="")We("WebGLProgram: Program Info Log:",N);else if(X===""||J==="")ee=!1;if(ee)B.diagnostics={runnable:F,programLog:N,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:p}}}s.deleteShader(w),s.deleteShader(b),g=new vr(s,x),M=R0(s,x)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let M;this.getAttributes=function(){if(M===void 0)T(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(x,v0);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var z0=0;class qu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Xu(e),t.set(e,n);return n}}class Xu{constructor(e){this.id=z0++,this.code=e,this.usedTimes=0}}function H0(e){return e===Yi||e===ha||e===ua}function G0(e,t,n,i,s,r){let a=new pa,o=new qu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,M,R,B,L,D){let C=B.fog,N=L.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?B.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||X,J),ee=u[g.type],Z=i.precision;if(g.precision!==null){if(Z=i.getMaxPrecision(g.precision),Z!==g.precision)We("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead.")}let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,be=Q!==void 0?Q.length:0,he=0;if(N.morphAttributes.position!==void 0)he=1;if(N.morphAttributes.normal!==void 0)he=2;if(N.morphAttributes.color!==void 0)he=3;let ie,oe,V,xe;if(ee){let Ee=ei[ee];ie=Ee.vertexShader,oe=Ee.fragmentShader}else{ie=g.vertexShader,oe=g.fragmentShader;let Ee=o.getVertexShaderStage(g),Je=o.getFragmentShaderStage(g);o.update(g,Ee,Je),V=Ee.id,xe=Je.id}let ue=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ze=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,Be=!!g.map,mt=!!g.matcap,Xe=!!F,Et=Xe&&F.isPMREMTexture===!0,Ft=!!g.aoMap,zt=!!g.lightMap,mn=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,Ht=!!g.displacementMap,vt=!!g.emissiveMap,Vt=!!g.metalnessMap,$e=!!g.roughnessMap,O=g.anisotropy>0,tn=g.clearcoat>0,ct=g.diffuseRoughness>0,Lt=g.dispersion>0,pe=g.retroreflectivity>0,ht=g.iridescence>0,Oe=g.sheen>0,He=g.transmission>0,Kt=O&&!!g.anisotropyMap,E=tn&&!!g.clearcoatMap,_=tn&&!!g.clearcoatNormalMap,W=tn&&!!g.clearcoatRoughnessMap,le=ct&&!!g.diffuseRoughnessMap,se=ht&&!!g.iridescenceMap,me=ht&&!!g.iridescenceThicknessMap,ye=Oe&&!!g.sheenColorMap,K=Oe&&!!g.sheenRoughnessMap,te=!!g.specularMap,_e=!!g.specularColorMap,Ne=!!g.specularIntensityMap,P=He&&!!g.transmissionMap,j=He&&!!g.thicknessMap,re=!!g.gradientMap,ce=!!g.alphaMap,Me=g.alphaTest>0,Se=!!g.alphaHash,Ce=!!g.extensions,de=Cn;if(g.toneMapped){if(ue===null||ue.isXRRenderTarget===!0)de=e.toneMapping}let Ve=Et?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Te={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:ie,fragmentShader:oe,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&L.instanceColor!==null,instancingMorph:Ze&&L.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Be,matcap:mt,envMap:Xe,envMapMode:Xe&&F.mapping,envMapPMREM:Et,envMapMaxLod:Et?Ve.length-1:null,envMapSize:Et?Ve[0].width:null,aoMap:Ft,lightMap:zt,bumpMap:mn,normalMap:Tt,displacementMap:Ht,emissiveMap:vt,normalMapObjectSpace:Tt&&g.normalMapType===$h,normalMapTangentSpace:Tt&&g.normalMapType===dl,packedNormalMap:Tt&&g.normalMapType===dl&&H0(g.normalMap.format),metalnessMap:Vt,roughnessMap:$e,anisotropy:O,anisotropyMap:Kt,clearcoat:tn,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:ct,diffuseRoughnessMap:le,dispersion:Lt,retroreflection:pe,iridescence:ht,iridescenceMap:se,iridescenceThicknessMap:me,sheen:Oe,sheenColorMap:ye,sheenRoughnessMap:K,specularMap:te,specularColorMap:_e,specularIntensityMap:Ne,transmission:He,transmissionMap:P,thicknessMap:j,gradientMap:re,opaque:g.transparent===!1&&g.blending===Qs&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:Se,combine:g.combine,mapUv:Be&&f(g.map.channel),aoMapUv:Ft&&f(g.aoMap.channel),lightMapUv:zt&&f(g.lightMap.channel),bumpMapUv:mn&&f(g.bumpMap.channel),normalMapUv:Tt&&f(g.normalMap.channel),displacementMapUv:Ht&&f(g.displacementMap.channel),emissiveMapUv:vt&&f(g.emissiveMap.channel),metalnessMapUv:Vt&&f(g.metalnessMap.channel),roughnessMapUv:$e&&f(g.roughnessMap.channel),anisotropyMapUv:Kt&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:te&&f(g.specularMap.channel),specularColorMapUv:_e&&f(g.specularColorMap.channel),specularIntensityMapUv:Ne&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:ce&&f(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||O),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Be||ce),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter((Ee)=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===bt,decodeVideoTextureEmissive:vt&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===bt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kt,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ce&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&g.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function y(g){let M=[];if(g.shaderID)M.push(g.shaderID);else M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);if(g.isRawShaderMaterial===!1)p(M,g),m(M,g);return M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);g.push(a.mask)}function S(g){let M=u[g.type],R;if(M){let B=ei[M];R=su.clone(B.uniforms)}else R=g.uniforms;return R}function A(g,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new k0(e,M,g,s),c.push(R),h.set(M,R);return R}function w(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:T}}function W0(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function V0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Au(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Ru(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function o(u,f,x,y,p,m){let S=e[t];if(S===void 0)S={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},e[t]=S;else S.id=u.id,S.object=u,S.geometry=f,S.material=x,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=p,S.group=m;return t++,S}function l(u,f,x,y,p,m,S){if(S.reversedDepth===!0)p=-p;let A=o(u,f,x,y,p,m);if(x.transmission>0)i.push(A);else if(x.transparent===!0)s.push(A);else n.push(A)}function c(u,f,x,y,p,m){let S=o(u,f,x,y,p,m);if(x.transmission>0)i.unshift(S);else if(x.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,f){if(n.length>1)n.sort(u||V0);if(i.length>1)i.sort(f||Au);if(s.length>1)s.sort(f||Au)}function d(){for(let u=t,f=e.length;u<f;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function q0(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Ru,e.set(i,[a]);else if(s>=r.length)a=new Ru,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function X0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new je};break;case"SpotLight":n={position:new H,direction:new H,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function $0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Y0=0;function Z0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function J0(e){let t=new X0,n=$0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ft,a=new ft;function o(c){let h=0,d=0,u=0,f=0,x=0,y=0,p=0,m=0,S=0,A=0,w=0,b=0,T=0,g=0,M=0,R=0;c.sort(Z0);for(let L=0,D=c.length;L<D;L++){let C=c[L],{color:N,intensity:X,distance:J}=C,F=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===Yi)F=C.shadow.map.texture;else F=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=N.r*X,d+=N.g*X,u+=N.b*X;else if(C.isSunLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,Q=n.get(C);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=Q,i.sunShadowMap[x]=F;let be=Z.getViewportCount();for(let he=0;he<be;he++)i.sunShadowMatrix[y+he]=Z.getMatrix(he),i.sunShadowCascade[y+he]=Z._cascadeData[he];y+=be,x++}i.sun[f]=ee,f++}else if(C.isDirectionalLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,Q=n.get(C);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=C.shadow.matrix,b++}i.directional[p]=ee,p++}else if(C.isSpotLight){let ee=t.get(C);ee.position.setFromMatrixPosition(C.matrixWorld),ee.color.copy(N).multiplyScalar(X),ee.distance=J,ee.coneCos=Math.cos(C.angle),ee.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ee.decay=C.decay,i.spot[S]=ee;let Z=C.shadow;if(C.map){if(i.spotLightMap[M]=C.map,M++,Z.updateMatrices(C),C.castShadow)R++}if(i.spotLightMatrix[S]=Z.matrix,C.castShadow){let Q=n.get(C);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=F,g++}S++}else if(C.isRectAreaLight){let ee=t.get(C);ee.color.copy(N).multiplyScalar(X),ee.halfWidth.set(C.width*0.5,0,0),ee.halfHeight.set(0,C.height*0.5,0),i.rectArea[A]=ee,A++}else if(C.isPointLight){let ee=t.get(C);if(ee.color.copy(C.color).multiplyScalar(C.intensity),ee.distance=C.distance,ee.decay=C.decay,C.castShadow){let Z=C.shadow,Q=n.get(C);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=C.shadow.matrix,T++}i.point[m]=ee,m++}else if(C.isHemisphereLight){let ee=t.get(C);ee.skyColor.copy(C.color).multiplyScalar(X),ee.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[w]=ee,w++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2;else i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let B=i.hash;if(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==S||B.rectAreaLength!==A||B.hemiLength!==w||B.numSunShadows!==x||B.numDirectionalShadows!==b||B.numPointShadows!==T||B.numSpotShadows!==g||B.numSpotMaps!==M)i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=m,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,B.sunLength=f,B.directionalLength=p,B.pointLength=m,B.spotLength=S,B.rectAreaLength=A,B.hemiLength=w,B.numSunShadows=x,B.numDirectionalShadows=b,B.numPointShadows=T,B.numSpotShadows=g,B.numSpotMaps=M,i.version=Y0++}function l(c,h){let d=0,u=0,f=0,x=0,y=0,p=0,m=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let w=c[S];if(w.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*0.5,0,0),b.halfHeight.set(0,w.height*0.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Cu(e){let t=new J0(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K0(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Cu(e),t.set(s,[o]);else if(r>=a.length)o=new Cu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`,ex=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],tx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Iu=new ft,gr=new H,Zl=new H;function nx(e,t,n){let i=new Vi,s=new ke,r=new ke,a=new xt,o=new Il,l=new Pl,c={},h=n.maxTextureSize,d={[Cs]:en,[en]:Cs,[kt]:kt},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new wt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Ct(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(T,g,M){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;if(this.type===uh)We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js;let R=e.getRenderTarget(),B=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),D=e.state;if(D.setBlending(qi),D.buffers.depth.getReversed()===!0)D.buffers.color.setClear(0,0,0,0);else D.buffers.color.setClear(1,1,1,1);D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==this.type;if(C)g.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((X)=>X.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,X=T.length;N<X;N++){let J=T[N],F=J.shadow;if(F===void 0){We("WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ee=F.getFrameExtents();if(s.multiply(ee),r.copy(F.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,F.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,F.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Z,F.map===null||C===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Rs){if(J.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ln(s.x,s.y,{format:Yi,type:fn,minFilter:In,magFilter:In,generateMipmaps:!1}),F.map.texture.name=J.name+".shadowMap",F.map.depthTexture=new jn(s.x,s.y,Pn),F.map.depthTexture.name=J.name+".shadowMapDepth",F.map.depthTexture.format=$i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn}else{if(J.isPointLight)F.map=new Us(s.x),F.map.depthTexture=new _a(s.x,Ci);else F.map=new ln(s.x,s.y),F.map.depthTexture=new jn(s.x,s.y,Ci);if(F.map.depthTexture.name=J.name+".shadowMap",F.map.depthTexture.format=$i,this.type===js)F.map.depthTexture.compareFunction=Z?vl:xl,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let Q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(J.isPointLight!==!0)F.updateMatrices(J,M);let be=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let he=0;he<Q;he++){let ie=F.getCamera(he);if(J.isPointLight){let{camera:oe,matrix:V}=F,xe=J.distance||oe.far;if(xe!==oe.far)oe.far=xe,oe.updateProjectionMatrix();gr.setFromMatrixPosition(J.matrixWorld),oe.position.copy(gr),Zl.copy(oe.position),Zl.add(ex[he]),oe.up.copy(tx[he]),oe.lookAt(Zl),oe.updateMatrixWorld(),V.makeTranslation(-gr.x,-gr.y,-gr.z),Iu.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Iu,oe.coordinateSystem,oe.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,he),e.clear();else{if(he===0)e.setRenderTarget(F.map),e.clear();let oe=F.getViewport(he);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),D.viewport(a)}i=F.getFrustum(he),w(g,M,ie,J,be,this.type)}if(F.isPointLightShadow!==!0&&this.type===Rs)S(F,M);F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(R,B,L)};function S(T,g){let M=t.update(y);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new ln(s.x,s.y,{format:Yi,type:fn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,M,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,M,f,y,null)}function A(T,g,M,R){let B=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)B=L;else if(B=M.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=B.uuid,C=g.uuid,N=c[D];if(N===void 0)N={},c[D]=N;let X=N[C];if(X===void 0)X=B.clone(),N[C]=X,g.addEventListener("dispose",b);B=X}if(B.visible=g.visible,B.wireframe=g.wireframe,R===Rs)B.side=g.shadowSide!==null?g.shadowSide:g.side;else B.side=g.shadowSide!==null?g.shadowSide:d[g.side];if(B.alphaMap=g.alphaMap,B.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,B.map=g.map,B.clipShadows=g.clipShadows,B.clippingPlanes=g.clippingPlanes,B.clipIntersection=g.clipIntersection,B.displacementMap=g.displacementMap,B.displacementScale=g.displacementScale,B.displacementBias=g.displacementBias,B.wireframeLinewidth=g.wireframeLinewidth,B.linewidth=g.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let D=e.properties.get(B);D.light=M}return B}function w(T,g,M,R,B,L){if(T.visible===!1)return;if(T.layers.test(B)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&L===Rs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let N=t.update(T),X=T.material;if(Array.isArray(X)){let J=N.groups;for(let F=0,ee=J.length;F<ee;F++){let Z=J[F],Q=X[Z.materialIndex];if(Q&&Q.visible){let be=A(T,Q,R,L);T.onBeforeShadow(e,T,g,M,N,be,Z),e.renderBufferDirect(M,null,N,be,T,Z),T.onAfterShadow(e,T,g,M,N,be,Z)}}}else if(X.visible){let J=A(T,X,R,L);T.onBeforeShadow(e,T,g,M,N,J,null),e.renderBufferDirect(M,null,N,J,T,null),T.onAfterShadow(e,T,g,M,N,J,null)}}}let C=T.children;for(let N=0,X=C.length;N<X;N++)w(C[N],g,M,R,B,L)}function b(T){T.target.removeEventListener("dispose",b);for(let M in c){let R=c[M],B=T.target.uuid;if(B in R)R[B].dispose(),delete R[B]}}}function ix(e,t){function n(){let P=!1,j=new xt,re=null,ce=new xt(0,0,0,0);return{setMask:function(Me){if(re!==Me&&!P)e.colorMask(Me,Me,Me,Me),re=Me},setLocked:function(Me){P=Me},setClear:function(Me,Se,Ce,de,Ve){if(Ve===!0)Me*=de,Se*=de,Ce*=de;if(j.set(Me,Se,Ce,de),ce.equals(j)===!1)e.clearColor(Me,Se,Ce,de),ce.copy(j)},reset:function(){P=!1,re=null,ce.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,re=null,ce=null,Me=null;return{setReversed:function(Se){if(j!==Se){let Ce=t.get("EXT_clip_control");if(Se)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);j=Se;let de=Me;Me=null,this.setClear(de)}},getReversed:function(){return j},setTest:function(Se){if(Se)fe(e.DEPTH_TEST);else Ze(e.DEPTH_TEST)},setMask:function(Se){if(re!==Se&&!P)e.depthMask(Se),re=Se},setFunc:function(Se){if(j)Se=nu[Se];if(ce!==Se){switch(Se){case Rh:e.depthFunc(e.NEVER);break;case Ch:e.depthFunc(e.ALWAYS);break;case Ih:e.depthFunc(e.LESS);break;case Mo:e.depthFunc(e.LEQUAL);break;case Ph:e.depthFunc(e.EQUAL);break;case Lh:e.depthFunc(e.GEQUAL);break;case Dh:e.depthFunc(e.GREATER);break;case Nh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=Se}},setLocked:function(Se){P=Se},setClear:function(Se){if(Me!==Se){if(Me=Se,j)Se=1-Se;e.clearDepth(Se)}},reset:function(){P=!1,re=null,ce=null,Me=null,j=!1}}}function s(){let P=!1,j=null,re=null,ce=null,Me=null,Se=null,Ce=null,de=null,Ve=null;return{setTest:function(Te){if(!P)if(Te)fe(e.STENCIL_TEST);else Ze(e.STENCIL_TEST)},setMask:function(Te){if(j!==Te&&!P)e.stencilMask(Te),j=Te},setFunc:function(Te,Ee,Je){if(re!==Te||ce!==Ee||Me!==Je)e.stencilFunc(Te,Ee,Je),re=Te,ce=Ee,Me=Je},setOp:function(Te,Ee,Je){if(Se!==Te||Ce!==Ee||de!==Je)e.stencilOp(Te,Ee,Je),Se=Te,Ce=Ee,de=Je},setLocked:function(Te){P=Te},setClear:function(Te){if(Ve!==Te)e.clearStencil(Te),Ve=Te},reset:function(){P=!1,j=null,re=null,ce=null,Me=null,Se=null,Ce=null,de=null,Ve=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],y=null,p=!1,m=null,S=null,A=null,w=null,b=null,T=null,g=null,M=new je(0,0,0),R=0,B=!1,L=null,D=null,C=null,N=null,X=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ee=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(Z)[1]),F=ee>=1;else if(Z.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),F=ee>=2;let Q=null,be={},he=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),oe=new xt().fromArray(he),V=new xt().fromArray(ie);function xe(P,j,re,ce){let Me=new Uint8Array(4),Se=e.createTexture();e.bindTexture(P,Se),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<re;Ce++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Me);else e.texImage2D(j+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return Se}let ue={};ue[e.TEXTURE_2D]=xe(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(e.DEPTH_TEST),a.setFunc(Mo),Tt(!1),Ht(_o),fe(e.CULL_FACE),zt(qi);function fe(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function Ze(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function qe(P,j){if(P===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===j&&u[e.READ_FRAMEBUFFER]===j)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,j),u[e.DRAW_FRAMEBUFFER]=j,u[e.READ_FRAMEBUFFER]=j,!0}if(u[P]===j)return!1;return e.bindFramebuffer(P,j),u[P]=j,!0}function Be(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return u[P]||null}function mt(P,j){let re=x,ce=!1;if(P){if(re=f.get(j),re===void 0)re=[],f.set(j,re);let Me=P.textures;if(re.length!==Me.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,Ce=Me.length;Se<Ce;Se++)re[Se]=e.COLOR_ATTACHMENT0+Se;re.length=Me.length,ce=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,ce=!0;if(ce)e.drawBuffers(re)}function Xe(P){if(y!==P)return e.useProgram(P),y=P,!0;return!1}let Et={[Is]:e.FUNC_ADD,[dh]:e.FUNC_SUBTRACT,[fh]:e.FUNC_REVERSE_SUBTRACT};Et[ph]=e.MIN,Et[mh]=e.MAX;let Ft={[tr]:e.ZERO,[gh]:e.ONE,[xh]:e.SRC_COLOR,[na]:e.SRC_ALPHA,[Sh]:e.SRC_ALPHA_SATURATE,[bh]:e.DST_COLOR,[_h]:e.DST_ALPHA,[vh]:e.ONE_MINUS_SRC_COLOR,[ia]:e.ONE_MINUS_SRC_ALPHA,[Mh]:e.ONE_MINUS_DST_COLOR,[yh]:e.ONE_MINUS_DST_ALPHA,[wh]:e.CONSTANT_COLOR,[Eh]:e.ONE_MINUS_CONSTANT_COLOR,[Th]:e.CONSTANT_ALPHA,[Ah]:e.ONE_MINUS_CONSTANT_ALPHA};function zt(P,j,re,ce,Me,Se,Ce,de,Ve,Te){if(P===qi){if(p===!0)Ze(e.BLEND),p=!1;return}if(p===!1)fe(e.BLEND),p=!0;if(P!==ta){if(P!==m||Te!==B){if(S!==Is||b!==Is)e.blendEquation(e.FUNC_ADD),S=Is,b=Is;if(Te)switch(P){case Qs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case er:e.blendFunc(e.ONE,e.ONE);break;case yo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yo:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}A=null,w=null,T=null,g=null,M.set(0,0,0),R=0,m=P,B=Te}return}if(Me=Me||j,Se=Se||re,Ce=Ce||ce,j!==S||Me!==b)e.blendEquationSeparate(Et[j],Et[Me]),S=j,b=Me;if(re!==A||ce!==w||Se!==T||Ce!==g)e.blendFuncSeparate(Ft[re],Ft[ce],Ft[Se],Ft[Ce]),A=re,w=ce,T=Se,g=Ce;if(de.equals(M)===!1||Ve!==R)e.blendColor(de.r,de.g,de.b,Ve),M.copy(de),R=Ve;m=P,B=!1}function mn(P,j){P.side===kt?Ze(e.CULL_FACE):fe(e.CULL_FACE);let re=P.side===en;if(j)re=!re;Tt(re),P.blending===Qs&&P.transparent===!1?zt(qi):zt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ce=P.stencilWrite;if(o.setTest(ce),ce)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);Vt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){if(L!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);L=P}}function Ht(P){if(P!==ch){if(fe(e.CULL_FACE),P!==D)if(P===_o)e.cullFace(e.BACK);else if(P===hh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ze(e.CULL_FACE);D=P}function vt(P){if(P!==C){if(F)e.lineWidth(P);C=P}}function Vt(P,j,re){if(P){if(fe(e.POLYGON_OFFSET_FILL),N!==j||X!==re){if(N=j,X=re,a.getReversed())j=-j,re=-re;e.polygonOffset(j,re)}}else Ze(e.POLYGON_OFFSET_FILL)}function $e(P){if(P)fe(e.SCISSOR_TEST);else Ze(e.SCISSOR_TEST)}function O(P){if(P===void 0)P=e.TEXTURE0+J-1;if(Q!==P)e.activeTexture(P),Q=P}function tn(P,j,re){if(re===void 0)if(Q===null)re=e.TEXTURE0+J-1;else re=Q;let ce=be[re];if(ce===void 0)ce={type:void 0,texture:void 0},be[re]=ce;if(ce.type!==P||ce.texture!==j){if(Q!==re)e.activeTexture(re),Q=re;e.bindTexture(P,j||ue[P]),ce.type=P,ce.texture=j}}function ct(){let P=be[Q];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Lt(){try{e.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function pe(){try{e.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ht(){try{e.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Kt(){try{e.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function E(){try{e.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function _(){try{e.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function W(){try{e.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function le(){try{e.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function se(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function me(P,j){if(d[P]!==j)e.pixelStorei(P,j),d[P]=j}function ye(P){if(oe.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),oe.copy(P)}function K(P){if(V.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),V.copy(P)}function te(P,j){let re=c.get(j);if(re===void 0)re=new WeakMap,c.set(j,re);let ce=re.get(P);if(ce===void 0)ce=e.getUniformBlockIndex(j,P.name),e.uniformBlockBinding(j,ce,ce),re.set(P,ce)}function _e(P,j,re){let Me=c.get(j).get(P);if(l[Me]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,Me,re),l[Me]=re}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,be={},u={},l={},f=new WeakMap,x=[],y=null,p=!1,m=null,S=null,A=null,w=null,b=null,T=null,g=null,M=new je(0,0,0),R=0,B=!1,L=null,D=null,C=null,N=null,X=null,oe.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ze,bindFramebuffer:qe,getBoundFramebuffer:Be,drawBuffers:mt,useProgram:Xe,setBlending:zt,setMaterial:mn,setFlipSided:Tt,setCullFace:Ht,setLineWidth:vt,setPolygonOffset:Vt,setScissorTest:$e,activeTexture:O,bindTexture:tn,unbindTexture:ct,compressedTexImage2D:Lt,compressedTexImage3D:pe,texImage2D:W,texImage3D:le,pixelStorei:me,getParameter:se,updateUBOMapping:te,uniformBlockBinding:_e,texStorage2D:E,texStorage3D:_,texSubImage2D:ht,texSubImage3D:Oe,compressedTexSubImage2D:He,compressedTexSubImage3D:Kt,scissor:ye,viewport:K,reset:Ne}}function sx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,y=new FinalizationRegistry((E)=>x.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function m(E,_){return p?new OffscreenCanvas(E,_):Ks("canvas")}function S(E,_,W){let le=1,se=Kt(E);if(se.width>W||se.height>W)le=W/Math.max(se.width,se.height);if(le<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(le*se.width),ye=Math.floor(le*se.height);if(u===void 0)u=m(me,ye);let K=_?m(me,ye):u;return K.width=me,K.height=ye,K.getContext("2d").drawImage(E,0,0,me,ye),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ye+")."),K}else{if("data"in E)We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return E}return E}function A(E){if(E.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function w(E){e.generateMipmap(E)}function b(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(E,_,W,le,se,me=!1){if(E!==null){if(e[E]!==void 0)return e[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;if(le){if(ye=t.get("EXT_texture_norm16"),!ye)We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=_;if(_===e.RED){if(W===e.FLOAT)K=e.R32F;if(W===e.HALF_FLOAT)K=e.R16F;if(W===e.UNSIGNED_BYTE)K=e.R8;if(W===e.UNSIGNED_SHORT&&ye)K=ye.R16_EXT;if(W===e.SHORT&&ye)K=ye.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.R8UI;if(W===e.UNSIGNED_SHORT)K=e.R16UI;if(W===e.UNSIGNED_INT)K=e.R32UI;if(W===e.BYTE)K=e.R8I;if(W===e.SHORT)K=e.R16I;if(W===e.INT)K=e.R32I}if(_===e.RG){if(W===e.FLOAT)K=e.RG32F;if(W===e.HALF_FLOAT)K=e.RG16F;if(W===e.UNSIGNED_BYTE)K=e.RG8;if(W===e.UNSIGNED_SHORT&&ye)K=ye.RG16_EXT;if(W===e.SHORT&&ye)K=ye.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RG8UI;if(W===e.UNSIGNED_SHORT)K=e.RG16UI;if(W===e.UNSIGNED_INT)K=e.RG32UI;if(W===e.BYTE)K=e.RG8I;if(W===e.SHORT)K=e.RG16I;if(W===e.INT)K=e.RG32I}if(_===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RGB8UI;if(W===e.UNSIGNED_SHORT)K=e.RGB16UI;if(W===e.UNSIGNED_INT)K=e.RGB32UI;if(W===e.BYTE)K=e.RGB8I;if(W===e.SHORT)K=e.RGB16I;if(W===e.INT)K=e.RGB32I}if(_===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(W===e.UNSIGNED_INT)K=e.RGBA32UI;if(W===e.BYTE)K=e.RGBA8I;if(W===e.SHORT)K=e.RGBA16I;if(W===e.INT)K=e.RGBA32I}if(_===e.RGB){if(W===e.UNSIGNED_SHORT&&ye)K=ye.RGB16_EXT;if(W===e.SHORT&&ye)K=ye.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(_===e.RGBA){let te=me?pl:it.getTransfer(se);if(W===e.FLOAT)K=e.RGBA32F;if(W===e.HALF_FLOAT)K=e.RGBA16F;if(W===e.UNSIGNED_BYTE)K=te===bt?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&ye)K=ye.RGBA16_EXT;if(W===e.SHORT&&ye)K=ye.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function g(E,_){let W;if(E){if(_===null||_===Ci||_===fi)W=e.DEPTH24_STENCIL8;else if(_===Pn)W=e.DEPTH32F_STENCIL8;else if(_===ar)W=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===Ci||_===fi)W=e.DEPTH_COMPONENT24;else if(_===Pn)W=e.DEPTH_COMPONENT32F;else if(_===ar)W=e.DEPTH_COMPONENT16;return W}function M(E,_){if(A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Sn&&E.minFilter!==In)return Math.log2(Math.max(_.width,_.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return _.mipmaps.length;else return 1}function R(E){let _=new WeakRef(E);i.get(E).__ref=_,x.add(_),y.register(E,_,_)}function B(E){let _=i.get(E).__ref;if(_===void 0)return;x.delete(_),y.unregister(_)}function L(E){C(E.target)}function D(E){N(E.target)}function C(E){if(E.removeEventListener("dispose",L),B(E),J(E),E.isVideoTexture)h.delete(E);if(E.isHTMLTexture)d.delete(E)}function N(E){E.removeEventListener("dispose",D),B(E),ee(E)}function X(){for(let E of x){let _=E.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)N(_);else C(_)}x.clear(),d.clear()}function J(E){let _=i.get(E);if(_.__webglInit===void 0)return;let W=E.source,le=f.get(W);if(le){let se=le[_.__cacheKey];if(se.usedTimes--,se.usedTimes===0)F(E);if(Object.keys(le).length===0)f.delete(W)}i.remove(E)}function F(E){let _=i.get(E);e.deleteTexture(_.__webglTexture);let W=E.source,le=f.get(W);delete le[_.__cacheKey],a.memory.textures--}function ee(E){let _=i.get(E);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E)C(W);if(E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let me=0;me<_.__webglFramebuffer[se].length;me++)e.deleteFramebuffer(_.__webglFramebuffer[se][me]);else e.deleteFramebuffer(_.__webglFramebuffer[se]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)e.deleteFramebuffer(_.__webglFramebuffer[se]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let se=0;se<_.__webglColorRenderbuffer.length;se++)if(_.__webglColorRenderbuffer[se])e.deleteRenderbuffer(_.__webglColorRenderbuffer[se])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let le=E.textures;for(let se=0,me=le.length;se<me;se++){let ye=i.get(le[se]);if(ye.__webglTexture)e.deleteTexture(ye.__webglTexture),a.memory.textures--;i.remove(le[se])}i.remove(E)}let Z=0;function Q(){Z=0}function be(){return Z}function he(E){Z=E}function ie(){let E=Z;if(E>=s.maxTextures)We("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,E}function oe(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function V(E,_){let W=i.get(E);if(E.isVideoTexture)Oe(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let le=E.image;if(le===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(W,E,_);return}}else if(E.isExternalTexture)W.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+_)}function xe(E,_){let W=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){zt(W,E,_);return}else if(E.isExternalTexture)W.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+_)}function ue(E,_){let W=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){zt(W,E,_);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+_)}function fe(E,_){let W=i.get(E);if(E.version>0&&W.__version!==E.version){mn(W,E,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+_)}let Ze={[rr]:e.REPEAT,[sa]:e.CLAMP_TO_EDGE,[Bh]:e.MIRRORED_REPEAT},qe={[Sn]:e.NEAREST,[ra]:e.NEAREST_MIPMAP_NEAREST,[Co]:e.NEAREST_MIPMAP_LINEAR,[In]:e.LINEAR,[kh]:e.LINEAR_MIPMAP_NEAREST,[Kn]:e.LINEAR_MIPMAP_LINEAR},Be={[Yh]:e.NEVER,[_l]:e.ALWAYS,[Zh]:e.LESS,[xl]:e.LEQUAL,[Jh]:e.EQUAL,[vl]:e.GEQUAL,[Kh]:e.GREATER,[jh]:e.NOTEQUAL};function mt(E,_){let{magFilter:W,minFilter:le}=_;if(_.type===Pn&&_.format!==$i&&_.format!==zn&&t.has("OES_texture_float_linear")===!1){if(W!==Sn||le!==Sn&&le!==ra)Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=Sn,le=le!==Sn&&le!==In&&_.mipmaps.length>0?ra:Sn}if(e.texParameteri(E,e.TEXTURE_WRAP_S,Ze[_.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ze[_.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,Ze[_.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,qe[W]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,qe[le]),_.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Be[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Sn)return;if(_.minFilter!==Co&&_.minFilter!==Kn)return;if(_.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Xe(E,_){let W=!1;if(E.__webglInit===void 0)E.__webglInit=!0,_.addEventListener("dispose",L),R(_);let le=_.source,se=f.get(le);if(se===void 0)se={},f.set(le,se);let me=oe(_);if(me!==E.__cacheKey){if(se[me]===void 0)se[me]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;se[me].usedTimes++;let ye=se[E.__cacheKey];if(ye!==void 0){if(se[E.__cacheKey].usedTimes--,ye.usedTimes===0)F(_)}E.__cacheKey=me,E.__webglTexture=se[me].texture}return W}function Et(E,_,W){return Math.floor(Math.floor(E/W)/_)}function Ft(E,_,W,le){let me=E.updateRanges;if(me.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,W,le,_.data);else{me.sort((Ne,P)=>Ne.start-P.start);let ye=0;for(let Ne=1;Ne<me.length;Ne++){let P=me[ye],j=me[Ne],re=P.start+P.count,ce=Et(j.start,_.width,4),Me=Et(P.start,_.width,4);if(j.start<=re+1&&ce===Me&&Et(j.start+j.count-1,_.width,4)===ce)P.count=Math.max(P.count,j.start+j.count-P.start);else++ye,me[ye]=j}me.length=ye+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let Ne=0,P=me.length;Ne<P;Ne++){let j=me[Ne],re=Math.floor(j.start/4),ce=Math.ceil(j.count/4),Me=re%_.width,Se=Math.floor(re/_.width),Ce=ce,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(e.TEXTURE_2D,0,Me,Se,Ce,1,W,le,_.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function zt(E,_,W){let le=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)le=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)le=e.TEXTURE_3D;let se=Xe(E,_),me=_.source;n.bindTexture(le,E.__webglTexture,e.TEXTURE0+W);let ye=i.get(me);if(me.version!==ye.__version||se===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let de=it.getPrimaries(it.workingColorSpace),Ve=_.colorSpace===Zi?null:it.getPrimaries(_.colorSpace),Te=_.colorSpace===Zi||de===Ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let te=S(_.image,!1,s.maxTextureSize);te=He(_,te);let _e=r.convert(_.format,_.colorSpace),Ne=r.convert(_.type),P=T(_.internalFormat,_e,Ne,_.normalized,_.colorSpace,_.isVideoTexture);mt(le,_);let j,re=_.mipmaps,ce=_.isVideoTexture!==!0,Me=ye.__version===void 0||se===!0,Se=me.dataReady,Ce=M(_,te);if(_.isDepthTexture){if(P=g(_.format===zn,_.type),Me)if(ce)n.texStorage2D(e.TEXTURE_2D,1,P,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,_e,Ne,null)}else if(_.isDataTexture)if(re.length>0){if(ce&&Me)n.texStorage2D(e.TEXTURE_2D,Ce,P,re[0].width,re[0].height);for(let de=0,Ve=re.length;de<Ve;de++)if(j=re[de],ce){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,_e,Ne,j.data)}else n.texImage2D(e.TEXTURE_2D,de,P,j.width,j.height,0,_e,Ne,j.data);_.generateMipmaps=!1}else if(ce){if(Me)n.texStorage2D(e.TEXTURE_2D,Ce,P,te.width,te.height);if(Se)Ft(_,te,_e,Ne)}else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,_e,Ne,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(ce&&Me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,P,re[0].width,re[0].height,te.depth);for(let de=0,Ve=re.length;de<Ve;de++)if(j=re[de],_.format!==pi)if(_e!==null)if(ce){if(Se)if(_.layerUpdates.size>0){let Te=$l(j.width,j.height,_.format,_.type);for(let Ee of _.layerUpdates){let Je=j.data.subarray(Ee*Te/j.data.BYTES_PER_ELEMENT,(Ee+1)*Te/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,Ee,j.width,j.height,1,_e,Je)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,te.depth,_e,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,P,j.width,j.height,te.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(Se)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,te.depth,_e,Ne,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,P,j.width,j.height,te.depth,0,_e,Ne,j.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(ce&&Me)n.texStorage2D(e.TEXTURE_2D,Ce,P,re[0].width,re[0].height);for(let de=0,Ve=re.length;de<Ve;de++)if(j=re[de],_.format!==pi)if(_e!==null)if(ce){if(Se)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,_e,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,P,j.width,j.height,0,j.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,_e,Ne,j.data)}else n.texImage2D(e.TEXTURE_2D,de,P,j.width,j.height,0,_e,Ne,j.data)}else if(_.isDataArrayTexture)if(ce){if(Me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,P,te.width,te.height,te.depth);if(Se)if(_.layerUpdates.size>0){let de=$l(te.width,te.height,_.format,_.type);for(let Ve of _.layerUpdates){let Te=te.data.subarray(Ve*de/te.data.BYTES_PER_ELEMENT,(Ve+1)*de/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ve,te.width,te.height,1,_e,Ne,Te)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(_.isData3DTexture)if(ce){if(Me)n.texStorage3D(e.TEXTURE_3D,Ce,P,te.width,te.height,te.depth);if(Se)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)}else n.texImage3D(e.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(_.isFramebufferTexture){if(Me)if(ce)n.texStorage2D(e.TEXTURE_2D,Ce,P,te.width,te.height);else{let de=te.width,Ve=te.height;for(let Te=0;Te<Ce;Te++)n.texImage2D(e.TEXTURE_2D,Te,P,de,Ve,0,_e,Ne,null),de>>=1,Ve>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==de){de.appendChild(te),d.add(_),de.onpaint=(Je)=>{let At=Je.changedElements;for(let Mt of d)if(At.includes(Mt.image))Mt.needsUpdate=!0},de.requestPaint();return}let Ve;try{Ve=de.getElementImageDefaultSize(te)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;de.requestPaint();return}let Te=Math.ceil(Ve.width),Ee=Math.ceil(Ve.height);if(Te===0||Ee===0)return;if(Me||E.__width!==Te||E.__height!==Ee)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Te,Ee,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=Te,E.__height=Ee;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Te,height:Ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&Me){let de=Kt(re[0]);n.texStorage2D(e.TEXTURE_2D,Ce,P,de.width,de.height)}for(let de=0,Ve=re.length;de<Ve;de++)if(j=re[de],ce){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,_e,Ne,j)}else n.texImage2D(e.TEXTURE_2D,de,P,_e,Ne,j);_.generateMipmaps=!1}else if(ce){if(Me){let de=Kt(te);n.texStorage2D(e.TEXTURE_2D,Ce,P,de.width,de.height)}if(Se)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ne,te)}else n.texImage2D(e.TEXTURE_2D,0,P,_e,Ne,te);if(A(_)&&_.mipmapsAutoUpdate===!0)w(le);if(ye.__version=me.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function mn(E,_,W){if(_.image.length!==6)return;let le=Xe(E,_),se=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+W);let me=i.get(se);if(se.version!==me.__version||le===!0){n.activeTexture(e.TEXTURE0+W);let ye=it.getPrimaries(it.workingColorSpace),K=_.colorSpace===Zi?null:it.getPrimaries(_.colorSpace),te=_.colorSpace===Zi||ye===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _e=_.isCompressedTexture||_.image[0].isCompressedTexture,Ne=_.image[0]&&_.image[0].isDataTexture,P=[];for(let Ee=0;Ee<6;Ee++){if(!_e&&!Ne)P[Ee]=S(_.image[Ee],!0,s.maxCubemapSize);else P[Ee]=Ne?_.image[Ee].image:_.image[Ee];P[Ee]=He(_,P[Ee])}let j=P[0],re=r.convert(_.format,_.colorSpace),ce=r.convert(_.type),Me=T(_.internalFormat,re,ce,_.normalized,_.colorSpace),Se=_.isVideoTexture!==!0,Ce=me.__version===void 0||le===!0,de=se.dataReady,Ve=M(_,j);mt(e.TEXTURE_CUBE_MAP,_);let Te;if(_.isDepthTexture){if(Me=g(_.format===zn,_.type),Ce)if(Se)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,j.width,j.height,0,re,ce,null)}else if(_e){if(Se&&Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,Me,j.width,j.height);for(let Ee=0;Ee<6;Ee++){Te=P[Ee].mipmaps;for(let Je=0;Je<Te.length;Je++){let At=Te[Je];if(_.format!==pi)if(re!==null)if(Se){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,0,0,At.width,At.height,re,At.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,Me,At.width,At.height,0,At.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,0,0,At.width,At.height,re,ce,At.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,Me,At.width,At.height,0,re,ce,At.data)}}}else{if(Te=_.mipmaps,Se&&Ce){if(Te.length>0)Ve++;let Ee=Kt(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ne){if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,P[Ee].width,P[Ee].height,re,ce,P[Ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,P[Ee].width,P[Ee].height,0,re,ce,P[Ee].data);for(let Je=0;Je<Te.length;Je++){let Mt=Te[Je].image[Ee].image;if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,0,0,Mt.width,Mt.height,re,ce,Mt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,Me,Mt.width,Mt.height,0,re,ce,Mt.data)}}else{if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,ce,P[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,re,ce,P[Ee]);for(let Je=0;Je<Te.length;Je++){let At=Te[Je];if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,0,0,re,ce,At.image[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,Me,re,ce,At.image[Ee])}}}if(A(_)&&_.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(me.__version=se.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function Tt(E,_,W,le,se,me){let ye=r.convert(W.format,W.colorSpace),K=r.convert(W.type),te=T(W.internalFormat,ye,K,W.normalized,W.colorSpace),_e=i.get(_),Ne=i.get(W);if(Ne.__renderTarget=_,!_e.__hasExternalTextures){let P=Math.max(1,_.width>>me),j=Math.max(1,_.height>>me);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,me,te,P,j,_.depth,0,ye,K,null);else n.texImage2D(se,me,te,P,j,0,ye,K,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),ht(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,se,Ne.__webglTexture,0,pe(_));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,le,se,Ne.__webglTexture,me);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(E,_,W){if(e.bindRenderbuffer(e.RENDERBUFFER,E),_.depthBuffer){let le=_.depthTexture,se=le&&le.isDepthTexture?le.type:null,me=g(_.stencilBuffer,se),ye=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ht(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(_),me,_.width,_.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(_),me,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,me,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,E)}else{let le=_.textures;for(let se=0;se<le.length;se++){let me=le[se],ye=r.convert(me.format,me.colorSpace),K=r.convert(me.type),te=T(me.internalFormat,ye,K,me.normalized,me.colorSpace);if(ht(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(_),te,_.width,_.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(_),te,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,te,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vt(E,_,W){let le=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(_.depthTexture);se.__renderTarget=_;let me=le?_.depthTexture.image[0]:_.depthTexture.image;if(!se.__webglTexture||me.width!==_.width||me.height!==_.height)me.width=_.width,me.height=_.height,_.depthTexture.needsUpdate=!0;if(le)fe(_.depthTexture,0);else V(_.depthTexture,0);let ye=se.__webglTexture,K=pe(_),te=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,_e=_.depthTexture.format===zn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===$i)if(ht(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,te,ye,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,te,ye,0);else if(_.depthTexture.format===zn)if(ht(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,te,ye,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,te,ye,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(E){let _=i.get(E),W=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let le=E.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(le){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=le}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)vt(_.__webglFramebuffer[le],E,le);else if(E.texture.mipmaps.length>0)vt(_.__webglFramebuffer[0],E,0);else vt(_.__webglFramebuffer,E,0);else if(W){_.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[le]),_.__webglDepthbuffer[le]===void 0)_.__webglDepthbuffer[le]=e.createRenderbuffer(),Ht(_.__webglDepthbuffer[le],E,!1);else{let se=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,me)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Ht(_.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,me)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function $e(E,_,W){let le=i.get(E);if(_!==void 0)Tt(le.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)Vt(E)}function O(E){let _=E.texture,W=i.get(E),le=i.get(_);E.addEventListener("dispose",D),R(E);let se=E.textures,me=E.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(!ye){if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture();le.__version=_.version,a.memory.textures++}if(me){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let te=0;te<_.mipmaps.length;te++)W.__webglFramebuffer[K][te]=e.createFramebuffer()}else W.__webglFramebuffer[K]=e.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)W.__webglFramebuffer[K]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(ye)for(let K=0,te=se.length;K<te;K++){let _e=i.get(se[K]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&ht(E)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<se.length;K++){let te=se[K];W.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let _e=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),P=T(te.internalFormat,_e,Ne,te.normalized,te.colorSpace,E.isXRRenderTarget===!0),j=pe(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,P,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,W.__webglColorRenderbuffer[K])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(W.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){n.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),mt(e.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Tt(W.__webglFramebuffer[K][te],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else Tt(W.__webglFramebuffer[K],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(A(_))w(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(ye){for(let K=0,te=se.length;K<te;K++){let _e=se[K],Ne=i.get(_e),P=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)P=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Ne.__webglTexture),mt(P,_e),Tt(W.__webglFramebuffer,E,_e,e.COLOR_ATTACHMENT0+K,P,0),A(_e))w(P)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)K=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(K,le.__webglTexture),mt(K,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Tt(W.__webglFramebuffer[te],E,_,e.COLOR_ATTACHMENT0,K,te);else Tt(W.__webglFramebuffer,E,_,e.COLOR_ATTACHMENT0,K,0);if(A(_))w(K);else if(_.mipmaps.length>0)e.texParameteri(K,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)Vt(E)}function tn(E){let _=E.textures;for(let W=0,le=_.length;W<le;W++){let se=_[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let me=b(E),ye=i.get(se).__webglTexture;n.bindTexture(me,ye),w(me),n.unbindTexture()}}}let ct=[];function Lt(E){if(E.samples>0){if(ht(E)===!1){let{textures:_,width:W,height:le}=E,se=e.COLOR_BUFFER_BIT,me=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(E),K=_.length>1;if(K)for(let _e=0;_e<_.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<_.length;_e++){if(E.resolveDepthBuffer){if(E.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ne=i.get(_[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ne,0)}if(e.blitFramebuffer(0,0,W,le,0,0,W,le,se,e.NEAREST),l===!0){if(ct.length=0,ct.push(e.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)ct.push(me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ct)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let _e=0;_e<_.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ne=i.get(_[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,Ne,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function pe(E){return Math.min(s.maxSamples,E.samples)}function ht(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Oe(E){let _=a.render.frame;if(h.get(E)!==_)h.set(E,_),E.update()}function He(E,_){let{colorSpace:W,format:le,type:se}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return _;if(W!==fl&&W!==Zi)if(it.getTransfer(W)===bt){if(le!==pi||se!==kn)We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ze("WebGLTextures: Unsupported texture color space:",W);return _}function Kt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=ie,this.resetTextureUnits=Q,this.getTextureUnits=be,this.setTextureUnits=he,this.setTexture2D=V,this.setTexture2DArray=xe,this.setTexture3D=ue,this.setTextureCube=fe,this.rebindTextures=$e,this.setupRenderTarget=O,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ht,this.dispose=X}function rx(e,t){function n(i,s=Zi){let r,a=it.getTransfer(s);if(i===kn)return e.UNSIGNED_BYTE;if(i===Po)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Lo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return e.BYTE;if(i===Hh)return e.SHORT;if(i===ar)return e.UNSIGNED_SHORT;if(i===Io)return e.INT;if(i===Ci)return e.UNSIGNED_INT;if(i===Pn)return e.FLOAT;if(i===fn)return e.HALF_FLOAT;if(i===Vh)return e.ALPHA;if(i===qh)return e.RGB;if(i===pi)return e.RGBA;if(i===$i)return e.DEPTH_COMPONENT;if(i===zn)return e.DEPTH_STENCIL;if(i===Xh)return e.RED;if(i===Do)return e.RED_INTEGER;if(i===Yi)return e.RG;if(i===No)return e.RG_INTEGER;if(i===Uo)return e.RGBA_INTEGER;if(i===aa||i===oa||i===la||i===ca)if(a===bt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Oo||i===Bo||i===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Ho||i===Go||i===Wo||i===Vo||i===ha||i===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Ho)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wo)return r.COMPRESSED_R11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return r.COMPRESSED_RG11_EAC;if(i===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xo||i===$o||i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===ol||i===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===al)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===hl||i===ua||i===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===fi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class $u{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ln(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yu extends mi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,x=typeof XRWebGLBinding<"u",y=new $u,p={},m=t.getContextAttributes(),S=null,A=null,w=[],b=[],T=new ke,g=null,M=null,R=new gn;R.viewport=new xt;let B=new gn;B.viewport=new xt;let L=[R,B],D=new Vl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=w[ie];if(oe===void 0)oe=new cr,w[ie]=oe;return oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=w[ie];if(oe===void 0)oe=new cr,w[ie]=oe;return oe.getGripSpace()},this.getHand=function(ie){let oe=w[ie];if(oe===void 0)oe=new cr,w[ie]=oe;return oe.getHandSpace()};function X(ie){let oe=b.indexOf(ie.inputSource);if(oe===-1)return;let V=w[oe];if(V!==void 0)V.update(ie.inputSource,ie.frame,l||r),V.dispatchEvent({type:ie.type,data:ie.inputSource})}function J(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",F);for(let ie=0;ie<w.length;ie++){let oe=b[ie];if(oe===null)continue;b[ie]=null,w[ie].disconnect(oe)}C=null,N=null,y.reset();for(let ie in p)delete p[ie];if(e.setRenderTarget(S),u=null,d=null,h=null,i=null,A=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),M!==null){let ie=M.camera;ie.fov=M.fov,ie.zoom=M.zoom,ie.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(s=ie,n.isPresenting===!0)We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(a=ie,n.isPresenting===!0)We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",J),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(T),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,V),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new ln(u.framebufferWidth,u.framebufferHeight,{format:pi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let V=null,xe=null,ue=null;if(m.depth)ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=m.stencil?zn:$i,xe=m.stencil?fi:Ci;let fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new ln(d.textureWidth,d.textureHeight,{format:pi,type:kn,depthTexture:new jn(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function F(ie){for(let oe=0;oe<ie.removed.length;oe++){let V=ie.removed[oe],xe=b.indexOf(V);if(xe>=0)b[xe]=null,w[xe].disconnect(V)}for(let oe=0;oe<ie.added.length;oe++){let V=ie.added[oe],xe=b.indexOf(V);if(xe===-1){for(let fe=0;fe<w.length;fe++)if(fe>=b.length){b.push(V),xe=fe;break}else if(b[fe]===null){b[fe]=V,xe=fe;break}if(xe===-1)break}let ue=w[xe];if(ue)ue.connect(V)}}function ee(ie,oe){if(oe===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:oe,far:V}=ie;if(y.texture!==null){if(y.depthNear>0)oe=y.depthNear;if(y.depthFar>0)V=y.depthFar}if(D.near=B.near=R.near=oe,D.far=B.far=R.far=V,C!==D.near||N!==D.far)i.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,N=D.far;D.layers.mask=ie.layers.mask|6,R.layers.mask=D.layers.mask&-5,B.layers.mask=D.layers.mask&-3;let xe=ie.parent,ue=D.cameras;ee(D,xe);for(let fe=0;fe<ue.length;fe++)ee(ue[fe],xe);if(D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&ie.isPerspectiveCamera)M={camera:ie,fov:ie.fov,zoom:ie.zoom};Z(ie,D,xe)};function Z(ie,oe,V){if(V===null)ie.matrix.copy(oe.matrixWorld);else ie.matrix.copy(V.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(oe.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(oe.projectionMatrix),ie.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=ea*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return D},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(ie){if(o=ie,d!==null)d.fixedFoveation=ie;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=ie},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(D)},this.getCameraTexture=function(ie){return p[ie]};let Q=null;function be(ie,oe){if(c=oe.getViewerPose(l||r),f=oe,c!==null){let V=c.views;if(u!==null)e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A);let xe=!1;if(V.length!==D.cameras.length)D.cameras.length=0,xe=!0;for(let qe=0;qe<V.length;qe++){let Be=V[qe],mt=null;if(u!==null)mt=u.getViewport(Be);else{let Et=h.getViewSubImage(d,Be);if(mt=Et.viewport,qe===0)e.setRenderTargetTextures(A,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(A)}let Xe=L[qe];if(Xe===void 0)Xe=new gn,Xe.layers.enable(qe),Xe.viewport=new xt,L[qe]=Xe;if(Xe.matrix.fromArray(Be.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Be.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(mt.x,mt.y,mt.width,mt.height),qe===0)D.matrix.copy(Xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);if(xe===!0)D.cameras.push(Xe)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let qe=h.getDepthInformation(V[0]);if(qe&&qe.isValid&&qe.texture)y.init(qe,i.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<V.length;qe++){let Be=V[qe].camera;if(Be){let mt=p[Be];if(!mt)mt=new ya,p[Be]=mt;let Xe=h.getCameraImage(Be);mt.sourceTexture=Xe}}}}for(let V=0;V<w.length;V++){let xe=b[V],ue=w[V];if(xe!==null&&ue!==void 0)ue.update(xe,oe,l||r)}if(Q)Q(ie,oe);if(oe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:oe});f=null}let he=new Pu;he.setAnimationLoop(be),this.setAnimationLoop=function(ie){Q=ie},this.dispose=function(){}}}var lx=new ft,Zu=new Ye;Zu.set(-1,0,0,0,1,0,0,0,1);function cx(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,Rl(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,S,A,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),d(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)f(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),x(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),y(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,S,A);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let S=t.get(m),{envMap:A,envMapRotation:w}=S;if(A){if(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Zu);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,A){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function d(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function f(p,m,S){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,m){if(m.matcap)p.matcap.value=m.matcap}function y(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hx(e,t,n,i){let s={},r={};function a(S,A){let w=A.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,A){let w=s[S.id];if(w===void 0)x(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p);let b=A.program;i.updateUBOMapping(S,b);let T=t.render.frame;if(r[S.id]!==T)c(S),r[S.id]=T}function l(S){let A=e.createBuffer(),{__size:w,usage:b}=S;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,b),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],{uniforms:w,__cache:b}=S;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let T=0,g=w.length;T<g;T++){let M=w[T];if(Array.isArray(M))for(let R=0,B=M.length;R<B;R++)h(M[R],T,R,b);else h(M,T,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,A,w,b){if(u(S,A,w,b)===!0){let{__offset:T,value:g}=S;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let B=g[R],L=y(B,!0);d(B,S.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,w){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(S.isMatrix3)A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(S))A.set(S.subarray(0,A.length-w),w);else S.toArray(A,w)}function u(S,A,w,b){let T=S.value,g=A+"_"+w;if(Array.isArray(T)){if(b[g]===void 0)b[g]=[];let M=b[g],R=!1;for(let B=0;B<T.length;B++)if(f(T[B],M,B)===!0)R=!0;return R}return f(T,b,g)}function f(S,A,w){if(A[w]===void 0){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(ArrayBuffer.isView(S))A[w]=S.slice();else A[w]=S.clone();return!0}else{let b=A[w];if(typeof S==="number"||typeof S==="boolean"){if(b!==S)return A[w]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(b.equals(S)===!1)return b.copy(S),!0}return!1}function x(S){let A=S.uniforms,w=0,b=16;for(let g=0,M=A.length;g<M;g++){let R=Array.isArray(A[g])?A[g]:[A[g]];for(let B=0,L=R.length;B<L;B++){let D=R[B],C=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(A[g])||Array.isArray(D.value),X=w;for(let F=0,ee=C.length;F<ee;F++){let Z=C[F],Q=y(Z,N),be=w%b,he=be%Q.boundary,ie=be+he;if(w+=he,ie!==0&&b-ie<Q.storage)w+=b-ie;if(F===0)X=w;w+=Q.storage}let J=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new J((w-X)/Float32Array.BYTES_PER_ELEMENT),D.__offset=X}}let T=w%b;if(T>0)w+=b-T;return S.__size=w,S.__cache={},this}function y(S,A){let w={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")w.boundary=4,w.storage=4;else if(S.isVector2)w.boundary=8,w.storage=8;else if(S.isVector3||S.isColor)w.boundary=16,w.storage=12;else if(S.isVector4)w.boundary=16,w.storage=16;else if(S.isMatrix3)w.boundary=16,w.storage=48;else if(S.isMatrix4)w.boundary=16,w.storage=64;else if(S.isTexture)We("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))w.boundary=16,w.storage=S.byteLength;else We("WebGLRenderer: Unsupported uniform value type.",S);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(S){let A=S.target;A.removeEventListener("dispose",p),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function dx(){if(Qn===null)Qn=new fr(ux,16,16,Yi,fn),Qn.name="DFG_LUT",Qn.minFilter=In,Qn.magFilter=In,Qn.wrapS=sa,Qn.wrapT=sa,Qn.generateMipmaps=!1,Qn.needsUpdate=!0;return Qn}class jl{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=kn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=u,y=new Set([Uo,No,Do]),p=new Set([kn,Ci,ar,fi,Po,Lo]),m=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,T=[],g=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,L=null,D=null,C=null,N=null;this._outputColorSpace=Ii;let X=0,J=0,F=null,ee=-1,Z=null,Q=new xt,be=new xt,he=null,ie=new je(0),oe=0,{width:V,height:xe}=t,ue=1,fe=null,Ze=null,qe=new xt(0,0,V,xe),Be=new xt(0,0,V,xe),mt=!1,Xe=new Vi,Et=new ga,Ft=!1,zt=!1,mn=new ft,Tt=new H,Ht=new xt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function $e(){return F===null?ue:1}let O=n;function tn(v,I){return t.getContext(v,I)}let ct,Lt,pe,ht,Oe,He,Kt,E,_,W,le,se,me,ye,K,te,_e,Ne,P,j,re,ce,Me;try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${lh}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){if(O=tn("webgl2",v),O===null)if(tn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(v){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze("WebGLRenderer: "+v.message),v}function Se(){if(ct=new Sg(O),ct.init(),re=new rx(O,ct),Lt=new dg(O,ct,e,re),pe=new ix(O,ct),Lt.reversedDepthBuffer&&d)pe.buffers.depth.setReversed(!0);D=O.createFramebuffer(),C=O.createFramebuffer(),N=O.createFramebuffer(),ht=new Tg(O),Oe=new W0,He=new sx(O,ct,pe,Oe,Lt,re,ht),Kt=new Mg(R),E=new Ef(O),ce=new hg(O,E),_=new wg(O,E,ht,ce),W=new Rg(O,_,E,ce,ht),Ne=new Ag(O,Lt,He),K=new fg(Oe),le=new G0(R,Kt,ct,Lt,ce,K),se=new cx(R,Oe),me=new q0,ye=new K0(ct),_e=new cg(R,Kt,pe,W,f,o),te=new nx(R,W,Lt),Me=new hx(O,ht,Lt,pe),P=new ug(O,ct,ht),j=new Eg(O,ct,ht),ht.programs=le.programs,R.capabilities=Lt,R.extensions=ct,R.properties=Oe,R.renderLists=me,R.shadowMap=te,R.state=pe,R.info=ht}if(x!==kn)M=new Ig(x,t.width,t.height,a,i,s);let Ce=new Yu(R,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=ct.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=ct.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(v){if(v===void 0||v===ue)return;ue=v,this.setSize(V,xe,!1)},this.getSize=function(v){return v.set(V,xe)},this.setSize=function(v,I,q=!0){if(Ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}if(V=v,xe=I,t.width=Math.floor(v*ue),t.height=Math.floor(I*ue),q===!0)t.style.width=v+"px",t.style.height=I+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(V*ue,xe*ue).floor()},this.setDrawingBufferSize=function(v,I,q){if(V=v,xe=I,ue=q,t.width=Math.floor(v*q),t.height=Math.floor(I*q),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,v,I)},this.setEffects=function(v){if(x===kn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Q)},this.getViewport=function(v){return v.copy(qe)},this.setViewport=function(v,I,q,G){if(v.isVector4)qe.set(v.x,v.y,v.z,v.w);else qe.set(v,I,q,G);pe.viewport(Q.copy(qe).multiplyScalar($e()).round())},this.getScissor=function(v){return v.copy(Be)},this.setScissor=function(v,I,q,G){if(v.isVector4)Be.set(v.x,v.y,v.z,v.w);else Be.set(v,I,q,G);pe.scissor(be.copy(Be).multiplyScalar($e()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(v){pe.setScissorTest(mt=v)},this.setOpaqueSort=function(v){fe=v},this.setTransparentSort=function(v){Ze=v},this.getClearColor=function(v){return v.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,q=!0){let G=0;if(v){let z=!1;if(F!==null){let ge=F.texture.format;z=y.has(ge)}if(z){let ge=F.texture.type,Ie=p.has(ge),ve=_e.getClearColor(),we=_e.getClearAlpha(),{r:Fe,g:Ge,b:nt}=ve;if(Ie)m[0]=Fe,m[1]=Ge,m[2]=nt,m[3]=we,O.clearBufferuiv(O.COLOR,0,m);else S[0]=Fe,S[1]=Ge,S[2]=nt,S[3]=we,O.clearBufferiv(O.COLOR,0,S)}else G|=O.COLOR_BUFFER_BIT}if(I)G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),L=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),M!==null)M.dispose();_e.dispose(),me.dispose(),ye.dispose(),He.dispose(),Oe.dispose(),Kt.dispose(),W.dispose(),_.dispose(),ce.dispose(),Me.dispose(),le.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ds),Ce.removeEventListener("sessionend",qs),ii.stop()};function de(v){v.preventDefault(),Ml("WebGLRenderer: Context Lost."),B=!0}function Ve(){Ml("WebGLRenderer: Context Restored."),B=!1;let v=ht.autoReset,I=te.enabled,q=te.autoUpdate,G=te.needsUpdate,z=te.type;Se(),ht.autoReset=v,te.enabled=I,te.autoUpdate=q,te.needsUpdate=G,te.type=z}function Te(v){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ee(v){let I=v.target;I.removeEventListener("dispose",Ee),Je(I)}function Je(v){At(v),Oe.remove(v)}function At(v){let I=Oe.get(v).programs;if(I!==void 0){if(I.forEach(function(q){le.releaseProgram(q)}),v.isShaderMaterial||v.isNodeMaterial)le.releaseShaderCache(v)}}this.renderBufferDirect=function(v,I,q,G,z,ge){if(I===null)I=vt;let Ie=z.isMesh&&z.matrixWorld.determinantAffine()<0,ve=pt(v,I,q,G,z);pe.setMaterial(G,Ie);let we=q.index,Fe=1;if(G.wireframe===!0){if(we=_.getWireframeAttribute(q),we===void 0)return;Fe=2}let Ge=q.drawRange,nt=q.attributes.position,De=Ge.start*Fe,et=(Ge.start+Ge.count)*Fe;if(ge!==null)De=Math.max(De,ge.start*Fe),et=Math.min(et,(ge.start+ge.count)*Fe);if(we!==null)De=Math.max(De,0),et=Math.min(et,we.count);else if(nt!==void 0&&nt!==null)De=Math.max(De,0),et=Math.min(et,nt.count);let Bt=et-De;if(Bt<0||Bt===1/0)return;ce.setup(z,G,ve,q,we);let St,_t=P;if(we!==null)St=E.get(we),_t=j,_t.setIndex(St);if(z.isMesh)if(G.wireframe===!0)pe.setLineWidth(G.wireframeLinewidth*$e()),_t.setMode(O.LINES);else _t.setMode(O.TRIANGLES);else if(z.isLine){let nn=G.linewidth;if(nn===void 0)nn=1;if(pe.setLineWidth(nn*$e()),z.isLineSegments)_t.setMode(O.LINES);else if(z.isLineLoop)_t.setMode(O.LINE_LOOP);else _t.setMode(O.LINE_STRIP)}else if(z.isPoints)_t.setMode(O.POINTS);else if(z.isSprite)_t.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(!ct.get("WEBGL_multi_draw")){let{_multiDrawStarts:nn,_multiDrawCounts:Le,_multiDrawCount:un}=z,dt=we?E.get(we).bytesPerElement:1,Oi=Oe.get(G).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)Oi.setValue(O,"_gl_DrawID",sn),_t.render(nn[sn]/dt,Le[sn])}else _t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)_t.renderInstances(De,Bt,z.count);else if(q.isInstancedBufferGeometry){let nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,nn);_t.renderInstances(De,Bt,Le)}else _t.render(De,Bt)};function Mt(v,I,q,G){if(L!==null&&v.isNodeMaterial)L.setObject(G,v);if(Ft===!0)K.setState(v,q,!1);if(v.transparent===!0&&v.side===kt&&v.forceSinglePass===!1)v.side=en,v.needsUpdate=!0,Re(v,I,G),v.side=Cs,v.needsUpdate=!0,Re(v,I,G),v.side=kt;else Re(v,I,G)}this.compile=function(v,I,q=null){if(q===null)q=v;if(L!==null)L.renderStart(v,I,q);if(b=ye.get(q),b.init(I),g.push(b),q.traverseVisible(function(z){if(z.isLight&&z.layers.test(I.layers)){if(b.pushLight(z),z.castShadow)b.pushShadow(z)}}),v!==q)v.traverseVisible(function(z){if(z.isLight&&z.layers.test(I.layers)){if(b.pushLight(z),z.castShadow)b.pushShadow(z)}});if(b.setupLights(),L!==null)L.updateLights(b.state.lightsArray);if(zt=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,zt),Ft===!0)K.setGlobalState(this.clippingPlanes,I);if(L!==null)te.render(b.state.shadowsArray,q,I);let G=new Set;if(v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ge=z.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let ve=ge[Ie];Mt(ve,q,I,z),G.add(ve)}else Mt(ge,q,I,z),G.add(ge)}),b=g.pop(),L!==null)L.renderEnd();return G},this.compileAsync=function(v,I,q=null){let G=this.compile(v,I,q);return new Promise((z)=>{function ge(){if(G.forEach(function(Ie){let we=Oe.get(Ie).currentProgram;if(we===void 0||we.isReady())G.delete(Ie)}),G.size===0){z(v);return}setTimeout(ge,10)}if(ct.get("KHR_parallel_shader_compile")!==null)ge();else setTimeout(ge,10)})};let us=null;function Vs(v){if(us)us(v)}function ds(){ii.stop()}function qs(){ii.start()}let ii=new Pu;if(ii.setAnimationLoop(Vs),typeof self<"u")ii.setContext(self);this.setAnimationLoop=function(v){us=v,Ce.setAnimationLoop(v),v===null?ii.stop():ii.start()},Ce.addEventListener("sessionstart",ds),Ce.addEventListener("sessionend",qs),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(L!==null)L.renderStart(v,I);let q=Ce.enabled===!0&&Ce.isPresenting===!0,G=M!==null&&(F===null||q)&&M.begin(R,F);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(I);I=Ce.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,I,F);if(b=ye.get(v,g.length),b.init(I),b.state.textureUnits=He.getTextureUnits(),g.push(b),mn.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera)Et.setFromArrayCamera(I);else Xe.setFromProjectionMatrix(mn,bl,I.reversedDepth);if(zt=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,zt),w=me.get(v,T.length),w.init(),T.push(w),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();if(Ie!==null)Xs(Ie,I,-1/0,R.sortObjects)}if(Xs(v,I,0,R.sortObjects),w.finish(),L!==null)L.updateLights(b.state.lightsArray);if(R.sortObjects===!0)w.sort(fe,Ze);if(Vt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Vt)_e.addToRenderList(w,v);if(this.info.autoReset===!0)this.info.reset();if(Ft===!0)K.beginShadows();let z=b.state.shadowsArray;if(te.render(z,v,I),Ft===!0)K.endShadows();if((G&&M.hasRenderPass())===!1){let Ie=w.opaque,ve=w.transmissive;if(b.setupLights(),I.isArrayCamera){let we=I.cameras;if(ve.length>0)for(let Fe=0,Ge=we.length;Fe<Ge;Fe++){let nt=we[Fe];k(Ie,ve,v,nt)}if(Vt)_e.render(v);for(let Fe=0,Ge=we.length;Fe<Ge;Fe++){let nt=we[Fe];U(w,v,nt,nt.viewport)}}else{if(ve.length>0)k(Ie,ve,v,I);if(Vt)_e.render(v);U(w,v,I)}}if(F!==null&&J===0)He.updateMultisampleRenderTarget(F),He.updateRenderTargetMipmap(F);if(G)M.end(R);if(v.isScene===!0)v.onAfterRender(R,v,I);if(ce.resetDefaultState(),ee=-1,Z=null,g.pop(),g.length>0){if(b=g[g.length-1],He.setTextureUnits(b.state.textureUnits),Ft===!0)K.setGlobalState(R.clippingPlanes,b.state.camera)}else b=null;if(T.pop(),T.length>0)w=T[T.length-1];else w=null;if(L!==null)L.renderEnd()};function Xs(v,I,q,G){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(I)}else if(v.isLight){if(b.pushLight(v),v.castShadow)b.pushShadow(v)}else if(v.isSprite){let Ie=I.isArrayCamera?Et:Xe;if(!v.frustumCulled||v.intersectsFrustum(Ie)){if(G)Ht.setFromMatrixPosition(v.matrixWorld).applyMatrix4(mn);let ve=W.update(v),we=v.material;if(we.visible)w.push(v,ve,we,q,Ht.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Ie=I.isArrayCamera?Et:Xe;if(!v.frustumCulled||v.intersectsFrustum(Ie)){let ve=W.update(v),we=v.material;if(G){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Ht.copy(v.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();Ht.copy(ve.boundingSphere.center)}Ht.applyMatrix4(v.matrixWorld).applyMatrix4(mn)}if(Array.isArray(we)){let Fe=ve.groups;for(let Ge=0,nt=Fe.length;Ge<nt;Ge++){let De=Fe[Ge],et=we[De.materialIndex];if(et&&et.visible)w.push(v,ve,et,q,Ht.z,De,I)}}else if(we.visible)w.push(v,ve,we,q,Ht.z,null,I)}}}let ge=v.children;for(let Ie=0,ve=ge.length;Ie<ve;Ie++)Xs(ge[Ie],I,q,G)}function U(v,I,q,G){let{opaque:z,transmissive:ge,transparent:Ie}=v;if(b.setupLightsView(q),Ft===!0)K.setGlobalState(R.clippingPlanes,q);if(G)pe.viewport(Q.copy(G));if(z.length>0)ne(z,I,q);if(ge.length>0)ne(ge,I,q);if(Ie.length>0)ne(Ie,I,q);pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function k(v,I,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let De=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new ln(1,1,{generateMipmaps:!0,type:De?fn:kn,minFilter:Kn,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ge=b.state.transmissionRenderTarget[G.id],Ie=G.viewport||Q;ge.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),we=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();if(R.setRenderTarget(ge),R.getClearColor(ie),oe=R.getClearAlpha(),oe<1)R.setClearColor(16777215,0.5);if(R.clear(),Vt)_e.render(q);let Ge=R.toneMapping;R.toneMapping=Cn;let nt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(b.setupLightsView(G),Ft===!0)K.setGlobalState(R.clippingPlanes,G);if(ne(v,q,G),He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge),ct.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let et=0,Bt=I.length;et<Bt;et++){let St=I[et],{object:_t,geometry:nn,material:Le,group:un}=St;if(Le.side===kt&&_t.layers.test(G.layers)){let dt=Le.side;Le.side=en,Le.needsUpdate=!0,Y(_t,q,G,nn,Le,un),Le.side=dt,Le.needsUpdate=!0,De=!0}}if(De===!0)He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge)}if(R.setRenderTarget(ve,we,Fe),R.setClearColor(ie,oe),nt!==void 0)G.viewport=nt;R.toneMapping=Ge}function ne(v,I,q){let G=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ge=v.length;z<ge;z++){let Ie=v[z],{object:ve,geometry:we,group:Fe}=Ie,Ge=Ie.material;if(Ge.allowOverride===!0&&G!==null)Ge=G;if(ve.layers.test(q.layers))Y(ve,I,q,we,Ge,Fe)}}function Y(v,I,q,G,z,ge){if(L!==null&&z.isNodeMaterial)L.setObject(v,z);if(v.onBeforeRender(R,I,q,G,z,ge),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,I,q,G,v,ge),z.transparent===!0&&z.side===kt&&z.forceSinglePass===!1)z.side=en,z.needsUpdate=!0,R.renderBufferDirect(q,I,G,z,v,ge),z.side=Cs,z.needsUpdate=!0,R.renderBufferDirect(q,I,G,z,v,ge),z.side=kt;else R.renderBufferDirect(q,I,G,z,v,ge);v.onAfterRender(R,I,q,G,z,ge)}function ae(v){let I=0;for(let q of v)if(q.texture!==null)I++;return I}function Re(v,I,q){if(I.isScene!==!0)I=vt;let G=Oe.get(v),z=b.state.lights,ge=b.state.shadowsArray,Ie=z.state.version,ve=le.getParameters(v,z.state,ge,I,q,b.state.lightProbeGridArray),we=le.getProgramCacheKey(ve),Fe=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let Ge=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(G.envMap=Kt.get(v.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Fe===void 0)v.addEventListener("dispose",Ee),Fe=new Map,G.programs=Fe,G.programVariants=new Map;let nt=Fe.get(we);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===Ie)return at(v,ve),nt}else{if(ve.uniforms=le.getUniforms(v),L!==null&&v.isNodeMaterial)L.build(v,q,ve);v.onBeforeCompile(ve,R),nt=le.acquireProgram(ve,we),Fe.set(we,nt),G.uniforms=ve.uniforms}let De=G.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)De.clippingPlanes=K.uniform;if(at(v,ve),G.needsLights=ot(v),G.lightsStateVersion=Ie,G.needsLights)De.ambientLightColor.value=z.state.ambient,De.sunLights.value=z.state.sun,De.sunLightShadows.value=z.state.sunShadow,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.sunShadowMatrix.value=z.state.sunShadowMatrix,De.sunShadowCascade.value=z.state.sunShadowCascade,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix;return G.numLightProbeGrids=ae(b.state.lightProbeGridArray),G.currentProgram=nt,G.uniformsList=null,nt}function Pe(v,I,q,G,z){let ge=Oe.get(v),Ie=ge.currentProgram.id+","+G+","+z,ve=ge.programVariants.get(Ie);if(ve===void 0)ve=Re(v,I,q),ge.programVariants.set(Ie,ve);else ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=z;return ve}function Ke(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=vr.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function at(v,I){let q=Oe.get(v);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function pt(v,I,q,G,z){if(I.isScene!==!0)I=vt;He.resetTextureUnits();let ge=I.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,ve=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:it.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=Kt.get(G.envMap||Ie,we),Ge=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,Bt=!!q.morphAttributes.color,St=Cn;if(G.toneMapped){if(F===null||F.isXRRenderTarget===!0)St=R.toneMapping}let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=_t!==void 0?_t.length:0,Le=Oe.get(G),un=b.state.lights;if(Ft===!0){if(zt===!0||v!==Z){let Rt=v===Z&&G.id===ee;K.setState(G,v,Rt)}}let dt=!1,Oi=!1;if(G.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==un.state.version)dt=!0;else if(z.isBatchedMesh&&Le.batching===!1)dt=!0;else if(!z.isBatchedMesh&&Le.batching===!0)dt=!0;else if(z.isBatchedMesh&&Le.batchingColor===!0&&z._colorsTexture===null)dt=!0;else if(z.isBatchedMesh&&Le.batchingColor===!1&&z._colorsTexture!==null)dt=!0;else if(z.isInstancedMesh&&Le.instancing===!1)dt=!0;else if(!z.isInstancedMesh&&Le.instancing===!0)dt=!0;else if(z.isSkinnedMesh&&Le.skinning===!1)dt=!0;else if(!z.isSkinnedMesh&&Le.skinning===!0)dt=!0;else if(z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null)dt=!0;else if(z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null)dt=!0;else if(z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null)dt=!0;else if(z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null)dt=!0;else if(Le.envMap!==Fe)dt=!0;else if(G.fog===!0&&Le.fog!==ge)dt=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==K.numPlanes||Le.numIntersection!==K.numIntersection))dt=!0;else if(Le.vertexAlphas!==Ge)dt=!0;else if(Le.vertexTangents!==nt)dt=!0;else if(Le.morphTargets!==De)dt=!0;else if(Le.morphNormals!==et)dt=!0;else if(Le.morphColors!==Bt)dt=!0;else if(Le.morphTargetsCount!==nn)dt=!0;else if(Le.numLightProbeGrids!==ae(b.state.lightProbeGridArray))dt=!0;else if(Le.outputColorSpace!==ve||Le.toneMapping!==St)Oi=!0}else dt=!0,Le.__version=G.version;let sn=Le.currentProgram;if(dt===!0||Oi===!0){if(sn=Oi===!0?Pe(G,I,z,ve,St):Re(G,I,z),L&&G.isNodeMaterial)L.onUpdateProgram(G,sn,Le)}let Sr=!1,Mi=!1,Bi=!1,lt=sn.getUniforms(),jt=Le.uniforms;if(pe.useProgram(sn.program))Sr=!0,Mi=!0,Bi=!0;if(G.id!==ee)ee=G.id,Mi=!0;if(Sr||Z!==v){if(pe.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();lt.setValue(O,"projectionMatrix",v.projectionMatrix),lt.setValue(O,"viewMatrix",v.matrixWorldInverse);let Xt=lt.map.cameraPosition;if(Xt!==void 0)Xt.setValue(O,Tt.setFromMatrixPosition(v.matrixWorld));if(Lt.logarithmicDepthBuffer)lt.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)lt.setValue(O,"isOrthographic",v.isOrthographicCamera===!0);if(Z!==v)Z=v,Mi=!0,Bi=!0}if(Le.needsLights){if(un.state.sunShadowMap.length>0)lt.setValue(O,"sunShadowMap",un.state.sunShadowMap,He);if(un.state.directionalShadowMap.length>0)lt.setValue(O,"directionalShadowMap",un.state.directionalShadowMap,He);if(un.state.spotShadowMap.length>0)lt.setValue(O,"spotShadowMap",un.state.spotShadowMap,He);if(un.state.pointShadowMap.length>0)lt.setValue(O,"pointShadowMap",un.state.pointShadowMap,He)}if(z.isSkinnedMesh){lt.setOptional(O,z,"bindMatrix"),lt.setOptional(O,z,"bindMatrixInverse");let Rt=z.skeleton;if(Rt){if(Rt.boneTexture===null)Rt.computeBoneTexture();lt.setValue(O,"boneTexture",Rt.boneTexture,He)}}if(z.isBatchedMesh){if(lt.setOptional(O,z,"batchingTexture"),lt.setValue(O,"batchingTexture",z._matricesTexture,He),lt.setOptional(O,z,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",z._indirectTexture,He),lt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null)lt.setValue(O,"batchingColorTexture",z._colorsTexture,He)}let Nn=q.morphAttributes;if(Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)Ne.update(z,q,sn);if(Mi||Le.receiveShadow!==z.receiveShadow)Le.receiveShadow=z.receiveShadow,lt.setValue(O,"receiveShadow",z.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null)jt.envMapIntensity.value=I.environmentIntensity;if(jt.dfgLUT!==void 0)jt.dfgLUT.value=dx();if(Mi){if(lt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Le.needsLights)ut(jt,Bi);if(ge&&G.fog===!0)se.refreshFogUniforms(jt,ge);if(se.refreshMaterialUniforms(jt,G,ue,xe,b.state.transmissionRenderTarget[v.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Rt=A,Xt=0;for(let Xn of b.state.lightProbeGridArray){if(Xn.texture===null)continue;Rt.textures[Xt]=Xn.texture,Rt.min[Xt]=Xn.boundingBox.min,Rt.max[Xt]=Xn.boundingBox.max,Rt.resolution[Xt]=Xn.resolution,Rt.intensity[Xt]=Xn.intensity,Xt++}for(let Xn in Rt)Rt[Xn].length=Xt;jt.probesSH.value=Rt.textures,jt.probesMin.value=Rt.min,jt.probesMax.value=Rt.max,jt.probesResolution.value=Rt.resolution,jt.probesIntensity.value=Rt.intensity}vr.upload(O,Ke(Le),jt,He)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)vr.upload(O,Ke(Le),jt,He),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)lt.setValue(O,"center",z.center);if(lt.setValue(O,"modelViewMatrix",z.modelViewMatrix),lt.setValue(O,"normalMatrix",z.normalMatrix),lt.setValue(O,"modelMatrix",z.matrixWorld),G.uniformsGroups!==void 0){let Rt=G.uniformsGroups;for(let Xt=0,Xn=Rt.length;Xt<Xn;Xt++){let yc=Rt[Xt];Me.update(yc,sn),Me.bind(yc,sn)}}return sn}function ut(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function ot(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,I,q){let G=Oe.get(v);if(G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Oe.get(v.texture).__webglTexture=I,Oe.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let q=Oe.get(v);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,q=0){F=v,X=I,J=q;let G=null,z=!1,ge=!1;if(v){let ve=Oe.get(v);if(ve.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),Q.copy(v.viewport),be.copy(v.scissor),he=v.scissorTest,pe.viewport(Q),pe.scissor(be),pe.setScissorTest(he),ee=-1;return}else if(ve.__webglFramebuffer===void 0)He.setupRenderTarget(v);else if(ve.__hasExternalTextures)He.rebindTextures(v,Oe.get(v.texture).__webglTexture,Oe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ge=v.depthTexture;if(ve.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(v.width!==Ge.image.width||v.height!==Ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(v)}}let we=v.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)ge=!0;let Fe=Oe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Fe[I]))G=Fe[I][q];else G=Fe[I];z=!0}else if(v.samples>0&&He.useMultisampledRTT(v)===!1)G=Oe.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))G=Fe[q];else G=Fe;Q.copy(v.viewport),be.copy(v.scissor),he=v.scissorTest}else Q.copy(qe).multiplyScalar(ue).round(),be.copy(Be).multiplyScalar(ue).round(),he=mt;if(q!==0)G=D;if(pe.bindFramebuffer(O.FRAMEBUFFER,G))pe.drawBuffers(v,G);if(pe.viewport(Q),pe.scissor(be),pe.setScissorTest(he),z){let ve=Oe.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,q)}else if(ge){let ve=I;for(let we=0;we<v.textures.length;we++){let Fe=Oe.get(v.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Fe.__webglTexture,q,ve)}}else if(v!==null&&q!==0){let ve=Oe.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q)}ee=-1};function Ot(v){let I=Oe.get(v);if(I.__readFormat!==v.format||I.__readType!==v.type)I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Lt.textureFormatReadable(v.format),I.__typeReadable=Lt.textureTypeReadable(v.type);return I}if(this.readRenderTargetPixels=function(v,I,q,G,z,ge,Ie,ve=0){if(!(v&&v.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Oe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)we=we[Ie];if(Array.isArray(we))we=we[0];if(we){let Fe=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let Ge=v.textures[ve],{format:nt,type:De}=Ge;if(v.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+ve);let et=Ot(Ge);if(et.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=v.width-G&&(q>=0&&q<=v.height-z))O.readPixels(I,q,G,z,re.convert(nt),re.convert(De),ge)}finally{pe.bindFramebuffer(O.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,I,q,G,z,ge,Ie,ve=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Oe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)we=we[Ie];if(Array.isArray(we))we=we[0];if(we)if(I>=0&&I<=v.width-G&&(q>=0&&q<=v.height-z)){let Fe=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,we);let Ge=v.textures[ve],{format:nt,type:De}=Ge;if(v.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+ve);let et=Ot(Ge);if(et.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Bt),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(I,q,G,z,re.convert(nt),re.convert(De),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(O.READ_FRAMEBUFFER,Fe);let St=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tu(O,St,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Bt),O.deleteSync(St),ge}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,q=0){let G=Math.pow(2,-q),z=Math.floor(v.image.width*G),ge=Math.floor(v.image.height*G),Ie=I!==null?I.x:0,ve=I!==null?I.y:0;He.setTexture2D(v,0),pe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ie,ve,z,ge),pe.unbindTexture()},this.copyTextureToTexture=function(v,I,q=null,G=null,z=0,ge=0){let Ie,ve,we,Fe,Ge,nt,De,et,Bt,St=v.isCompressedTexture?v.mipmaps[ge]:v.image;if(q!==null)Ie=q.max.x-q.min.x,ve=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,Ge=q.min.y,nt=q.isBox3?q.min.z:0;else{let lt=Math.pow(2,-z);if(Ie=Math.floor(v.width*lt),ve=Math.floor(v.height*lt),v.isDataArrayTexture)we=St.depth;else if(v.isData3DTexture)we=Math.floor(St.depth*lt);else we=1;Fe=0,Ge=0,nt=0}if(G!==null)De=G.x,et=G.y,Bt=G.z;else De=0,et=0,Bt=0;let _t=re.convert(I.format),nn=re.convert(I.type),Le;if(I.isData3DTexture)He.setTexture3D(I,0),Le=O.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)He.setTexture2DArray(I,0),Le=O.TEXTURE_2D_ARRAY;else He.setTexture2D(I,0),Le=O.TEXTURE_2D;pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);let un=pe.getParameter(O.UNPACK_ROW_LENGTH),dt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=pe.getParameter(O.UNPACK_SKIP_PIXELS),sn=pe.getParameter(O.UNPACK_SKIP_ROWS),Sr=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);let Mi=v.isDataArrayTexture||v.isData3DTexture,Bi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let lt=Oe.get(v),jt=Oe.get(I),Nn=Oe.get(lt.__renderTarget),Rt=Oe.get(jt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Nn.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Xt=0;Xt<we;Xt++){if(Mi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(v).__webglTexture,z,nt+Xt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,ge,Bt+Xt);O.blitFramebuffer(Fe,Ge,Fe+Ie,Ge+ve,De,et,De+Ie,et+ve,O.DEPTH_BUFFER_BIT,O.NEAREST)}pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Oe.has(v)){let lt=Oe.get(v),jt=Oe.get(I);pe.bindFramebuffer(O.READ_FRAMEBUFFER,C),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let Nn=0;Nn<we;Nn++){if(Mi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,z,nt+Nn);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,z);if(Bi)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,ge,Bt+Nn);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,ge);if(z!==0)O.blitFramebuffer(Fe,Ge,Fe+Ie,Ge+ve,De,et,De+Ie,et+ve,O.COLOR_BUFFER_BIT,O.NEAREST);else if(Bi)O.copyTexSubImage3D(Le,ge,De,et,Bt+Nn,Fe,Ge,Ie,ve);else O.copyTexSubImage2D(Le,ge,De,et,Fe,Ge,Ie,ve)}pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Bi)if(v.isDataTexture||v.isData3DTexture)O.texSubImage3D(Le,ge,De,et,Bt,Ie,ve,we,_t,nn,St.data);else if(I.isCompressedArrayTexture)O.compressedTexSubImage3D(Le,ge,De,et,Bt,St.width,St.height,we,_t,St.data);else O.texSubImage3D(Le,ge,De,et,Bt,Ie,ve,we,_t,nn,St);else if(v.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,ge,De,et,Ie,ve,_t,nn,St.data);else if(v.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,ge,De,et,St.width,St.height,_t,St.data);else O.texSubImage2D(O.TEXTURE_2D,ge,De,et,Ie,ve,_t,nn,St);if(pe.pixelStorei(O.UNPACK_ROW_LENGTH,un),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),pe.pixelStorei(O.UNPACK_SKIP_ROWS,sn),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Sr),ge===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0)O.generateMipmap(Le);pe.unbindTexture()},this.initRenderTarget=function(v){if(Oe.get(v).__webglFramebuffer===void 0)He.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)He.setTextureCube(v,0);else if(v.isData3DTexture)He.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)He.setTexture2DArray(v,0);else He.setTexture2D(v,0);pe.unbindTexture()},this.resetState=function(){X=0,J=0,F=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function Ql(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;if(r[x]===void 0)r[x]=[];r[x].push(d.attributes[x]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==e[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;if(a[x]===void 0)a[x]=[];a[x].push(d.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(n)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ju(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let x=Ju(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Ju(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new wt(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let x=0;x<n;x++){let y=h.getComponent(u,x);o.setComponent(u+d,x,y)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var fx=new Float64Array(1),$b=new Int32Array(fx.buffer);var vn=[{name:"Glutrot",a:"#b3160c",b:"#101012",deco:"#f2efe8",kind:0},{name:"Kobalt",a:"#0b3f9e",b:"#0e1013",deco:"#e8eef6",kind:1},{name:"Safran",a:"#e3a008",b:"#121212",deco:"#141414",kind:2},{name:"Smaragd",a:"#0b6b3a",b:"#0f1210",deco:"#e9c75a",kind:0},{name:"Violett",a:"#4b1f8f",b:"#111014",deco:"#cfd3da",kind:1},{name:"Magenta",a:"#c22a78",b:"#131114",deco:"#f5e9ef",kind:2},{name:"Petrol",a:"#0a7f80",b:"#0e1213",deco:"#ff7a2a",kind:0},{name:"Perlweiß",a:"#d9d6cd",b:"#141518",deco:"#c01f14",kind:1}];async function ju(){let e=await(await fetch("assets/car.bin")).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=4+t,i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={};for(let[o,l]of Object.entries(i.meshes)){let c=new Nt,h=new Int16Array(e,n+l.pos,l.n*4),d=new Float32Array(l.n*3);for(let u=0;u<l.n;u++)for(let f=0;f<3;f++)d[u*3+f]=h[u*4+f]/32767*l.scale;c.setAttribute("position",new wt(d,3)),c.setAttribute("normal",new wt(new Int8Array(e,n+l.nor,l.n*4),4,!0)),c.setAttribute("aCol",new wt(new Uint8Array(e,n+l.col,l.n*4),4,!0)),c.setAttribute("aMat",new wt(new Uint8Array(e,n+l.mat,l.n*4),4,!0)),c.setIndex(new wt(l.n>65535?new Uint32Array(e,n+l.idx,l.i):new Uint16Array(e,n+l.idx,l.i),1)),c.computeBoundingSphere(),s[o]=c}let r=document.createElement("canvas");r.width=64,r.height=128;let a=r.getContext("2d");if(a.filter="blur(5px)",a.fillStyle="#000",a.beginPath(),a.roundRect(12,13,40,102,9),a.fill(),a.fill(),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,64,128);for(let o=0;o<12;o++)a.fillStyle="rgba(0,0,0,.14)",a.beginPath(),a.roundRect(5+o,5+o,54-2*o,118-2*o,12),a.fill()}return{geo:s,wheels:i.wheels,blob:new vi(r)}}function px(e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#f4f2ec",n.beginPath(),n.arc(64,64,60,0,7),n.fill(),n.fillStyle="#111",n.font="italic 900 78px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(e),61,69);let i=new vi(t);return i.anisotropy=8,i}function mx(e){let t=document.createElement("canvas");t.width=512,t.height=120;let n=t.getContext("2d");n.fillStyle="#dedcd4",n.beginPath(),n.roundRect(0,0,512,120,14),n.fill(),n.strokeStyle="#17181a",n.lineWidth=5,n.beginPath(),n.roundRect(7,7,498,106,10),n.stroke(),n.fillStyle="#14459c",n.beginPath(),n.roundRect(10,10,46,100,[8,0,0,8]),n.fill(),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e8e6de",n.font="700 34px system-ui, sans-serif",n.fillText("A",33,84),n.font="600 88px 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif",n.fillStyle="rgba(0,0,0,.3)",n.fillText(`AF · R ${e}${(e*37+11)%90+10}`,286,67),n.fillStyle="#141518",n.fillText(`AF · R ${e}${(e*37+11)%90+10}`,284,64);let i=new vi(t);return i.colorSpace=Ii,i.anisotropy=8,i}var ec=null;function gx(){if(ec)return ec;let e=(s,r,a,o)=>s.translate(r,a,o),t=[],n=[];for(let s of[-1,1])for(let r of[0.44,0.6]){let a=new mr([[0.047,0.16],[0.047,0.01],[0.051,0],[0.057,0],[0.06,0.012],[0.06,0.16]].map(([l,c])=>new ke(l,c)),28);a.rotateX(Math.PI/2),t.push(e(a,s*r,0.3,-1.985));let o=new pr(0.048,20);o.rotateY(Math.PI),n.push(e(o,s*r,0.3,-1.93))}for(let s=-3;s<=3;s++)n.push(e(new Hn(0.014,0.13,0.3),s*0.095,0.16,-1.83));n.push(e(new Hn(1.5,0.012,0.3),0,0.225,-1.84),e(new Hn(0.56,0.15,0.02),0,0.555,-1.945));let i=new Ln(0.52,0.12);return i.rotateY(Math.PI),ec={pipes:Ql(t),dark:Ql(n.map((s)=>s.index?s.toNonIndexed():s)),plate:e(i,0,0.555,-1.957),rain:e(new Hn(0.16,0.045,0.02),0,0.33,-1.94)}}function Ku(e,t,n){let i=t&&!n?new ba({clearcoat:1,clearcoatRoughness:0.03}):new Ki;i.onBeforeCompile=(r)=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol, aMat; varying vec4 vCol, vMat; varying vec3 vO, vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol = aCol; vMat = aMat; vO = position; vON = normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vCol, vMat; varying vec3 vO, vON; uniform vec3 uA, uB, uDeco; uniform float uBrake, uBeam, uLit, uKind; uniform sampler2D uNum; uniform samplerCube uRefl; uniform float uReal;
float kindIs(float k){ return step(abs(vMat.z * 6.375 - k), .3); }`).replace("#include <color_fragment>",`
        float decal = 0.; vec3 base = pow(vCol.rgb, vec3(2.2)); float k1 = kindIs(1.), k2 = kindIs(2.), coat = k1 + k2;
        ${n?"":`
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
        #endif`)};let s=i.onBeforeCompile;return i.onBeforeCompile=(r,a)=>{s(r,a),r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a = 0.;`)},i.transparent=!1,i.customProgramCacheKey=()=>`car${t}${n}`,i}class tc{kit;light;root=new on;body=new on;wheels=[];u;meshes=[];mats=[];lod=-1;shadow;blob;sunLocal=new H;spin=0;rain;num;sign;extra=new on;geo;constructor(e,t,n,i,s){this.kit=e;this.light=t;let r=vn[n%vn.length],a=(m)=>new je(m);this.num=px(i),this.u={uA:{value:a(r.a)},uB:{value:a(r.b)},uDeco:{value:a(r.deco)},uKind:{value:r.kind},uNum:{value:this.num},uBrake:{value:0},uBeam:{value:t.look.lights?1:0},uLit:{value:1},uRefl:{value:null},uReal:{value:0}};let o=Ku(this.u,s,!1),l=Ku(this.u,s,!0),c=new Ki({color:329482,roughness:0.04,metalness:0,transparent:!0,opacity:0.62,blending:ta,blendSrc:na,blendDst:ia,blendSrcAlpha:tr,blendDstAlpha:tr});c.onBeforeCompile=(m)=>{Object.assign(m.uniforms,{uRefl:this.u.uRefl,uReal:this.u.uReal}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform samplerCube uRefl; uniform float uReal;`).replace("#include <opaque_fragment>",`if (uReal > .5) { vec3 rg = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); totalSpecular = reflectedLight.directSpecular + min(textureLod(uRefl, rg, 0.).rgb, vec3(10.)) * EnvironmentBRDF(normal, geometryViewDir, vec3(.045), 1., .04); } outgoingLight = totalSpecular * 1.6 + totalDiffuse; diffuseColor.a = clamp(.5 + dot(totalSpecular, vec3(.4)), 0., 1.);
#include <opaque_fragment>`)};for(let m of[o,l,c])m.envMap=t.env,m.envMapIntensity=1,this.mats.push(m);let h=(m,S,A)=>{let w=new Ct(m,S);return this.meshes.push(w),A.add(w),w},d=h(e.geo.body1,o,this.body),u=h(e.geo.glass1,c,this.body);u.renderOrder=8,this.geo={body:d,glass:u,wheels:[]};for(let[m,S]of Object.entries(e.wheels)){let A=new on,w=new on;if(A.position.set(...S),S[0]<0)w.rotation.y=Math.PI;A.add(w),A.name=m,this.geo.wheels.push(h(e.geo.wheel1,l,w)),this.wheels.push(A),this.root.add(A)}let f=gx(),x=(m)=>{let S=new Ki({envMap:t.env,...m});return S.onBeforeCompile=(A)=>{A.uniforms.uLit=this.u.uLit,A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <aomap_fragment>","reflectedLight.directDiffuse *= uLit; reflectedLight.directSpecular *= uLit;").replace("#include <dithering_fragment>","gl_FragColor.a = 0.;")},S.customProgramCacheKey=()=>"trim",this.mats.push(S),S};this.sign=mx(i),this.rain=x({color:3802371,roughness:0.25,emissive:16716808,emissiveIntensity:0.3});for(let[m,S]of[[f.pipes,x({color:12169896,metalness:1,roughness:0.2,side:kt})],[f.dark,x({color:526602,roughness:0.55,side:kt})],[f.plate,x({map:this.sign,roughness:0.45})],[f.rain,this.rain]])this.extra.add(new Ct(m,S));this.body.add(this.extra),this.root.add(this.body);let y=new Wt({transparent:!0,depthWrite:!1,uniforms:{uL:{value:this.sunLocal},uK:this.u.uLit},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:kt,stencilWrite:!0,stencilRef:1,stencilFunc:gl,stencilZPass:ml,vertexShader:"uniform vec3 uL; void main(){ vec3 p = position; p -= uL * (max(p.y, 0.) / max(.2, uL.y)); p.y = .012; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform float uK; void main(){ gl_FragColor = vec4(.012, .016, .03, .62 * uK); }"});this.shadow=new Ct(e.geo.body2,y),this.shadow.renderOrder=2,this.shadow.frustumCulled=!1;let p=new Ln(2.75,5.7);p.rotateX(-Math.PI/2),this.blob=new Ct(p,new dr({map:e.blob,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.blob.position.y=0.01,this.blob.renderOrder=1,this.root.add(this.shadow,this.blob),this.mats.push(y,this.blob.material),this.setLod(1)}reflect(e){this.u.uRefl.value=e,this.u.uReal.value=e?1:0}paint(e){let t=vn[e%vn.length];this.u.uA.value.set(t.a),this.u.uB.value.set(t.b),this.u.uDeco.value.set(t.deco),this.u.uKind.value=t.kind}setLod(e){if(e===this.lod)return;this.lod=e;let t=this.kit.geo;this.extra.visible=e<2,this.geo.body.geometry=t[`body${e}`],this.geo.glass.geometry=t[`glass${Math.min(1,e)}`];for(let n of this.geo.wheels)n.geometry=t[`wheel${Math.min(1,e)}`]}update(e){this.body.rotation.set(e.pitch,0,e.roll,"YXZ"),this.spin+=Math.min(e.travel/0.36,1.1);for(let t of this.wheels){let n=t.name.startsWith("WheelFront"),i=t.children[0];t.rotation.y=n?e.steer:0,i.children[0].rotation.x=(i.rotation.y?-1:1)*this.spin}this.u.uBrake.value+=((e.brake?1:0)-this.u.uBrake.value)*0.4,this.u.uLit.value=e.lit,this.rain.emissiveIntensity=0.3+6*this.u.uBrake.value,this.sunLocal.copy(this.light.dir).applyQuaternion(this.root.quaternion.clone().invert())}dispose(){for(let e of this.mats)e.dispose();this.num.dispose(),this.sign.dispose(),this.blob.geometry.dispose(),this.root.removeFromParent()}}class nc{last=null;reset(){this.last=null}take(e){if(e.t==="s")return this.last=e.s;return e.t==="d"&&this.last?this.last=wr(this.last,e.d):null}}function xx(e,t,n){[n.x,n.z,n.h,n.u,n.v,n.r,n.st,n.i]=t,n.in={steer:t[8],gas:t[9],brake:t[10]},n.help=t[11];let i=n.i,s=Math.sin(e.h[i]),r=Math.cos(e.h[i]),a=n.x-e.x[i],o=n.z-e.z[i];n.s=i*e.step+a*s+o*r,n.d=-a*r+o*s}class Pa{track;you;send;cars;prev;err;pending=[];q=0;sent=0;debt=0;n=0;live=!1;done=!1;key=Math.random().toString(36).slice(2,10);hits;constructor(e,t,n,i){this.track=e;this.you=t;this.send=i;this.cars=Array.from({length:n},(s,r)=>qa(e,-9-r*8,0)),this.prev=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a})),this.err=this.cars.map(()=>({x:0,z:0,h:0})),this.hits=this.cars.map(()=>0)}get time(){return this.n*dn-si}snap(e){let t=this.cars.map(({x:s,z:r,h:a})=>({x:s,z:r,h:a}));e.c.forEach((s,r)=>xx(this.track,s,this.cars[r]));let n=e.c[this.you]?.[17]??0;this.pending=this.pending.filter((s)=>s.q>=n),this.n=e.n;let i=this.cars[this.you];this.done=!!e.c[this.you]?.[15];for(let s of this.pending){if(i&&!this.done)i.in=s.in;Er(this.track,this.cars,++this.n*dn<si)}this.cars.forEach((s,r)=>{let a=this.err[r],o=t[r].x-s.x,l=t[r].z-s.z;if(!this.live||Math.hypot(o,l)>9){a.x=a.z=a.h=0,Object.assign(this.prev[r],{x:s.x,z:s.z,h:s.h});return}a.x+=o,a.z+=l,a.h=Gt(a.h+Gt(t[r].h-s.h)),this.prev[r].x-=o,this.prev[r].z-=l,this.prev[r].h-=Gt(t[r].h-s.h)}),this.live=!0}run(e,t){if(!this.live)return;this.debt=Math.min(this.debt+e,0.12);while(this.debt>=dn){this.debt-=dn,this.cars.forEach((i,s)=>Object.assign(this.prev[s],{x:i.x,z:i.z,h:i.h}));let n=this.cars[this.you];if(n){let i=t(n),s=(a)=>Math.round(a*100)/100,r={steer:s(i.steer),gas:s(i.gas),brake:s(i.brake)};if(!this.done)n.in=r;if(this.pending.length<60)this.pending.push({q:this.q,in:r});this.q++}if(Er(this.track,this.cars,++this.n*dn<si),this.cars.forEach((i,s)=>{this.hits[s]=Math.max(this.hits[s],i.hit)}),n&&this.q-this.sent>=2){let i=this.pending.filter((s)=>s.q>=this.sent).map((s)=>[s.in.steer,s.in.gas,s.in.brake]);this.send({t:"in",k:this.key,q:this.sent,l:i}),this.sent=this.q}}this.err.forEach((n,i)=>{let s=Math.exp(-e*(i===this.you?7:6));n.x*=s,n.z*=s,n.h*=s})}pose(e,t){let n=this.cars[e],i=this.prev[e],s=this.err[e],r=this.debt/dn;return t.x=i.x+(n.x-i.x)*r+s.x,t.z=i.z+(n.z-i.z)*r+s.z,t.h=i.h+Gt(n.h-i.h)*r+s.h,t}}var La={morgen:{sky:"morgen",sunU:0.606,sunAz:62,sunEl:21,sun:[5.2,3.7,2.1],amb:[0.42,0.52,0.74],ground:[0.16,0.17,0.1],fog:0.0036,exposure:0.92,haze:0.9,grass:[0.98,1.16,0.6],dry:0.1,trees:[4,5,6,0,4,3,2,1,5,4],tint:[1.05,1,0.8],sea:!1,lights:!0},nachmittag:{sky:"nachmittag",sunU:0.6,sunAz:118,sunEl:34,sun:[6,5.2,3.9],amb:[0.5,0.66,0.86],ground:[0.3,0.26,0.18],fog:0.0009,exposure:0.74,haze:0.75,grass:[1.35,1.18,0.66],dry:0.55,trees:[5,6,5,4,6,5,0,6],tint:[1.1,1,0.82],sea:!1,lights:!1},kueste:{sky:"kueste",sunU:0.056,sunAz:215,sunEl:25,sun:[4.6,3.6,2.5],amb:[0.62,0.7,0.86],ground:[0.24,0.23,0.18],fog:0.0012,exposure:0.74,haze:0.7,grass:[1.15,1.12,0.72],dry:0.4,trees:[5,6,3,6,7,1,5,7],tint:[1,1,0.92],sea:!0,lights:!1}};Qe.tonemapping_pars_fragment=Qe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
  vec3 c = pow(max(AgXToneMapping(color * 1.9), 0.), vec3(1.22)) * 1.12; float l = dot(c, vec3(.2126, .7152, .0722));
  return clamp(mix(vec3(l), c, 1.16), 0., 1.);
}`);var hn=`
uniform sampler2D uSky, uShade, uNoise; uniform vec4 uShadeBox; uniform vec3 uSunDir, uSun, uAmb, uGround; uniform float uSkyRot, uFog, uHaze;
vec3 skyTex(vec3 d, float lod){ vec2 q = vec2(fract((atan(d.z, d.x) - uSkyRot) / 6.2831853 + .5), clamp((asin(clamp(d.y, -1., 1.)) * 57.29578 + 6.) / 96., .004, .996)); vec3 c = textureLod(uSky, q, lod).rgb; c *= c; return c * c * 16.; }
float shadeAt(vec2 p){ return texture2D(uShade, (p - uShadeBox.xy) * uShadeBox.zw).r; }
vec3 airColor(vec3 d){ d = normalize(vec3(d.x, .035, d.z)); return skyTex(d, 5.) * uHaze; }
float airAmount(float dist, float y){ return 1. - exp(-uFog * dist * exp(-max(0., y) * .012)); }
`,Gn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,vx=(e)=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>n(Error(e)),i.src=e}),Qu=new Map,Da=(e)=>{let t=Qu.get(e);if(!t)Qu.set(e,t=vx(`assets/${e}`));return t};async function ti(e,t=!1,n=!0,i=8){let s=await(await fetch(`assets/${e}`)).blob(),r=new Yt(await createImageBitmap(s,{premultiplyAlpha:"none",imageOrientation:"flipY",colorSpaceConversion:"none"}));if(r.flipY=!1,t)r.colorSpace=Ii;if(n)r.wrapS=r.wrapT=rr;return r.anisotropy=i,r.generateMipmaps=!0,r.minFilter=Kn,r.needsUpdate=!0,r}var _x=()=>{let e=new fr(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e},yx="varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }";async function ed(e,t){let n=La[t],i=await ti(`sky-${n.sky}.webp`,!1,!1,1),s=await ti("noise.webp");i.wrapS=rr;let r=n.sunAz*Math.PI/180,a=n.sunEl*Math.PI/180,o=new H(Math.sin(r)*Math.cos(a),Math.sin(a),Math.cos(r)*Math.cos(a)),l=(y)=>new H(...y),c={uSky:{value:i},uNoise:{value:s},uShade:{value:_x()},uShadeBox:{value:new xt(0,0,1,1)},uSunDir:{value:o},uSun:{value:l(n.sun)},uAmb:{value:l(n.amb)},uGround:{value:l(n.ground)},uSkyRot:{value:Math.atan2(o.z,o.x)-(n.sunU-0.5)*Math.PI*2},uFog:{value:n.fog},uHaze:{value:n.haze}},h=new Ct(new Ls(10,48,32),new Wt({side:en,uniforms:c,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`${hn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); float a = atan(d.z, d.x), t = .05 + .11 * texture2D(uNoise, vec2(a * .9, .3)).r + .05 * texture2D(uNoise, vec2(a * 4., .7)).g;
      vec3 c = min(skyTex(d, 1.), vec3(9.)); c = mix(uGround * .5 + uAmb * .05, c, smoothstep(t - .015, t + .02, d.y)); vec3 g = uAmb * .22 + uSun * .035; c = mix(g * (1. + d.y * .4), c, smoothstep(-.02, .015, d.y));
      gl_FragColor = vec4(c, 1.); }`})),d=new Pi,u=new Ns(e);d.add(h);let f=e.toneMapping;e.toneMapping=Cn;let x=u.fromScene(d,0,0.1,100);return e.toneMapping=f,u.dispose(),h.geometry.dispose(),h.material.dispose(),{look:n,uniforms:c,sky:i,env:x.texture,dir:o,dispose(){i.dispose(),s.dispose(),c.uShade.value.dispose(),x.dispose()}}}function td(e){let t=new Ct(new Ls(50,32,24),new Wt({side:en,depthWrite:!1,uniforms:e.uniforms,vertexShader:yx,fragmentShader:`${hn} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d, 0.); c = mix(airColor(d), c, smoothstep(-.02, .07, d.y)); float s = max(0., dot(d, uSunDir)); c += uSun * (.05 * pow(s, 8.) + .12 * pow(s, 90.)); gl_FragColor = vec4(c, 1.); ${Gn} }`}));return t.frustumCulled=!1,t.renderOrder=5,t}var ns=360,Na=900;class ic{group=new on;p=new Float32Array(ns*4);v=new Float32Array(ns*3);life=new Float32Array(ns*2);col=new Float32Array(ns*4);at=0;pts;sp=new Float32Array(Na*12);sa=new Float32Array(Na*4);sk=0;skid;last=new Map;dirty=!1;constructor(e){let t=new Nt;t.setAttribute("position",new wt(new Float32Array(ns*3),3)),t.setAttribute("aP",new wt(this.p,4)),t.setAttribute("aC",new wt(this.col,4)),this.pts=new xa(t,new Wt({transparent:!0,depthWrite:!1,uniforms:{...e.uniforms,uH:{value:600}},vertexShader:"attribute vec4 aP, aC; varying vec4 vC; uniform float uH; void main(){ vC = aC; vec4 m = viewMatrix * vec4(aP.xyz, 1.); gl_Position = aC.a > .002 ? projectionMatrix * m : vec4(2., 2., 2., 1.); gl_PointSize = min(uH * aP.w / max(.4, -m.z), 420.); }",fragmentShader:`${hn} varying vec4 vC; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1.) discard; bool spark = vC.r > 1.5; float a = spark ? 1. - r : (1. - r * r) * (.55 + .9 * texture2D(uNoise, gl_PointCoord * .35 + vC.rg).r); vec3 c = spark ? vC.rgb * 5. : vC.rgb * (uAmb + uSun * (.18 - q.y * .16)); gl_FragColor = vec4(c, clamp(a * vC.a, 0., 1.)); ${Gn} }`})),this.pts.frustumCulled=!1,this.pts.renderOrder=9;let n=new Nt,i=[];for(let s=0;s<Na;s++)i.push(s*4,s*4+1,s*4+3,s*4,s*4+3,s*4+2);n.setAttribute("position",new wt(this.sp,3)),n.setAttribute("aA",new wt(this.sa,1)),n.setIndex(i),this.skid=new Ct(n,new Wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:kt,vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(.006, .006, .007, vA); }"})),this.skid.frustumCulled=!1,this.skid.renderOrder=0,this.group.add(this.skid,this.pts)}emit(e,t,n,i,s,r,a,o,l,c,h,d){let u=this.at;this.at=(u+1)%ns,this.p.set([e,t,n,a],u*4),this.v.set([i,s,r],u*3),this.life.set([o,o],u*2),this.col.set([l,c,h,d],u*4)}smoke(e,t,n,i,s,r){this.emit(e,t+0.15,n,i*0.25+(Math.random()-0.5),0.5+Math.random()*0.6,s*0.25+(Math.random()-0.5),0.7,0.9+Math.random()*0.5,0.75,0.76,0.8,0.28*r)}dust(e,t,n,i,s,r){this.emit(e,t+0.1,n,i*0.35+(Math.random()-0.5)*2,0.8+Math.random()*1.6,s*0.35+(Math.random()-0.5)*2,0.8,0.8+Math.random()*0.6,...r?[0.52,0.45,0.34]:[0.3,0.27,0.16],0.42)}spark(e,t,n,i,s){for(let r=0;r<12;r++)this.emit(e,t+0.4,n,i*0.6+(Math.random()-0.5)*7,1+Math.random()*4,s*0.6+(Math.random()-0.5)*7,0.07,0.25+Math.random()*0.35,2,1.1,0.4,1)}mark(e,t,n,i,s,r,a){let o=this.last.get(e);if(a<=0.02){if(o)this.last.delete(e);return}if(o){let l=Math.hypot(t-o.x,i-o.z);if(l<0.45)return;if(l<6){let c=this.sk;this.sk=(c+1)%Na;let h=0.13;this.sp.set([o.x-s*h,o.y,o.z-r*h,o.x+s*h,o.y,o.z+r*h,t-s*h,n,i-r*h,t+s*h,n,i+r*h],c*12),this.sa.set([o.w,o.w,a,a],c*4),this.dirty=!0}}this.last.set(e,{x:t,y:n,z:i,w:a})}update(e,t){for(let i=0;i<ns;i++){if(this.life[i*2]<=0){this.col[i*4+3]=0;continue}this.life[i*2]-=e;let s=this.col[i*4]>1.5,r=Math.exp(-e*(s?0.8:2.2));for(let a=0;a<3;a++)this.v[i*3+a]*=r,this.p[i*4+a]+=this.v[i*3+a]*e;if(s)this.v[i*3+1]-=12*e;else this.p[i*4+3]+=e*2.4,this.col[i*4+3]*=Math.exp(-e*2.4)}let n=this.pts.geometry.attributes;if(n.aP.needsUpdate=n.aC.needsUpdate=!0,this.pts.material.uniforms.uH.value=t*1.1,this.dirty)this.skid.geometry.attributes.position.needsUpdate=this.skid.geometry.attributes.aA.needsUpdate=!0,this.dirty=!1}dispose(){for(let e of[this.pts,this.skid])e.geometry.dispose(),e.material.dispose();this.group.removeFromParent()}}var bx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",_r=(e,t,n={})=>new Wt({vertexShader:bx,fragmentShader:`varying vec2 vUv;
${e}`,uniforms:Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}])),defines:n,depthTest:!1,depthWrite:!1}),_i=()=>new ke,sc="uniform highp sampler2D z; uniform vec2 nf; float eye(vec2 q){ float d = texture2D(z, q).r * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - d * (nf.y - nf.x)); }",nd="vec3 clean(vec3 c){ return c.r + c.g + c.b < 1e5 ? max(c, 0.) : vec3(0.); }";class rc{ultra;main;half;ao=[];scene=new Pi;cam=new Ds(-1,1,1,-1,0,1);quad;down;blur;out;occ;soft;before=new ft;fresh=!0;n=0;constructor(e){this.ultra=e;let t={type:fn,depthBuffer:!1};if(this.main=new ln(4,4,{type:fn,samples:4,stencilBuffer:!0}),e){let n=new jn(4,4,fi);n.format=zn,this.main.depthTexture=n,this.ao=[0,1].map(()=>new ln(4,4,{depthBuffer:!1}))}this.half=Array.from({length:e?4:2},()=>new ln(4,4,t)),this.down=_r(`${nd} uniform sampler2D t; uniform vec2 px; uniform float cut; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 q = min(clean(texture2D(t, vUv + px * (vec2(i & 1, i >> 1) * 2. - 1.)).rgb), vec3(14.)); c += q / (1. + max(q.r, max(q.g, q.b))); } c *= .25; c = c / max(.05, 1. - max(c.r, max(c.g, c.b))); gl_FragColor = vec4(max(c - cut, 0.) * (cut > 0. ? .8 : 1.), 1.); }`,{t:null,px:_i(),cut:1.15}),this.blur=_r("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * .316; c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:_i()}),this.occ=_r(`${sc} uniform vec2 px, fov; vec3 at(vec2 q){ float e = eye(q); return vec3((q * 2. - 1.) * fov * e, -e); }
      void main(){ vec3 p = at(vUv); if (-p.z > 70.) { gl_FragColor = vec4(1.); return; }
        vec3 a = at(vUv + vec2(px.x, 0.)) - p, b = p - at(vUv - vec2(px.x, 0.)), c = at(vUv + vec2(0., px.y)) - p, d = p - at(vUv - vec2(0., px.y));
        vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283, sum = 0.;
        float R = .75, r = clamp(R / (fov.y * -p.z) * .5, px.y * 3., .16);
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., g = turn + float(i) * 2.39996; vec2 q = vUv + vec2(cos(g) * fov.y / fov.x, sin(g)) * r * sqrt(k); vec3 v = at(q) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .012 * -p.z * .25 - .01) / (l + .02) * smoothstep(R * R * 2., 0., l) * .62; }
        gl_FragColor = vec4(vec3(clamp(1. - sum / 12. * 2.4, 0., 1.)), 1.); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), smoothstep(30., 70., -p.z)); }`,{z:null,nf:_i(),px:_i(),fov:_i()}),this.soft=_r(`${sc} uniform sampler2D t; uniform vec2 px; void main(){ float e = eye(vUv), s = 0., w = 0.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 q = vUv + (vec2(x, y) + .5) * px; float k = max(0., 1. - abs(eye(q) - e) / (.04 * e + .05)) + .001; s += texture2D(t, q).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.); }`,{t:null,z:null,nf:_i(),px:_i()}),this.out=_r(`${nd} uniform sampler2D t, g; uniform float k, time; uniform vec2 mid;
      #ifdef ULTRA
      ${sc} uniform sampler2D ao, wide; uniform mat4 back; uniform vec2 px; uniform float shut;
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
      }`,{t:null,g:null,k:0,time:0,mid:new ke(0.5,0.55),...e?{z:null,nf:_i(),ao:null,wide:null,back:new ft,px:_i(),shut:0}:{}},e?{ULTRA:1}:{}),this.quad=new Ct(new Ln(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad)}cut(){this.fresh=!0}render(e,t,n,i,s,r,a){let[o,l,c,h]=this.half,d=(y)=>y.uniforms;if(this.main.width!==i||this.main.height!==s){this.main.setSize(i,s),o.setSize(i>>2,s>>2),l.setSize(i>>2,s>>2),c?.setSize(i>>4,s>>4),h?.setSize(i>>4,s>>4);for(let y of this.ao)y.setSize(i>>1,s>>1)}e.setRenderTarget(this.main),e.clear(),e.render(t,n);let u=(y,p)=>{this.quad.material=y,e.setRenderTarget(p),e.render(this.scene,this.cam)},f=(y,p,m)=>{for(let S=0;S<m;S++){let A=1+S*1.6;d(this.blur).t.value=y.texture,d(this.blur).px.value.set(A/y.width,0),u(this.blur,p),d(this.blur).t.value=p.texture,d(this.blur).px.value.set(0,A/y.height),u(this.blur,y)}};if(d(this.down).t.value=this.main.texture,d(this.down).px.value.set(1/i,1/s),d(this.down).cut.value=1.15,u(this.down,o),c)d(this.down).t.value=o.texture,d(this.down).px.value.set(4/i,4/s),d(this.down).cut.value=0,u(this.down,c),f(c,h,2);f(o,l,c?1:2);let x=d(this.out);if(this.ultra){let y=this.main.depthTexture,p=Math.tan(n.fov*Math.PI/360),m=new ft().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);for(let S of[this.occ,this.soft,this.out])d(S).z.value=y,d(S).nf.value.set(n.near,n.far);d(this.occ).px.value.set(1/i,1/s),d(this.occ).fov.value.set(p*n.aspect,p),u(this.occ,this.ao[0]),d(this.soft).t.value=this.ao[0].texture,d(this.soft).px.value.set(2/i,2/s),u(this.soft,this.ao[1]),x.ao.value=this.ao[1].texture,x.wide.value=c.texture,x.px.value.set(1/i,1/s),x.back.value.copy(this.fresh?m:this.before).multiply(m.clone().invert()),x.shut.value=a>0?Ue(0.008333333333333333/a*1.15,0,1):0,this.before.copy(m),this.fresh=!1}x.t.value=this.main.texture,x.g.value=o.texture,x.k.value=Ue((r-22)/55,0,1),x.time.value=(this.n=(this.n+1)%97)*7.3,u(this.out,null)}dispose(){this.main.depthTexture?.dispose();for(let e of[this.main,...this.half,...this.ao,this.down,this.blur,this.occ,this.soft,this.out,this.quad.geometry])e.dispose()}}var Mx=(e)=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ni=(e,t,n)=>{let i=Ue((n-e)/(t-e),0,1);return i*i*(3-2*i)};class is{sizes;data={};idx=[];n=0;constructor(e){this.sizes=e;for(let t in e)this.data[t]=[]}v(e){for(let t in this.sizes)this.data[t].push(...e[t]);return this.n++}quad(e,t,n,i){this.idx.push(e,t,n,e,n,i)}geometry(e=0,t=this.idx.length){let n=new Nt;for(let i in this.sizes)n.setAttribute(i,new Pt(this.data[i],this.sizes[i]));return n.setIndex(this.idx.slice(e,t)),n.computeBoundingSphere(),n}}var Ua=`
varying vec3 vW, vN, vAir; varying float vFog;
void air(vec3 w){ vec3 d = w - cameraPosition; float l = length(d); vFog = airAmount(l, w.y); vAir = airColor(d / max(l, .01)); }`,id=`uniform vec3 uTint; uniform float uDry;
vec3 turf(vec3 g, vec2 p, float lod){ vec3 n1 = textureLod(uNoise, p / 47., lod).rgb, n2 = textureLod(uNoise, p.yx / 13., lod).rgb, n3 = textureLod(uNoise, p / 230., lod).rgb; float l = dot(g, vec3(.3, .6, .1)); vec3 col = mix(vec3(l), g, .78) * uTint * (.62 + .75 * n1.r) * (.8 + .4 * n3.g);
  return mix(col, l * vec3(1.6, 1.38, .86), clamp(uDry * 1.25 * smoothstep(.3, .75, n1.g * .6 + n3.r * .55) + .22 * smoothstep(.55, .8, n2.b), 0., .85)); }`;async function rd(e,t,n){let i=new on,s=Mx(e.id.length*977+e.n),r=t.look,a=[],o=(U)=>(a.push(U),U),[l,c,h,d,u,f,x]=await Promise.all([ti("asphalt.webp"),ti("grass.webp",!0),ti("gravel.webp",!0),ti("forest.webp",!0),ti(n>1?"trees-hd.webp":"trees.webp",!0,!1,4),ti("trees-n.webp",!1,!1,2),ti("tufts.webp",!0,!1,2)]);[l,c,h,d,u,f,x].forEach(o);let y=t.uniforms,p=e.n,m=(U)=>(U%p+p)%p,S=(U)=>o(new Wt({...U,uniforms:{...y,...U.uniforms}})),A=(U,k,ne=0)=>{let Y=new Ct(o(U),k);return Y.renderOrder=ne,Y.matrixAutoUpdate=!1,i.add(Y),Y},w=(U,k)=>{let ne=1e9,Y=0;for(let Ke=0;Ke<p;Ke++){let at=(e.x[Ke]-U)**2+(e.z[Ke]-k)**2;if(at<ne)ne=at,Y=Ke}let ae=Math.cos(e.h[Y]),Re=Math.sin(e.h[Y]),Pe=-(U-e.x[Y])*ae+(k-e.z[Y])*Re;return{i:Y,dist:Math.sqrt(ne),d:Pe,edge:Pe>0?e.right[Y]:e.left[Y]}},b={x0:Math.min(...e.x),x1:Math.max(...e.x),z0:Math.min(...e.z),z1:Math.max(...e.z)},T=(U,k)=>Math.sin(U*0.011+1.3)*Math.cos(k*0.0093-0.4)*0.5+Math.sin(U*0.027+k*0.021)*0.25+Math.sin(k*0.041-U*0.013)*0.14,g=(U,k,ne)=>{let Y=0,ae=0;for(let Ke=0;Ke<p;Ke+=6){let at=1/((e.x[Ke]-U)**2+(e.z[Ke]-k)**2+60)**1.6;Y+=e.y[Ke]*at,ae+=at}let Re=Ni(ne.edge+4,ne.edge+150,ne.dist);Y=$t(e.y[ne.i],Y/ae,Ni(ne.edge,ne.edge+50,ne.dist));let Pe=Y+Re*(T(U,k)*16+7);if(r.sea)Pe=$t(Pe,-16,Ni(26,120,ne.dist)*Ni(20,90,U-60-18*T(k,U)));return Pe},M=(U,k)=>{let ne=0;for(let Y of e.corners){let ae=e.length,Re=((U-Y.from)%ae+ae)%ae,Pe=((Y.to-Y.from)%ae+ae)%ae;if(k===-Y.dir?Re>Pe*0.55&&Re<Pe+30:Re<Pe)ne=1}return ne},R=new is({position:3,normal:3,aR:4,aC:2}),B=[-1,-0.999,-0.5,0,0.5,0.999,1];for(let U=0;U<=p;U++){let k=U*e.step,ne=m(U),Y=new H(Math.cos(e.h[ne])*e.bank[ne],1,-Math.sin(e.h[ne])*e.bank[ne]).normalize(),ae=M(k,-1),Re=M(k,1),Pe=Ue((e.speed[m(U-3)]-e.speed[m(U+3)])/3,0,1);B.forEach((Ke,at)=>{let pt=at===0||at===6,ut=Math.sign(Ke)*(pt?e.half+yn:e.half*Math.abs(Ke)),ot=yt(e,k,ut);R.v({position:[ot.x,ot.y+0.02+(pt?0.03*(Ke<0?ae:Re):0),ot.z],normal:Y.toArray(),aR:[ut,k,e.line[ne],Pe],aC:[ae,Re]})})}let L=B.length,D=S({uniforms:{uMap:{value:l},uHalf:{value:e.half},uLen:{value:e.length},uBlur:{value:new ke}},vertexShader:`${hn}${Ua} attribute vec4 aR; attribute vec2 aC; varying vec4 vR; varying vec2 vC; void main(){ vW = position; vN = normal; vR = aR; vC = aC; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${hn} varying vec3 vW, vN, vAir; varying float vFog; varying vec4 vR; varying vec2 vC; uniform sampler2D uMap; uniform float uHalf, uLen; uniform vec2 uBlur;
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
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${Gn} }`});for(let U=0;U<p;U++)for(let k=0;k<L-1;k++)R.quad(U*L+k,U*L+k+1,(U+1)*L+k+1,(U+1)*L+k);let C=40,N=(U,k,ne,Y=0)=>{for(let ae=0;ae<p;ae+=C){let Re=U.geometry(ae*k*6,Math.min(p,ae+C)*k*6),Pe=sd(Re);Re.dispose(),A(Pe,ne,Y)}},X=new is({position:3,normal:3,aG:2}),J=[0,0.12,0.5,1,1.5];for(let U=0;U<=p;U++){let k=m(U),ne=U*e.step;for(let Y of[-1,1]){let ae=e.half+yn-0.02,Re=Y>0?e.right[k]:e.left[k],Pe=Re-ae,Ke=Ni(8,12,Pe),at=new H(Math.cos(e.h[k])*e.bank[k],1,-Math.sin(e.h[k])*e.bank[k]).normalize();J.forEach((pt,ut)=>{let ot=ut===4?Re+7:ae+Pe*pt,Ot=yt(e,ne,Y*ot),v=0.72/Math.max(0.0001,-Y*e.k[k]),I=Ot.y;if(ut===4){let q=w(Ot.x,Ot.z);I=Math.min(Ot.y,g(Ot.x,Ot.z,q))-0.05}X.v({position:[Ot.x,I-(ut===0?0:0.03),Ot.z],normal:at.toArray(),aG:[ut>0&&ut<3&&v>ot?Ke:0,ut===4?1:0]})})}}let F=J.length,ee=S({uniforms:{uMap:{value:c},uStone:{value:h},uWood:{value:d},uTint:{value:new H(...r.grass)},uDry:{value:r.dry}},vertexShader:`${hn}${Ua} attribute vec2 aG; varying vec2 vG; void main(){ vW = position; vN = normal; vG = aG; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${hn} varying vec3 vW, vN, vAir; varying float vFog; varying vec2 vG; uniform sampler2D uMap, uStone, uWood; ${id}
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
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${Gn} }`});for(let U=0;U<p;U++)for(let k=0;k<2;k++)for(let ne=0;ne<F-1;ne++){let Y=(U*2+k)*F+ne,ae=((U+1)*2+k)*F+ne;if(k)X.quad(Y,Y+1,ae+1,ae);else X.quad(Y+1,Y,ae,ae+1)}let Z=14,Q=330,be=Math.ceil((b.x1-b.x0+2*Q)/Z),he=Math.ceil((b.z1-b.z0+2*Q)/Z),ie=new is({position:3,aG:2}),oe=[];for(let U=0;U<=he;U++)for(let k=0;k<=be;k++){let ne=b.x0-Q+k*Z,Y=b.z0-Q+U*Z,ae=w(ne,Y);oe.push(ae);let Re=g(ne,Y,ae);Re-=1.4*(1-Ni(ae.edge+3,ae.edge+17,ae.dist))+0.1,ie.v({position:[ne,Re,Y],aG:[0,r.sea&&ne>60?0.2:1]})}for(let U=0;U<he;U++)for(let k=0;k<be;k++){let ne=U*(be+1)+k;if(![ne,ne+1,ne+be+1,ne+be+2].every((ae)=>oe[ae].dist<oe[ae].edge-6))ie.quad(ne,ne+be+1,ne+be+2,ne+1)}let V=ie.geometry();V.computeVertexNormals();let xe=(U,k)=>{let ne=Ue((U-b.x0+Q)/Z,0,be-0.001),Y=Ue((k-b.z0+Q)/Z,0,he-0.001),ae=Math.floor(ne),Re=Math.floor(Y),Pe=ie.data.position,Ke=(at,pt)=>Pe[(pt*(be+1)+at)*3+1];return $t($t(Ke(ae,Re),Ke(ae+1,Re),ne-ae),$t(Ke(ae,Re+1),Ke(ae+1,Re+1),ne-ae),Y-Re)};N(R,L-1,D,-3),N(X,2*(F-1),ee,-2),A(V,ee,-1);let ue=new is({position:3,normal:3,aG:2}),fe=(b.x0+b.x1)/2,Ze=(b.z0+b.z1)/2,qe=Math.max(b.x1-b.x0,b.z1-b.z0)/2+Q;for(let U=0;U<=96;U++){let k=U/96*Math.PI*2,ne=r.sea?Ni(0.1,0.45,Math.cos(k)):0;[[0.86,-4],[1.25,14+26*Math.abs(T(Math.cos(k)*700,Math.sin(k)*700))*1.6],[1.9,40+60*Math.abs(T(Math.cos(k)*1300+90,Math.sin(k)*1300))],[2,-20]].forEach(([Y,ae])=>ue.v({position:[fe+Math.cos(k)*qe*Y,$t(ae,-30,ne),Ze+Math.sin(k)*qe*Y],normal:[-Math.cos(k)*0.5,0.85,-Math.sin(k)*0.5],aG:[0,0]}))}for(let U=0;U<96;U++)for(let k=0;k<3;k++)ue.quad(U*4+k,U*4+k+4,U*4+k+5,U*4+k+1);let Be=ee.clone();o(Be),Be.uniforms={...ee.uniforms,uTint:{value:new H(0.42,0.55,0.36)}},Be.side=kt,A(ue.geometry(),Be,-1);let mt={value:0};if(r.sea){let U=new Ln(5200,5200);U.rotateX(-Math.PI/2),U.translate(1500,-7,Ze),A(U,S({uniforms:{uT:mt},vertexShader:`${hn} varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${hn} varying vec3 vW; uniform float uT;
      void main(){ vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz; vec3 a = texture2D(uNoise, p / 38. + uT * .012).rgb, b = texture2D(uNoise, p.yx / 17. - uT * .02).rgb; vec2 w = (a.rg + b.rg - 1.) * .16 / (1. + dist * .0015);
        vec3 N = normalize(vec3(w.x, 1., w.y)); float f = .02 + .98 * pow(1. - clamp(dot(N, V), 0., 1.), 5.); vec3 r = reflect(-V, N); r.y = abs(r.y);
        vec3 c = mix(vec3(.012, .05, .06), skyTex(r, 3.), min(f, .85)); c += uSun * pow(max(0., dot(normalize(V + uSunDir), N)), 420.) * 2.5; c += vec3(.5) * smoothstep(.71, .8, a.b * .55 + b.g * .5) * .35;
        gl_FragColor = vec4(mix(c, airColor(-V), 1. - exp(-dist * uFog * .8)), 1.); ${Gn} }`}),-1)}let Xe=new is({position:3,normal:3,aCol:3,aS:3}),Et=(U,k,ne,Y,ae=[-1,0])=>Xe.v({position:U,normal:k,aCol:ne,aS:[ae[0],ae[1],Y]}),Ft=[0.24,0.245,0.25],zt=[[0.42,0],[0.47,0.07],[0.55,0.075],[0.585,0],[0.62,0],[0.655,0.075],[0.735,0.07],[0.78,0]],mn=[],Tt=0,Ht=()=>{if(Xe.idx.length>Tt)mn.push([Tt,Xe.idx.length]),Tt=Xe.idx.length};for(let U=0;U<p;U+=C){for(let k of[-1,1]){let ne=-1;for(let Y=U;Y<=Math.min(p,U+C);Y++){let ae=m(Y),Re=(k>0?e.right[ae]:e.left[ae])+0.12,Pe=e.h[ae],Ke=-Math.cos(Pe)*k,at=Math.sin(Pe)*k,pt=yt(e,Y*e.step,k*Re),ut=Xe.n;if(zt.forEach(([I,q],G)=>{let z=zt[Math.max(0,G-1)],ge=zt[Math.min(7,G+1)],Ie=ge[0]-z[0],ve=ge[1]-z[1],we=Math.hypot(Ie,ve);Et([pt.x-Ke*q,pt.y+I,pt.z-at*q],[-Ke*Ie/we,-ve/we,-at*Ie/we],Ft,1)}),ne>=0)for(let I=0;I<7;I++)k>0?Xe.quad(ne+I,ne+I+1,ut+I+1,ut+I):Xe.quad(ne+I+1,ne+I,ut+I,ut+I+1);ne=ut;let ot=Xe.n,Ot=Math.sin(Pe)*0.05,v=Math.cos(Pe)*0.05;for(let I of[-0.4,0.8])for(let q of[-1,1])Et([pt.x+Ot*q+Ke*0.05,pt.y+I,pt.z+v*q+at*0.05],[-Ke,0,-at],[0.2,0.2,0.2],0.3);k>0?Xe.quad(ot,ot+1,ot+3,ot+2):Xe.quad(ot+1,ot,ot+2,ot+3),Xe.quad(ot,ot+2,ot+3,ot+1)}}Ht()}let vt=(U,k,ne,Y,ae=0.2,Re)=>{let Pe=Math.sin(ne),Ke=Math.cos(ne),at=(pt,ut,ot,Ot)=>[U[0]*Ot+pt*Ke+ot*Pe,U[1]*Ot+ut,U[2]*Ot-pt*Pe+ot*Ke];for(let[pt,ut]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let ot=[0,0,0];ot[pt]=ut;let Ot=(pt+1)%3,v=(pt+2)%3,I=[];for(let[q,G]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let z=[0,0,0];z[pt]=ut*k[pt],z[Ot]=q*k[Ot],z[v]=G*k[v];let ge=Re&&pt===2&&ut===-1?[z[0]>0?Re[0]:Re[2],z[1]>0?Re[3]:Re[1]]:[-1,0];I.push(Et(at(z[0],z[1],z[2],1),at(ot[0],ot[1],ot[2],0),Y,ae,ge))}ut>0?Xe.quad(I[0],I[1],I[2],I[3]):Xe.quad(I[3],I[2],I[1],I[0])}},Vt=document.createElement("canvas");Vt.width=1024,Vt.height=1024;let $e=Vt.getContext("2d");$e.fillStyle="#fff",$e.fillRect(0,0,1024,1024),$e.textAlign="center",$e.textBaseline="middle",[["ASPHALTFIEBER","#c2170c","#fff"],["Kolbenrad","#101418","#ffc81e"],["NORDÖL","#0c3f8f","#fff"],["Hagebutt Reifen","#e9b30b","#141414"],["VELANTO","#fff","#b0121c"],["Zündwerk","#0f6b45","#fff"],["Brummel & Co","#1b1b1f","#f2efe8"],["TAKTIL","#e8e6df","#123a7a"]].forEach(([U,k,ne],Y)=>{let ae=Y%2*512,Re=Math.floor(Y/2)*64;$e.fillStyle=k,$e.fillRect(ae,Re,512,64),$e.fillStyle=ne,$e.font=`italic 900 ${U.length>12?44:50}px system-ui, sans-serif`,$e.fillText(U,ae+256,Re+35,480)}),["150","100","50"].forEach((U,k)=>{$e.fillStyle="#f4f2ec",$e.fillRect(k*128,256,128,128),$e.fillStyle="#111",$e.font="900 66px system-ui, sans-serif",$e.fillText(U,k*128+64,324,116)});for(let U of[0,1]){if($e.save(),$e.translate(384+U*128+(U?128:0),256),U)$e.scale(-1,1);$e.fillStyle="#f4f2ec",$e.fillRect(0,0,128,128),$e.fillStyle="#c2170c",$e.beginPath();for(let[k,ne]of[[24,0],[84,64],[24,128],[64,128],[124,64],[64,0]])$e.lineTo(k,ne);$e.fill(),$e.restore()}$e.fillStyle="#23262b",$e.fillRect(0,384,1024,384);for(let U=0;U<12;U++)for(let k=0;k<90;k++){if(s()<0.14)continue;let ne=k*11.4+s()*3,Y=388+U*32,ae=["#c9a58a","#8d6248","#e0b89a","#5a3d2e"][Math.floor(s()*4)];$e.fillStyle=`hsl(${Math.floor(s()*360)} ${Math.floor(s()*55)}% ${20+Math.floor(s()*55)}%)`,$e.beginPath(),$e.roundRect(ne,Y+11,9.5,17,3),$e.fill(),$e.fillStyle=ae,$e.beginPath(),$e.arc(ne+4.7,Y+7,3.9,0,7),$e.fill()}let tn=(U)=>{let k=U%8;return[k%2*0.5+0.004,1-(Math.floor(k/2)*64+62)/1024,k%2*0.5+0.496,1-(Math.floor(k/2)*64+2)/1024]},ct=(U)=>[U/8+0.002,0.6259765625,(U+1)/8-0.002,0.7490234375],Lt=(U,k,ne,Y,ae=0,Re=0)=>{let Pe=yt(e,U,k);vt([Pe.x,Pe.y+ae+ne[1],Pe.z],ne,Pe.h+Re,[0.3,0.3,0.3],0.3,Y)};for(let U=0;U<22;U++){let k=-120+U*9;if(k>15&&k<40)continue;if(Lt(k,Dt(e.right,e,k)+0.75,[4.3,0.5,0.06],tn(U),0.72,-Math.PI/2),U<6)Lt(k,-(Dt(e.left,e,k)+0.75),[4.3,0.5,0.06],tn(U+3),0.72,Math.PI/2)}e.corners.forEach((U,k)=>{let ne=((U.to-U.from)%e.length+e.length)%e.length,Y=U.dir;for(let Pe=0;Pe<Math.min(7,Math.floor(ne/13));Pe++){let Ke=U.from+12+Pe*13,at=Dt(Y>0?e.right:e.left,e,Ke)+0.8;Lt(Ke,Y*at,[Pe%2?4.2:1.1,Pe%2?0.5:0.75,0.06],Pe%2?tn(k+Pe):ct(Y>0?4:3),Pe%2?0.72:0.6,Y>0?-Math.PI/2+0.5:Math.PI/2-0.5)}let ae=Dt(e.speed,e,U.from-160),Re=Dt(e.speed,e,U.apex);if(ae-Re>14)[150,100,50].forEach((Pe,Ke)=>{let at=U.from-Pe,pt=Dt(Y>0?e.right:e.left,e,at)-0.9;Lt(at,Y*pt,[0.5,0.5,0.04],ct(Ke),0.5);let ut=yt(e,at,Y*pt);vt([ut.x,ut.y+0.3,ut.z],[0.05,0.5,0.03],ut.h,[0.15,0.15,0.15])})}),Ht();let pe=yt(e,5,0),ht=Math.max(e.left[1],e.right[1])+1.6;for(let U of[-1,1]){let k=yt(e,5,U*ht);vt([k.x,k.y+3.4,k.z],[0.28,3.6,0.28],pe.h,[0.1,0.1,0.11],0.6)}vt([pe.x,pe.y+6.4,pe.z],[ht+0.3,0.75,0.35],pe.h,[0.08,0.08,0.09],0.5,tn(0)),vt([pe.x,pe.y+7.3,pe.z],[ht+0.3,0.08,0.5],pe.h,[0.3,0.3,0.3],0.6);for(let U=0;U<5;U++){let k=yt(e,4.5,(U-2)*1.05);vt([k.x,k.y+5.35,k.z],[0.42,0.42,0.14],pe.h,[0.02,0.02,0.02],0.4)}let Oe=-1;for(let U=0;U<3;U++){let k=-95+U*34;for(let Y=0;Y<6;Y++){let ae=Dt(e.left,e,k)+5+Y*1.7,Re=yt(e,k,Oe*ae);vt([Re.x,e.y[0]+0.7+Y*0.95,Re.z],[15.5,0.75,0.85],Re.h+Math.PI/2,[0.33,0.33,0.34],0.1,[0,1-(768-Y*64)/1024,1,1-(768-Y*64-60)/1024])}let ne=yt(e,k,Oe*(Dt(e.left,e,k)+11));vt([ne.x,e.y[0]+10.6,ne.z],[16,0.14,7],ne.h+Math.PI/2,[0.55,0.56,0.58],0.5);for(let Y of[-14,0,14]){let ae=yt(e,k+Y,Oe*(Dt(e.left,e,k)+16));vt([ae.x,e.y[0]+5,ae.z],[0.15,5.6,0.15],ne.h,[0.25,0.25,0.27],0.4)}}{let U=Dt(e.right,e,-62),k=yt(e,-62,U+14);vt([k.x,e.y[0]+3,k.z],[52,3.4,5],k.h+Math.PI*1.5,[0.5,0.5,0.49],0.3),vt([k.x,e.y[0]+6.8,k.z],[53,0.35,6.4],k.h+Math.PI*1.5,[0.12,0.13,0.15],0.5);for(let ne=-5;ne<=5;ne++){let Y=yt(e,-62+ne*9,U+8.9);vt([Y.x,e.y[0]+1.7,Y.z],[3.3,1.6,0.12],k.h+Math.PI*1.5,[0.03,0.035,0.04],1),vt([Y.x,e.y[0]+5.1,Y.z],[3.6,0.8,0.12],k.h+Math.PI*1.5,[0.05,0.08,0.11],1)}}Ht();let He=o(new vi(Vt));He.colorSpace=Ii,He.anisotropy=8;let Kt=S({side:kt,uniforms:{uMap:{value:He}},vertexShader:`${hn}${Ua} attribute vec3 aCol, aS; varying vec3 vC, vS; void main(){ vW = position; vN = normal; vC = aCol; vS = aS; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${hn} varying vec3 vW, vN, vAir, vC, vS; varying float vFog; uniform sampler2D uMap;
      void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 c = vC; if (vS.x >= 0.) c = texture2D(uMap, vS.xy).rgb * .82;
        float no = texture2D(uNoise, vec2(vW.x + vW.z, vW.y * 3.) / 9.).r; c *= .8 + .4 * no; float sh = mix(shadeAt(vW.xz), 1., clamp((vW.y - 6.) * .1, 0., 1.)), nl = max(0., dot(N, uSunDir)), f = (.05 + .6 * pow(1. - clamp(dot(N, V), 0., 1.), 5.)) * vS.z + .22 * vS.z * step(vS.x, -.5);
        vec3 l = c * (uSun * nl * sh * .54 + mix(uGround * 1.4, uAmb, N.y * .5 + .5)) + skyTex(reflect(-V, N) * vec3(1., 1., 1.) + vec3(0., .12, 0.), 5.) * f * .5; gl_FragColor = vec4(mix(l, vAir, vFog), 1.); ${Gn} }`});for(let[U,k]of mn){let ne=Xe.geometry(U,k),Y=sd(ne);ne.dispose(),A(Y,Kt)}let E={value:0},_=new is({position:3,aL:3});for(let U=0;U<5;U++){let k=yt(e,4.3,(U-2)*1.05),ne=-Math.cos(k.h),Y=Math.sin(k.h),ae=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Re,Pe])=>_.v({position:[k.x+ne*Re*0.55,k.y+5.35+Pe*0.55,k.z+Y*Re*0.55],aL:[Re,Pe,U]}));_.quad(ae[0],ae[1],ae[2],ae[3])}A(_.geometry(),S({side:kt,transparent:!0,depthWrite:!1,blending:er,uniforms:{uOn:E},vertexShader:"attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vL; uniform float uOn; void main(){ float r = length(vL.xy), on = uOn > 5.5 ? 1. : step(vL.z + .5, uOn); vec3 c = uOn > 5.5 ? vec3(.1, 6., .8) : vec3(8., .15, .05); gl_FragColor = vec4(c * on * (smoothstep(.55, .42, r) + .25 * pow(max(0., 1. - r), 2.)), 1.); ${Gn} }`}),7);let W=[],le=[11,11,19,12,21,22,17,2.6],se=[0.3,0.45,0.5,0.45,0.16,0.18,0.22,0.2],me=(U,k,ne,Y=1)=>{let ae=w(U,k),Re=ne===7;if(ae.dist<ae.edge+(Re?1.6:2+le[ne]*se[ne])||Math.abs(ae.d)<60&&(ae.i*e.step>e.length-150||ae.i*e.step<40)&&ae.dist<ae.edge+26)return;let Pe=ae.dist<ae.edge+7?e.y[ae.i]-0.1:xe(U,k);if(r.sea&&(Pe<-5.5||U>62+18*T(k,U)&&ae.d<0===Math.abs(e.h[ae.i])<1.6&&!Re&&s()<0.94))return;W.push({x:U,y:Pe-0.25,z:k,c:ne,h:le[ne]*(0.72+s()*0.55)*Y,f:s()<0.5?-1:1,w:s()})},ye=()=>r.trees[Math.floor(s()*r.trees.length)],K=r.sea?0.5:e.theme==="nachmittag"?0.72:1;for(let U=0;U<p;U++)for(let k of[-1,1]){let ne=Math.sin(U*0.05+k*2)+Math.sin(U*0.021+1+k),Y=K*(ne>1.1?0.18:1),ae=k>0?e.right[U]:e.left[U];for(let[Re,Pe,Ke]of[[4.5,9,0.5],[9,18,0.62],[18,34,0.7],[34,60,0.6]])if(s()<Ke*Y){let at=yt(e,(U+s())*e.step,k*(ae+Re+s()*(Pe-Re)));me(at.x,at.z,ye())}for(let Re=0;Re<2;Re++)if(s()<0.42){let Pe=yt(e,(U+s())*e.step,k*(ae+1.7+s()*s()*16));me(Pe.x,Pe.z,7,0.6+s()*0.7)}}for(let U=0;U<900*K;U++)me(b.x0-Q*0.9+s()*(b.x1-b.x0+Q*1.8),b.z0-Q*0.9+s()*(b.z1-b.z0+Q*1.8),ye()===7?0:ye(),1.1);let te=(U)=>`${hn}${Ua} attribute vec4 iA, iB; varying vec2 vUv; varying vec3 vRight, vBase; varying float vTone, vLow, vFlip;
    void main(){ vec3 to = cameraPosition - iA.xyz; to.y = 0.; to = normalize(to); vRight = vec3(to.z, 0., -to.x); vec3 p = iA.xyz + vRight * position.x * iA.w * iB.z ${U==="tree"?"":"* 1.45"} + vec3(0., position.y * iA.w ${U==="tree"?"":"* .85"}, 0.);
      vW = p; vN = to; vBase = iA.xyz; vTone = iB.w; vFlip = iB.y; vLow = position.y; air(p); vUv = ${U==="tree"?"vec2((mod(iB.x, 4.) + .5 + position.x * iB.y * .995) / 4., (iB.x < 3.5 ? .5 : 0.) + position.y * .4975 + .001)":"vec2((iB.x + .5 + position.x * iB.y * .97) / 4., position.y)"}; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,_e=(U)=>{let k=new Ea;k.setAttribute("position",new Pt([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),k.setIndex([0,1,2,0,2,3]),k.setAttribute("iA",new Ps(new Float32Array(U.flatMap((Y)=>[Y.x,Y.y,Y.z,Y.h])),4)),k.setAttribute("iB",new Ps(new Float32Array(U.flatMap((Y)=>[Y.c,Y.f,Y.wide??1,Y.w])),4)),k.instanceCount=U.length;let ne=new xi;for(let Y of U)ne.expandByPoint(new H(Y.x-Y.h/2,Y.y,Y.z-Y.h/2)),ne.expandByPoint(new H(Y.x+Y.h/2,Y.y+Y.h,Y.z+Y.h/2));return k.boundingBox=ne,k.boundingSphere=ne.getBoundingSphere(new Li),k},Ne=(U,k)=>{let ne=new Map;for(let Y of U){let ae=`${Math.floor(Y.x/k)},${Math.floor(Y.z/k)}`,Re=ne.get(ae);if(!Re)ne.set(ae,Re=[]);Re.push(Y)}return[...ne.values()]},P=S({side:kt,alphaToCoverage:!0,uniforms:{uMap:{value:u},uNor:{value:f},uTint:{value:new H(...r.tint)}},vertexShader:te("tree"),fragmentShader:`${hn} varying vec3 vW, vN, vAir, vRight, vBase; varying float vFog, vTone, vLow, vFlip; varying vec2 vUv; uniform sampler2D uMap, uNor; uniform vec3 uTint;
      void main(){ vec4 c = texture2D(uMap, vUv); vec2 q = vUv * vec2(textureSize(uMap, 0)), dx = dFdx(q), dy = dFdy(q); float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); float a = c.a * (1. + lod * .28);
        a = clamp((a - .42) / max(fwidth(a), .001) + .5, 0., 1.); if (a < .1) discard;
        vec3 nt = texture2D(uNor, vUv).xyz, m = vec3(nt.xy * 2. - 1., 0.); m.z = sqrt(max(0., 1. - dot(m.xy, m.xy))); float ao = nt.z, open = smoothstep(.12, .62, ao); vec3 N = normalize(vRight * m.x * vFlip + vec3(0., m.y, 0.) + vN * max(m.z, .1));
        vec3 V = normalize(cameraPosition - vW); float nl = dot(N, uSunDir), back = pow(max(0., dot(-V, uSunDir)), 4.), low = smoothstep(0., .45, vLow);
        vec3 col = c.rgb * uTint * mix(vec3(.82, .9, .85), vec3(1.25, 1.15, .95), vTone); float sh = mix(.35, 1., low);
        vec3 l = col * (uSun * ((max(0., nl) * .9 + max(0., -nl) * .22 + .04) * open + back * .9 * open) * sh * .62 + mix(uGround, uAmb, N.y * .5 + .5) * 1.5 * mix(.12, 1., ao) * mix(.6, 1., low));
        gl_FragColor = vec4(mix(l, vAir, vFog), a); ${Gn} }`});for(let U of Ne(W,130))A(_e(U),P);let j=[0,40,55,75][n],re=[];if(n>0){let U=[],k=[0,1.3,3,8][n];for(let Y=0;Y<p;Y++)for(let ae of[-1,1]){let Re=e.half+yn+0.12,Pe=ae>0?e.right[Y]:e.left[Y],Ke=Pe-Re,at=Ni(8,12,Ke),pt=0.72/Math.max(0.0001,-ae*e.k[Y]),ut=(Y+1)%p,ot=(v,I,q=1)=>{if(v>pt)return;let G=s(),z=yt(e,(Y+G)*e.step,ae*v),ge=z.y-0.05;if(v>Pe){let Ie=(v-Pe)/7,ve=yt(e,(Y+G)*e.step,ae*(Pe+7)),we={i:G<0.5?Y:ut,dist:Pe+7,d:ae*(Pe+7),edge:Pe};ge=$t(z.y,Math.min(ve.y,g(ve.x,ve.z,we))-0.05,Ie)-0.05}U.push({x:z.x,y:ge,z:z.z,c:s()<r.dry*0.8?3:Math.floor(s()*3),h:I,f:s()<0.5?-1:1,w:s(),wide:q})},Ot=Math.round(k*e.step*Math.min(Ke,11)*(1-at));for(let v=0;v<Ot;v++){let I=s();ot(Re+I*Ke,0.2+s()*s()*0.22+0.12*I,2.3)}for(let v=0;v<k*e.step*1.6;v++)ot(Pe-0.5+s()*1.6,0.4+s()*s()*0.9);for(let v=0;v<k*e.step*2.2;v++)ot(Pe+1+s()*s()*5.9,0.35+s()*0.55);if(at>0.5)for(let v=0;v<k*e.step*0.8;v++)ot(Re+s()*0.9,0.18+s()*0.24)}let ne=S({side:kt,alphaToCoverage:!0,uniforms:{uMap:{value:x},uGrass:{value:c},uTint:ee.uniforms.uTint,uDry:ee.uniforms.uDry,uT:mt},vertexShader:te("tuft").replace("void main(){",`uniform sampler2D uGrass; uniform float uT; ${id} varying vec3 vCol; void main(){`).replace("vW = p;","float sway = sin(uT * 1.7 + iA.x * .7 + iA.z * .4) * .06 * position.y; p += vec3(sway, 0., sway * .6) * iA.w; vW = p;").replace(/\}\s*$/,"vec3 gc = textureLod(uGrass, iA.xz / 3.1, 5.).rgb * 1.35; vCol = turf(gc, iA.xz, 2.) * mix(vec3(.85, .9, .85), vec3(1.2, 1.12, 1.), iB.w); }"),fragmentShader:`${hn} varying vec3 vW, vN, vAir, vBase, vCol; varying float vFog, vTone, vLow; varying vec2 vUv; uniform sampler2D uMap;
      void main(){ vec4 c = texture2D(uMap, vUv); float dist = length(vW - cameraPosition), a = clamp((c.a - .36) / max(fwidth(c.a), .001) + .5, 0., 1.) * (1. - smoothstep(${(j*0.6).toFixed(1)}, ${j.toFixed(1)}, dist)); if (a < .1) discard; vec3 V = normalize(cameraPosition - vW); float sh = shadeAt(vBase.xz), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.);
        float l = dot(c.rgb, vec3(.3, .6, .1)) / .1; vec3 col = vCol * mix(1., l, .3) * mix(vec3(1.), c.rgb / max(.001, dot(c.rgb, vec3(.3, .6, .1))), .35) * mix(.85, 1.12, vLow);
        gl_FragColor = vec4(mix(col * (uSun * (.8 * max(.15, uSunDir.y) + .16 + back * .7) * sh * .54 + uAmb * mix(.55, 1., sh)), vAir, vFog), a); ${Gn} }`});for(let Y of Ne(U,45)){let ae=_e(Y),Re=A(ae,ne);Re.visible=!1,re.push({m:Re,x:ae.boundingSphere.center.x,z:ae.boundingSphere.center.z})}}let ce=[1024,2048,2048,4096][n],Me=b.x0-45,Se=b.z0-45,Ce=Math.max(b.x1-b.x0,b.z1-b.z0)+90,de=ce/Ce,Ve=document.createElement("canvas");Ve.width=Ve.height=ce;let Te=Ve.getContext("2d",{willReadFrequently:!0}),Ee=await Da("trees.webp"),Je=document.createElement("canvas");Je.width=1024,Je.height=512;let At=Je.getContext("2d");At.drawImage(Ee,0,0,1024,512),At.globalCompositeOperation="source-in",At.fillStyle="rgba(0,0,0,.86)",At.fillRect(0,0,1024,512),Te.fillStyle="#fff",Te.fillRect(0,0,ce,ce);let Mt=t.dir,us=Math.min(2.4,Math.hypot(Mt.x,Mt.z)/Mt.y);for(let U of W){let k=(U.x-Me)*de,ne=(U.z-Se)*de,Y=U.h*de;if(k<-Y*3||ne<-Y*3||k>ce+Y*3||ne>ce+Y*3)continue;Te.save(),Te.translate(k,ne),Te.rotate(Math.atan2(-Mt.z,-Mt.x)+Math.PI/2),Te.drawImage(Je,U.c%4*256,Math.floor(U.c/4)*256,256,256,-Y/2,-Y*us,Y,Y*us),Te.restore()}Te.strokeStyle="rgba(0,0,0,.75)",Te.lineWidth=1.4*de,Te.beginPath();for(let U of[-1,1]){let k=yt(e,5,U*ht);Te.lineTo((k.x-Mt.x/Mt.y*6.4-Me)*de,(k.z-Mt.z/Mt.y*6.4-Se)*de)}Te.stroke();for(let U=0;U<3;U++){let k=-95+U*34;Te.fillStyle="rgba(0,0,0,.72)",Te.beginPath();for(let[ne,Y]of[[-16,4],[16,4],[16,18],[-16,18]]){let ae=yt(e,k+ne,-(Dt(e.left,e,k)+Y));Te.lineTo((ae.x-Mt.x/Mt.y*10.6-Me)*de,(ae.z-Mt.z/Mt.y*10.6-Se)*de)}Te.fill()}let Vs=o(new vi(Ve));Vs.flipY=!1,Vs.anisotropy=4,y.uShade.value.dispose(),y.uShade.value=Vs,y.uShadeBox.value.set(Me,Se,1/Ce,1/Ce);let ds=document.createElement("canvas");ds.width=ds.height=512;let qs=ds.getContext("2d");qs.drawImage(Ve,0,0,512,512);let ii=qs.getImageData(0,0,512,512).data,Xs=D.uniforms.uBlur.value;return{group:i,lamps:E,height:xe,shadeAt:(U,k)=>{let ne=Ue(Math.floor((U-Me)/Ce*512),0,511),Y=Ue(Math.floor((k-Se)/Ce*512),0,511);return ii[(Y*512+ne)*4]/255},update(U,k,ne,Y){Xs.set(ne.x,ne.z).multiplyScalar(Math.min(0.9,k/95)),mt.value=Y;for(let ae of re)ae.m.visible=(ae.x-U.x)**2+(ae.z-U.z)**2<(j+34)**2},dispose(){for(let U of a)U.dispose();i.removeFromParent()}}}function sd(e){let t=e.getIndex().array,n=new Map,i=[],s=new Nt;for(let r of t){let a=n.get(r);if(a===void 0)n.set(r,a=n.size);i.push(a)}for(let[r,a]of Object.entries(e.attributes)){let o=new Float32Array(n.size*a.itemSize);for(let[l,c]of n)for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h];s.setAttribute(r,new wt(o,a.itemSize))}return s.setIndex(i),s.computeBoundingSphere(),s}var Sx={sparsam:0.75,mittel:1.35,hoch:1.9,ultra:2.5},yr=["Verfolger","Nah","Haube"],ks={sparsam:0,mittel:1,hoch:2,ultra:3};class ad{rt=new Us(192,{type:fn,generateMipmaps:!0,minFilter:Kn});cube=new ts(0.4,900,this.rt);side=0;get map(){return this.rt.texture}update(e,t,n,i,s,r){if(this.cube.position.set(n,i,s),this.cube.coordinateSystem!==e.coordinateSystem)this.cube.coordinateSystem=e.coordinateSystem,this.cube.updateCoordinateSystem();this.cube.updateMatrixWorld();for(let a=r?6:1;a--;){if(this.side=(this.side+1)%6,this.side===3&&!r)this.side=4;e.setRenderTarget(this.rt,this.side),e.clear(),e.render(t,this.cube.children[this.side])}e.setRenderTarget(null)}dispose(){this.rt.dispose()}}class ac{renderer;scene=new Pi;cam=new gn(52,1,0.12,2600);onDrop=null;pinned=!1;gpu="";note="";level;cam3=0;fps=60;scale=1;kit;light=null;world=null;track=null;bodies=[];fx=null;post=null;mirror=null;newMirror=!0;camWas=-2;job=0;made=null;yaw=0;camY=0;shake=0;w=0;h=0;seen=0;frames=0;slowFor=0;goodFor=0;turn=0;pose={x:0,z:0,h:0};back=5.9;warm=0;checks=0;constructor(e,t){this.level=t;let n={alpha:!1,antialias:!0,stencil:!0,depth:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",n);if(!i)throw Error("WebGL 2 fehlt");this.renderer=new jl({canvas:e,context:i,...n}),this.renderer.toneMapping=nr,this.renderer.info.autoReset=!1;let s=i.getExtension("WEBGL_debug_renderer_info");this.gpu=String(i.getParameter(s?s.UNMASKED_RENDERER_WEBGL:i.RENDERER))}get ready(){return!!this.world}setLevel(e){this.level=e,this.scale=1,this.w=0,this.warm=0,this.checks=0,this.slowFor=0}size(){let e=this.renderer.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight,i=Math.min(devicePixelRatio||1,Math.sqrt(Sx[this.level]*1e6/(t*n)))*this.scale,s=Math.round(t*i),r=Math.round(n*i);if(s===this.w&&r===this.h)return;this.w=s,this.h=r,this.renderer.setPixelRatio(1),this.renderer.setSize(s,r,!1),this.cam.aspect=s/r}async load(e,t,n){let i=++this.job;if(this.kit??=await ju(),i!==this.job)return;if(this.track!==e||!this.world||this.made!==this.level){this.clear();let a=await ed(this.renderer,e.theme),o=ks[this.level],l=await rd(e,a,o);if(i!==this.job){l.dispose(),a.dispose();return}this.light=a,this.track=e,this.world=l,this.made=this.level,this.renderer.toneMappingExposure=a.look.exposure,this.fx=new ic(a),this.scene.add(l.group,td(a),this.fx.group);let c=new wa(new je(...a.look.sun),0.62);c.position.copy(a.dir).multiplyScalar(100),this.scene.add(c)}let s=this.light;for(let a of this.bodies)a.view.dispose();if(this.bodies=t.map((a,o)=>{let l=new tc(this.kit,s,a.color,o+1,this.level!=="sparsam"&&(o===n||ks[this.level]>1));return this.scene.add(l.root),{view:l,roll:0,pitch:0,u:0,r:0,ax:0,lit:1,y:0}}),this.yaw=e.h[0],this.camY=e.y[0],this.size(),this.newMirror=!0,this.setup(),this.post)this.renderer.setRenderTarget(this.post.main);let r=this.renderer.compileAsync(this.scene,this.cam).catch(()=>{});this.renderer.setRenderTarget(null),await r,this.warm=0,this.checks=0,this.slowFor=0}setup(){let e=ks[this.level];if(this.post&&(e<2||this.post.ultra!==e>2))this.post.dispose(),this.post=null;if(e>1)this.post??=new rc(e>2);if(e>2)this.mirror??=new ad;else this.mirror?.dispose(),this.mirror=null;for(let t of this.bodies)t.view.reflect(this.mirror?.map??null)}paint(e,t){this.bodies[e]?.view.paint(t)}clear(){for(let e of this.bodies)e.view.dispose();this.bodies=[],this.fx?.dispose(),this.fx=null,this.world?.dispose(),this.world=null,this.light?.dispose(),this.light=null;for(let e of[...this.scene.children]){if(e instanceof Ct)e.geometry.dispose(),e.material.dispose();e.removeFromParent()}}seat(e,t,n){let i=this.track,s=Gt(n.h-i.h[t.i]),r=i.n,a=(i.y[(t.i+1)%r]-i.y[(t.i-1+r)%r])/(2*i.step),o=Dt(i.bank,i,t.s),l=a*Math.cos(s)-o*Math.sin(s),c=-a*Math.sin(s)-o*Math.cos(s),h=t.off?Math.sin(t.s*1.7)*0.018*Ue(Math.abs(t.u)/12,0,1):0,d=new H(Math.sin(n.h),l,Math.cos(n.h)).normalize(),u=new H(Math.cos(n.h),c,-Math.sin(n.h)).normalize(),f=new H().crossVectors(d,u).normalize();u.crossVectors(f,d),e.y=Dt(i.y,i,t.s)+t.d*o+h+(Math.abs(t.d)>i.half+yn?-0.01:0.02),e.view.root.position.set(n.x,e.y,n.z),e.view.root.quaternion.setFromRotationMatrix(new ft().makeBasis(u,f,d))}frame(e,t,n,i,s=!1){let r=this.track,a=this.world,o=this.fx;if(!r||!a||!o)return;this.watchSpeed(t),this.size(),this.turn+=t;let l=Math.max(0,e.you),c=this.bodies[l];this.bodies.forEach((R,B)=>{let L=e.cars[B],D=e.pose(B,this.pose);if(this.seat(R,L,D),t>0){let J=Ue((L.u-R.u)/t,-18,12),F=1-Math.exp(-t*9);R.u=L.u,R.ax+=(J-R.ax)*F,R.roll+=(Ue(-L.u*L.r*0.0021,-0.045,0.045)-R.roll)*F,R.pitch+=(Ue(-R.ax*0.0019,-0.022,0.03)-R.pitch)*F}R.lit+=(a.shadeAt(D.x,D.z)-R.lit)*Math.min(1,t*14);let C=Math.hypot(D.x-this.cam.position.x,D.z-this.cam.position.z),N=ks[this.level],X=N===0;if(R.view.setLod(B===l?X?1:0:C<[0,8,14,24][N]?0:C<(X?26:45)?1:2),R.view.update({roll:R.roll,pitch:R.pitch,steer:-L.st*(0.42/(1+(Math.abs(L.u)/17)**1.55)+0.02),travel:Math.abs(L.u)*t,brake:L.in.brake>0.1&&e.time>0||e.time<0,lit:R.lit}),C<90&&t>0)this.tyres(B,L,D,R,o);if(e.hits[B]>2.2){let J=Math.sign(L.d)||1,F=R.view.root.position;if(C<80)o.spark(F.x-Math.cos(D.h)*J,F.y,F.z+Math.sin(D.h)*J,Math.sin(D.h)*L.u,Math.cos(D.h)*L.u);if(B===l)this.shake=Math.min(1,this.shake+e.hits[B]*0.06)}e.hits[B]=0});let h=e.cars[l],d=e.pose(l,this.pose),u=c.y,f=this.cam.aspect<1,x=Math.abs(h.u),y=this.cam;this.shake*=Math.exp(-t*5);let p=this.shake*0.12+(h.off?0.02:0)*Ue(x/20,0,1)+Math.max(0,x-55)*0.00018,m=(R)=>Math.sin(this.turn*R)*Math.cos(this.turn*R*0.61+1)*p,S=Ue(Math.atan2(h.v,Math.max(6,x)),-0.5,0.5);if(this.yaw+=Gt(d.h+S*0.55-this.yaw)*(1-Math.exp(-t*7.5)),t===0||e.time<-wx)this.yaw=d.h;if(this.camY+=(u-this.camY)*(1-Math.exp(-t*12)),Math.abs(this.camY-u)>3)this.camY=u;let A=Math.sin(this.yaw),w=Math.cos(this.yaw),b=c.view.root;b.visible=!0;let T=(f?66:47)+Ue(x*0.16,0,13);if(n!==null){let R=d.h+2.55-n*2.35,B=$t(5.6,6.6,n)*(s?f?1.55:1.3:1),L=$t(0.75,1.7,n);T=f?62:40,y.position.set(d.x+Math.sin(R)*B,u+L,d.z+Math.cos(R)*B),y.lookAt(d.x,u+0.62,d.z)}else if(this.cam3===2){let R=new H(0,1.02,0.62).applyQuaternion(b.quaternion).add(b.position);y.position.copy(R),y.position.y+=m(41)*0.5,b.visible=!1,T+=9;let B=new H(h.st*-0.06,-0.035,1).applyQuaternion(b.quaternion);y.up.set(0,1,0).applyQuaternion(b.quaternion),y.lookAt(R.add(B)),y.up.set(0,1,0)}else{let R=this.cam3===1,B=(R?4.7:5.9)+Ue(c.ax*0.045,-0.5,0.55)+x*0.008;this.back+=(B-this.back)*(1-Math.exp(-t*5));let L=R?1.28:1.72,D=d.x-A*this.back,C=d.z-w*this.back;y.position.set(D+w*m(37),this.camY+L+m(43),C-A*m(37));let N=h.s+9,X=Dt(r.y,r,N)-u;y.lookAt(d.x+A*6,this.camY+(R?0.78:0.88)+X*0.35,d.z+w*6),y.rotateZ(Ue(-h.r*0.022,-0.03,0.03))}if(Math.abs(y.fov-T)>0.02)y.fov=n!==null?T:$t(y.fov,T,1-Math.exp(-t*6));if(y.updateProjectionMatrix(),y.updateMatrixWorld(),s)y.setViewOffset(this.w,this.h,f?0:this.w*0.28,f?this.h*0.28:0,this.w,this.h);else if(y.view)y.clearViewOffset();a.lamps.value=i,a.update(y.position,n===null?x:0,new H(Math.sin(d.h),0,Math.cos(d.h)),this.turn),o.update(t,this.h/Math.tan(y.fov*Math.PI/360)/2);let g=this.renderer;g.info.reset();let M=n!==null?-1:this.cam3;if(this.mirror){let R=b.visible,B=(L)=>{for(let D of this.bodies)D.view.reflect(L)};b.visible=!1,B(null),this.mirror.update(g,this.scene,d.x,u+0.75,d.z,this.newMirror),this.newMirror=!1,B(this.mirror.map),b.visible=R}if(this.post){if(M!==this.camWas)this.post.cut();this.post.render(g,this.scene,y,this.w,this.h,n===null?x:0,t)}else g.setRenderTarget(null),g.render(this.scene,y);if(this.camWas=M,this.checks<3&&++this.checks===3)this.proof()}tyres(e,t,n,i,s){let r=Math.sin(n.h),a=Math.cos(n.h),o=r*t.u+a*t.v,l=a*t.u-r*t.v,c=Math.abs(t.u);for(let h of[-1,1]){let d=n.x-r*1.31+a*0.98*h,u=n.z-a*1.31-r*0.98*h,f=t.off?0:Ue((t.slip-0.22)*1.4,0,0.75);if(s.mark(`${e}${h}`,d,i.y+0.012+h*t.d*0,u,a,-r,f),f>0.12&&Math.random()<f*0.7)s.smoke(d,i.y,u,o,l,f);if(t.off&&c>7&&Math.random()<0.35)s.dust(d,i.y,u,o,l,Math.abs(t.d)<(t.d>0?this.track.right:this.track.left)[t.i]*0.8)}}proof(){let e=this.renderer.getContext(),n=new Uint8Array(4),i=0;this.renderer.setRenderTarget(null);for(let s=0;s<64&&i<12;s++)e.readPixels(Math.floor((s%16+0.5)/16*this.w),Math.floor((Math.floor(s/16)+0.5)/4*this.h),1,1,e.RGBA,e.UNSIGNED_BYTE,n),i=Math.max(i,n[0],n[1],n[2]);if(i>=12||e.isContextLost()||this.level==="sparsam")return;this.note=`Stufe ${this.level} blieb schwarz (Fehler ${e.getError()})`,this.lower()}lower(){let e=["sparsam","sparsam","mittel","hoch"][ks[this.level]];this.setLevel(e),this.made=e,this.setup(),this.onDrop?.(e)}watchSpeed(e){if(e<=0||e>0.3)return;if((this.warm+=e)<4)return;if(this.seen+=e,this.frames++,this.seen<1)return;if(this.fps=this.frames/this.seen,this.seen=this.frames=0,this.fps>=50){if(this.slowFor=0,this.fps>57&&++this.goodFor>12&&this.scale<1)this.scale=Math.min(1,this.scale*1.08),this.goodFor=0;return}if(this.goodFor=0,++this.slowFor<2)return;if(this.slowFor=0,ks[this.level]>1&&!this.pinned&&this.scale<=0.62)this.lower();else this.scale=Math.max(0.6,this.scale*(this.fps<32?0.75:0.88))}}var wx=6.8;var od=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;class oc{canvas;tower;feed;ended=!1;g;t;intro;road;kerbs;rails;traps;skids=[];trees=[];buf=[];cam={x:0,z:0,k:6};img={};grass=null;patch=null;grey=document.createElement("canvas");dark=document.createElement("canvas");news=[];listAt=0;offset=0;first=!0;last=0;constructor(e,t,n){this.canvas=e;this.tower=t;this.feed=n;this.g=e.getContext("2d",{alpha:!1}),Promise.all(["cars-top.webp","trees-top.webp","grass.webp","noise.webp"].map(async(i)=>{this.img[i]=await Da(i)})).then(()=>{let i=this.dark,s=i.getContext("2d");i.width=1024,i.height=512,s.drawImage(this.img["trees-top.webp"],0,0),s.globalCompositeOperation="source-in",s.fillStyle="#08100c",s.fillRect(0,0,1024,512);let r=this.grey,a=r.getContext("2d");r.width=r.height=512,a.drawImage(this.img["noise.webp"],0,0),a.globalCompositeOperation="saturation",a.fillStyle="#888",a.fillRect(0,0,512,512)})}show(e){if(this.t?.id===e)return;let t=this.t=$n(e),n=(o,l=0,c=t.n,h=new Path2D)=>{for(let d=l;d<=c;d++){let u=d%t.n,f=o(u),x=t.x[u]-Math.cos(t.h[u])*f,y=t.z[u]+Math.sin(t.h[u])*f;d===l?h.moveTo(-x,-y):h.lineTo(-x,-y)}return h};this.road=n(()=>0),this.road.closePath(),this.rails=new Path2D,n((o)=>t.right[o],0,t.n,this.rails),n((o)=>-t.left[o],0,t.n,this.rails),this.kerbs=new Path2D,this.traps=new Path2D;for(let o of t.corners){let l=Math.round(o.from/t.step),c=Math.round(((o.to-o.from)%t.length+t.length)%t.length/t.step),h=t.half+yn/2;n(()=>-o.dir*h,l,l+c,this.kerbs),n(()=>o.dir*h,l+Math.round(c*0.55),l+c+8,this.kerbs);let d=(u)=>o.dir>0?t.right[u]:t.left[u];for(let u=l;u<l+c;u++){let f=u%t.n;if(d(f)-t.half>8.6)for(let[y,p]of[[f,t.half+3],[(f+1)%t.n,t.half+3],[(f+1)%t.n,d((f+1)%t.n)-1],[f,d(f)-1]].map(([m,S],A)=>[m,S,A])){let m=yt(t,y*t.step,o.dir*p);p===t.half+3&&y===f?this.traps.moveTo(-m.x,-m.z):this.traps.lineTo(-m.x,-m.z)}}}let i=La[t.theme],s=7,r=()=>((s=s*16807%2147483647)-1)/2147483646,a=[9,9,17,10,7,8,8,3];this.trees=[];for(let o=0;o<t.n;o++)for(let l of[-1,1])for(let c=0;c<4;c++)if(r()<0.62){let h=i.trees[Math.floor(r()*i.trees.length)],d=yt(t,(o+r())*t.step,l*((l>0?t.right[o]:t.left[o])+5+r()*55)),u=!(i.sea&&d.x>105+18*Math.sin(d.z/60));for(let f=0;f<t.n&&u;f+=2)if(Math.hypot(t.x[f]-d.x,t.z[f]-d.z)<(l>0?t.right[f]:t.left[f])+a[h]/2-1.5)u=!1;if(u&&!(o>t.n-34&&r()<0.8))this.trees.push({x:-d.x,z:-d.z,r:a[h]*(0.8+r()*0.5),c:h,a:r()*6.3})}this.skids=[],this.first=!0}start(e){this.show(e.track),this.intro=e,this.buf=[],this.news=[],this.first=!0,this.skids=[]}stop(){this.buf=[],this.tower.innerHTML=this.feed.innerHTML="",this.first=!0}snap(e){let t=performance.now(),n=t-e.n/60*1000;if(this.offset=this.buf.length?Math.min(this.offset+0.4,n):n,this.buf.push({at:e.n/60*1000,s:e}),this.buf.length>40)this.buf.shift();let i=(s,r=4500)=>{if(this.news.push({text:s,till:t+r}),this.news.length>3)this.news.shift();this.feed.innerHTML=this.news.map((a)=>`<p>${a.text}</p>`).join("")};for(let[s,r,a]of e.ev){let o=`<b>${It(this.intro.seats[r].name)}</b>`;if(s==="fast")i(`${o} fährt die schnellste Runde: ${od(a)}`);else if(s==="done")i(a===1?`${o} gewinnt!`:`${o} ist im Ziel, Platz ${a}`,6000);else if(s==="back")i(`${o} kommt zurück auf die Strecke`,2500);else if(s==="hit"&&a>9)i(`${o} schlägt ein`,2500)}if(t-this.listAt>250)this.listAt=t,this.table(e);if(this.news.length&&this.news[0].till<t)this.news=this.news.filter((s)=>s.till>t),this.feed.innerHTML=this.news.map((s)=>`<p>${s.text}</p>`).join("")}table(e){let t=e.c.map((i,s)=>({c:i,i:s})).sort((i,s)=>i.c[14]-s.c[14]),n=t[0].c;this.tower.innerHTML=`<h2>${Math.min(this.intro.laps,n[12]+1)}<small>/${this.intro.laps} Runden</small></h2><ol>${t.map(({c:i,i:s},r)=>`<li style="--c:${vn[this.intro.seats[s].color%8].a}"><b>${r+1}</b><span>${It(this.intro.seats[s].name)}</span><i>${i[15]?od(i[15]):!r?"":e.n/60<si?"":`+${(Math.max(0,n[13]-i[13])/Math.max(25,n[3])).toFixed(1)}`}</i></li>`).join("")}</ol>`}draw(){let{g:e,canvas:t,t:n}=this,i=performance.now(),s=Math.min(0.1,(i-this.last)/1000);this.last=i;let r=Math.min(1920,Math.round(innerWidth*Math.min(devicePixelRatio||1,1.5))),a=Math.round(r*innerHeight/innerWidth);if(t.width!==r||t.height!==a)t.width=r,t.height=a,this.grass=this.patch=null;if(!n||!this.img["grass.webp"]||!this.img["cars-top.webp"]||!this.img["trees-top.webp"]||this.grey.width!==512)return;let o=i-this.offset-90,l=this.buf[0],c=l;for(let V of this.buf)if(V.at<=o)l=V,c=V;else{c=V;break}let h=l&&c!==l?Ue((o-l.at)/(c.at-l.at),0,1):0,d=l?l.s.c.map((V,xe)=>{let ue=c.s.c[xe];return{i:xe,x:-$t(V[0],ue[0],h),z:-$t(V[1],ue[1],h),h:V[2]+Gt(ue[2]-V[2])*h,u:V[3],v:V[4],r:V[5],brake:V[10],rank:V[14],way:V[13]}}):[],u=Math.min(...n.x.map((V)=>-V)),f=Math.max(...n.x.map((V)=>-V)),x=Math.min(...n.z.map((V)=>-V)),y=Math.max(...n.z.map((V)=>-V)),p=60,m=this.ended?0.54:0.8;if(d.length){let V=[...d].sort((fe,Ze)=>fe.rank-Ze.rank),xe=V.filter((fe,Ze)=>Ze<2?V[0].way-fe.way<170:V[0].way-fe.way<110);u=Math.min(...xe.map((fe)=>fe.x)),f=Math.max(...xe.map((fe)=>fe.x)),x=Math.min(...xe.map((fe)=>fe.z)),y=Math.max(...xe.map((fe)=>fe.z));let ue=V[0];u=Math.min(u,ue.x-Math.sin(ue.h)*ue.u*0.7),f=Math.max(f,ue.x-Math.sin(ue.h)*ue.u*0.7),x=Math.min(x,ue.z-Math.cos(ue.h)*ue.u*0.7),y=Math.max(y,ue.z-Math.cos(ue.h)*ue.u*0.7),p=22}let S=Math.min(r*m/Math.max(75,f-u+p*2),a/Math.max(48,y-x+p*2)),A=this.first?1:1-Math.exp(-s*2.4),w=this.first?1:1-Math.exp(-s*0.9);this.first=!1;let b=this.cam;b.x+=((u+f)/2-b.x)*A,b.z+=((x+y)/2-b.z)*A,b.k+=(S-b.k)*w;let T=this.ended?r*0.72:r*m/2,g=a/2,M=La[n.theme];e.setTransform(b.k,0,0,b.k,T-b.x*b.k,g-b.z*b.k);let R=b.x-T/b.k,B=b.x+(r-T)/b.k,L=b.z-g/b.k,D=b.z+g/b.k;if(this.grass??=e.createPattern(this.img["grass.webp"],"repeat"),this.patch??=e.createPattern(this.grey,"repeat"),this.patch?.setTransform(new DOMMatrix().scale(0.185546875)),this.grass?.setTransform(new DOMMatrix().scale(0.0087890625)),e.fillStyle=this.grass,e.fillRect(R,L,B-R,D-L),e.globalCompositeOperation="color",e.fillStyle=n.theme==="nachmittag"?"rgba(150,128,72,.6)":n.theme==="kueste"?"rgba(122,128,76,.55)":"rgba(84,110,58,.55)",e.fillRect(R,L,B-R,D-L),e.globalCompositeOperation="soft-light",e.fillStyle=this.patch,e.globalAlpha=0.75,e.fillRect(R,L,B-R,D-L),e.globalAlpha=1,e.globalCompositeOperation="source-over",M.sea)for(let[V,xe]of[[0,"#b9a779"],[5,"#7fb3ad"],[9,"#2f7f8c"],[26,"#1b5f75"]]){e.fillStyle=xe,e.beginPath(),e.moveTo(R-9,L-9);for(let ue=L-9;ue<D+12;ue+=6)e.lineTo(-(118+V+18*Math.sin(-ue/60)+3*Math.sin(ue/11)),ue);if(e.lineTo(R-9,D+12),R<-90)e.fill()}e.lineJoin="round",e.fillStyle="#a8946b",e.fill(this.traps);let C=(V,xe,ue=this.road,fe=[])=>{e.lineWidth=V,e.strokeStyle=xe,e.setLineDash(fe),e.stroke(ue)};C(2*(n.half+yn),"#4b4a47"),C(yn,"#d8d6d0",this.kerbs),C(yn,"#b3221a",this.kerbs,[1.6,1.6]),C(2*n.half-0.3,"#e4e2dc"),C(2*n.half-0.75,"#3f4043"),C(2.6,"rgba(18,18,20,.2)");let N=yt(n,0,0);e.save(),e.translate(-N.x,-N.z),e.rotate(-N.h);for(let V=0;V<12;V++)for(let xe=0;xe<2;xe++)e.fillStyle=(V+xe)%2?"#f3f1ea":"#16171a",e.fillRect(-n.half+0.35+V*(2*n.half-0.7)/12,xe*0.95-0.95,(2*n.half-0.7)/12,0.95);e.restore(),e.lineCap="round",e.lineWidth=0.24,e.setLineDash([]),e.strokeStyle="rgba(12,12,13,.5)",e.beginPath();for(let V of this.skids)e.moveTo(V[0],V[1]),e.lineTo(V[2],V[3]);e.stroke(),C(0.9,"rgba(0,0,0,.25)",this.rails),C(0.35,"#c9ccce",this.rails);let X=M.sunAz*Math.PI/180,J=Math.sin(X),F=Math.cos(X),ee=this.img["trees-top.webp"],Z=this.trees.filter((V)=>V.x>R-14&&V.x<B+14&&V.z>L-14&&V.z<D+14),Q=b.k>3.2,be=this.img["cars-top.webp"],he=Math.max(1.2,22/(b.k*4.6));for(let V of d){if(V.brake>0.5&&V.u>20||Math.abs(V.v)>2.2){for(let xe of[-0.95,0.95]){let ue=V.x+Math.sin(V.h)*1.3+Math.cos(V.h)*xe,fe=V.z+Math.cos(V.h)*1.3-Math.sin(V.h)*xe;this.skids.push([ue,fe,ue+Math.sin(V.h)*V.u*s,fe+Math.cos(V.h)*V.u*s])}while(this.skids.length>900)this.skids.shift()}if(e.save(),e.translate(V.x+J*0.7,V.z+F*0.7),e.rotate(-V.h),e.fillStyle="rgba(0,0,0,.38)",e.beginPath(),e.roundRect(-1.12*he,-2.35*he,2.24*he,4.6*he,0.6),e.fill(),e.restore(),e.save(),e.translate(V.x,V.z),e.rotate(-V.h),e.drawImage(be,this.intro.seats[V.i].color%8*128,0,128,256,-1.35*he,-2.7*he,2.7*he,5.4*he),e.globalAlpha=0.9,e.fillStyle=vn[this.intro.seats[V.i].color%8].a,e.beginPath(),e.roundRect(-0.62*he,-0.75*he,1.24*he,1.9*he,0.35*he),e.fill(),e.globalAlpha=1,V.brake>0.3)e.fillStyle="rgba(255,40,20,.75)",e.fillRect(-0.8*he,1.95*he,0.5*he,0.25*he),e.fillRect(0.3*he,1.95*he,0.5*he,0.25*he);e.restore()}let ie=(V,xe,ue,fe)=>{let Ze=xe.r/2;if(Q)e.save(),e.translate(ue,fe),e.rotate(xe.a);if(e.drawImage(V,xe.c%4*256,Math.floor(xe.c/4)*256,256,256,Q?-Ze:ue-Ze,Q?-Ze:fe-Ze,xe.r,xe.r),Q)e.restore()};e.globalAlpha=0.45;for(let V of Z)ie(this.dark,V,V.x+J*V.r*0.38,V.z+F*V.r*0.38);e.globalAlpha=1;for(let V of Z)ie(ee,V,V.x,V.z);e.setTransform(1,0,0,1,0,0);let oe=Math.round(a/46);e.font=`600 ${oe}px Barlow, system-ui, sans-serif`,e.textBaseline="middle",e.textAlign="left";for(let V of[...d].sort((xe,ue)=>ue.rank-xe.rank)){let xe=(V.x-b.x)*b.k+T,ue=(V.z-b.z)*b.k+g;if(xe<0||ue<0||xe>r||ue>a)continue;let fe=this.intro.seats[V.i],Ze=e.measureText(fe.name).width,qe=ue-2.9*b.k*he-oe,Be=xe-(Ze+oe*2)/2;e.fillStyle="rgba(13,15,18,.82)",e.beginPath(),e.roundRect(Be,qe-oe*0.72,Ze+oe*2,oe*1.44,4),e.fill(),e.fillStyle=vn[fe.color%8].a,e.fillRect(Be,qe-oe*0.72,oe*1.3,oe*1.44),e.fillStyle="#fff",e.textAlign="center",e.fillText(String(V.rank),Be+oe*0.65,qe+1),e.textAlign="left",e.fillText(fe.name,Be+oe*1.65,qe+1)}if(d.length&&!this.ended)this.plan(d,r,a)}plan(e,t,n){let{g:i,t:s}=this,r=-Math.max(...s.x),a=-Math.min(...s.x),o=-Math.max(...s.z),l=-Math.min(...s.z),c=Math.min(n*0.27/(l-o),t*0.2/(a-r)),h=n*0.045;i.setTransform(c,0,0,c,h-r*c,n-h-l*c),i.lineJoin="round",i.setLineDash([]),i.lineWidth=9/c,i.strokeStyle="rgba(13,15,18,.8)",i.stroke(this.road),i.lineWidth=4/c,i.strokeStyle="#f3f1ea",i.stroke(this.road);for(let d of[...e].sort((u,f)=>f.rank-u.rank))i.fillStyle=vn[this.intro.seats[d.i].color%8].a,i.strokeStyle=d.rank===1?"#ffd23c":"#fff",i.lineWidth=2.5/c,i.beginPath(),i.arc(d.x,d.z,n/95/c,0,7),i.fill(),i.stroke()}get time(){let e=this.buf[this.buf.length-1]?.s;return e?e.n/60-si:null}}var st=(e)=>document.querySelector(e),pn={get:(e)=>{try{return localStorage.getItem(`af-${e}`)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(`af-${e}`,t)}catch{}}},za=(e,t)=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),Ba=(e)=>{try{if(!wn)navigator.vibrate?.(e)}catch{}},os=(e,t=2)=>e?`${Math.floor(e/60)}:${(e%60).toFixed(t).padStart(t+3,"0")}`:"–",fd="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ld=["","leicht","mittel","schwer"],cs=new URLSearchParams(location.search),wn=cs.get("watch")==="1",pd=matchMedia("(pointer: coarse)").matches,md=cs.get("pid")??cs.get("partyPid")??pn.get("pid")??za(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!cs.has("pid")&&!cs.has("partyPid"))pn.set("pid",md);var Ex=wn?"tv"+za(10,"abcdefghijkmnpqrstuvwxyz"):md,Ui=(cs.get("name")??pn.get("name")??"").slice(0,14),En=(cs.get("room")??"").toUpperCase(),Tx=!pd||devicePixelRatio>=2.5&&(/iPhone|iPad/.test(navigator.userAgent)||(navigator.hardwareConcurrency??4)>=8),as={hilfe:{label:"Fahrhilfe",values:["viel","etwas","keine"],std:"etwas",hint:"Viel: das Auto lenkt und bremst mit. Etwas: es hält die Spur und bremst, wenn du zu schnell bist."},gas:{label:"Gas",values:["automatisch","selbst"],std:"automatisch",hint:""},lenkung:{label:"Lenkung",values:["ruhig","normal","direkt"],std:"normal",hint:""},kamera:{label:"Kamera",values:[...yr],std:"Verfolger",hint:""},grafik:{label:"Grafik",values:["sparsam","mittel","hoch","ultra"],std:Tx?"ultra":"hoch",hint:"Wird es zu langsam, rechnet das Spiel von selbst mit weniger Bildpunkten. Eine selbst gewählte Stufe bleibt."}},bi=(e)=>{let t=as[e];return[e==="grafik"?pn.get("stufe"):pn.get(e),e==="grafik"?pn.get("auto"):null].find((i)=>i&&t.values.includes(i))??t.std};document.body.classList.toggle("tv",wn);document.body.innerHTML=`<canvas id="view"></canvas><div id="hud" hidden>
    <div id="pos" class="num"><b></b><small></small></div><div id="times"></div><div id="gap"></div><canvas id="mini" width="208" height="208"></canvas>
    <div id="gauge"><svg viewBox="0 0 190 80"><path d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#0009" stroke-width="11"/><path id="arc" d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#f3f1ea" stroke-width="7" pathLength="100" stroke-dasharray="0 200"/><path d="M160.500 42.500A84 84 0 0 1 178 76" fill="none" stroke="#ff3b1f" stroke-width="3" transform="translate(6 -3)"/></svg><b id="speed" class="num"></b><b id="gearN" class="num"></b><small>km/h</small></div></div>
  <div id="lights" class="lights" hidden><i></i><i></i><i></i><i></i><i></i></div><div id="say" class="num" style="position:fixed;pointer-events:none;text-shadow:0 2px 8px #000"></div>
  <div id="pads" hidden><div id="steer"></div><div id="feet"></div></div><div id="ctl" hidden><div id="wheel"><i></i></div><div id="gas" class="pedal">Gas</div><div id="brake" class="pedal">Bremse</div></div>
  <button id="backBtn" hidden data-do="back">Zurück auf die Strecke</button><button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div id="tower"></div><div id="feed"></div><main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;st("#lights").style.position="fixed";var fc=st("#view"),ni=st("#ui"),yi=st("#menu"),Ax=st("#hud"),Wn=new Xa,rt=null,Vn=null,hs="";if(wn)Vn=new oc(fc,st("#tower"),st("#feed"));else try{rt=new ac(fc,bi("grafik"))}catch{hs="Dieser Browser kann kein WebGL. Bitte Chrome oder Safari in aktueller Fassung nutzen."}var Hs=null,qn=null,Ut=null,Tn=null,Qt=null,pc="",Fa=!1,ls=!1,br="",Mr=null,lc=new nc,Gs=(e)=>{if(Hs?.readyState===1)Hs.send(JSON.stringify(e))};function gd(){Hs=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/asphaltfieber?${new URLSearchParams({room:En,pid:Ex,name:Ui,...wn?{watch:"1"}:{}})}`),Hs.onopen=()=>{st("#net").hidden=!0},Hs.onmessage=(e)=>{let t=JSON.parse(e.data);if(t.t==="lobby"){if(qn=t,!qn.running)lc.reset(),Tn=null,Qt=null,Ut=null,Vn?.stop();mc(),Fi()}else if(t.t==="start"){if(Ut=t,lc.reset(),Qt=null,Fa=!1,Ws(""),Vn?.start(Ut),rt)Tn=new Pa($n(Ut.track),qn.you,Ut.seats.length,Gs),vc="",rs=null;mc(),Fi()}else{let n=lc.take(t);if(!n)return;if(Qt=n,Vn?.snap(Qt),Tn)Tn.snap(Qt),Dx(Qt);if(Qt.over!==Fa)Fa=Qt.over,setTimeout(Fi,1800)}},Hs.onclose=()=>{st("#net").hidden=!1,setTimeout(gd,1000)}}function mc(){let e=qn;if(!e)return;if(Vn){if(!e.running)Vn.show(e.settings.track);return}if(!rt)return;let t=Ut?.track??e.settings.track,n=Ut?Ut.seats:[{color:e.seats[e.you]?.color??0}],i=Ut?e.you:0,s=`${t}|${n.map((a)=>a.color)}|${i}|${rt.level}|${!!Ut}`;if(s===br){Mr=Ut?Tn:Mr;return}br=s,ls=!0,gc();let r=Ut?Tn:new Pa($n(t),0,1,()=>{});if(!Ut)r.snap({n:0,over:!1,ev:[],c:[Rx(t)]});rt.load($n(t),n,i).then(()=>{if(br===s)Mr=r,ls=!1,gc()}).catch((a)=>{console.error(a),ls=!1,hs="Die Strecke ließ sich nicht laden. Bitte die Seite neu laden.",Fi()})}var Rx=(e)=>{let t=$n(e),n=t.n-4;return[t.x[n]-Math.cos(t.h[n])*-2.7,t.z[n]+Math.sin(t.h[n])*-2.7,t.h[n],0,0,0,0,n,0,0,0,0,0,0,1,0,0,0]};function gc(){let e=st("#busy");if(!ls)return e?.remove();if(!e)e=document.createElement("div"),e.id="busy",e.className="busy",document.body.append(e);e.textContent="Strecke wird geladen …"}function ka(e){En=e;let t=new URL(location.href);if(t.searchParams.set("room",En),Ui)t.searchParams.set("name",Ui),pn.set("name",Ui);history.replaceState(null,"",t),ni.innerHTML='<section class="door"><p>Verbinde …</p></section>',fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);pc=`${location.protocol}//${i&&n.advertisedHost?n.advertisedHost:location.host}/g/asphaltfieber/?room=${En}`,Fi()}).catch(()=>{}),gd()}var xc=(e)=>`<span class="chip" style="--c:${vn[e%8].a}"></span>`,xd=()=>`<div class="two">${Object.keys(as).map((e)=>`<fieldset><legend>${as[e].label}</legend><div class="pick">${as[e].values.map((t)=>`<button data-pref="${e}" data-v="${t}" aria-pressed="${bi(e)===t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div>${as[e].hint?`<small>${as[e].hint}</small>`:""}</fieldset>`).join("")}</div>`,vd=()=>{Ui=(st("#name")?.value??Ui).trim().slice(0,14)};function Cx(){ni.innerHTML=`<section class="door"><h1>Asphaltfieber</h1><label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${It(Ui)}"></label><button class="go" data-do="${En?"join":"new"}">${En?`Raum ${It(En)} betreten`:"Neue Runde"}</button>
    ${En?"":'<form id="code"><label>Raumcode<input name="c" maxlength="4" autocapitalize="characters" autocomplete="off"></label><button>Beitreten</button></form>'}<a href="/">Zur Startseite</a></section>`,st("#code")?.addEventListener("submit",(e)=>{e.preventDefault();let t=String(new FormData(e.target).get("c")).toUpperCase();if(/^[A-Z0-9]{4}$/.test(t))vd(),ka(t)})}var cc="";function Ix(){if(!cc&&pc&&"qrcode"in window){let e=window.qrcode(0,"M");e.addData(pc),e.make(),cc=e.createSvgTag({cellSize:4,margin:2,scalable:!0})}return cc}function Px(e){let t=e.seats.find((o)=>!o.bot&&o.on),n=Tc.find((o)=>o.id===e.settings.track);if(wn){ni.innerHTML=`<section class="tvlobby"><div><h1>Asphalt&shy;fieber</h1><p class="soft">Gefahren wird auf dem Handy. Hier läuft das Rennen von oben.</p></div><ol>${e.seats.map((o)=>`<li>${xc(o.color)}<span class="who">${It(o.name)}</span></li>`).join("")}</ol><div><h2>${It(n.name)}</h2><p class="soft">${It(n.text)}, ${($n(n.id).length/1000).toFixed(1).replace(".",",")} km, ${e.settings.laps} ${e.settings.laps==="1"?"Runde":"Runden"}</p></div><div class="qr">${Ix()}<p>Scannen und mitfahren<br><span class="soft">Raum ${It(e.code)}${t?`, ${It(t.name)} startet`:""}</span></p></div></section>`;return}let i=e.seats[e.you],s=ni.querySelector(".scroll"),r=s?.scrollTop??0,a=[...ni.querySelectorAll("details")].map((o)=>o.open);ni.innerHTML=`${i?`<div class="mine"><button class="chip" data-do="color" style="--c:${vn[i.color].a}" aria-label="Andere Farbe">↻</button><span style="text-shadow:0 1px 4px #000">${vn[i.color].name}</span></div>`:""}<section class="lobby"><div class="scroll"><header><h1>Asphaltfieber</h1><span class="code soft">Raum <b>${It(e.code)}</b></span></header>
    ${hs?`<p>${hs}</p>`:""}${e.options.map((o)=>`<fieldset${e.boss?"":" disabled"}><legend>${It(o.label)}</legend><div class="pick">${o.values.map((l)=>`<button data-do="set" data-key="${o.key}" data-v="${l.v}" aria-pressed="${e.settings[o.key]===l.v}">${It(l.label)}</button>`).join("")}</div>${o.key==="track"?`<small>${It(n.text)}, ${($n(n.id).length/1000).toFixed(1).replace(".",",")} km</small>`:""}</fieldset>`).join("")}
    <div><h2>Am Start: ${e.seats.length} von ${e.max}</h2></div><ul class="seats">${e.seats.map((o,l)=>`<li class="${l===e.you?"me":""} ${o.on?"":"off"}">${xc(o.color)}<span class="who">${It(o.name)}</span>${o.bot?e.boss?`<button data-do="bot" data-i="${l}" aria-label="Stärke ändern">${ld[o.bot]}</button>`:`<small>${ld[o.bot]}</small>`:""}${e.boss&&l!==e.you?`<button data-do="kick" data-i="${l}" aria-label="${It(o.name)} entfernen">×</button>`:""}</li>`).join("")}</ul>${e.boss&&e.seats.length<e.max?'<button class="add" data-do="bot+">+ Computerfahrer</button>':""}
    <details><summary>Meine Einstellungen</summary>${xd()}</details>
    <details><summary>So wird gefahren</summary><ul><li>Handy quer halten. Linker Daumen: antippen und zur Seite ziehen lenkt.</li><li>Rechter Daumen: Bremse. Gas gibt das Auto von selbst, das lässt sich umstellen.</li><li>Vor der Kurve bremsen, nicht darin. Außen anfahren, innen treffen, außen raus.</li><li>Dicht hinter einem anderen Auto zieht dich der Windschatten.</li><li>Am Computer: Pfeiltasten oder WASD, C wechselt die Kamera, R setzt zurück.</li></ul></details>
    <small>Automodell „Car Concept“ von Eric Chadwick und Unity Fan, CC BY 4.0, verändert.</small></div>
    <footer>${e.boss?'<button class="go" data-do="start">Rennen starten</button>':`<p>${i?t?`${It(t.name)} startet das Rennen.`:"Wartet auf Mitspieler.":"Alle Plätze sind belegt. Du schaust zu."}</p>`}</footer></section>`,ni.querySelectorAll("details").forEach((o,l)=>{o.open=!!a[l]}),ni.querySelector(".scroll").scrollTop=r}function Fi(){let e=qn;if(!e)return;let t=e.running&&!(Qt?.over&&Fa);if(document.body.classList.toggle("ended",e.running&&!t),Vn)Vn.ended=e.running&&!t;let n=t&&e.you>=0&&!wn;if(Ax.hidden=!t||wn,st("#pads").hidden=st("#ctl").hidden=!n,st("#menuBtn").hidden=!e.running||wn,document.body.classList.toggle("manual",bi("gas")==="selbst"),st("#gas").hidden=bi("gas")!=="selbst",!e.running)return Wn.quiet(),Ws(""),st("#lights").hidden=st("#backBtn").hidden=!0,Px(e);if(t||!Qt||!Ut){ni.innerHTML=e.you<0&&!wn?'<p class="spect">Du schaust zu und fährst beim nächsten Rennen mit.</p>':hs&&!wn?`<p class="spect">${hs}</p>`:"";return}let i=Qt.c.map((o,l)=>({c:o,i:l})).sort((o,l)=>o.c[14]-l.c[14]),s=i.findIndex((o)=>o.i===e.you),r=Ut.seats[i[0].i].name,a=Math.min(...i.map((o)=>o.c[16]||1e9));ni.innerHTML=`<section class="result"><h1>${s===0?"Gewonnen!":s>0?`Platz ${s+1}`:`${It(r)} gewinnt`}</h1><ol>${i.map(({c:o,i:l},c)=>`<li class="${l===e.you?"me":""}"><b class="num">${c+1}</b>${xc(Ut.seats[l].color)}<span class="who">${It(Ut.seats[l].name)}</span><span>${o[15]?c?`+${(o[15]-i[0].c[15]).toFixed(2)}`:os(o[15]):"unterwegs"}</span></li>`).join("")}</ol>
    <p class="soft">${s>=0&&Qt.c[e.you][16]?`Deine beste Runde: ${os(Qt.c[e.you][16])}. `:""}Schnellste Runde: ${a<1e9?`${os(a)} (${It(Ut.seats[i.find((o)=>o.c[16]===a).i].name)})`:"keine"}</p>
    ${e.boss?'<div class="btns"><button class="go" data-do="again">Noch ein Rennen</button><button data-do="lobby">Strecke wechseln</button></div>':'<p class="soft">Gleich geht es weiter.</p>'}</section>`}function hc(){if(yi.innerHTML=`<h2>Menü</h2>${xd()}<div class="btns"><button data-do="mute">Ton ${Wn.on?"ausschalten":"einschalten"}</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${qn?.boss?'<button data-do="lobby">Rennen abbrechen</button>':""}<a href="/" style="align-self:center">Spiel verlassen</a></div><small>${rt?`${Math.round(rt.fps)} Bilder pro Sekunde, ${rt.renderer.domElement.width} × ${rt.renderer.domElement.height} Bildpunkte, Stufe ${rt.level}<br>${It(rt.gpu)}${rt.note?`<br>${It(rt.note)}`:""}`:""}</small><button data-do="close" class="go">Weiterfahren</button>`,!yi.open)yi.showModal()}document.addEventListener("click",(e)=>{Wn.unlock();let t=e.target.closest("[data-do],[data-pref],#menuBtn");if(!t)return;let n=t.dataset;if(t.id==="menuBtn")return hc();if(n.pref){if(pn.set(n.pref==="grafik"?"stufe":n.pref,n.v),rt&&n.pref==="grafik")rt.pinned=!0,rt.setLevel(n.v),mc();if(rt&&n.pref==="kamera")rt.cam3=yr.indexOf(n.v);if(yi.open)hc(),Fi();else Fi();return}switch(n.do){case"new":case"join":return vd(),ka(n.do==="join"?En:za(4,fd));case"mute":return Wn.set(!Wn.on),hc();case"full":return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),yi.close();case"close":return yi.close();case"back":return Gs({t:"in",back:!0});case"set":return Gs({t:"set",key:n.key,v:n.v});case"start":case"again":_d();break;case"lobby":yi.close()}Gs({t:n.do,i:Number(n.i)})});function _d(){if(!pd||!document.fullscreenEnabled||document.fullscreenElement)return;document.documentElement.requestFullscreen().then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}var _n={steer:0,gas:!1,brake:!1},Ha=new Set,zs=0;{let e=st("#steer"),t=st("#wheel i"),n=st("#feet"),i=-1,s=0,r={ruhig:1.35,normal:1,direkt:0.72},a=()=>{t.style.transform=`translateX(${_n.steer*(Math.min(innerWidth*0.34,250)/2-31)}px)`};e.addEventListener("pointerdown",(h)=>{if(Wn.unlock(),_d(),i>=0)return;i=h.pointerId;try{e.setPointerCapture(i)}catch{}s=h.clientX}),e.addEventListener("pointermove",(h)=>{if(h.pointerId!==i)return;let d=Ue(innerWidth*0.1,58,96)*r[bi("lenkung")],u=h.clientX-s;if(Math.abs(u)>d)s+=u-Math.sign(u)*d,u=Math.sign(u)*d;let f=u/d;_n.steer=Math.sign(f)*Math.abs(f)**1.35,a()});let o=(h)=>{if(h.pointerId!==i)return;i=-1,_n.steer=0,a()};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);let l=new Map,c=()=>{let h=bi("gas")==="selbst";_n.gas=_n.brake=!1;for(let d of l.values())if(h&&d>innerWidth-116-8)_n.gas=!0;else _n.brake=!0;st("#gas").classList.toggle("on",_n.gas),st("#brake").classList.toggle("on",_n.brake)};n.addEventListener("pointerdown",(h)=>{Wn.unlock();try{n.setPointerCapture(h.pointerId)}catch{}if(l.set(h.pointerId,h.clientX),c(),_n.brake)Ba(8)}),n.addEventListener("pointermove",(h)=>{if(l.has(h.pointerId))l.set(h.pointerId,h.clientX),c()});for(let h of["pointerup","pointercancel"])n.addEventListener(h,(d)=>{l.delete(d.pointerId),c()})}window.addEventListener("keydown",(e)=>{if(document.activeElement instanceof HTMLInputElement||!qn?.running||yi.open)return;if(e.code==="Space"||e.code.startsWith("Arrow"))e.preventDefault();if(e.repeat)return;if(Ha.add(e.code),e.code==="KeyR")Gs({t:"in",back:!0});if(e.code==="KeyC"&&rt)rt.cam3=(rt.cam3+1)%3,pn.set("kamera",yr[rt.cam3])});window.addEventListener("keyup",(e)=>Ha.delete(e.code));window.addEventListener("blur",()=>Ha.clear());window.addEventListener("contextmenu",(e)=>{if(qn?.running)e.preventDefault()});document.addEventListener("touchmove",(e)=>{if(qn?.running&&!yi.open&&!e.target.closest?.(".result"))e.preventDefault()},{passive:!1});document.addEventListener("dblclick",(e)=>e.preventDefault());function Lx(e){let t=(...l)=>l.some((c)=>Ha.has(c)),n=Number(t("ArrowRight","KeyD"))-Number(t("ArrowLeft","KeyA"));if(zs+=Ue(n-zs,-0.09,0.07),!n&&Math.abs(zs)<0.08)zs=0;let i=n||zs?zs:_n.steer,s=_n.brake||t("ArrowDown","KeyS","Space")?1:0,r=bi("gas")==="automatisch"||_n.gas||t("ArrowUp","KeyW")?1:0,a=bi("hilfe"),o=a==="keine"?{steer:i,gas:r,brake:s}:Lc(Tn.track,e,{steer:i,gas:r,brake:s},a);return{...o,gas:o.brake>0.05?0:o.gas}}var Oa=0;function Ws(e,t=1600){let n=st("#say");n.textContent=e,Oa=performance.now()+t}function Dx(e){let t=Tn.you;for(let[n,i,s]of e.ev)if(i===t){if(n==="lap"&&e.c[i][12]<Ut.laps)Ws(e.c[i][12]===Ut.laps-1?"Letzte Runde":os(s));else if(n==="fast")Ws(`Schnellste Runde ${os(s)}`,2200);else if(n==="done")Ws(s===1?"Sieg!":`Im Ziel: Platz ${s}`,4000),Ba([60,50,120]);else if(n==="hit")Wn.bump(s),Ba(Math.min(120,20+s*8))}}var vc="",cd=0,hd=-1,rs=null,ss={k:1,x:0,z:0},_c=1,uc=0;function yd(e){return e>=0?e<1.5?6:0:Ue(Math.floor(e+5)+1,0,5)*(e>-5?1:0)}function ud(e){let t=e===null?0:yd(e);if(t===hd)return;hd=t;let n=st("#lights");if(n.hidden=t===0||t===6,n.querySelectorAll("i").forEach((i,s)=>i.classList.toggle("on",s<t)),t>=1&&t<=5)Wn.beep(440,0.14);if(t===6){if(Wn.beep(880,0.5),e!==null&&e<0.6)Ws("Los!",900),Ba(60)}}function Nx(e,t,n){let i=t.you,s=t.cars[i],r=n.c[i];if(!s||!r)return;let a=Tr(s.u,_c);_c=a.g;let o=String(Math.round(Math.abs(s.u)*3.6));if(st("#speed").textContent=o,st("#arc").setAttribute("stroke-dasharray",`${(a.rpm*100).toFixed(1)} 200`),st("#arc").setAttribute("stroke",a.rpm>0.93?"#ff5a1f":"#f3f1ea"),st("#gearN").textContent=s.u<-0.5?"R":String(a.g),e-cd<100)return;cd=e;let l=Math.max(0,t.time),c=Ut.laps,h=n.c.map((b,T)=>({x:b,i:T})).sort((b,T)=>b.x[14]-T.x[14]),d=r[14]-1,u=h[d-1],f=h[d+1],x=(b,T)=>(Math.abs(b[13]-T[13])/Math.max(20,T[3])).toFixed(1),y=(b)=>It(Ut.seats[b].name),p=`${r[14]}|${n.c.length}|${Math.min(c,r[12]+1)}|${u?`${y(u.i)} +${x(u.x,r)}`:""}|${f?`${y(f.i)} −${x(r,f.x)}`:""}`;if(p!==vc)vc=p,st("#pos b").textContent=String(r[14]),st("#pos small").textContent=`/${n.c.length}`,st("#gap").innerHTML=t.time<0?"":`${u?`<span>vor dir: ${y(u.i)} ${x(u.x,r)} s</span>`:"<span>Du führst</span>"}${f?`<span style="opacity:.75">hinter dir: ${y(f.i)} ${x(f.x,r)} s</span>`:""}`;st("#times").innerHTML=`<b>Runde ${Math.min(c,r[12]+1)}/${c}</b><br>${os(l,1)}${r[16]?`<br>Beste ${os(r[16])}`:""}${s.draft>0.25?"<br>Windschatten":""}`;let m=t.track;uc=Math.cos(s.h-m.h[s.i])<-0.2&&s.u>2||Math.abs(s.u)<1.5&&t.time>3&&!r[15]?uc+1:0,st("#backBtn").hidden=uc<14;let A=st("#mini"),w=A.getContext("2d");if(!rs){rs=new Path2D;let b=-Math.max(...m.x),T=-Math.min(...m.x),g=-Math.max(...m.z),M=-Math.min(...m.z),R=184/Math.max(T-b,M-g);ss={k:R,x:104-(b+T)/2*R,z:104-(g+M)/2*R},m.x.forEach((B,L)=>rs.lineTo(-B*R+ss.x,-m.z[L]*R+ss.z)),rs.closePath()}w.clearRect(0,0,208,208),w.lineJoin="round",w.lineWidth=11,w.strokeStyle="#0009",w.stroke(rs),w.lineWidth=5,w.strokeStyle="#f3f1ea",w.stroke(rs);for(let{i:b}of[...h].reverse().sort((T,g)=>Number(T.i===i)-Number(g.i===i))){let T=t.cars[b];w.fillStyle=vn[Ut.seats[b].color%8].a,w.strokeStyle=b===i?"#ff5a1f":"#fff",w.lineWidth=b===i?5:2,w.beginPath(),w.arc(-T.x*ss.k+ss.x,-T.z*ss.k+ss.z,b===i?9:7,0,7),w.fill(),w.stroke()}}function Ux(e){let t=e.cars[Math.max(0,e.you)],n=Tr(t.u,_c),i=null,s=60;e.cars.forEach((a,o)=>{if(o===e.you)return;let l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(h<s){s=h;let d=-(l*Math.cos(t.h)-c*Math.sin(t.h))/Math.max(3,h),u=Math.sin(a.h)*a.u-Math.sin(t.h)*t.u,f=Math.cos(a.h)*a.u-Math.cos(t.h)*t.u;i={dist:h,pan:Ue(d,-0.9,0.9),rpm:Tr(a.u,1).rpm,closing:-(u*l+f*c)/Math.max(1,h)}}});let r=e.time<0;Wn.update({rpm:r?0.24+0.4*Math.max(0,Math.sin(e.time*3.1))**3:n.rpm,load:r?0.3:t.in.gas,speed:Math.abs(t.u),slip:t.slip,off:t.off,near:i})}var dd=performance.now(),dc=0;function bd(e){requestAnimationFrame(bd);let t=Math.min(0.25,(e-dd)/1000);if(dd=e,Oa&&e>Oa)st("#say").textContent="",Oa=0;if(Vn){Vn.draw(),ud(Vn.time);return}if(Tn)Tn.run(t,Lx),ud(Qt?Tn.time:null);if(!rt||!Mr||ls||!rt.ready)return;dc+=t;let n=Mr;if(n!==Tn){if(qn?.running)return;rt.frame(n,t,0.42+0.4*Math.sin(dc*0.22),0,!0);return}let s=n.time<-5?Ue((n.time+si)/2,0,1):null,r=!!Qt?.c[n.you]?.[15];if(rt.frame(n,t,s??(r?0.5+0.45*Math.sin(dc*0.3):null),yd(n.time)),Qt)Nx(e,n,Qt);Ux(n)}if(rt)rt.pinned=!!pn.get("stufe");if(rt)rt.onDrop=(e)=>{if(pn.get("stufe"))pn.set("stufe",e);else pn.set("auto",e);br=br.replace(/\|(mittel|hoch|ultra)\|/,`|${e}|`)};fc.addEventListener("webglcontextlost",(e)=>{if(!rt)return;e.preventDefault();let t=as.grafik.values,n=t.indexOf(rt.level),i=()=>setTimeout(()=>location.reload(),300);if(document.hidden)return document.addEventListener("visibilitychange",i,{once:!0});if(!n)return hs="Der Grafikchip ist ausgestiegen. Bitte andere Tabs schließen und die Seite neu laden.",ls=!1,rt=null,gc(),Fi();pn.set(pn.get("stufe")?"stufe":"auto",t[n-1]),i()});if(rt)rt.cam3=Math.max(0,yr.indexOf(bi("kamera")));requestAnimationFrame(bd);window.af={ctl:_n,send:Gs,get drive(){return Tn},get lobby(){return qn},get snap(){return Qt},get stage(){return rt},get loading(){return ls}};if(/^[A-Z0-9]{4}$/.test(En)&&(wn||Ui))ka(En);else{if(!/^[A-Z0-9]{4}$/.test(En))En="";wn?ka(za(4,fd)):Cx()}
