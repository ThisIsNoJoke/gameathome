function Nc(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return{n:new DataView(e.buffer,e.byteOffset).getUint32(0),d:e.subarray(4)}}var Dc=(t)=>typeof t==="object"&&t!==null;function Na(t,e){if(e===void 0)return t;if(!Dc(e)||Array.isArray(e)||!Dc(t))return e;let n=Array.isArray(t)?[...t]:{...t};for(let[i,s]of Object.entries(e))if(s===null)delete n[i];else n[i]=Na(n[i],s);return n}class sr{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(t){this.tickMs=t}push(t,e,n){if(this.queue.push({n:t,s:e}),this.late.push(n-t*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(t,e){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,e(this.b.s,this.b.n)},i=t-this.base-this.delay,s=Math.max(0,t-this.before);if(this.before=t,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}var Uc=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
[hidden] { display: none !important; }
html, body { margin: 0; height: 100%; overflow: hidden; background: var(--back); color: var(--ink); font: 16px/1.4 system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
#view { position: fixed; inset: 0; width: 100%; height: 100%; }
#ui { position: fixed; inset: 0; overflow: auto; display: grid; place-items: safe center; padding: max(14px, env(safe-area-inset-top)) max(26px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(26px, env(safe-area-inset-left)); }
.playing #ui { pointer-events: none; }
.playing #ui > * { pointer-events: auto; }
h1, h2, .go, legend { font-family: var(--title); font-weight: 400; margin: 0; }
h1 { font-size: clamp(28px, 6vw, 46px); line-height: 1; color: var(--accent); }
h2 { font-size: 19px; }
button, input { font: inherit; color: inherit; }
button { min-height: 40px; padding: 6px 13px; border: 0; border-radius: var(--round); background: var(--btn); font-weight: 650; cursor: pointer; touch-action: manipulation; }
button:active { translate: 0 2px; }
button:focus-visible, a:focus-visible, input:focus-visible, summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.go { background: var(--accent); color: var(--on-accent); font-size: 23px; min-height: 54px; padding: 8px 30px; }
input { display: block; width: 100%; height: 48px; padding: 0 14px; margin-top: 4px; font-size: 18px; border: 2px solid var(--btn); border-radius: var(--round); background: var(--back); user-select: text; -webkit-user-select: text; }
a { color: var(--accent); }
ul, ol { list-style: none; margin: 0; padding: 0; }
p { margin: 0; }
.card { width: min(100%, 420px); display: grid; gap: 16px; padding: 22px; background: var(--card); border-radius: calc(var(--round) * 2); }
.door form { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 10px; }
.door form button { height: 48px; }
.lobby { width: min(100%, 1060px); }
.lobby header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 6px 20px; }
.cols { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) auto; gap: 24px; align-items: start; }
.seats { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.seats ul { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; }
.seats li, .result li { display: flex; align-items: center; gap: 9px; min-height: 48px; padding: 4px 5px 4px 12px; border-radius: var(--round); background: var(--row); }
.seats li.me { box-shadow: inset 0 0 0 2px var(--accent); }
.seats li.off { opacity: .5; }
.seats li button { min-width: 40px; padding: 4px 9px; }
.who { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 650; }
.dot, .seats li button.dot { flex: none; width: 20px; height: 20px; min-width: 20px; min-height: 20px; padding: 0; border-radius: 50%; position: relative; }
.seats li button.dot { width: 28px; height: 28px; box-shadow: 0 0 0 3px var(--card), 0 0 0 5px var(--accent); margin: 0 4px 0 -2px; }
.seats li button.dot::after { content: ""; position: absolute; inset: -9px; }
.teams { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: start; }
.team { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; min-width: 0; }
.team h2 { color: var(--team); border-bottom: 3px solid var(--team); padding-bottom: 5px; }
.add { width: 100%; background: transparent; box-shadow: inset 0 0 0 2px var(--btn); }
.add.mine { background: var(--team); color: #14141a; box-shadow: none; }
.hint, small { color: var(--soft); font-size: 14px; }
.opts { display: grid; gap: 14px; }
fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
legend { padding: 0; margin-bottom: 6px; font-size: 17px; }
.pick { display: flex; flex-wrap: wrap; gap: 7px; }
.pick button[aria-pressed=true] { background: var(--accent); color: var(--on-accent); }
.pick button:disabled { cursor: default; }
.pick button:disabled[aria-pressed=false] { opacity: .5; }
.pick.maps { display: grid; grid-template-columns: repeat(3, 1fr); }
.pick.maps button { padding: 5px 5px 7px; font-size: 13px; display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 4px; line-height: 1.1; }
.pre { width: 100%; }
.pre:empty { display: none; }
.pre canvas { display: block; width: 100%; border-radius: calc(var(--round) * .6); }
.qr { width: 170px; text-align: center; font-size: 14px; }
.qr svg { display: block; width: 100%; height: auto; border-radius: var(--round); margin-bottom: 6px; }
.lobby footer { display: grid; gap: 8px; position: sticky; bottom: -14px; padding: 8px 0; background: var(--card); z-index: 1; }
.lobby footer .go { justify-self: start; }
.lobby footer .err { color: var(--accent); font-weight: 700; }
summary { cursor: pointer; font-weight: 650; min-height: 40px; display: flex; align-items: center; }
details li { padding: 3px 0; }
.result { text-align: center; background: color-mix(in srgb, var(--card) 94%, transparent); }
.result ol { display: grid; gap: 6px; text-align: left; }
.result li { padding-right: 14px; min-height: 40px; }
.spect { align-self: end; padding: 8px 16px; border-radius: var(--round); background: var(--card); }
#menuBtn { position: fixed; top: max(6px, env(safe-area-inset-top)); right: max(8px, env(safe-area-inset-right)); width: 40px; padding: 8px; background: color-mix(in srgb, var(--card) 70%, transparent); }
#menuBtn svg { display: block; width: 24px; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
dialog { width: min(88vw, 320px); border: 0; padding: 20px; border-radius: calc(var(--round) * 2); background: var(--card); color: var(--ink); }
dialog::backdrop { background: #000a; }
dialog[open] { display: grid; gap: 10px; }
dialog a { min-height: 40px; display: grid; place-items: center; }
#net { position: fixed; left: 50%; bottom: 14px; translate: -50% 0; padding: 8px 16px; border-radius: var(--round); background: #b3261e; color: #fff; font-weight: 650; }
#pads { position: fixed; inset: auto 0 0; height: min(40vh, 300px); display: flex; touch-action: none; }
#left, #right { position: relative; flex: 1; touch-action: none; }
#left i, .stick i, #left b, .stick b { position: absolute; left: 0; top: 0; border-radius: 50%; pointer-events: none; }
#left i, .stick i { width: 112px; height: 112px; margin: -56px; border: 3px solid color-mix(in srgb, var(--ink) 40%, transparent); background: color-mix(in srgb, var(--ink) 7%, transparent); translate: 50% 50%; left: 50%; top: 50%; translate: 0 0; }
#left b, .stick b { width: 52px; height: 52px; margin: -26px; background: color-mix(in srgb, var(--ink) 55%, transparent); left: 50%; top: 50%; }
#left.on i, .stick.on i, #left.on b, .stick.on b { left: 0; top: 0; }
.stick b { background: var(--accent); }
.stick span { position: absolute; left: 0; right: 0; top: calc(50% + 66px); text-align: center; font-size: 13px; color: var(--soft); }
.stick.on span { opacity: 0; }
.round { position: absolute; right: 26px; bottom: 34px; width: 104px; height: 104px; padding: 4px; border-radius: 50%; background: var(--accent); color: var(--on-accent); font: 400 18px/1.05 var(--title); touch-action: none; }
.round.small { right: 116px; bottom: 118px; width: 82px; height: 82px; font-size: 14px; background: var(--second); }
.round.dim { opacity: .35; }
@media (pointer: fine) and (hover: hover) { #pads { opacity: 0; pointer-events: none; } }
@media (orientation: landscape) {
  #pads { height: 100%; justify-content: space-between; pointer-events: none; }
  #left, #right { flex: none; width: 34%; height: 78%; align-self: end; pointer-events: auto; }
  #left:not(.on) i, #left:not(.on) b { left: 76px; top: calc(100% - 88px); }
  .stick:not(.on) i, .stick:not(.on) b { left: calc(100% - 76px); top: calc(100% - 88px); }
  .stick span { display: none; }
  .round { right: 14px; bottom: 26px; width: 88px; height: 88px; font-size: 16px; }
  .round.small { right: 18px; bottom: 128px; width: 74px; height: 74px; font-size: 13px; }
  #left i, .stick i, #left b, .stick b { opacity: .7; }
}
/* Teamlisten brauchen Platz für ihre Knöpfe: sehr breit alles nebeneinander, sonst QR-Code unter den Listen, schmal alles untereinander */
.lobby:has(.teams) { width: min(100%, 1280px); }
.cols:has(.teams) { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr) auto; }
.team li { gap: 6px; }
.team li button:not(.dot) { min-width: 36px; padding: 4px 8px; }
@media (max-width: 1339px) {
  .cols:has(.teams) { grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr); }
  .cols:has(.teams) .opts { grid-area: 1 / 2 / span 2; }
}
@media (max-width: 1000px) {
  .cols:has(.teams) { grid-template-columns: minmax(0, 1fr); }
  .cols:has(.teams) .opts { grid-area: auto; }
  .cols:has(.teams) .qr { display: none; }
}
@media (max-width: 860px) {
  .cols { grid-template-columns: 1fr 1fr; }
  .qr { display: none; }
}
@media (max-width: 600px) {
  .cols, .cols:has(.teams) { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .teams { gap: 8px; }
  .card { padding: 16px; }
  .team li { flex-wrap: wrap; gap: 5px; padding: 8px 6px 6px 9px; }
  .team li .who { flex-basis: 65%; }
  .team li button:not(.dot) { min-width: 36px; padding: 4px 6px; font-size: 14px; }
  .lobby footer .go { justify-self: stretch; }
}
#meter { position: fixed; left: 50%; top: 34px; translate: -50% 0; padding: 3px 10px; border-radius: 8px; background: rgba(8,12,18,.72); color: #dfeaf0; font: 600 11px/1.4 system-ui, sans-serif; white-space: nowrap; pointer-events: none; z-index: 5; }
/* Sehr schmal: Teams untereinander, sonst passen die Knöpfe nicht neben den Namen */
@media (max-width: 359px) { .teams { grid-template-columns: minmax(0, 1fr); gap: 14px; } }
/* Handy quer: wenig Höhe, darum Menü zweispaltig und Fußzeile flach */
@media (orientation: landscape) and (max-height: 460px) {
  dialog { width: min(94vw, 540px); padding: 14px 18px; }
  dialog button:not(.go) { padding: 4px 8px; font-size: 15px; }
  .lobby { gap: 10px; }
  .lobby h1 { font-size: 26px; }
  dialog[open] { grid-template-columns: 1fr 1fr; gap: 8px; }
  dialog h2, dialog .go { grid-column: 1 / -1; }
  dialog .go { min-height: 46px; padding: 4px 20px; }
  .lobby footer { padding: 5px 0; grid-auto-flow: column; justify-content: start; align-items: center; gap: 14px; }
  .lobby footer .go { min-height: 44px; font-size: 20px; padding: 4px 26px; order: -1; }
  .result { gap: 9px; padding: 14px 18px; }
  .result li { min-height: 34px; }
  .result .go { min-height: 46px; }
}
@media (orientation: landscape) and (max-height: 310px) { dialog h2 { display: none; } }
`;var Ua=()=>window.howFull,tn=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Fa=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],Fc=["","leicht","mittel","schwer"],oe=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),qn={get:(t)=>{try{return localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{localStorage.setItem(t,e)}catch{}}},Oc=(t,e)=>Array.from({length:t},()=>e[Math.floor(Math.random()*e.length)]).join(""),pn=(t)=>{try{navigator.vibrate?.(t)}catch{}},We=null,rr=null,ds=qn.get("kit-mute")==="1";function Oa(){if(!We)try{We=new AudioContext}catch{return}if(We.state==="suspended")We.resume()}function Le(t,e,n,i,s=.2,r=0){if(!We||ds||We.state!=="running")return;let a=We.currentTime+r,o=We.createGain();if(o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(We.destination),t==="noise"){if(!rr){rr=We.createBuffer(1,We.sampleRate,We.sampleRate);let h=rr.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=We.createBufferSource(),c=We.createBiquadFilter();l.buffer=rr,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i)}else{let l=We.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(o),l.start(a),l.stop(a+i)}}function Bc(t){let e=document.createElement("style");e.textContent=Uc,document.head.prepend(e),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(P)=>document.querySelector(P),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),a=n("#pads"),o=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??qn.get("kit-pid")??Oc(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))qn.set("kit-pid",d);let m=u?"tv"+Oc(10,"abcdefghijkmnpqrstuvwxyz"):d,x=(h.get("name")??qn.get("kit-name")??"").slice(0,14),_=null,p=null,f=null,M=null,b=new sr(50),y="",v=!1,w=0,g=(P)=>{if(_?.readyState===1)_.send(JSON.stringify(P))};function S(){_=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${t.id}?${new URLSearchParams({pid:m,name:x,...u?{watch:"1"}:{}})}`),_.binaryType="arraybuffer",_.onopen=()=>{n("#net").hidden=!0},_.onmessage=(P)=>{let Z=typeof P.data==="string",H=Z?JSON.parse(P.data):{t:"d",...Nc(P.data)};if(H.t==="lobby"){let J=p?.running;if(p=H,!p.running){if(f=M=null,J)c.close()}tt()}else if(H.t==="start")f=M=null,w=0,b=new sr(H.ms),v=!1,t.view.start(H,p),tt();else if(H.t==="s"||H.t==="d"&&M){let J=performance.now(),it=M=H.t==="s"?H.s:Z?Na(M,H.d):t.patch(M,H.d);if(w=H.n,p&&p.you<0&&w%3===0)g({t:"got",got:w});if(b.push(H.n,it,J),I.got(J,Z?P.data.length:P.data.byteLength),t.view.fresh?.(H.n,it,J),b.waiting>40)b.advance(J,A)}else if(H.t==="pong")I.pong(performance.now()-H.at)},_.onclose=()=>{n("#net").hidden=!1,setTimeout(S,1e3)}}function A(P,Z){if(f=P,t.view.snap(P,p,Z),P.over!==v)v=P.over,setTimeout(tt,1200);if(t.view.buttons&&t.right==="buttons")at(t.view.buttons(P))}let I={on:qn.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(P,Z,H){if(P.push(Z),P.length>H)P.shift()},got(P,Z){if(this.last)this.keep(this.gaps,P-this.last,200),this.keep(this.sizes,Z,200);this.last=P},pong(P){this.keep(this.pings,P,10)},frame(P,Z){if(!this.on)return;if(this.keep(this.frames,Z,120),P-this.asked>1e3)this.asked=P,g({t:"ping",at:performance.now()});if(P-this.shown<500||!this.frames.length)return;this.shown=P;let H=(it)=>it.reduce((vt,yt)=>vt+yt,0),J=(it)=>Math.round([...it].sort((vt,yt)=>vt-yt)[it.length>>1]??0);n("#meter").textContent=`Ping ${J(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(b.delay)} ms · ${Math.round(H(this.sizes)/Math.max(1,H(this.gaps)))} KB/s · ${Math.round(1e3/(H(this.frames)/this.frames.length))} Bilder/s`}};function C(){let P=new URL(location.href);if(x)P.searchParams.set("name",x),qn.set("kit-name",x);history.replaceState(null,"",P),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((Z)=>Z.json()).then((Z)=>{let H=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(y=`${location.protocol}//${H&&Z.advertisedHost?Z.advertisedHost:location.host}/join`,p)tt()}).catch(()=>{}),S()}let L=(P)=>`<span class="dot" style="background:${P}"></span>`;function U(){r.innerHTML=`<section class="card door"><h1>${oe(t.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${oe(x)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let D=()=>{x=(n("#name")?.value??x).trim().slice(0,14)};function k(P,Z){let H=P.seats[Z],J=Z===P.you,it=(H.team+1)%P.sides;return`<li class="${J?"me":""} ${H.on?"":"off"}">${J?`<button class="dot" style="background:${tn[H.color]}" data-do="color" aria-label="Andere Farbe"></button>`:L(tn[H.color])}
      <span class="who">${oe(H.name)}</span>
      ${H.bot?P.boss?`<button data-do="bot" data-i="${Z}" aria-label="Stärke ändern">${Fc[H.bot]}</button>`:`<small>${Fc[H.bot]}</small>`:""}
      ${P.teams&&!J&&P.boss?`<button data-do="move" data-i="${Z}" aria-label="In ${Fa[it].name} verschieben">⇄</button>`:""}
      ${P.boss&&!J?`<button data-do="kick" data-i="${Z}" aria-label="${oe(H.name)} entfernen">×</button>`:""}</li>`}let V="";function z(P){let Z=P.seats[P.you],H=P.seats.length>=P.max,J=P.seats.find((Rt)=>!Rt.bot&&Rt.on),it=(Rt)=>P.boss&&!H?`<button class="add" data-do="bot+" data-team="${Rt}">+ Computer</button>`:"",vt=(Rt)=>P.seats.map((Ft,F)=>!P.teams||Ft.team===Rt?k(P,F):"").join("");if(!V&&y&&"qrcode"in window){let Rt=window.qrcode(0,"M");Rt.addData(y),Rt.make(),V=Rt.createSvgTag({cellSize:4,margin:2,scalable:!0})}let yt=r.scrollTop,kt=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${oe(t.title)}</h1></header>
      <div class="cols">
        <div class="seats">${P.teams?`<div class="teams">${Array.from({length:P.sides},(Rt,Ft)=>`<div class="team" style="--team:${Fa[Ft].color}"><h2>${Fa[Ft].name}</h2><ul>${vt(Ft)}</ul>${Z&&Z.team!==Ft?`<button class="add mine" data-do="team" data-team="${Ft}">Hierher wechseln</button>`:""}${it(Ft)}</div>`).join("")}</div>`:`<h2>Mit dabei (${P.seats.length} von ${P.max})</h2><ul>${vt(0)}</ul>${it(0)}`}
          ${Z?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${P.options.map((Rt)=>`<fieldset${P.boss?"":" disabled"}><legend>${oe(Rt.label)}</legend><div class="pick${t.preview?.(Rt.key,Rt.values[0].v)?" maps":""}">${Rt.values.map((Ft)=>`<button data-do="set" data-key="${Rt.key}" data-v="${Ft.v}" aria-pressed="${P.settings[Rt.key]===Ft.v}"><span class="pre"></span>${oe(Ft.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${V&&(u||P.boss)?`<div class="qr">${V}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${P.error?`<p class="err">${oe(P.error)}</p>`:""}${P.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${J?`${oe(J.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${kt?" open":""}><summary>So wird gespielt</summary><ul>${t.how.map((Rt)=>`<li>${Rt}</li>`).join("")}</ul></details></section>`;for(let Rt of r.querySelectorAll("[data-do=set]")){let Ft=t.preview?.(Rt.dataset.key,Rt.dataset.v);if(Ft)Rt.querySelector(".pre").append(Ft)}r.scrollTop=yt}function tt(){let P=p;if(!P)return;let Z=P.running&&!(f?.over&&v);if(a.hidden=!Z||u||P.you<0,n("#menuBtn").hidden=!P.running,document.body.classList.toggle("playing",P.running),!P.running)return z(P);if(Z||!f){r.innerHTML=P.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let H=t.view.result(f,P);if(!H)return;r.innerHTML=`<section class="card result"><h1>${oe(H.title)}</h1><p>${oe(H.text)}</p><ol>${H.rows.map((J)=>`<li>${L(J.color)}<span class="who">${oe(J.name)}</span><b>${oe(J.value)}</b></li>`).join("")}</ol>
      ${P.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function q(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${ds?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${I.on?"ausblenden":"einblenden"}</button>
      ${t.option?`<button data-do="option">${oe(t.option.label())}</button>`:""}
      ${document.fullscreenEnabled||Ua()?'<button data-do="full">Vollbild</button>':""}
      ${p?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(P)=>{Oa();let Z=P.target.closest("[data-do],#menuBtn");if(!Z)return;let H=Z.dataset,J=Number(H.i),it=Number(H.team);if(Z.id==="menuBtn")return q();if(H.do==="join")return D(),C();if(H.do==="mute")return ds=!ds,qn.set("kit-mute",ds?"1":"0"),j();if(H.do==="option")return t.option?.next(),j();if(H.do==="meter")return I.on=!I.on,qn.set("kit-meter",I.on?"1":"0"),n("#meter").hidden=!I.on,c.close();if(H.do==="full"){if(Ua())return c.close(),Ua()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(H.do==="close")return c.close();if(H.do==="lobby")c.close();if(H.do==="set")return g({t:"set",key:H.key,v:H.v});g({t:H.do,i:J,team:it})});let j=()=>{c.close(),q()},ct={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},lt=new Set;function et(P,Z){let H=-1,J=0,it=0,vt=P.querySelector("i"),yt=P.querySelector("b"),kt=(Ft,F)=>{let ue=P.getBoundingClientRect();vt.style.translate=`${J-ue.left}px ${it-ue.top}px`,yt.style.translate=`${Ft-ue.left}px ${F-ue.top}px`};P.addEventListener("pointerdown",(Ft)=>{if(Oa(),H>=0)return;H=Ft.pointerId;try{P.setPointerCapture(H)}catch{}J=Ft.clientX,it=Ft.clientY,P.classList.add("on"),kt(J,it),Z(0,0,!0)}),P.addEventListener("pointermove",(Ft)=>{if(Ft.pointerId!==H)return;let F=Ft.clientX-J,ue=Ft.clientY-it,qt=Math.hypot(F,ue),de=46;if(qt>de)J+=F*(1-de/qt),it+=ue*(1-de/qt),F*=de/qt,ue*=de/qt;kt(Ft.clientX,Ft.clientY),Z(F/de,ue/de,!0)});let Rt=(Ft)=>{if(Ft.pointerId!==H)return;H=-1,P.classList.remove("on"),vt.style.translate=yt.style.translate="",Z(0,0,!1)};P.addEventListener("pointerup",Rt),P.addEventListener("pointercancel",Rt)}if(et(o,(P,Z)=>{ct.x=P,ct.y=Z}),t.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",et(l,(P,Z,H)=>{ct.ax=P,ct.ay=Z,ct.aiming=H});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[P,Z]of[["#ba","aEdge"],["#bb","bEdge"]])n(P).addEventListener("pointerdown",(H)=>{H.preventDefault(),Oa(),ct[Z]=!0,pn(12)})}let at=(P)=>{let Z=n("#ba"),H=n("#bb");if(Z.textContent!==P.a)Z.textContent=P.a;if(H.textContent!==P.b)H.textContent=P.b;H.classList.toggle("dim",!P.bOn)},Et=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(P)=>{if(Et()||!p?.running||c.open)return;if(P.code==="Space"||P.code.startsWith("Arrow"))P.preventDefault();if(P.repeat)return;if(lt.add(P.code),P.code==="Space")ct.aEdge=!0;if(P.code==="KeyE"||P.code==="ShiftLeft"||P.code==="ShiftRight"||P.code==="Enter")ct.bEdge=!0}),window.addEventListener("keyup",(P)=>lt.delete(P.code)),window.addEventListener("blur",()=>lt.clear()),window.addEventListener("pointermove",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!!(P.buttons&1)}}),window.addEventListener("pointerdown",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!0}}),window.addEventListener("pointerup",(P)=>{if(P.pointerType==="mouse"&&ct.mouse)ct.mouse.down=!1}),window.addEventListener("contextmenu",(P)=>{if(p?.running)P.preventDefault()}),document.addEventListener("touchmove",(P)=>{if(p?.running&&!c.open&&!P.target.closest?.(".card"))P.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(P)=>P.preventDefault());let It=40,Dt="",mt=0,Kt=0;function Gt(P){if(!p?.running||p.you<0||!f)return;let Z=Number(lt.has("KeyD")||lt.has("ArrowRight"))-Number(lt.has("KeyA")||lt.has("ArrowLeft")),H=Number(lt.has("KeyS")||lt.has("ArrowDown"))-Number(lt.has("KeyW")||lt.has("ArrowUp")),J={...ct,a:lt.has("Space")};if(Z||H){let Rt=Math.hypot(Z,H);J.x=Z/Rt,J.y=H/Rt}let it=J.aEdge||J.bEdge,vt=performance.now(),yt={t:"in",...t.view.input(J)},kt=JSON.stringify(yt);if(!it&&(kt===Dt||P-mt<It)&&P-mt<150)return;if(Dt=kt,mt=P,ct.aEdge=ct.bEdge=!1,_?.readyState===1)_.send(JSON.stringify({...yt,q:++Kt,got:w})),t.view.sent?.(Kt,yt,vt)}let Pt=performance.now();function Yt(P){requestAnimationFrame(Yt);let Z=Math.min(.1,(P-Pt)/1e3),H=Math.min(2,devicePixelRatio||1),J=innerWidth,it=innerHeight;if(I.frame(P,P-Pt),Pt=P,i.width!==Math.round(J*H)||i.height!==Math.round(it*H))i.width=Math.round(J*H),i.height=Math.round(it*H);s.setTransform(H,0,0,H,0,0),s.clearRect(0,0,J,it),Gt(P);let vt=p?.running?b.advance(performance.now(),A):null;if(vt===null||!b.a||!b.b)return;let yt=it>J&&!a.hidden;t.view.draw(s,{x:0,y:0,w:J,h:yt?it-Math.min(it*.4,300):it},b.a.s,b.b.s,vt,Z)}if(n("#meter").hidden=!I.on,requestAnimationFrame(Yt),window.kit={ctl:ct,send:g,get lobby(){return p},get snap(){return f}},u||x)C();else U()}var hi=(t,e,n)=>t+(e-t)*n,Ba=(t,e,n)=>t+Math.atan2(Math.sin(e-t),Math.cos(e-t))*n;function Ni(t,e){let n=parseInt(t.slice(1),16),i=(s)=>Math.round(e<0?s*(1+e):s+(255-s)*e);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function ka(t,e,n){let i=document.createElement("canvas");return i.width=t,i.height=e,n(i.getContext("2d")),i}function Ui(t,e,n,i,s,r,a="system-ui, sans-serif"){t.font=`700 ${s}px ${a}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=s*.3,t.strokeStyle="rgba(10,10,14,.75)",t.strokeText(e,n,i),t.fillStyle=r,t.fillText(e,n,i)}var _h="188";var yh=0,xo=1,vh=2;var Ts=1,Fr=2,Qi=3,ts=0,qe=1,yn=2,_i=0,As=1,bo=2,_o=3,yo=4,Mh=5;var es=100,Sh=101,wh=102,Eh=103,Th=104,Ah=200,Rh=201,Ch=202,Ih=203,Ph=204,Lh=205,Dh=206,Nh=207,Uh=208,Fh=209,Oh=210,Bh=211,kh=212,zh=213,Hh=214,Gh=0,Wh=1,Vh=2,vo=3,Xh=4,qh=5,$h=6,Yh=7,Zh=0,Jh=1,Kh=2,vn=0,Mo=1,So=2,wo=3,Rs=4,Eo=5,To=6,Ao=7;var yi=301,jn=302,Cs=303,Is=304,Ps=1e3,Or=1001,jh=1002,je=1003,Br=1004;var Ro=1005;var nn=1006,Qh=1007;var ns=1008;var dn=1009,tu=1010,eu=1011,Ls=1012,Co=1013,Qn=1014,Mn=1015,Sn=1016,Io=1017,Po=1018,vi=1020,nu=35902,iu=35899,su=1021,ru=1022,Fn=1023,Mi=1026,On=1027,au=1028,Lo=1029,Si=1030,Do=1031;var No=1033,kr=33776,zr=33777,Hr=33778,Gr=33779,Uo=35840,Fo=35841,Oo=35842,Bo=35843,ko=36196,zo=37492,Ho=37496,Go=37488,Wo=37489,Wr=37490,Vo=37491,Xo=37808,qo=37809,$o=37810,Yo=37811,Zo=37812,Jo=37813,Ko=37814,jo=37815,Qo=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,al=36494,ol=36495,ll=36283,cl=36284,Vr=36285,hl=36286;var ul=3201;var dl=0,ou=1,wi="",Ds="srgb",fl="srgb-linear",pl="linear",xe="srgb";var lu=512,cu=513,hu=514,ml=515,uu=516,du=517,gl=518,xl=519;var bl=35048;var _l="300 es",yl=2e3;function tf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var ef={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ef.Float16Array=Float16Array;function nf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ms(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function fu(){let t=Ms("canvas");return t.style.display="block",t}var kc={},Ki=null;function vl(...t){let e="THREE."+t.shift();if(Ki)Ki("log",e,...t);else console.log(e,...t)}function pu(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xt(...t){t=pu(t);let e="THREE."+t.shift();if(Ki)Ki("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Vt(...t){t=pu(t);let e="THREE."+t.shift();if(Ki)Ki("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function bn(...t){let e=t.join(" ");if(e in kc)return;kc[e]=!0,Xt(...t)}function mu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var gu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Bn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,Nr=180/Math.PI;function is(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[t&255]+Be[t>>8&255]+Be[t>>16&255]+Be[t>>24&255]+"-"+Be[e&255]+Be[e>>8&255]+"-"+Be[e>>16&15|64]+Be[e>>24&255]+"-"+Be[n&63|128]+Be[n>>8&255]+"-"+Be[n>>16&255]+Be[n>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function ie(t,e,n){return Math.max(e,Math.min(n,t))}function sf(t,e){return(t%e+e)%e}function Ha(t,e,n){return(1-n)*t+n*e}function Xr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Ml(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ml(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function af(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ml(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class ut{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],x=s[r+3];if(h!==x||o!==u||l!==d||c!==m){let _=o*u+l*d+c*m+h*x;if(_<0)u=-u,d=-d,m=-m,x=-x,_=-_;let p=1-a;if(_<.9995){let f=Math.acos(_),M=Math.sin(f);p=Math.sin(p*f)/M,a=Math.sin(a*f)/M,o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+x*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+x*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return t[e]=a*m+c*h+o*d-l*u,t[e+1]=o*m+c*u+l*h-a*d,t[e+2]=l*m+c*d+a*u-o*h,t[e+3]=c*m-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ga=new O,zc=new ze;class Zt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],x=i[0],_=i[3],p=i[6],f=i[1],M=i[4],b=i[7],y=i[2],v=i[5],w=i[8];return s[0]=r*x+a*f+o*y,s[3]=r*_+a*M+o*v,s[6]=r*p+a*b+o*w,s[1]=l*x+c*f+h*y,s[4]=l*_+c*M+h*v,s[7]=l*p+c*b+h*w,s[2]=u*x+d*f+m*y,s[5]=u*_+d*M+m*v,s[8]=u*p+d*b+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,m=e*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(c*e-i*o)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Wa=new Zt,Hc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var re=of();function Un(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ji(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Fi;class Sl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Fi===void 0)Fi=Ms("canvas");Fi.width=t.width,Fi.height=t.height;let i=Fi.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Un(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Un(e[n]/255)*255);else e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var lf=0;class Ns{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Va(i[r].image));else s.push(Va(i[r]))}else s=Va(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Va(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Sl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Xt("Texture: Unable to serialize Texture."),{}}var cf=0,Xa=new O;class De extends Bn{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=De.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=is(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=300;De.DEFAULT_ANISOTROPY=1;class ye{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],m=o[9],x=o[2],_=o[6],p=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+_)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(d+1)/2,y=(p+1)/2,v=(c+u)/4,w=(h+x)/4,g=(m+_)/4;if(M>b&&M>y)if(M<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(M),i=v/n,s=w/n;else if(b>y)if(b<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(b),n=v/i,s=g/i;else if(y<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=g/s;return this.set(n,i,s,e),this}let f=Math.sqrt((_-m)*(_-m)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(_-m)/f,this.y=(h-x)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wl extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new De({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qr extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class El extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class le{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,u,d,m,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,u,d,m,x,_)}set(t,e,n,i,s,r,a,o,l,c,h,u,d,m,x,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Oi.setFromMatrixColumn(t,0).length(),s=1/Oi.setFromMatrixColumn(t,1).length(),r=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,m=a*c,x=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-a*o,e[2]=x-u*l,e[6]=m+d*l,e[10]=r*o}else if(t.order==="YXZ"){let u=o*c,d=o*h,m=l*c,x=l*h;e[0]=u+x*a,e[4]=m*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=r*o}else if(t.order==="ZXY"){let u=o*c,d=o*h,m=l*c,x=l*h;e[0]=u-x*a,e[4]=-r*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=r*c,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let u=r*c,d=r*h,m=a*c,x=a*h;e[0]=o*c,e[4]=m*l-d,e[8]=u*l+x,e[1]=o*h,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,d=r*l,m=a*o,x=a*l;e[0]=o*c,e[4]=x-u*h,e[8]=m*h+d,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*h+m,e[10]=u-x*h}else if(t.order==="XZY"){let u=r*o,d=r*l,m=a*o,x=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=u*h+x,e[5]=r*c,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*c,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,uf)}lookAt(t,e,n){let i=this.elements;if(Ze.subVectors(t,e),Ze.lengthSq()===0)Ze.z=1;if(Ze.normalize(),$n.crossVectors(n,Ze),$n.lengthSq()===0){if(Math.abs(n.z)===1)Ze.x+=1e-4;else Ze.z+=1e-4;Ze.normalize(),$n.crossVectors(n,Ze)}return $n.normalize(),ar.crossVectors(Ze,$n),i[0]=$n.x,i[4]=ar.x,i[8]=Ze.x,i[1]=$n.y,i[5]=ar.y,i[9]=Ze.y,i[2]=$n.z,i[6]=ar.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],x=n[6],_=n[10],p=n[14],f=n[3],M=n[7],b=n[11],y=n[15],v=i[0],w=i[4],g=i[8],S=i[12],A=i[1],I=i[5],C=i[9],L=i[13],U=i[2],D=i[6],k=i[10],V=i[14],z=i[3],tt=i[7],q=i[11],j=i[15];return s[0]=r*v+a*A+o*U+l*z,s[4]=r*w+a*I+o*D+l*tt,s[8]=r*g+a*C+o*k+l*q,s[12]=r*S+a*L+o*V+l*j,s[1]=c*v+h*A+u*U+d*z,s[5]=c*w+h*I+u*D+d*tt,s[9]=c*g+h*C+u*k+d*q,s[13]=c*S+h*L+u*V+d*j,s[2]=m*v+x*A+_*U+p*z,s[6]=m*w+x*I+_*D+p*tt,s[10]=m*g+x*C+_*k+p*q,s[14]=m*S+x*L+_*V+p*j,s[3]=f*v+M*A+b*U+y*z,s[7]=f*w+M*I+b*D+y*tt,s[11]=f*g+M*C+b*k+y*q,s[15]=f*S+M*L+b*V+y*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],m=t[3],x=t[7],_=t[11],p=t[15],f=o*d-l*u,M=a*d-l*h,b=a*u-o*h,y=r*d-l*c,v=r*u-o*c,w=r*h-a*c;return e*(x*f-_*M+p*b)-n*(m*f-_*y+p*v)+i*(m*M-x*y+p*w)-s*(m*b-x*v+_*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],m=t[12],x=t[13],_=t[14],p=t[15],f=e*a-n*r,M=e*o-i*r,b=e*l-s*r,y=n*o-i*a,v=n*l-s*a,w=i*l-s*o,g=c*x-h*m,S=c*_-u*m,A=c*p-d*m,I=h*_-u*x,C=h*p-d*x,L=u*p-d*_,U=f*L-M*C+b*I+y*A-v*S+w*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*L-o*C+l*I)*D,t[1]=(i*C-n*L-s*I)*D,t[2]=(x*w-_*v+p*y)*D,t[3]=(u*v-h*w-d*y)*D,t[4]=(o*A-r*L-l*S)*D,t[5]=(e*L-i*A+s*S)*D,t[6]=(_*b-m*w-p*M)*D,t[7]=(c*w-u*b+d*M)*D,t[8]=(r*C-a*A+l*g)*D,t[9]=(n*A-e*C-s*g)*D,t[10]=(m*v-x*b+p*f)*D,t[11]=(h*b-c*v-d*f)*D,t[12]=(a*S-r*I-o*g)*D,t[13]=(e*I-n*S+i*g)*D,t[14]=(x*M-m*y-_*f)*D,t[15]=(c*y-h*M+u*f)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,m=s*h,x=r*c,_=r*h,p=a*h,f=o*l,M=o*c,b=o*h,{x:y,y:v,z:w}=n;return i[0]=(1-(x+p))*y,i[1]=(d+b)*y,i[2]=(m-M)*y,i[3]=0,i[4]=(d-b)*v,i[5]=(1-(u+p))*v,i[6]=(_+f)*v,i[7]=0,i[8]=(m+M)*w,i[9]=(_-f)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Oi.set(i[0],i[1],i[2]).length(),a=Oi.set(i[4],i[5],i[6]).length(),o=Oi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ln.copy(this);let l=1/r,c=1/a,h=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,e.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===2e3)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===2e3)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Oi=new O,ln=new le,hf=new O(0,0,0),uf=new O(1,1,1),$n=new O,ar=new O,Ze=new O,Wc=new le,Vc=new ze;class Ke{constructor(t=0,e=0,n=0,i=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class $r{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var df=0,Xc=new O,Bi=new ze,Cn=new le,or=new O,fs=new O,ff=new O,pf=new ze,qc=new O(1,0,0),$c=new O(0,1,0),Yc=new O(0,0,1),Zc={type:"added"},mf={type:"removed"},ki={type:"childadded",child:null},qa={type:"childremoved",child:null},$a=!0,Ya=!0;class Xe extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();let t=new O,e=new Ke,n=new ze,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=$a,this.matrixWorldAutoUpdate=Ya,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)or.copy(t);else or.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Cn.lookAt(fs,or,this.up);else Cn.lookAt(or,fs,this.up);if(this.quaternion.setFromRotationMatrix(Cn),i)Cn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Bi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Vt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),ki.child=t,this.dispatchEvent(ki),ki.child=null;else Vt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),qa.child=t,this.dispatchEvent(qa),qa.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),m=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$a}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$a=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya=t}}Xe.DEFAULT_UP=new O(0,1,0);class _n extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}var gf={type:"move"};class Us{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),p=this._getHandJoint(l,x);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(gf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Za(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=sf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Za(r,s,t+.3333333333333333),this.g=Za(r,s,t),this.b=Za(r,s,t-.3333333333333333)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=xu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Xt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return re.workingToColorSpace(ke.copy(this),t),Math.round(ie(ke.r*255,0,255))*65536+Math.round(ie(ke.g*255,0,255))*256+Math.round(ie(ke.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ke.copy(this),e);let{r:n,g:i,b:s}=ke,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t="srgb"){re.workingToColorSpace(ke.copy(this),t);let{r:e,g:n,b:i}=ke;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(cn),t.getHSL(ui),cn.s===0)cn.h=ui.h;if(ui.s===0)ui.h=cn.h;let n=Ha(cn.h,ui.h,e),i=Ha(cn.s,ui.s,e),s=Ha(cn.l,ui.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ke=new Lt;Lt.NAMES=xu;class Fs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Fs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yr extends Xe{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var hn=new O,In=new O,Ja=new O,Pn=new O,zi=new O,Hi=new O,Jc=new O,Ka=new O,ja=new O,Qa=new O,to=new ye,eo=new ye,no=new ye;class Nn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hn.subVectors(i,e),In.subVectors(n,e),Ja.subVectors(t,e);let r=hn.dot(hn),a=hn.dot(In),o=hn.dot(Ja),l=In.dot(In),c=In.dot(Ja),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,m=(r*c-a*o)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Pn)===null)return!1;return Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Pn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Pn.x),o.addScaledVector(r,Pn.y),o.addScaledVector(a,Pn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(to,s.x),r.addScaledVector(eo,s.y),r.addScaledVector(no,s.z),r}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),In.subVectors(t,e),hn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),hn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;zi.subVectors(i,n),Hi.subVectors(s,n),Ka.subVectors(t,n);let o=zi.dot(Ka),l=Hi.dot(Ka);if(o<=0&&l<=0)return e.copy(n);ja.subVectors(t,i);let c=zi.dot(ja),h=Hi.dot(ja);if(c>=0&&h<=c)return e.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(zi,r);Qa.subVectors(t,s);let d=zi.dot(Qa),m=Hi.dot(Qa);if(m>=0&&d<=m)return e.copy(s);let x=d*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Hi,a);let _=c*m-d*h;if(_<=0&&h-c>=0&&d-m>=0)return Jc.subVectors(s,i),a=(h-c)/(h-c+(d-m)),e.copy(i).addScaledVector(Jc,a);let p=1/(_+x+u);return r=x*p,a=u*p,e.copy(n).addScaledVector(zi,r).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class kn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,un);else un.fromBufferAttribute(s,r);un.applyMatrix4(t.matrixWorld),this.expandByPoint(un)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();lr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();lr.copy(n.boundingBox)}lr.applyMatrix4(t.matrixWorld),this.union(lr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(ps),cr.subVectors(this.max,ps),Gi.subVectors(t.a,ps),Wi.subVectors(t.b,ps),Vi.subVectors(t.c,ps),!io(xf,Gi,Wi,Vi,cr))return!1;Yn.subVectors(Wi,Gi),Zn.subVectors(Vi,Wi),di.subVectors(Gi,Vi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-di.z,di.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,di.z,0,-di.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-di.y,di.x,0];if(!io(e,Gi,Wi,Vi,cr))return!1;return hr.crossVectors(Yn,Zn),e=[hr.x,hr.y,hr.z],io(e,Gi,Wi,Vi,cr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(un).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ln=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,lr=new kn,Gi=new O,Wi=new O,Vi=new O,Yn=new O,Zn=new O,di=new O,ps=new O,cr=new O,hr=new O,fi=new O,xf=[1,0,0,0,1,0,0,0,1];function io(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){fi.fromArray(t,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=e.dot(fi),c=n.dot(fi),h=i.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new O,ur=new ut,bf=0;class Ne extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}}class Zr extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jr extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}var _f=new kn,ms=new O,so=new O;class Ei{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else _f.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(so)),this.expandByPoint(ms.copy(t.center).sub(so));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var yf=0,en=new le,ro=new Xe,Xi=new O,Je=new kn,gs=new kn,mn=new O,dr=new O,fr=new O;class Se extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(tf(t)?Jr:Zr)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Je.setFromBufferAttribute(s),this.morphTargetsRelative)dr.addVectors(this.boundingBox.min,Je.min),fr.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(dr),this.boundingBox.expandByPoint(fr);else this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ei;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(gs.setFromBufferAttribute(a),this.morphTargetsRelative)dr.addVectors(Je.min,gs.min),fr.addVectors(Je.max,gs.max),Je.expandByPoint(dr),Je.expandByPoint(fr);else Je.expandByPoint(gs.min),Je.expandByPoint(gs.max)}Je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)mn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(mn.fromBufferAttribute(a,l),o)Xi.fromBufferAttribute(t,l),mn.add(Xi);i=Math.max(i,n.distanceToSquared(mn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new O,o[S]=new O;let c=new O,h=new O,u=new O,d=new ut,m=new ut,x=new ut,_=new O,p=new O;function f(S,A,I){l[S]=l[A]=l[I]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,I),h.sub(c),u.sub(c),m.sub(d),x.sub(d);let C=1/(m.x*x.y-x.x*m.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(C),a[S].add(_),a[A].add(_),a[I].add(_),o[S].add(p),o[A].add(p),o[I].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:t.count}];for(let S=0,A=M.length;S<A;++S){let I=M[S],{start:C,count:L}=I;for(let U=C,D=Math.min(t.count,C+L);U<D;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new O,y=new O,v=new O,w=new O;function g(S){v.fromBufferAttribute(i,S),w.copy(v);let A=a[S];if(b.copy(A),b.sub(v.multiplyScalar(v.dot(A))).normalize(),b.lengthSq()===0){if(Math.abs(w.x)<.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(w,b).normalize()}y.crossVectors(w,A);let C=y.dot(o[S])<0?-1:1;r.setXYZW(S,b.x,b.y,b.z,C)}for(let S=0,A=n.count;S<A;++S)if(l[S])g(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),_=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,m=0;for(let x=0,_=o.length;x<_;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let p=0;p<c;p++)u[m++]=l[d++]}return new Ne(u,c,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Se,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ao=new O,vf=new O,Mf=new Zt;class xn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ao.subVectors(n,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ao),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mf.getNormalMatrix(t),i=this.coplanarPoint(ao).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Sf=0;class ti extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=is(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Lt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new xn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ut().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Dn=new O,oo=new O,pr=new O,mr=new O;class Tl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){oo.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),mr.copy(this.origin).sub(oo);let s=t.distanceTo(e)*.5,r=-this.direction.dot(pr),a=mr.dot(this.direction),o=-mr.dot(pr),l=mr.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*o-a,u=r*a-o,m=s*c,h>=0)if(u>=-m)if(u<=m){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-m)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(oo).addScaledVector(pr,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h;else a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,m=e.x-r.x,x=e.y-r.y,_=e.z-r.z,p=n.x-r.x,f=n.y-r.y,M=n.z-r.z,b=Math.abs(o),y=Math.abs(l),v=Math.abs(c),w,g,S,A,I,C,L,U,D,k,V,z;if(b>=y&&b>=v)if(S=o,C=h,D=m,z=p,o>=0)w=l,g=c,A=u,I=d,L=x,U=_,k=f,V=M;else w=c,g=l,A=d,I=u,L=_,U=x,k=M,V=f;else if(y>=v)if(S=l,C=u,D=x,z=f,l>=0)w=c,g=o,A=d,I=h,L=_,U=m,k=M,V=p;else w=o,g=c,A=h,I=d,L=m,U=_,k=p,V=M;else if(S=c,C=d,D=_,z=M,c>=0)w=o,g=l,A=h,I=u,L=m,U=x,k=p,V=f;else w=l,g=o,A=u,I=h,L=x,U=m,k=f,V=p;if(S===0)return null;let tt=w/S,q=g/S,j=1/S,ct=A-tt*C,lt=I-q*C,et=L-tt*D,at=U-q*D,Et=k-tt*z,It=V-q*z,Dt=Et*at-It*et,mt=ct*It-lt*Et,Kt=et*lt-at*ct;if(i){if(Dt<0||mt<0||Kt<0)return null}else if((Dt<0||mt<0||Kt<0)&&(Dt>0||mt>0||Kt>0))return null;let Gt=Dt+mt+Kt;if(Gt===0)return null;let Pt=j*(Dt*C+mt*D+Kt*z);if(Gt>0?Pt<0:Pt>0)return null;return this.at(Pt/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Al extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Kc=new le,pi=new Tl,gr=new Ei,jc=new O,xr=new O,br=new O,_r=new O,Qc=new O,th=new O,eh=new O,yr=new ut,vr=new ut,Mr=new ut,lo=new ye,Sr=new ye,nh=new O,wr=new O;class Ue extends Xe{constructor(t=new Se,e=new Al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(lo.fromBufferAttribute(r[l],e),a)Sr.addScaledVector(lo,h);else Sr.addScaledVector(lo.sub(n),h)}n.add(Sr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(gr.copy(n.boundingSphere),gr.applyMatrix4(s),pi.copy(t.ray).recast(t.near),gr.containsPoint(pi.origin)===!1){if(pi.intersectSphere(gr,jc)===null)return;if(pi.origin.distanceToSquared(jc)>(t.far-t.near)**2)return}if(Kc.copy(s).invert(),pi.copy(t.ray).applyMatrix4(Kc),n.boundingBox!==null){if(pi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,pi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=r[_.materialIndex],f=Math.max(_.start,d.start),M=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=M;b<y;b+=3){let v=a.getX(b),w=a.getX(b+1),g=a.getX(b+2);if(i=Er(this,p,t,n,l,c,h,v,w,g),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=m,p=x;_<p;_+=3){let f=a.getX(_),M=a.getX(_+1),b=a.getX(_+2);if(i=Er(this,r,t,n,l,c,h,f,M,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=r[_.materialIndex],f=Math.max(_.start,d.start),M=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=M;b<y;b+=3){let v=b,w=b+1,g=b+2;if(i=Er(this,p,t,n,l,c,h,v,w,g),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=m,p=x;_<p;_+=3){let f=_,M=_+1,b=_+2;if(i=Er(this,r,t,n,l,c,h,f,M,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function wf(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;wr.copy(o),wr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(wr);if(c<n.near||c>n.far)return null;return{distance:c,point:wr.clone(),object:t}}function Er(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,xr),t.getVertexAttribute("position",l,br),t.getVertexAttribute("position",c,_r);let h=wf(t,e,n,i,xr,br,_r,nh);if(h){let u=new O;if(Nn.getBarycoord(nh,xr,br,_r,u),s)t.getVertexAttribute("uv",o,yr),t.getVertexAttribute("uv",l,vr),t.getVertexAttribute("uv",c,Mr),h.uv=new ut().addScaledVector(yr,u.x).addScaledVector(vr,u.y).addScaledVector(Mr,u.z);if(r)t.getVertexAttribute("uv1",o,yr),t.getVertexAttribute("uv1",l,vr),t.getVertexAttribute("uv1",c,Mr),h.uv1=new ut().addScaledVector(yr,u.x).addScaledVector(vr,u.y).addScaledVector(Mr,u.z);if(a){if(t.getVertexAttribute("normal",o,Qc),t.getVertexAttribute("normal",l,th),t.getVertexAttribute("normal",c,eh),h.normal=new O().addScaledVector(Qc,u.x).addScaledVector(th,u.y).addScaledVector(eh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Nn.getNormal(xr,br,_r,d.normal),h.face=d,h.barycoord=u}return h}class Kr extends De{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn extends Ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var qi=new le,ih=new le,Tr=[],sh=new kn,Ef=new le,xs=new Ue,bs=new Ei;class Os extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ef)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new kn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),sh.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ei;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),bs.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,qi),ih.multiplyMatrices(n,qi),xs.matrixWorld=ih,xs.raycast(t,Tr);for(let r=0,a=Tr.length;r<a;r++){let o=Tr[r];o.instanceId=s,o.object=this,e.push(o)}Tr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Kr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var mi=new Ei,Tf=new ut(.5,.5),Ar=new O;class xi{constructor(t=new xn,e=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],x=s[9],_=s[10],p=s[11],f=s[12],M=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,p-m,y-f).normalize(),i[1].setComponents(l+r,d+c,p+m,y+f).normalize(),i[2].setComponents(l+a,d+h,p+x,y+M).normalize(),i[3].setComponents(l-a,d-h,p-x,y-M).normalize(),n)i[4].setComponents(o,u,_,b).normalize(),i[5].setComponents(l-o,d-u,p-_,y-b).normalize();else if(i[4].setComponents(l-o,d-u,p-_,y-b).normalize(),e===2e3)i[5].setComponents(l+o,d+u,p+_,y+b).normalize();else if(e===2001)i[5].setComponents(o,u,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=Tf.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ar.x=i.normal.x>0?t.max.x:t.min.x,Ar.y=i.normal.y>0?t.max.y:t.min.y,Ar.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var rh=new le;class jr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new xi;n[i].setFromProjectionMatrix(rh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new xi;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new jr().copy(this)}}class Qr extends De{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bs extends De{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ei extends De{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ta extends ei{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ea extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ni extends Se{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2));function m(x,_,p,f,M,b,y,v,w,g,S){let A=b/w,I=y/g,C=b/2,L=y/2,U=v/2,D=w+1,k=g+1,V=0,z=0,tt=new O;for(let q=0;q<k;q++){let j=q*I-L;for(let ct=0;ct<D;ct++){let lt=ct*A-C;tt[x]=lt*f,tt[_]=j*M,tt[p]=U,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[_]=0,tt[p]=v>0?1:-1,c.push(tt.x,tt.y,tt.z),h.push(ct/w),h.push(1-q/g),V+=1}}for(let q=0;q<g;q++)for(let j=0;j<w;j++){let ct=u+j+D*q,lt=u+j+D*(q+1),et=u+(j+1)+D*(q+1),at=u+(j+1)+D*q;o.push(ct,lt,at),o.push(lt,et,at),z+=6}a.addGroup(d,z,S),d+=z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class zn extends Se{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],m=0,x=[],_=n/2,p=0;if(f(),r===!1){if(t>0)M(!0);if(e>0)M(!1)}this.setIndex(c),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function f(){let b=new O,y=new O,v=0,w=(e-t)/n;for(let g=0;g<=s;g++){let S=[],A=g/s,I=A*(e-t)+t;for(let C=0;C<=i;C++){let L=C/i,U=L*o+a,D=Math.sin(U),k=Math.cos(U);y.x=I*D,y.y=-A*n+_,y.z=I*k,h.push(y.x,y.y,y.z),b.set(D,w,k).normalize(),u.push(b.x,b.y,b.z),d.push(L,1-A),S.push(m++)}x.push(S)}for(let g=0;g<i;g++)for(let S=0;S<s;S++){let A=x[S][g],I=x[S+1][g],C=x[S+1][g+1],L=x[S][g+1];if(t>0||S!==0)c.push(A,I,L),v+=3;if(e>0||S!==s-1)c.push(I,C,L),v+=3}l.addGroup(p,v,0),p+=v}function M(b){let y=m,v=new ut,w=new O,g=0,S=b===!0?t:e,A=b===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*A,0),u.push(0,A,0),d.push(.5,.5),m++;let I=m;for(let C=0;C<=i;C++){let U=C/i*o+a,D=Math.cos(U),k=Math.sin(U);w.x=S*k,w.y=_*A,w.z=S*D,h.push(w.x,w.y,w.z),u.push(0,A,0),v.x=D*.5+.5,v.y=k*.5*A+.5,d.push(v.x,v.y),m++}for(let C=0;C<i;C++){let L=y+C,U=I+C;if(b===!0)c.push(U,U+1,L);else c.push(U+1,U,L);g+=3}l.addGroup(p,g,b===!0?1:2),p+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ks extends zn{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class na extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(s.slice(),3)),this.setAttribute("uv",new ge(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let M=new O,b=new O,y=new O;for(let v=0;v<e.length;v+=3)d(e[v+0],M),d(e[v+1],b),d(e[v+2],y),o(M,b,y,f)}function o(f,M,b,y){let v=y+1,w=[];for(let g=0;g<=v;g++){w[g]=[];let S=f.clone().lerp(b,g/v),A=M.clone().lerp(b,g/v),I=v-g;for(let C=0;C<=I;C++)if(C===0&&g===v)w[g][C]=S;else w[g][C]=S.clone().lerp(A,C/I)}for(let g=0;g<v;g++)for(let S=0;S<2*(v-g)-1;S++){let A=Math.floor(S/2);if(S%2===0)u(w[g][A+1]),u(w[g+1][A]),u(w[g][A]);else u(w[g][A+1]),u(w[g+1][A+1]),u(w[g+1][A])}}function l(f){let M=new O;for(let b=0;b<s.length;b+=3)M.x=s[b+0],M.y=s[b+1],M.z=s[b+2],M.normalize().multiplyScalar(f),s[b+0]=M.x,s[b+1]=M.y,s[b+2]=M.z}function c(){let f=new O;for(let M=0;M<s.length;M+=3){f.x=s[M+0],f.y=s[M+1],f.z=s[M+2];let b=_(f)/2/Math.PI+.5,y=p(f)/Math.PI+.5;r.push(b,1-y)}m(),h()}function h(){for(let f=0;f<r.length;f+=6){let M=r[f+0],b=r[f+2],y=r[f+4],v=Math.max(M,b,y),w=Math.min(M,b,y);if(v>.9&&w<.1){if(M<.2)r[f+0]+=1;if(b<.2)r[f+2]+=1;if(y<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,M){let b=f*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function m(){let f=new O,M=new O,b=new O,y=new O,v=new ut,w=new ut,g=new ut;for(let S=0,A=0;S<s.length;S+=9,A+=6){f.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),b.set(s[S+6],s[S+7],s[S+8]),v.set(r[A+0],r[A+1]),w.set(r[A+2],r[A+3]),g.set(r[A+4],r[A+5]),y.copy(f).add(M).add(b).divideScalar(3);let I=_(y);x(v,A+0,f,I),x(w,A+2,M,I),x(g,A+4,b,I)}}function x(f,M,b,y){if(y<0&&f.x===1)r[M]=f.x-1;if(b.x===0&&b.z===0)r[M]=y/2/Math.PI+.5}function _(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.vertices,t.indices,t.radius,t.detail)}}class zs extends na{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zs(t.radius,t.detail)}}class rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ut:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new le;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ie(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,m))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ie(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)d=-d;for(let m=1;m<=t;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hs extends rn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ut){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rl extends Hs{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Cl(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var ah=new O,oh=new O,co=new Cl,ho=new Cl,uo=new Cl;class Il extends rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else oh.subVectors(i[0],i[1]).add(i[0]),l=oh;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else ah.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ah;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(x<1e-4)x=1;if(m<1e-4)m=x;if(_<1e-4)_=x;co.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,x,_),ho.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,x,_),uo.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,x,_)}else if(this.curveType==="catmullrom")co.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ho.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),uo.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(co.calc(o),ho.calc(o),uo.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Af(t,e){let n=1-t;return n*n*e}function Rf(t,e){return 2*(1-t)*t*e}function Cf(t,e){return t*t*e}function ys(t,e,n,i){return Af(t,e)+Rf(t,n)+Cf(t,i)}function If(t,e){let n=1-t;return n*n*n*e}function Pf(t,e){let n=1-t;return 3*n*n*t*e}function Lf(t,e){return 3*(1-t)*t*t*e}function Df(t,e){return t*t*t*e}function vs(t,e,n,i,s){return If(t,e)+Pf(t,n)+Lf(t,i)+Df(t,s)}class ia extends rn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(vs(t,i.x,s.x,r.x,a.x),vs(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pl extends rn{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(vs(t,i.x,s.x,r.x,a.x),vs(t,i.y,s.y,r.y,a.y),vs(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sa extends rn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ll extends rn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ra extends rn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ys(t,i.x,s.x,r.x),ys(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends rn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ys(t,i.x,s.x,r.x),ys(t,i.y,s.y,r.y),ys(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class aa extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(lh(a,o.x,l.x,c.x,h.x),lh(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var po=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Il,CubicBezierCurve:ia,CubicBezierCurve3:Pl,EllipseCurve:Hs,LineCurve:sa,LineCurve3:Ll,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Dl,SplineCurve:aa});class Nl extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new po[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ur extends Nl{constructor(t){if(super(),this.type="Path",this.currentPoint=new ut,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ra(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new ia(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Hs(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gs extends Ur{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ur().fromJSON(i))}return this}}function Nf(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=bu(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=kf(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<s;d+=n){let m=t[d],x=t[d+1];if(m<o)o=m;if(x<l)l=x;if(m>h)h=m;if(x>u)u=x}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ss(r,a,n,o,l,c,0),a}function bu(t,e,n,i,s){let r;if(s===Jf(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=ch(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=ch(a/i|0,t[a],t[a+1],r);if(r&&ji(r,r.next))Es(r),r=r.next;return r}function bi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(ji(n,n.next)||ve(n.prev,n,n.next)===0)){if(Es(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ss(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)Vf(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Ff(t,i,s,r):Uf(t)){e.push(l.i,t.i,c.i),Es(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)Ss(bi(t),e,n,i,s,r,1);else if(a===1)t=Of(bi(t),e),Ss(t,e,n,i,s,r,2);else if(a===2)Bf(t,e,n,i,s,r);break}}}function Uf(t){let e=t.prev,n=t,i=t.next;if(ve(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),x=i.next;while(x!==e){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=m&&_s(s,o,r,l,a,c,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ff(t,e,n,i){let s=t.prev,r=t,a=t.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),x=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),f=mo(m,x,e,n,i),M=mo(_,p,e,n,i),{prevZ:b,nextZ:y}=t;while(b&&b.z>=f&&y&&y.z<=M){if(b.x>=m&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==a&&_s(o,h,l,u,c,d,b.x,b.y)&&ve(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,y.x>=m&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&_s(o,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(b&&b.z>=f){if(b.x>=m&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==a&&_s(o,h,l,u,c,d,b.x,b.y)&&ve(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(y&&y.z<=M){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&_s(o,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Of(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!ji(i,s)&&yu(i,n,n.next,s)&&ws(i,s)&&ws(s,i))e.push(i.i,n.i,s.i),Es(n),Es(n.next),n=t=s;n=n.next}while(n!==t);return bi(n)}function Bf(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&$f(a,o)){let l=vu(a,o);a=bi(a,a.next),l=bi(l,l.next),Ss(a,e,n,i,s,r,0),Ss(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function kf(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=bu(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(qf(c))}s.sort(zf);for(let r=0;r<s.length;r++)n=Hf(s[r],n);return n}function zf(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Hf(t,e){let n=Gf(t,e);if(!n)return e;let i=vu(n,t);return bi(i,i.next),bi(n,n.next)}function Gf(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(ji(t,n))return n;do{if(ji(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&_u(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(ws(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Wf(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Wf(t,e){return ve(t.prev,t,e.prev)<0&&ve(e.next,t,t.next)<0}function Vf(t,e,n,i){let s=t;do{if(s.z===0)s.z=mo(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Xf(s)}function Xf(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function mo(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function qf(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function _u(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function _s(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&_u(t,e,n,i,s,r,a,o)}function $f(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Yf(t,e)&&(ws(t,e)&&ws(e,t)&&Zf(t,e)&&(ve(t.prev,t,e.prev)||ve(t,e.prev,e))||ji(t,e)&&ve(t.prev,t,t.next)>0&&ve(e.prev,e,e.next)>0)}function ve(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ji(t,e){return t.x===e.x&&t.y===e.y}function yu(t,e,n,i){let s=Cr(ve(t,e,n)),r=Cr(ve(t,e,i)),a=Cr(ve(n,i,t)),o=Cr(ve(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&Rr(t,n,e))return!0;if(r===0&&Rr(t,i,e))return!0;if(a===0&&Rr(n,t,i))return!0;if(o===0&&Rr(n,e,i))return!0;return!1}function Rr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Cr(t){return t>0?1:t<0?-1:0}function Yf(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&yu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ws(t,e){return ve(t.prev,t,t.next)<0?ve(t,e,t.next)>=0&&ve(t,t.prev,e)>=0:ve(t,e,t.prev)<0||ve(t,t.next,e)<0}function Zf(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function vu(t,e){let n=go(t.i,t.x,t.y),i=go(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ch(t,e,n,i){let s=go(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Es(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function go(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jf(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class Mu{static triangulate(t,e,n=2){return Nf(t,e,n)}}class gi{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return gi.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];hh(t),uh(n,t);let r=t.length;e.forEach(hh);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,uh(n,e[o]);let a=Mu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function hh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function uh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ws extends Se{constructor(t=new Gs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new ge(i,3)),this.setAttribute("uv",new ge(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,f=e.UVGenerator!==void 0?e.UVGenerator:Kf,M,b=!1,y,v,w,g;if(p){M=p.getSpacedPoints(c),b=!0,u=!1;let P=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(c,P),v=new O,w=new O,g=new O}if(!u)_=0,d=0,m=0,x=0;let S=a.extractPoints(l),{shape:A,holes:I}=S;if(!gi.isClockWise(A))A=A.reverse();for(let P=0,Z=I.length;P<Z;P++){let H=I[P];if(gi.isClockWise(H))I[P]=H.reverse()}function L(P){let J=P[0];for(let it=1;it<=P.length;it++){let vt=it%P.length,yt=P[vt],kt=yt.x-J.x,Rt=yt.y-J.y,Ft=kt*kt+Rt*Rt,F=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(J.x),Math.abs(J.y)),ue=10000000000000001e-36*F*F;if(Ft<=ue){P.splice(vt,1),it--;continue}J=yt}}L(A),I.forEach(L);let U=I.length,D=A;for(let P=0;P<U;P++){let Z=I[P];A=A.concat(Z)}function k(P,Z,H){if(!Z)Vt("ExtrudeGeometry: vec does not exist");return P.clone().addScaledVector(Z,H)}let V=A.length;function z(P,Z,H){let J,it,vt,yt=P.x-Z.x,kt=P.y-Z.y,Rt=H.x-P.x,Ft=H.y-P.y,F=yt*yt+kt*kt,ue=yt*Ft-kt*Rt;if(Math.abs(ue)>Number.EPSILON){let qt=Math.sqrt(F),de=Math.sqrt(Rt*Rt+Ft*Ft),gt=Z.x-kt/qt,fe=Z.y+yt/qt,Wt=H.x-Ft/de,Jt=H.y+Rt/de,Te=((Wt-gt)*Ft-(Jt-fe)*Rt)/(yt*Ft-kt*Rt);J=gt+yt*Te-P.x,it=fe+kt*Te-P.y;let R=J*J+it*it;if(R<=2)return new ut(J,it);else vt=Math.sqrt(R/2)}else{let qt=!1;if(yt>Number.EPSILON){if(Rt>Number.EPSILON)qt=!0}else if(yt<-Number.EPSILON){if(Rt<-Number.EPSILON)qt=!0}else if(Math.sign(kt)===Math.sign(Ft))qt=!0;if(qt)J=-kt,it=yt,vt=Math.sqrt(F);else J=yt,it=kt,vt=Math.sqrt(F/2)}return new ut(J/vt,it/vt)}let tt=[];for(let P=0,Z=D.length,H=Z-1,J=P+1;P<Z;P++,H++,J++){if(H===Z)H=0;if(J===Z)J=0;tt[P]=z(D[P],D[H],D[J])}let q=[],j,ct=tt.concat();for(let P=0,Z=U;P<Z;P++){let H=I[P];j=[];for(let J=0,it=H.length,vt=it-1,yt=J+1;J<it;J++,vt++,yt++){if(vt===it)vt=0;if(yt===it)yt=0;j[J]=z(H[J],H[vt],H[yt])}q.push(j),ct=ct.concat(j)}let lt;if(_===0)lt=gi.triangulateShape(D,I);else{let P=[],Z=[];for(let H=0;H<_;H++){let J=H/_,it=d*Math.cos(J*Math.PI/2),vt=m*Math.sin(J*Math.PI/2)+x;for(let yt=0,kt=D.length;yt<kt;yt++){let Rt=k(D[yt],tt[yt],vt);if(mt(Rt.x,Rt.y,-it),J===0)P.push(Rt)}for(let yt=0,kt=U;yt<kt;yt++){let Rt=I[yt];j=q[yt];let Ft=[];for(let F=0,ue=Rt.length;F<ue;F++){let qt=k(Rt[F],j[F],vt);if(mt(qt.x,qt.y,-it),J===0)Ft.push(qt)}if(J===0)Z.push(Ft)}}lt=gi.triangulateShape(P,Z)}let et=lt.length,at=m+x;for(let P=0;P<V;P++){let Z=u?k(A[P],ct[P],at):A[P];if(!b)mt(Z.x,Z.y,0);else w.copy(y.normals[0]).multiplyScalar(Z.x),v.copy(y.binormals[0]).multiplyScalar(Z.y),g.copy(M[0]).add(w).add(v),mt(g.x,g.y,g.z)}for(let P=1;P<=c;P++)for(let Z=0;Z<V;Z++){let H=u?k(A[Z],ct[Z],at):A[Z];if(!b)mt(H.x,H.y,h/c*P);else w.copy(y.normals[P]).multiplyScalar(H.x),v.copy(y.binormals[P]).multiplyScalar(H.y),g.copy(M[P]).add(w).add(v),mt(g.x,g.y,g.z)}for(let P=_-1;P>=0;P--){let Z=P/_,H=d*Math.cos(Z*Math.PI/2),J=m*Math.sin(Z*Math.PI/2)+x;for(let it=0,vt=D.length;it<vt;it++){let yt=k(D[it],tt[it],J);mt(yt.x,yt.y,h+H)}for(let it=0,vt=I.length;it<vt;it++){let yt=I[it];j=q[it];for(let kt=0,Rt=yt.length;kt<Rt;kt++){let Ft=k(yt[kt],j[kt],J);if(!b)mt(Ft.x,Ft.y,h+H);else mt(Ft.x,Ft.y+M[c-1].y,M[c-1].x+H)}}}Et(),It();function Et(){let P=i.length/3;if(u){let Z=0,H=V*Z;for(let J=0;J<et;J++){let it=lt[J];Kt(it[2]+H,it[1]+H,it[0]+H)}Z=c+_*2,H=V*Z;for(let J=0;J<et;J++){let it=lt[J];Kt(it[0]+H,it[1]+H,it[2]+H)}}else{for(let Z=0;Z<et;Z++){let H=lt[Z];Kt(H[2],H[1],H[0])}for(let Z=0;Z<et;Z++){let H=lt[Z];Kt(H[0]+V*c,H[1]+V*c,H[2]+V*c)}}n.addGroup(P,i.length/3-P,0)}function It(){let P=i.length/3,Z=0;Dt(D,Z),Z+=D.length;for(let H=0,J=I.length;H<J;H++){let it=I[H];Dt(it,Z),Z+=it.length}n.addGroup(P,i.length/3-P,1)}function Dt(P,Z){let H=P.length;while(--H>=0){let J=H,it=H-1;if(it<0)it=P.length-1;for(let vt=0,yt=c+_*2;vt<yt;vt++){let kt=V*vt,Rt=V*(vt+1),Ft=Z+J+kt,F=Z+it+kt,ue=Z+it+Rt,qt=Z+J+Rt;Gt(Ft,F,ue,qt)}}}function mt(P,Z,H){o.push(P),o.push(Z),o.push(H)}function Kt(P,Z,H){Pt(P),Pt(Z),Pt(H);let J=i.length/3,it=f.generateTopUV(n,i,J-3,J-2,J-1);Yt(it[0]),Yt(it[1]),Yt(it[2])}function Gt(P,Z,H,J){Pt(P),Pt(Z),Pt(J),Pt(Z),Pt(H),Pt(J);let it=i.length/3,vt=f.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Yt(vt[0]),Yt(vt[1]),Yt(vt[3]),Yt(vt[1]),Yt(vt[2]),Yt(vt[3])}function Pt(P){i.push(o[P*3+0]),i.push(o[P*3+1]),i.push(o[P*3+2])}function Yt(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jf(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new po[i.type]().fromJSON(i);return new Ws(n,t.options)}}var Kf={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],m=e[s*3+1],x=e[s*3+2],_=e[r*3],p=e[r*3+1],f=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ut(a,1-l),new ut(c,1-u),new ut(d,1-x),new ut(_,1-f)];else return[new ut(o,1-l),new ut(h,1-u),new ut(m,1-x),new ut(p,1-f)]}};function jf(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Ti extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],m=[],x=[],_=[];for(let p=0;p<c;p++){let f=p*u-r;for(let M=0;M<l;M++){let b=M*h-s;m.push(b,-f,0),x.push(0,0,1),_.push(M/a),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let M=f+l*p,b=f+l*(p+1),y=f+1+l*(p+1),v=f+1+l*p;d.push(M,b,v),d.push(b,y,v)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vs extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],m=[],x=[],_=[];for(let p=0;p<=n;p++){let f=[],M=p/n,b=r+M*a,y=t*Math.cos(b),v=Math.sqrt(t*t-y*y),w=0;if(p===0&&r===0)w=.5/e;else if(p===n&&o===Math.PI)w=-.5/e;for(let g=0;g<=e;g++){let S=g/e,A=i+S*s;h.x=-v*Math.cos(A),h.y=y,h.z=v*Math.sin(A),m.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),_.push(S+w,1-M),f.push(l++)}c.push(f)}for(let p=0;p<n;p++)for(let f=0;f<e;f++){let M=c[p][f+1],b=c[p][f],y=c[p+1][f],v=c[p+1][f+1];if(p!==0||r>0)d.push(M,b,v);if(p!==n-1||o<Math.PI)d.push(b,y,v)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Ai(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(dh(s))if(s.isRenderTargetTexture)Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function He(t){let e={};for(let n=0;n<t.length;n++){let i=Ai(t[n]);for(let s in i)e[s]=i[s]}return e}function dh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Qf(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ul(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return re.workingColorSpace}var Su={clone:Ai,merge:He},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends ti{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ai(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Fl extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oa extends ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ii extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xs extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ol extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function $i(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Ir(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ri{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Bl extends Ri{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,_=x*m,p=-u*_+2*u*x-u*m,f=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*m+1,M=(-1-d)*_+(1.5+d)*x+.5*m,b=d*_-d*x;for(let y=0;y!==a;++y)s[y]=p*r[c+y]+f*r[l+y]+M*r[o+y]+b*r[h+y];return s}}class kl extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class zl extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Hl extends Ri{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-e)/(i-e),x=1-m;for(let _=0;_!==a;++_)s[_]=r[l+_]*x+r[o+_]*m;return s}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let x=r[l+m],_=r[o+m],p=d*u+m*2,f=h[p],M=h[p+1],b=t*u+m*2,y=c[b],v=c[b+1],w=ip(n,e,f,y,i);s[m]=wu(w,x,M,v,_)}return s}}function wu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function np(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function ip(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=wu(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=np(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$i(e,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$i(t.times,Array),values:$i(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Ir(t.settings))n.settings={inTangents:$i(t.settings.inTangents,Array),outTangents:$i(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Ir(this.settings))fh(this.settings.inTangents,t),fh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Ir(this.settings))ph(this.settings.inTangents,t),ph(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Vt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Vt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Vt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Vt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(nf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[u+m]||x!==e[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Ir(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function fh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function ph(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ci extends an{constructor(t,e,n){super(t,e,n)}}Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=2300;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;class Gl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Gl.prototype.ValueTypeName="color";class Wl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Wl.prototype.ValueTypeName="number";class Vl extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)ze.slerpFlat(s,0,r,l-a,r,l,o);return s}}class la extends an{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}}la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;class Ii extends an{constructor(t,e,n){super(t,e,n)}}Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=2300;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;class Xl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Xl.prototype.ValueTypeName="vector";class ql{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Eu=new ql;class $l{constructor(t){if(this.manager=t!==void 0?t:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";class ca extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ha extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var fo=new le,mh=new O,gh=new O;class Yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fo,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);e.multiply(fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Pr=new O,Lr=new ze,gn=new O;class ua extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Pr,Lr,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pr,Lr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Pr,Lr,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pr,Lr,gn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Jn=new O,xh=new ut,bh=new ut;class Ve extends ua{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,xh,bh),e.subVectors(bh,xh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class da extends ua{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Tu extends Yl{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fa extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Yi=-90,Zi=1;class qs extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(Yi,Zi,t,e);i.layers=this.layers,this.add(i);let s=new Ve(Yi,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Yi,Zi,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Yi,Zi,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Yi,Zi,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Yi,Zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(t.isWebGLRenderer===!0)_=t.state.buffers.depth.getReversed();else _=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),_&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Zl extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Jl="\\[\\]\\.:\\/",sp=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",rp="[^"+Jl.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Kl),op=/(WCOD+)?/.source.replace("WCOD",rp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),hp=new RegExp("^"+ap+op+lp+cp+"$"),up=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"];class Au{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class pe{constructor(t,e,n){this.path=e,this.parsedPath=n||pe.parseTrackName(e),this.node=pe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new pe(t,e,n);else return new pe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(t){let e=hp.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(up.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=pe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(n)||Dr.includes(e.objectIndex)||Dr.includes(i)||Dr.includes(s)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pe.Composite=Au;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zb=new Float32Array(1);class Ru{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function jl(t,e,n,i){let s=dp(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Xt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Ju(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function fp(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let x=1;x<d.length;x++){let _=d[m],p=d[x];if(p.start<=_.start+_.count+1)_.count=Math.max(_.count,p.start+p.count-_.start);else++m,d[m]=p}d.length=m+1;for(let x=0,_=d.length;x<_;x++){let p=d[x];t.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ANISOTROPY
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`uniform sampler2D dfgLUT;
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
}`,dm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,z0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:bp,alphatest_pars_fragment:_p,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Ep,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Fp,common:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Vp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:$p,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:rm,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:Kp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:_m,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:zm,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Vm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:b0,depth_vert:_0,depth_frag:y0,distance_vert:v0,distance_frag:M0,equirect_vert:S0,equirect_frag:w0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:z0,points_vert:H0,points_frag:G0,shadow_vert:W0,shadow_frag:V0,sprite_vert:X0,sprite_frag:q0};class ba extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:_i});s.uniforms.tEquirect.value=e;let r=new Ue(i,s),a=e.minFilter;if(e.minFilter===ns)e.minFilter=nn;return new qs(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class nc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Ue(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===yi||t.mapping===jn){if(this._cubemapMaterial===null)this._cubemapMaterial=Iu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Cu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Iu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Cu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ga(t,e,n){return new ba(t,{minFilter:ns,generateMipmaps:e,type:Sn,colorSpace:fl,depthBuffer:n})}function ss(t,e,n){return new Hn({name:t,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:n,side:qe,blending:_i,depthTest:!1,depthWrite:!1})}function Cu(t){return ss(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(t){return ss(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,Pu=256,Y0=512;class Ku{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Xr(6/s),16),$0),a=Math.min(2*r,Pu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ga(r,!1,!1),n.texture.minFilter=nn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Z0();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===yi||t.mapping===jn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Xr(i),Pu),Y0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ga(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Z0(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},En={basic:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:He([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:He([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:He([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:He([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:He([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:He([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:He([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:He([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};En.physical={uniforms:He([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var pa={r:0,b:0,g:0},J0=new le,ju=new Zt;ju.set(-1,0,0,0,1,0,0,0,1);function K0(t,e,n,i,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,x=null;function _(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let g=w.mapping;if((g===yi||g===jn||g===Cs||g===Is)&&v.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=p(v);else w=e.get(w)}return w}function p(v){let w=v.background,g=m.get(v);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(v,g);let S=v.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==S){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(x===null)x=new Ku(t);if(g.renderTarget=x.fromTexture(w,S,g.renderTarget),g.texture!==w){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);w.addEventListener("dispose",g.onTextureDispose),g.texture=w}g.version=w.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function f(v){let w=!1,g=_(v);if(g===null)b(a,o);else if(g&&g.isColor)b(g,1),w=!0;let S=t.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(v,w){let g=_(w);if(g&&g.isCubeTexture){if(c===void 0)c=new Ue(new ni(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ai(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(ju);if(c.material.toneMapped=re.getTransfer(g.colorSpace)!==xe,h!==g||u!==g.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new Ue(new Ti(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ai(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)}}function b(v,w){v.getRGB(pa,Ul(t)),n.buffers.color.setClear(pa.r,pa.g,pa.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,b(a,o)},render:f,addToRenderList:M,dispose:y}}function j0(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,L,U,D,k){let V=!1,z=u(C,D,U,L);if(r!==z)r=z,c(r.object);if(V=m(C,D,U,k),V)x(C,D,U,k);if(k!==null)e.update(k,t.ELEMENT_ARRAY_BUFFER);if(V||a){if(a=!1,y(C,L,U,D),k!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function u(C,L,U,D){let k=D.wireframe===!0,V=i[L.id];if(V===void 0)V={},i[L.id]=V;let z=C.isInstancedMesh===!0?C.id:0,tt=V[z];if(tt===void 0)tt={},V[z]=tt;let q=tt[U.id];if(q===void 0)q={},tt[U.id]=q;let j=q[k];if(j===void 0)j=d(l()),q[k]=j;return j}function d(C){let L=[],U=[],D=[];for(let k=0;k<n;k++)L[k]=0,U[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:C,attributes:{},index:null}}function m(C,L,U,D){let k=r.attributes,V=L.attributes,z=0,tt=U.getAttributes();for(let q in tt)if(tt[q].location>=0){let ct=k[q],lt=V[q];if(lt===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)lt=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)lt=C.instanceColor}if(ct===void 0)return!0;if(ct.attribute!==lt)return!0;if(lt&&ct.data!==lt.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==D)return!0;return!1}function x(C,L,U,D){let k={},V=L.attributes,z=0,tt=U.getAttributes();for(let q in tt)if(tt[q].location>=0){let ct=V[q];if(ct===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)ct=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)ct=C.instanceColor}let lt={};if(lt.attribute=ct,ct&&ct.data)lt.data=ct.data;k[q]=lt,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){let C=r.newAttributes;for(let L=0,U=C.length;L<U;L++)C[L]=0}function p(C){f(C,0)}function f(C,L){let U=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;if(U[C]=1,D[C]===0)t.enableVertexAttribArray(C),D[C]=1;if(k[C]!==L)t.vertexAttribDivisor(C,L),k[C]=L}function M(){let C=r.newAttributes,L=r.enabledAttributes;for(let U=0,D=L.length;U<D;U++)if(L[U]!==C[U])t.disableVertexAttribArray(U),L[U]=0}function b(C,L,U,D,k,V,z){if(z===!0)t.vertexAttribIPointer(C,L,U,k,V);else t.vertexAttribPointer(C,L,U,D,k,V)}function y(C,L,U,D){_();let k=D.attributes,V=U.getAttributes(),z=L.defaultAttributeValues;for(let tt in V){let q=V[tt];if(q.location>=0){let j=k[tt];if(j===void 0){if(tt==="instanceMatrix"&&C.instanceMatrix)j=C.instanceMatrix;if(tt==="instanceColor"&&C.instanceColor)j=C.instanceColor}if(j!==void 0){let ct=j.normalized,lt=j.itemSize,et=e.get(j);if(et===void 0)continue;let{buffer:at,type:Et,bytesPerElement:It}=et,Dt=Et===t.INT||Et===t.UNSIGNED_INT||j.gpuType===Co;if(j.isInterleavedBufferAttribute){let mt=j.data,Kt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Gt=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)f(q.location+Pt,mt.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=mt.meshPerAttribute*mt.count}else for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Pt=0;Pt<q.locationSize;Pt++)b(q.location+Pt,lt/q.locationSize,Et,ct,Kt*It,(Gt+lt/q.locationSize*Pt)*It,Dt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)f(q.location+mt,j.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=j.meshPerAttribute*j.count}else for(let mt=0;mt<q.locationSize;mt++)p(q.location+mt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let mt=0;mt<q.locationSize;mt++)b(q.location+mt,lt/q.locationSize,Et,ct,lt*It,lt/q.locationSize*mt*It,Dt)}}else if(z!==void 0){let ct=z[tt];if(ct!==void 0)switch(ct.length){case 2:t.vertexAttrib2fv(q.location,ct);break;case 3:t.vertexAttrib3fv(q.location,ct);break;case 4:t.vertexAttrib4fv(q.location,ct);break;default:t.vertexAttrib1fv(q.location,ct)}}}}M()}function v(){A();for(let C in i){let L=i[C];for(let U in L){let D=L[U];for(let k in D){let V=D[k];for(let z in V)h(V[z].object),delete V[z];delete D[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let U in L){let D=L[U];for(let k in D){let V=D[k];for(let z in V)h(V[z].object),delete V[z];delete D[k]}}delete i[C.id]}function g(C){for(let L in i){let U=i[L];for(let D in U){let k=U[D];if(k[C.id]===void 0)continue;let V=k[C.id];for(let z in V)h(V[z].object),delete V[z];delete k[C.id]}}}function S(C){for(let L in i){let U=i[L],D=C.isInstancedMesh===!0?C.id:0,k=U[D];if(k===void 0)continue;for(let V in k){let z=k[V];for(let tt in z)h(z[tt].object),delete z[tt];delete k[V]}if(delete U[D],Object.keys(U).length===0)delete i[L]}}function A(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Q0(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Fn&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let S=g===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(g!==dn&&g!==Mn&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:v,samples:w}}function eg(t){let e=this,n=null,i=0,s=!1,r=!1,a=new xn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:x,clipIntersection:_,clipShadows:p}=u,f=t.get(u);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,b=M*4,y=f.clippingState||null;l.value=y,y=h(x,d,b,m);for(let v=0;v!==b;++v)y[v]=n[v];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,m,x){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let f=m+_*4,M=d.matrixWorldInverse;if(o.getNormalMatrix(M),p===null||p.length<f)p=new Float32Array(f);for(let b=0,y=m;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Lu=256,ng=3,ig=20,Qu=256,td=16,sg=3,rg=new O,ag=new Lt;class xa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:a=rg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=o,x=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)t.background=o.getClearColor(ag);let _=new qs(n,i,c);if(_.position.copy(a),_.update(o,t),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,Xr(t))}_fromTexture(t,e){if(t.mapping===yi||t.mapping===jn)this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ga(t,!1,!1),n=Math.log2(t)-ng;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ga(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=og(),this._integrationMaterial=lg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/td);for(let r=0;r<=n;r++){let a=xa.lodToRoughness(r,n);if(r>n-sg)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+.5*Math.log2(6/(Qu*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=cg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function og(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function lg(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function cg(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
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
	`)}function hg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Cs||m===Is)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new ba(x.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===Cs||m===Is,_=m===yi||m===jn;if(x||_){let p=n.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new xa(t);return p=x?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let M=d.image;if(x&&M&&M.height>0||_&&M&&l(M)){if(i===null)i=new xa(t);return p=x?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,m){if(m===Cs)d.mapping=yi;else if(m===Is)d.mapping=jn;return d}function l(d){let m=0,x=6;for(let _=0;_<x;_++)if(d[_]!==void 0)m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=e.get(m);if(x!==void 0)e.delete(m),x.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function ug(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)bn("WebGLRenderer: "+i+" extension not supported.");return s}}}function dg(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);if(_)e.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let p in _)e.update(_[p],t.ARRAY_BUFFER)}function u(x){let _=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,y=new(p.count>=65535?Jr:Zr)(Math.ceil(M/3)*6,1),v=y.array;if(_!==null){let g=_.array;f=_.version;for(let S=0,A=0;S<M;S+=3){let I=g[S+0],C=g[S+1],L=g[S+2];v[A++]=I,v[A++]=C,v[A++]=C,v[A++]=L,v[A++]=L,v[A++]=I}}else{f=p.version;for(let g=0,S=0;g<M;g+=3){let A=g+0,I=g+1,C=g+2;v[S++]=A,v[S++]=I,v[S++]=I,v[S++]=C,v[S++]=C,v[S++]=A}}y.version=f;let w=r.get(x);if(w)e.remove(w);r.set(x,y)}function d(x){let _=r.get(x);if(_){let p=x.index;if(p!==null){if(_.version<p.version)u(x)}}else u(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function fg(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,m){if(m===0)return;t.drawElementsInstanced(i,d,r,u*a,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pg(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function mg(t,e,n){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(x===!0)b=2;if(_===!0)b=3;let y=o.attributes.position.count*b,v=1;if(y>e.maxTextureSize)v=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize;let w=new Float32Array(y*v*4*u),g=new qr(w,y,v,u);g.type=Mn,g.needsUpdate=!0;let S=b*4;for(let I=0;I<u;I++){let C=p[I],L=f[I],U=M[I],D=y*v*4*I;for(let k=0;k<C.count;k++){let V=k*S;if(m===!0)s.fromBufferAttribute(C,k),w[D+V+0]=s.x,w[D+V+1]=s.y,w[D+V+2]=s.z,w[D+V+3]=0;if(x===!0)s.fromBufferAttribute(L,k),w[D+V+4]=s.x,w[D+V+5]=s.y,w[D+V+6]=s.z,w[D+V+7]=0;if(_===!0)s.fromBufferAttribute(U,k),w[D+V+8]=s.x,w[D+V+9]=s.y,w[D+V+10]=s.z,w[D+V+11]=U.itemSize===4?s.w:1}}d={count:u,texture:g,size:new ut(y,v)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var xg={[Mo]:"LINEAR_TONE_MAPPING",[So]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[To]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function bg(t,e,n,i,s,r){let a=new sn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),m=new da(-1,1,1,-1,0,1),x=null,_=null,p=!1,f,M=null,b=[],y=!1,v=performance.now();this.setSize=function(w,g){if(a.setSize(w,g),o!==null)o.setSize(w,g);if(l!==null)l.setSize(w,g);for(let S=0;S<b.length;S++){let A=b[S];if(A.setSize)A.setSize(w,g)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let{width:g,height:S}=a;if(b.length>0&&o===null)o=new sn(g,S,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(g,S,{type:Sn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&b.some((I)=>I.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new ei(g,S),r===!0)c.format=On,c.type=vi}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let I=0;I<b.length;I++){let C=b[I];if(C.setSize)C.setSize(g,S);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,g){if(p)return!1;if(w.toneMapping===vn&&b.length===0)return!1;if(M=g,g!==null){let{width:S,height:A}=g;if(a.width!==S||a.height!==A)this.setSize(S,A)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=vn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,p=!0;let g=performance.now(),S=(g-v)/1e3;v=g;let A=a,I=o;for(let C=0;C<b.length;C++){let L=b[C];if(L.enabled===!1)continue;if(L.render(w,I,A,S),L.needsSwap!==!1)A=I,I=I===o?l:o}if(x!==w.outputColorSpace||_!==w.toneMapping){if(x=w.outputColorSpace,_=w.toneMapping,u.defines={},re.getTransfer(x)===xe)u.defines.SRGB_TRANSFER="";let C=xg[_];if(C)u.defines[C]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(M),w.render(d,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var ed=new De,nd=new ei(1,1),id=new ta(1),sd=new qr,rd=new El,ad=new Qr,Du=[],Nu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function rs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Du[s];if(r===void 0)r=new Float32Array(s),Du[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Re(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ce(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _a(t,e){let n=Nu[e];if(n===void 0)n=new Int32Array(e),Nu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function _g(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function yg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2fv(this.addr,e),Ce(n,e)}}function vg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Re(n,e))return;t.uniform3fv(this.addr,e),Ce(n,e)}}function Mg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4fv(this.addr,e),Ce(n,e)}}function Sg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;Ou.set(i),t.uniformMatrix2fv(this.addr,!1,Ou),Ce(n,i)}}function wg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;Fu.set(i),t.uniformMatrix3fv(this.addr,!1,Fu),Ce(n,i)}}function Eg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;Uu.set(i),t.uniformMatrix4fv(this.addr,!1,Uu),Ce(n,i)}}function Tg(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Ag(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2iv(this.addr,e),Ce(n,e)}}function Rg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3iv(this.addr,e),Ce(n,e)}}function Cg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4iv(this.addr,e),Ce(n,e)}}function Ig(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Pg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2uiv(this.addr,e),Ce(n,e)}}function Lg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3uiv(this.addr,e),Ce(n,e)}}function Dg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4uiv(this.addr,e),Ce(n,e)}}function ya(t){if(t.version===0)t.compareFunction=xl,t.needsUpdate=!0;return t}function Ng(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=ya(nd);else r=ed;n.setTexture2D(e||r,s)}function Ug(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||rd,s)}function Fg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=ya(id);else r=ad;n.setTextureCube(e||r,s)}function Og(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||sd,s)}function Bg(t){switch(t){case 5126:return _g;case 35664:return yg;case 35665:return vg;case 35666:return Mg;case 35674:return Sg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(t,e){t.uniform1fv(this.addr,e)}function zg(t,e){let n=rs(e,this.size,2);t.uniform2fv(this.addr,n)}function Hg(t,e){let n=rs(e,this.size,3);t.uniform3fv(this.addr,n)}function Gg(t,e){let n=rs(e,this.size,4);t.uniform4fv(this.addr,n)}function Wg(t,e){let n=rs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Vg(t,e){let n=rs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Xg(t,e){let n=rs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function qg(t,e){t.uniform1iv(this.addr,e)}function $g(t,e){t.uniform2iv(this.addr,e)}function Yg(t,e){t.uniform3iv(this.addr,e)}function Zg(t,e){t.uniform4iv(this.addr,e)}function Jg(t,e){t.uniform1uiv(this.addr,e)}function Kg(t,e){t.uniform2uiv(this.addr,e)}function jg(t,e){t.uniform3uiv(this.addr,e)}function Qg(t,e){t.uniform4uiv(this.addr,e)}function tx(t,e,n){let i=this.cache,s=e.length,r=_a(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=ya(nd);else a=ed;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function ex(t,e,n){let i=this.cache,s=e.length,r=_a(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||rd,r[a])}function nx(t,e,n){let i=this.cache,s=e.length,r=_a(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=ya(id);else a=ad;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function ix(t,e,n){let i=this.cache,s=e.length,r=_a(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||sd,r[a])}function sx(t){switch(t){case 5126:return kg;case 35664:return zg;case 35665:return Hg;case 35666:return Gg;case 35674:return Wg;case 35675:return Vg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return $g;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class od{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}}class ld{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class cd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var Ql=/(\w+)(\])?(\[|\.)?/g;function Bu(t,e){t.seq.push(e),t.map[e.id]=e}function rx(t,e,n){let i=t.name,s=i.length;Ql.lastIndex=0;while(!0){let r=Ql.exec(i),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Bu(n,c===void 0?new od(o,t,e):new ld(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new cd(o),Bu(n,u);n=u}}}class Zs{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);rx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function ku(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ax=37297,ox=0;function lx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var zu=new Zt;function cx(t){re._getMatrix(zu,re.workingColorSpace,t);let e=`mat3( ${zu.elements.map((n)=>n.toFixed(4))} )`;switch(re.getTransfer(t)){case pl:return[e,"LinearTransferOETF"];case xe:return[e,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Hu(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+lx(t.getShaderSource(e),o)}else return r}function hx(t,e){let n=cx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[Mo]:"Linear",[So]:"Reinhard",[wo]:"Cineon",[Rs]:"ACESFilmic",[To]:"AgX",[Ao]:"Neutral",[Eo]:"Custom"};function dx(t,e){let n=ux[e];if(n===void 0)return Xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ma=new O;function fx(){re.getLuminanceCoefficients(ma);let t=ma.x.toFixed(4),e=ma.y.toFixed(4),n=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function px(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function mx(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function gx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ys(t){return t!==""}function Gu(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(t){return t.replace(xx,bx)}function bx(t,e){let n=Qt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ec(n)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(t){return t.replace(_x,yx)}function yx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var vx={[Ts]:"SHADOWMAP_TYPE_PCF",[Qi]:"SHADOWMAP_TYPE_VSM"};function Mx(t){return vx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[jn]:"ENVMAP_MODE_REFRACTION"};function wx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Sx[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function Tx(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ex[t.combine]||"ENVMAP_BLENDING_NONE"}function Ax(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Mx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(n),u=Tx(n),d=px(n),m=mx(r),x=s.createProgram(),_,p,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ys).join(`
`),_.length>0)_+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ys).join(`
`),p.length>0)p+=`
`}else _=[Xu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Xu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vn?"#define TONE_MAPPING":"",n.toneMapping!==vn?Qt.tonemapping_pars_fragment:"",n.toneMapping!==vn?dx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,hx("linearToOutputTexel",n.outputColorSpace),fx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ys).join(`
`);if(a=ec(a),a=Gu(a,n),a=Wu(a,n),o=ec(o),o=Gu(o,n),o=Wu(o,n),a=Vu(a),o=Vu(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",n.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=f+_+a,b=f+p+o,y=ku(s,s.VERTEX_SHADER,M),v=ku(s,s.FRAGMENT_SHADER,b);if(s.attachShader(x,y),s.attachShader(x,v),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function w(I){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(v)||"",D=C.trim(),k=L.trim(),V=U.trim(),z=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,y,v);else{let q=Hu(s,y,"vertex"),j=Hu(s,v,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+q+`
`+j)}else if(D!=="")Xt("WebGLProgram: Program Info Log:",D);else if(k===""||V==="")tt=!1;if(tt)I.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:p}}}s.deleteShader(y),s.deleteShader(v),g=new Zs(s,x),S=gx(s,x)}let g;this.getUniforms=function(){if(g===void 0)w(this);return g};let S;this.getAttributes=function(){if(S===void 0)w(this);return S};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(x,ax);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ox++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=v,this}var Rx=0;class hd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new ud(t),e.set(t,n);return n}}class ud{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}}function Cx(t){return t===Si||t===Wr||t===Vr}function Ix(t,e,n,i,s,r){let a=new $r,o=new hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,S,A,I,C,L){let U=I.fog,D=C.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||k,V),tt=d[g.type],q=i.precision;if(g.precision!==null){if(q=i.getMaxPrecision(g.precision),q!==g.precision)Xt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead.")}let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=j!==void 0?j.length:0,lt=0;if(D.morphAttributes.position!==void 0)lt=1;if(D.morphAttributes.normal!==void 0)lt=2;if(D.morphAttributes.color!==void 0)lt=3;let et,at,Et,It;if(tt){let St=En[tt];et=St.vertexShader,at=St.fragmentShader}else{et=g.vertexShader,at=g.fragmentShader;let St=o.getVertexShaderStage(g),te=o.getFragmentShaderStage(g);o.update(g,St,te),Et=St.id,It=te.id}let Dt=t.getRenderTarget(),mt=t.state.buffers.depth.getReversed(),Kt=C.isInstancedMesh===!0,Gt=C.isBatchedMesh===!0,Pt=!!g.map,Yt=!!g.matcap,P=!!z,Z=P&&z.isPMREMTexture===!0,H=!!g.aoMap,J=!!g.lightMap,it=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,yt=!!g.displacementMap,kt=!!g.emissiveMap,Rt=!!g.metalnessMap,Ft=!!g.roughnessMap,F=g.anisotropy>0,ue=g.clearcoat>0,qt=g.diffuseRoughness>0,de=g.dispersion>0,gt=g.retroreflectivity>0,fe=g.iridescence>0,Wt=g.sheen>0,Jt=g.transmission>0,Te=F&&!!g.anisotropyMap,R=ue&&!!g.clearcoatMap,E=ue&&!!g.clearcoatNormalMap,G=ue&&!!g.clearcoatRoughnessMap,ot=qt&&!!g.diffuseRoughnessMap,st=fe&&!!g.iridescenceMap,dt=fe&&!!g.iridescenceThicknessMap,xt=Wt&&!!g.sheenColorMap,K=Wt&&!!g.sheenRoughnessMap,nt=!!g.specularMap,pt=!!g.specularColorMap,zt=!!g.specularIntensityMap,N=Jt&&!!g.transmissionMap,Q=Jt&&!!g.thicknessMap,rt=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,Tt=!!g.alphaHash,Ct=!!g.extensions,ft=vn;if(g.toneMapped){if(Dt===null||Dt.isXRRenderTarget===!0)ft=t.toneMapping}let jt=Z?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:at,defines:g.defines,customVertexShaderID:Et,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Gt,batchingColor:Gt&&C._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&C.instanceColor!==null,instancingMorph:Kt&&C.morphTexture!==null,outputColorSpace:Dt===null?t.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pt,matcap:Yt,envMap:P,envMapMode:P&&z.mapping,envMapPMREM:Z,envMapMaxLod:Z?jt.length-1:null,envMapSize:Z?jt[0].width:null,aoMap:H,lightMap:J,bumpMap:it,normalMap:vt,displacementMap:yt,emissiveMap:kt,normalMapObjectSpace:vt&&g.normalMapType===ou,normalMapTangentSpace:vt&&g.normalMapType===dl,packedNormalMap:vt&&g.normalMapType===dl&&Cx(g.normalMap.format),metalnessMap:Rt,roughnessMap:Ft,anisotropy:F,anisotropyMap:Te,clearcoat:ue,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:qt,diffuseRoughnessMap:ot,dispersion:de,retroreflection:gt,iridescence:fe,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Wt,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:nt,specularColorMap:pt,specularIntensityMap:zt,transmission:Jt,transmissionMap:N,thicknessMap:Q,gradientMap:rt,opaque:g.transparent===!1&&g.blending===As&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:g.combine,mapUv:Pt&&m(g.map.channel),aoMapUv:H&&m(g.aoMap.channel),lightMapUv:J&&m(g.lightMap.channel),bumpMapUv:it&&m(g.bumpMap.channel),normalMapUv:vt&&m(g.normalMap.channel),displacementMapUv:yt&&m(g.displacementMap.channel),emissiveMapUv:kt&&m(g.emissiveMap.channel),metalnessMapUv:Rt&&m(g.metalnessMap.channel),roughnessMapUv:Ft&&m(g.roughnessMap.channel),anisotropyMapUv:Te&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(g.sheenRoughnessMap.channel),specularMapUv:nt&&m(g.specularMap.channel),specularColorMapUv:pt&&m(g.specularColorMap.channel),specularIntensityMapUv:zt&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:Q&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||F),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Pt||ht),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((St)=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:ft,decodeVideoTexture:Pt&&g.map.isVideoTexture===!0&&re.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:kt&&g.emissiveMap.isVideoTexture===!0&&re.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yn,flipSided:g.side===qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ct&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&g.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let S=[];if(g.shaderID)S.push(g.shaderID);else S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)S.push(A),S.push(g.defines[A]);if(g.isRawShaderMaterial===!1)p(S,g),f(S,g);return S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function f(g,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);g.push(a.mask)}function M(g){let S=d[g.type],A;if(S){let I=En[S];A=Su.clone(I.uniforms)}else A=g.uniforms;return A}function b(g,S){let A=h.get(S);if(A!==void 0)++A.usedTimes;else A=new Ax(t,S,g,s),c.push(A),h.set(S,A);return A}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function v(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:v,programs:c,dispose:w}}function Px(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Lx(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function qu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function $u(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function o(d,m,x,_,p,f){let M=t[e];if(M===void 0)M={id:d.id,object:d,geometry:m,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:f},t[e]=M;else M.id=d.id,M.object=d,M.geometry=m,M.material=x,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=p,M.group=f;return e++,M}function l(d,m,x,_,p,f,M){if(M.reversedDepth===!0)p=-p;let b=o(d,m,x,_,p,f);if(x.transmission>0)i.push(b);else if(x.transparent===!0)s.push(b);else n.push(b)}function c(d,m,x,_,p,f){let M=o(d,m,x,_,p,f);if(x.transmission>0)i.unshift(M);else if(x.transparent===!0)s.unshift(M);else n.unshift(M)}function h(d,m){if(n.length>1)n.sort(d||Lx);if(i.length>1)i.sort(m||qu);if(s.length>1)s.sort(m||qu)}function u(){for(let d=e,m=t.length;d<m;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dx(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new $u,t.set(i,[a]);else if(s>=r.length)a=new $u,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Nx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Lt};break;case"SpotLight":n={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":n={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function Ux(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Fx=0;function Ox(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Bx(t){let e=new Nx,n=Ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new le,a=new le;function o(c){let h=0,u=0,d=0,m=0,x=0,_=0,p=0,f=0,M=0,b=0,y=0,v=0,w=0,g=0,S=0,A=0;c.sort(Ox);for(let C=0,L=c.length;C<L;C++){let U=c[C],{color:D,intensity:k,distance:V}=U,z=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Si)z=U.shadow.map.texture;else z=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=D.r*k,u+=D.g*k,d+=D.b*k;else if(U.isSunLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=n.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=j,i.sunShadowMap[x]=z;let ct=q.getViewportCount();for(let lt=0;lt<ct;lt++)i.sunShadowMatrix[_+lt]=q.getMatrix(lt),i.sunShadowCascade[_+lt]=q._cascadeData[lt];_+=ct,x++}i.sun[m]=tt,m++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=n.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=U.shadow.matrix,v++}i.directional[p]=tt,p++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(D).multiplyScalar(k),tt.distance=V,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,i.spot[M]=tt;let q=U.shadow;if(U.map){if(i.spotLightMap[S]=U.map,S++,q.updateMatrices(U),U.castShadow)A++}if(i.spotLightMatrix[M]=q.matrix,U.castShadow){let j=n.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=z,g++}M++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(D).multiplyScalar(k),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=tt,b++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let q=U.shadow,j=n.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=U.shadow.matrix,w++}i.point[f]=tt,f++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(k),tt.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[y]=tt,y++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2;else i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==f||I.spotLength!==M||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==v||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==S)i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=b,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,I.sunLength=m,I.directionalLength=p,I.pointLength=f,I.spotLength=M,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=v,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=S,i.version=Fx++}function l(c,h){let u=0,d=0,m=0,x=0,_=0,p=0,f=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),u++}else if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),d++}else if(y.isSpotLight){let v=i.spot[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),x++}else if(y.isRectAreaLight){let v=i.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let v=i.point[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Yu(t){let e=new Bx(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kx(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Yu(t),e.set(s,[o]);else if(r>=a.length)o=new Yu(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Wx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Zu=new le,$s=new O,tc=new O;function Vx(t,e,n){let i=new xi,s=new ut,r=new ut,a=new ye,o=new Xs,l=new Ol,c={},h=n.maxTextureSize,u={[ts]:qe,[qe]:ts,[yn]:yn},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Se;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ue(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let f=this.type;this.render=function(w,g,S){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Fr)Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts;let A=t.getRenderTarget(),I=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),L=t.state;if(L.setBlending(_i),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=f!==this.type;if(U)g.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((k)=>k.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,k=w.length;D<k;D++){let V=w[D],z=V.shadow;if(z===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y}let q=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||U===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Qi){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:Si,type:Sn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new ei(s.x,s.y,Mn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=Mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je}else{if(V.isPointLight)z.map=new ba(s.x),z.map.depthTexture=new ta(s.x,Qn);else z.map=new sn(s.x,s.y),z.map.depthTexture=new ei(s.x,s.y,Qn);if(z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=Mi,this.type===Ts)z.map.depthTexture.compareFunction=q?gl:ml,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(V.isPointLight!==!0)z.updateMatrices(V,S);let ct=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let lt=0;lt<j;lt++){let et=z.getCamera(lt);if(V.isPointLight){let{camera:at,matrix:Et}=z,It=V.distance||at.far;if(It!==at.far)at.far=It,at.updateProjectionMatrix();$s.setFromMatrixPosition(V.matrixWorld),at.position.copy($s),tc.copy(at.position),tc.add(Gx[lt]),at.up.copy(Wx[lt]),at.lookAt(tc),at.updateMatrixWorld(),Et.makeTranslation(-$s.x,-$s.y,-$s.z),Zu.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Zu,at.coordinateSystem,at.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,lt),t.clear();else{if(lt===0)t.setRenderTarget(z.map),t.clear();let at=z.getViewport(lt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),L.viewport(a)}i=z.getFrustum(lt),y(g,S,et,V,ct,this.type)}if(z.isPointLightShadow!==!0&&this.type===Qi)M(z,S);z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,t.setRenderTarget(A,I,C)};function M(w,g){let S=e.update(_);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new sn(s.x,s.y,{format:Si,type:Sn});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(g,null,S,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(g,null,S,m,_,null)}function b(w,g,S,A){let I=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)I=C;else if(I=S.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=I.uuid,U=g.uuid,D=c[L];if(D===void 0)D={},c[L]=D;let k=D[U];if(k===void 0)k=I.clone(),D[U]=k,g.addEventListener("dispose",v);I=k}if(I.visible=g.visible,I.wireframe=g.wireframe,A===Qi)I.side=g.shadowSide!==null?g.shadowSide:g.side;else I.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=t.properties.get(I);L.light=S}return I}function y(w,g,S,A,I,C){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===Qi)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let V=D.groups;for(let z=0,tt=V.length;z<tt;z++){let q=V[z],j=k[q.materialIndex];if(j&&j.visible){let ct=b(w,j,A,C);w.onBeforeShadow(t,w,g,S,D,ct,q),t.renderBufferDirect(S,null,D,ct,w,q),w.onAfterShadow(t,w,g,S,D,ct,q)}}}else if(k.visible){let V=b(w,k,A,C);w.onBeforeShadow(t,w,g,S,D,V,null),t.renderBufferDirect(S,null,D,V,w,null),w.onAfterShadow(t,w,g,S,D,V,null)}}}let U=w.children;for(let D=0,k=U.length;D<k;D++)y(U[D],g,S,A,I,C)}function v(w){w.target.removeEventListener("dispose",v);for(let S in c){let A=c[S],I=w.target.uuid;if(I in A)A[I].dispose(),delete A[I]}}}function Xx(t,e){function n(){let N=!1,Q=new ye,rt=null,ht=new ye(0,0,0,0);return{setMask:function(Mt){if(rt!==Mt&&!N)t.colorMask(Mt,Mt,Mt,Mt),rt=Mt},setLocked:function(Mt){N=Mt},setClear:function(Mt,Tt,Ct,ft,jt){if(jt===!0)Mt*=ft,Tt*=ft,Ct*=ft;if(Q.set(Mt,Tt,Ct,ft),ht.equals(Q)===!1)t.clearColor(Mt,Tt,Ct,ft),ht.copy(Q)},reset:function(){N=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,Q=!1,rt=null,ht=null,Mt=null;return{setReversed:function(Tt){if(Q!==Tt){let Ct=e.get("EXT_clip_control");if(Tt)Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT);else Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);Q=Tt;let ft=Mt;Mt=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Tt){if(Tt)mt(t.DEPTH_TEST);else Kt(t.DEPTH_TEST)},setMask:function(Tt){if(rt!==Tt&&!N)t.depthMask(Tt),rt=Tt},setFunc:function(Tt){if(Q)Tt=gu[Tt];if(ht!==Tt){switch(Tt){case Gh:t.depthFunc(t.NEVER);break;case Wh:t.depthFunc(t.ALWAYS);break;case Vh:t.depthFunc(t.LESS);break;case vo:t.depthFunc(t.LEQUAL);break;case Xh:t.depthFunc(t.EQUAL);break;case qh:t.depthFunc(t.GEQUAL);break;case $h:t.depthFunc(t.GREATER);break;case Yh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ht=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){if(Mt!==Tt){if(Mt=Tt,Q)Tt=1-Tt;t.clearDepth(Tt)}},reset:function(){N=!1,rt=null,ht=null,Mt=null,Q=!1}}}function s(){let N=!1,Q=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,jt=null;return{setTest:function(Bt){if(!N)if(Bt)mt(t.STENCIL_TEST);else Kt(t.STENCIL_TEST)},setMask:function(Bt){if(Q!==Bt&&!N)t.stencilMask(Bt),Q=Bt},setFunc:function(Bt,St,te){if(rt!==Bt||ht!==St||Mt!==te)t.stencilFunc(Bt,St,te),rt=Bt,ht=St,Mt=te},setOp:function(Bt,St,te){if(Tt!==Bt||Ct!==St||ft!==te)t.stencilOp(Bt,St,te),Tt=Bt,Ct=St,ft=te},setLocked:function(Bt){N=Bt},setClear:function(Bt){if(jt!==Bt)t.clearStencil(Bt),jt=Bt},reset:function(){N=!1,Q=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,jt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,x=[],_=null,p=!1,f=null,M=null,b=null,y=null,v=null,w=null,g=null,S=new Lt(0,0,0),A=0,I=!1,C=null,L=null,U=null,D=null,k=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,q=t.getParameter(t.VERSION);if(q.indexOf("WebGL")!==-1)tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=tt>=1;else if(q.indexOf("OpenGL ES")!==-1)tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=tt>=2;let j=null,ct={},lt=t.getParameter(t.SCISSOR_BOX),et=t.getParameter(t.VIEWPORT),at=new ye().fromArray(lt),Et=new ye().fromArray(et);function It(N,Q,rt,ht){let Mt=new Uint8Array(4),Tt=t.createTexture();t.bindTexture(N,Tt),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ct=0;Ct<rt;Ct++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(Q,0,t.RGBA,1,1,ht,0,t.RGBA,t.UNSIGNED_BYTE,Mt);else t.texImage2D(Q+Ct,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Mt);return Tt}let Dt={};Dt[t.TEXTURE_2D]=It(t.TEXTURE_2D,t.TEXTURE_2D,1),Dt[t.TEXTURE_CUBE_MAP]=It(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[t.TEXTURE_2D_ARRAY]=It(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Dt[t.TEXTURE_3D]=It(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(t.DEPTH_TEST),a.setFunc(vo),vt(!1),yt(xo),mt(t.CULL_FACE),J(_i);function mt(N){if(h[N]!==!0)t.enable(N),h[N]=!0}function Kt(N){if(h[N]!==!1)t.disable(N),h[N]=!1}function Gt(N,Q){if(N===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===Q&&d[t.READ_FRAMEBUFFER]===Q)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Q),d[t.DRAW_FRAMEBUFFER]=Q,d[t.READ_FRAMEBUFFER]=Q,!0}if(d[N]===Q)return!1;return t.bindFramebuffer(N,Q),d[N]=Q,!0}function Pt(N){if(N===t.FRAMEBUFFER)N=t.DRAW_FRAMEBUFFER;return d[N]||null}function Yt(N,Q){let rt=x,ht=!1;if(N){if(rt=m.get(Q),rt===void 0)rt=[],m.set(Q,rt);let Mt=N.textures;if(rt.length!==Mt.length||rt[0]!==t.COLOR_ATTACHMENT0){for(let Tt=0,Ct=Mt.length;Tt<Ct;Tt++)rt[Tt]=t.COLOR_ATTACHMENT0+Tt;rt.length=Mt.length,ht=!0}}else if(rt[0]!==t.BACK)rt[0]=t.BACK,ht=!0;if(ht)t.drawBuffers(rt)}function P(N){if(_!==N)return t.useProgram(N),_=N,!0;return!1}let Z={[es]:t.FUNC_ADD,[Sh]:t.FUNC_SUBTRACT,[wh]:t.FUNC_REVERSE_SUBTRACT};Z[Eh]=t.MIN,Z[Th]=t.MAX;let H={[Ah]:t.ZERO,[Rh]:t.ONE,[Ch]:t.SRC_COLOR,[Ph]:t.SRC_ALPHA,[Oh]:t.SRC_ALPHA_SATURATE,[Uh]:t.DST_COLOR,[Dh]:t.DST_ALPHA,[Ih]:t.ONE_MINUS_SRC_COLOR,[Lh]:t.ONE_MINUS_SRC_ALPHA,[Fh]:t.ONE_MINUS_DST_COLOR,[Nh]:t.ONE_MINUS_DST_ALPHA,[Bh]:t.CONSTANT_COLOR,[kh]:t.ONE_MINUS_CONSTANT_COLOR,[zh]:t.CONSTANT_ALPHA,[Hh]:t.ONE_MINUS_CONSTANT_ALPHA};function J(N,Q,rt,ht,Mt,Tt,Ct,ft,jt,Bt){if(N===_i){if(p===!0)Kt(t.BLEND),p=!1;return}if(p===!1)mt(t.BLEND),p=!0;if(N!==Mh){if(N!==f||Bt!==I){if(M!==es||v!==es)t.blendEquation(t.FUNC_ADD),M=es,v=es;if(Bt)switch(N){case As:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bo:t.blendFunc(t.ONE,t.ONE);break;case _o:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case yo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case As:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case _o:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yo:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,g=null,S.set(0,0,0),A=0,f=N,I=Bt}return}if(Mt=Mt||Q,Tt=Tt||rt,Ct=Ct||ht,Q!==M||Mt!==v)t.blendEquationSeparate(Z[Q],Z[Mt]),M=Q,v=Mt;if(rt!==b||ht!==y||Tt!==w||Ct!==g)t.blendFuncSeparate(H[rt],H[ht],H[Tt],H[Ct]),b=rt,y=ht,w=Tt,g=Ct;if(ft.equals(S)===!1||jt!==A)t.blendColor(ft.r,ft.g,ft.b,jt),S.copy(ft),A=jt;f=N,I=!1}function it(N,Q){N.side===yn?Kt(t.CULL_FACE):mt(t.CULL_FACE);let rt=N.side===qe;if(Q)rt=!rt;vt(rt),N.blending===As&&N.transparent===!1?J(_i):J(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;if(o.setTest(ht),ht)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(t.SAMPLE_ALPHA_TO_COVERAGE):Kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){if(C!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);C=N}}function yt(N){if(N!==yh){if(mt(t.CULL_FACE),N!==L)if(N===xo)t.cullFace(t.BACK);else if(N===vh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Kt(t.CULL_FACE);L=N}function kt(N){if(N!==U){if(z)t.lineWidth(N);U=N}}function Rt(N,Q,rt){if(N){if(mt(t.POLYGON_OFFSET_FILL),D!==Q||k!==rt){if(D=Q,k=rt,a.getReversed())Q=-Q,rt=-rt;t.polygonOffset(Q,rt)}}else Kt(t.POLYGON_OFFSET_FILL)}function Ft(N){if(N)mt(t.SCISSOR_TEST);else Kt(t.SCISSOR_TEST)}function F(N){if(N===void 0)N=t.TEXTURE0+V-1;if(j!==N)t.activeTexture(N),j=N}function ue(N,Q,rt){if(rt===void 0)if(j===null)rt=t.TEXTURE0+V-1;else rt=j;let ht=ct[rt];if(ht===void 0)ht={type:void 0,texture:void 0},ct[rt]=ht;if(ht.type!==N||ht.texture!==Q){if(j!==rt)t.activeTexture(rt),j=rt;t.bindTexture(N,Q||Dt[N]),ht.type=N,ht.texture=Q}}function qt(){let N=ct[j];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function de(){try{t.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function fe(){try{t.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Wt(){try{t.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Jt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function R(){try{t.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function E(){try{t.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function G(){try{t.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ot(){try{t.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function st(N){if(u[N]!==void 0)return u[N];else return t.getParameter(N)}function dt(N,Q){if(u[N]!==Q)t.pixelStorei(N,Q),u[N]=Q}function xt(N){if(at.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),at.copy(N)}function K(N){if(Et.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),Et.copy(N)}function nt(N,Q){let rt=c.get(Q);if(rt===void 0)rt=new WeakMap,c.set(Q,rt);let ht=rt.get(N);if(ht===void 0)ht=t.getUniformBlockIndex(Q,N.name),t.uniformBlockBinding(Q,ht,ht),rt.set(N,ht)}function pt(N,Q,rt){let Mt=c.get(Q).get(N);if(l[Mt]!==rt)t.bindBufferBase(t.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt}function zt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ct={},d={},l={},m=new WeakMap,x=[],_=null,p=!1,f=null,M=null,b=null,y=null,v=null,w=null,g=null,S=new Lt(0,0,0),A=0,I=!1,C=null,L=null,U=null,D=null,k=null,at.set(0,0,t.canvas.width,t.canvas.height),Et.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Kt,bindFramebuffer:Gt,getBoundFramebuffer:Pt,drawBuffers:Yt,useProgram:P,setBlending:J,setMaterial:it,setFlipSided:vt,setCullFace:yt,setLineWidth:kt,setPolygonOffset:Rt,setScissorTest:Ft,activeTexture:F,bindTexture:ue,unbindTexture:qt,compressedTexImage2D:de,compressedTexImage3D:gt,texImage2D:G,texImage3D:ot,pixelStorei:dt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:E,texSubImage2D:fe,texSubImage3D:Wt,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Te,scissor:xt,viewport:K,reset:zt}}function qx(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,d,m=new WeakMap,x=new Set,_=new FinalizationRegistry((R)=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function f(R,E){return p?new OffscreenCanvas(R,E):Ms("canvas")}function M(R,E,G){let ot=1,st=Te(R);if(st.width>G||st.height>G)ot=G/Math.max(st.width,st.height);if(ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);if(d===void 0)d=f(dt,xt);let K=E?f(dt,xt):d;return K.width=dt,K.height=xt,K.getContext("2d").drawImage(R,0,0,dt,xt),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+xt+")."),K}else{if("data"in R)Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return R}return R}function b(R){if(R.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function y(R){t.generateMipmap(R)}function v(R){if(R.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function w(R,E,G,ot,st,dt=!1){if(R!==null){if(t[R]!==void 0)return t[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;if(ot){if(xt=e.get("EXT_texture_norm16"),!xt)Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=E;if(E===t.RED){if(G===t.FLOAT)K=t.R32F;if(G===t.HALF_FLOAT)K=t.R16F;if(G===t.UNSIGNED_BYTE)K=t.R8;if(G===t.UNSIGNED_SHORT&&xt)K=xt.R16_EXT;if(G===t.SHORT&&xt)K=xt.R16_SNORM_EXT}if(E===t.RED_INTEGER){if(G===t.UNSIGNED_BYTE)K=t.R8UI;if(G===t.UNSIGNED_SHORT)K=t.R16UI;if(G===t.UNSIGNED_INT)K=t.R32UI;if(G===t.BYTE)K=t.R8I;if(G===t.SHORT)K=t.R16I;if(G===t.INT)K=t.R32I}if(E===t.RG){if(G===t.FLOAT)K=t.RG32F;if(G===t.HALF_FLOAT)K=t.RG16F;if(G===t.UNSIGNED_BYTE)K=t.RG8;if(G===t.UNSIGNED_SHORT&&xt)K=xt.RG16_EXT;if(G===t.SHORT&&xt)K=xt.RG16_SNORM_EXT}if(E===t.RG_INTEGER){if(G===t.UNSIGNED_BYTE)K=t.RG8UI;if(G===t.UNSIGNED_SHORT)K=t.RG16UI;if(G===t.UNSIGNED_INT)K=t.RG32UI;if(G===t.BYTE)K=t.RG8I;if(G===t.SHORT)K=t.RG16I;if(G===t.INT)K=t.RG32I}if(E===t.RGB_INTEGER){if(G===t.UNSIGNED_BYTE)K=t.RGB8UI;if(G===t.UNSIGNED_SHORT)K=t.RGB16UI;if(G===t.UNSIGNED_INT)K=t.RGB32UI;if(G===t.BYTE)K=t.RGB8I;if(G===t.SHORT)K=t.RGB16I;if(G===t.INT)K=t.RGB32I}if(E===t.RGBA_INTEGER){if(G===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(G===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(G===t.UNSIGNED_INT)K=t.RGBA32UI;if(G===t.BYTE)K=t.RGBA8I;if(G===t.SHORT)K=t.RGBA16I;if(G===t.INT)K=t.RGBA32I}if(E===t.RGB){if(G===t.UNSIGNED_SHORT&&xt)K=xt.RGB16_EXT;if(G===t.SHORT&&xt)K=xt.RGB16_SNORM_EXT;if(G===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5;if(G===t.UNSIGNED_INT_10F_11F_11F_REV)K=t.R11F_G11F_B10F}if(E===t.RGBA){let nt=dt?pl:re.getTransfer(st);if(G===t.FLOAT)K=t.RGBA32F;if(G===t.HALF_FLOAT)K=t.RGBA16F;if(G===t.UNSIGNED_BYTE)K=nt===xe?t.SRGB8_ALPHA8:t.RGBA8;if(G===t.UNSIGNED_SHORT&&xt)K=xt.RGBA16_EXT;if(G===t.SHORT&&xt)K=xt.RGBA16_SNORM_EXT;if(G===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(G===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)e.get("EXT_color_buffer_float");return K}function g(R,E){let G;if(R){if(E===null||E===Qn||E===vi)G=t.DEPTH24_STENCIL8;else if(E===Mn)G=t.DEPTH32F_STENCIL8;else if(E===Ls)G=t.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===Qn||E===vi)G=t.DEPTH_COMPONENT24;else if(E===Mn)G=t.DEPTH_COMPONENT32F;else if(E===Ls)G=t.DEPTH_COMPONENT16;return G}function S(R,E){if(b(R)===!0||R.isFramebufferTexture&&R.minFilter!==je&&R.minFilter!==nn)return Math.log2(Math.max(E.width,E.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return E.mipmaps.length;else return 1}function A(R){let E=new WeakRef(R);i.get(R).__ref=E,x.add(E),_.register(R,E,E)}function I(R){let E=i.get(R).__ref;if(E===void 0)return;x.delete(E),_.unregister(E)}function C(R){U(R.target)}function L(R){D(R.target)}function U(R){if(R.removeEventListener("dispose",C),I(R),V(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)u.delete(R)}function D(R){R.removeEventListener("dispose",L),I(R),tt(R)}function k(){for(let R of x){let E=R.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)D(E);else U(E)}x.clear(),u.clear()}function V(R){let E=i.get(R);if(E.__webglInit===void 0)return;let G=R.source,ot=m.get(G);if(ot){let st=ot[E.__cacheKey];if(st.usedTimes--,st.usedTimes===0)z(R);if(Object.keys(ot).length===0)m.delete(G)}i.remove(R)}function z(R){let E=i.get(R);t.deleteTexture(E.__webglTexture);let G=R.source,ot=m.get(G);delete ot[E.__cacheKey],a.memory.textures--}function tt(R){let E=i.get(R);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R)U(G);if(R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let dt=0;dt<E.__webglFramebuffer[st].length;dt++)t.deleteFramebuffer(E.__webglFramebuffer[st][dt]);else t.deleteFramebuffer(E.__webglFramebuffer[st]);if(E.__webglDepthbuffer)t.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)t.deleteFramebuffer(E.__webglFramebuffer[st]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)t.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)t.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let st=0;st<E.__webglColorRenderbuffer.length;st++)if(E.__webglColorRenderbuffer[st])t.deleteRenderbuffer(E.__webglColorRenderbuffer[st])}if(E.__webglDepthRenderbuffer)t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=R.textures;for(let st=0,dt=ot.length;st<dt;st++){let xt=i.get(ot[st]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),a.memory.textures--;i.remove(ot[st])}i.remove(R)}let q=0;function j(){q=0}function ct(){return q}function lt(R){q=R}function et(){let R=q;if(R>=s.maxTextures)Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,R}function at(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Et(R,E){let G=i.get(R);if(R.isVideoTexture)Wt(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ot=R.image;if(ot===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,R,E);return}}else if(R.isExternalTexture)G.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+E)}function It(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,E);return}else if(R.isExternalTexture)G.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+E)}function Dt(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,E);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+E)}function mt(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){it(G,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+E)}let Kt={[Ps]:t.REPEAT,[Or]:t.CLAMP_TO_EDGE,[jh]:t.MIRRORED_REPEAT},Gt={[je]:t.NEAREST,[Br]:t.NEAREST_MIPMAP_NEAREST,[Ro]:t.NEAREST_MIPMAP_LINEAR,[nn]:t.LINEAR,[Qh]:t.LINEAR_MIPMAP_NEAREST,[ns]:t.LINEAR_MIPMAP_LINEAR},Pt={[lu]:t.NEVER,[xl]:t.ALWAYS,[cu]:t.LESS,[ml]:t.LEQUAL,[hu]:t.EQUAL,[gl]:t.GEQUAL,[uu]:t.GREATER,[du]:t.NOTEQUAL};function Yt(R,E){let{magFilter:G,minFilter:ot}=E;if(E.type===Mn&&E.format!==Mi&&E.format!==On&&e.has("OES_texture_float_linear")===!1){if(G!==je||ot!==je&&ot!==Br)bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");G=je,ot=ot!==je&&ot!==nn&&E.mipmaps.length>0?Br:je}if(t.texParameteri(R,t.TEXTURE_WRAP_S,Kt[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Kt[E.wrapT]),R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texParameteri(R,t.TEXTURE_WRAP_R,Kt[E.wrapR]);if(t.texParameteri(R,t.TEXTURE_MAG_FILTER,Gt[G]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Gt[ot]),E.compareFunction)t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===je)return;if(E.minFilter!==Ro&&E.minFilter!==ns)return;if(E.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let st=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function P(R,E){let G=!1;if(R.__webglInit===void 0)R.__webglInit=!0,E.addEventListener("dispose",C),A(E);let ot=E.source,st=m.get(ot);if(st===void 0)st={},m.set(ot,st);let dt=at(E);if(dt!==R.__cacheKey){if(st[dt]===void 0)st[dt]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0;st[dt].usedTimes++;let xt=st[R.__cacheKey];if(xt!==void 0){if(st[R.__cacheKey].usedTimes--,xt.usedTimes===0)z(E)}R.__cacheKey=dt,R.__webglTexture=st[dt].texture}return G}function Z(R,E,G){return Math.floor(Math.floor(R/G)/E)}function H(R,E,G,ot){let dt=R.updateRanges;if(dt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,G,ot,E.data);else{dt.sort((zt,N)=>zt.start-N.start);let xt=0;for(let zt=1;zt<dt.length;zt++){let N=dt[xt],Q=dt[zt],rt=N.start+N.count,ht=Z(Q.start,E.width,4),Mt=Z(N.start,E.width,4);if(Q.start<=rt+1&&ht===Mt&&Z(Q.start+Q.count-1,E.width,4)===ht)N.count=Math.max(N.count,Q.start+Q.count-N.start);else++xt,dt[xt]=Q}dt.length=xt+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),pt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let zt=0,N=dt.length;zt<N;zt++){let Q=dt[zt],rt=Math.floor(Q.start/4),ht=Math.ceil(Q.count/4),Mt=rt%E.width,Tt=Math.floor(rt/E.width),Ct=ht,ft=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Tt),n.texSubImage2D(t.TEXTURE_2D,0,Mt,Tt,Ct,1,G,ot,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt)}}function J(R,E,G){let ot=t.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(E.isData3DTexture)ot=t.TEXTURE_3D;let st=P(R,E),dt=E.source;n.bindTexture(ot,R.__webglTexture,t.TEXTURE0+G);let xt=i.get(dt);if(dt.version!==xt.__version||st===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=re.getPrimaries(re.workingColorSpace),jt=E.colorSpace===wi?null:re.getPrimaries(E.colorSpace),Bt=E.colorSpace===wi||ft===jt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=M(E.image,!1,s.maxTextureSize);nt=Jt(E,nt);let pt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type),N=w(E.internalFormat,pt,zt,E.normalized,E.colorSpace,E.isVideoTexture);Yt(ot,E);let Q,rt=E.mipmaps,ht=E.isVideoTexture!==!0,Mt=xt.__version===void 0||st===!0,Tt=dt.dataReady,Ct=S(E,nt);if(E.isDepthTexture){if(N=g(E.format===On,E.type),Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,1,N,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,zt,null)}else if(E.isDataTexture)if(rt.length>0){if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,rt[0].width,rt[0].height);for(let ft=0,jt=rt.length;ft<jt;ft++)if(Q=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,Q.width,Q.height,pt,zt,Q.data)}else n.texImage2D(t.TEXTURE_2D,ft,N,Q.width,Q.height,0,pt,zt,Q.data);E.generateMipmaps=!1}else if(ht){if(Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,nt.width,nt.height);if(Tt)H(E,nt,pt,zt)}else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,zt,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(ht&&Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,N,rt[0].width,rt[0].height,nt.depth);for(let ft=0,jt=rt.length;ft<jt;ft++)if(Q=rt[ft],E.format!==Fn)if(pt!==null)if(ht){if(Tt)if(E.layerUpdates.size>0){let Bt=jl(Q.width,Q.height,E.format,E.type);for(let St of E.layerUpdates){let te=Q.data.subarray(St*Bt/Q.data.BYTES_PER_ELEMENT,(St+1)*Bt/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,St,Q.width,Q.height,1,pt,te)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,pt,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ft,N,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,pt,zt,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ft,N,Q.width,Q.height,nt.depth,0,pt,zt,Q.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,rt[0].width,rt[0].height);for(let ft=0,jt=rt.length;ft<jt;ft++)if(Q=rt[ft],E.format!==Fn)if(pt!==null)if(ht){if(Tt)n.compressedTexSubImage2D(t.TEXTURE_2D,ft,0,0,Q.width,Q.height,pt,Q.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ft,N,Q.width,Q.height,0,Q.data);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,Q.width,Q.height,pt,zt,Q.data)}else n.texImage2D(t.TEXTURE_2D,ft,N,Q.width,Q.height,0,pt,zt,Q.data)}else if(E.isDataArrayTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,N,nt.width,nt.height,nt.depth);if(Tt)if(E.layerUpdates.size>0){let ft=jl(nt.width,nt.height,E.format,E.type);for(let jt of E.layerUpdates){let Bt=nt.data.subarray(jt*ft/nt.data.BYTES_PER_ELEMENT,(jt+1)*ft/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,jt,nt.width,nt.height,1,pt,zt,Bt)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(E.isData3DTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_3D,Ct,N,nt.width,nt.height,nt.depth);if(Tt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(E.isFramebufferTexture){if(Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,Ct,N,nt.width,nt.height);else{let ft=nt.width,jt=nt.height;for(let Bt=0;Bt<Ct;Bt++)n.texImage2D(t.TEXTURE_2D,Bt,N,ft,jt,0,pt,zt,null),ft>>=1,jt>>=1}}else if(E.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ft=t.canvas;if(ft.getAttribute("content")!=="drawable")ft.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==ft){ft.appendChild(nt),u.add(E),ft.onpaint=(te)=>{let we=te.changedElements;for(let Qe of u)if(we.includes(Qe.image))Qe.needsUpdate=!0},ft.requestPaint();return}let jt;try{jt=ft.getElementImageDefaultSize(nt)}catch(te){if(te.name!=="InvalidStateError")throw te;ft.requestPaint();return}let Bt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Bt===0||St===0)return;if(Mt||R.__width!==Bt||R.__height!==St)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Bt,St,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=St;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Bt,height:St}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Mt){let ft=Te(rt[0]);n.texStorage2D(t.TEXTURE_2D,Ct,N,ft.width,ft.height)}for(let ft=0,jt=rt.length;ft<jt;ft++)if(Q=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,pt,zt,Q)}else n.texImage2D(t.TEXTURE_2D,ft,N,pt,zt,Q);E.generateMipmaps=!1}else if(ht){if(Mt){let ft=Te(nt);n.texStorage2D(t.TEXTURE_2D,Ct,N,ft.width,ft.height)}if(Tt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,pt,zt,nt)}else n.texImage2D(t.TEXTURE_2D,0,N,pt,zt,nt);if(b(E)&&E.mipmapsAutoUpdate===!0)y(ot);if(xt.__version=dt.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function it(R,E,G){if(E.image.length!==6)return;let ot=P(R,E),st=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+G);let dt=i.get(st);if(st.version!==dt.__version||ot===!0){n.activeTexture(t.TEXTURE0+G);let xt=re.getPrimaries(re.workingColorSpace),K=E.colorSpace===wi?null:re.getPrimaries(E.colorSpace),nt=E.colorSpace===wi||xt===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,zt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let St=0;St<6;St++){if(!pt&&!zt)N[St]=M(E.image[St],!0,s.maxCubemapSize);else N[St]=zt?E.image[St].image:E.image[St];N[St]=Jt(E,N[St])}let Q=N[0],rt=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),Mt=w(E.internalFormat,rt,ht,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,Ct=dt.__version===void 0||ot===!0,ft=st.dataReady,jt=S(E,Q);Yt(t.TEXTURE_CUBE_MAP,E);let Bt;if(E.isDepthTexture){if(Mt=g(E.format===On,E.type),Ct)if(Tt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Mt,Q.width,Q.height);else for(let St=0;St<6;St++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,Q.width,Q.height,0,rt,ht,null)}else if(pt){if(Tt&&Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,jt,Mt,Q.width,Q.height);for(let St=0;St<6;St++){Bt=N[St].mipmaps;for(let te=0;te<Bt.length;te++){let we=Bt[te];if(E.format!==Fn)if(rt!==null)if(Tt){if(ft)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,we.width,we.height,rt,we.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,Mt,we.width,we.height,0,we.data);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,we.width,we.height,rt,ht,we.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,Mt,we.width,we.height,0,rt,ht,we.data)}}}else{if(Bt=E.mipmaps,Tt&&Ct){if(Bt.length>0)jt++;let St=Te(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,jt,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(zt){if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,rt,ht,N[St].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,N[St].width,N[St].height,0,rt,ht,N[St].data);for(let te=0;te<Bt.length;te++){let Qe=Bt[te].image[St].image;if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,Qe.width,Qe.height,rt,ht,Qe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,Mt,Qe.width,Qe.height,0,rt,ht,Qe.data)}}else{if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ht,N[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,rt,ht,N[St]);for(let te=0;te<Bt.length;te++){let we=Bt[te];if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,rt,ht,we.image[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,Mt,rt,ht,we.image[St])}}}if(b(E)&&E.mipmapsAutoUpdate===!0)y(t.TEXTURE_CUBE_MAP);if(dt.__version=st.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function vt(R,E,G,ot,st,dt){let xt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),nt=w(G.internalFormat,xt,K,G.normalized,G.colorSpace),pt=i.get(E),zt=i.get(G);if(zt.__renderTarget=E,!pt.__hasExternalTextures){let N=Math.max(1,E.width>>dt),Q=Math.max(1,E.height>>dt);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,dt,nt,N,Q,E.depth,0,xt,K,null);else n.texImage2D(st,dt,nt,N,Q,0,xt,K,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,R),fe(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,st,zt.__webglTexture,0,gt(E));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,st,zt.__webglTexture,dt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function yt(R,E,G){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){let ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,dt=g(E.stencilBuffer,st),xt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(fe(E))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(E),dt,E.width,E.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(E),dt,E.width,E.height);else t.renderbufferStorage(t.RENDERBUFFER,dt,E.width,E.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,R)}else{let ot=E.textures;for(let st=0;st<ot.length;st++){let dt=ot[st],xt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),nt=w(dt.internalFormat,xt,K,dt.normalized,dt.colorSpace);if(fe(E))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(E),nt,E.width,E.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(E),nt,E.width,E.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function kt(R,E,G){let ot=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(E.depthTexture);st.__renderTarget=E;let dt=ot?E.depthTexture.image[0]:E.depthTexture.image;if(!st.__webglTexture||dt.width!==E.width||dt.height!==E.height)dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0;if(ot)mt(E.depthTexture,0);else Et(E.depthTexture,0);let xt=st.__webglTexture,K=gt(E),nt=ot?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,pt=E.depthTexture.format===On?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Mi)if(fe(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else if(E.depthTexture.format===On)if(fe(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let E=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(ot){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)kt(E.__webglFramebuffer[ot],R,ot);else if(R.texture.mipmaps.length>0)kt(E.__webglFramebuffer[0],R,0);else kt(E.__webglFramebuffer,R,0);else if(G){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=t.createRenderbuffer(),yt(E.__webglDepthbuffer[ot],R,!1);else{let st=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),yt(E.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ft(R,E,G){let ot=i.get(R);if(E!==void 0)vt(ot.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(G!==void 0)Rt(R)}function F(R){let E=R.texture,G=i.get(R),ot=i.get(E);R.addEventListener("dispose",L),A(R);let st=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(!xt){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=E.version,a.memory.textures++}if(dt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let nt=0;nt<E.mipmaps.length;nt++)G.__webglFramebuffer[K][nt]=t.createFramebuffer()}else G.__webglFramebuffer[K]=t.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[K]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(xt)for(let K=0,nt=st.length;K<nt;K++){let pt=i.get(st[K]);if(pt.__webglTexture===void 0)pt.__webglTexture=t.createTexture(),a.memory.textures++}if(R.samples>0&&fe(R)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<st.length;K++){let nt=st[K];G.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pt=r.convert(nt.format,nt.colorSpace),zt=r.convert(nt.type),N=w(nt.internalFormat,pt,zt,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),Q=gt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,N,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,G.__webglColorRenderbuffer[K])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer)G.__webglDepthRenderbuffer=t.createRenderbuffer(),yt(G.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(dt){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(t.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)vt(G.__webglFramebuffer[K][nt],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,nt);else vt(G.__webglFramebuffer[K],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(b(E))y(t.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let K=0,nt=st.length;K<nt;K++){let pt=st[K],zt=i.get(pt),N=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(N,zt.__webglTexture),Yt(N,pt),vt(G.__webglFramebuffer,R,pt,t.COLOR_ATTACHMENT0+K,N,0),b(pt))y(N)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)K=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(K,ot.__webglTexture),Yt(K,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)vt(G.__webglFramebuffer[nt],R,E,t.COLOR_ATTACHMENT0,K,nt);else vt(G.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,K,0);if(b(E))y(K);else if(E.mipmaps.length>0)t.texParameteri(K,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Rt(R)}function ue(R){let E=R.textures;for(let G=0,ot=E.length;G<ot;G++){let st=E[G];if(b(st)&&st.mipmapsAutoUpdate===!0){let dt=v(R),xt=i.get(st).__webglTexture;n.bindTexture(dt,xt),y(dt),n.unbindTexture()}}}let qt=[];function de(R){if(R.samples>0){if(fe(R)===!1){let{textures:E,width:G,height:ot}=R,st=t.COLOR_BUFFER_BIT,dt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(R),K=E.length>1;if(K)for(let pt=0;pt<E.length;pt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(R.resolveDepthBuffer){if(R.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let zt=i.get(E[pt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,zt,0)}if(t.blitFramebuffer(0,0,G,ot,0,0,G,ot,st,t.NEAREST),l===!0){if(qt.length=0,qt.push(t.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)qt.push(dt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,qt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<E.length;pt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let zt=i.get(E[pt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,zt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(R){let E=a.render.frame;if(h.get(R)!==E)h.set(R,E),R.update()}function Jt(R,E){let{colorSpace:G,format:ot,type:st}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return E;if(G!==fl&&G!==wi)if(re.getTransfer(G)===xe){if(ot!==Fn||st!==dn)Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Vt("WebGLTextures: Unsupported texture color space:",G);return E}function Te(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=et,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=lt,this.setTexture2D=Et,this.setTexture2DArray=It,this.setTexture3D=Dt,this.setTextureCube=mt,this.rebindTextures=Ft,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=fe,this.dispose=k}function $x(t,e){function n(i,s=wi){let r,a=re.getTransfer(s);if(i===dn)return t.UNSIGNED_BYTE;if(i===Io)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return t.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return t.BYTE;if(i===eu)return t.SHORT;if(i===Ls)return t.UNSIGNED_SHORT;if(i===Co)return t.INT;if(i===Qn)return t.UNSIGNED_INT;if(i===Mn)return t.FLOAT;if(i===Sn)return t.HALF_FLOAT;if(i===su)return t.ALPHA;if(i===ru)return t.RGB;if(i===Fn)return t.RGBA;if(i===Mi)return t.DEPTH_COMPONENT;if(i===On)return t.DEPTH_STENCIL;if(i===au)return t.RED;if(i===Lo)return t.RED_INTEGER;if(i===Si)return t.RG;if(i===Do)return t.RG_INTEGER;if(i===No)return t.RGBA_INTEGER;if(i===kr||i===zr||i===Hr||i===Gr)if(a===xe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===Fo||i===Oo||i===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===zo||i===Ho||i===Go||i===Wo||i===Wr||i===Vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ko||i===zo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Go)return r.COMPRESSED_R11_EAC;if(i===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===al||i===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===Vr||i===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===vi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`;class dd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Ti(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fd extends Bn{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",_=new dd,p={},f=e.getContextAttributes(),M=null,b=null,y=[],v=[],w=new ut,g=null,S=null,A=new Ve;A.viewport=new ye;let I=new Ve;I.viewport=new ye;let C=[A,I],L=new Zl,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=y[et];if(at===void 0)at=new Us,y[et]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=y[et];if(at===void 0)at=new Us,y[et]=at;return at.getGripSpace()},this.getHand=function(et){let at=y[et];if(at===void 0)at=new Us,y[et]=at;return at.getHandSpace()};function k(et){let at=v.indexOf(et.inputSource);if(at===-1)return;let Et=y[at];if(Et!==void 0)Et.update(et.inputSource,et.frame,l||r),Et.dispatchEvent({type:et.type,data:et.inputSource})}function V(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",z);for(let et=0;et<y.length;et++){let at=v[et];if(at===null)continue;v[et]=null,y[et].disconnect(at)}U=null,D=null,_.reset();for(let et in p)delete p[et];if(t.setRenderTarget(M),d=null,u=null,h=null,i=null,b=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(w.width,w.height,!1),S!==null){let et=S.camera;et.fov=S.fov,et.zoom=S.zoom,et.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){if(s=et,n.isPresenting===!0)Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){if(a=et,n.isPresenting===!0)Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",V),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await e.makeXRCompatible();if(g=t.getPixelRatio(),t.getSize(w),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new sn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et=null,It=null,Dt=null;if(f.depth)Dt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=f.stencil?On:Mi,It=f.stencil?vi:Qn;let mt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new sn(u.textureWidth,u.textureHeight,{format:Fn,type:dn,depthTexture:new ei(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(et){for(let at=0;at<et.removed.length;at++){let Et=et.removed[at],It=v.indexOf(Et);if(It>=0)v[It]=null,y[It].disconnect(Et)}for(let at=0;at<et.added.length;at++){let Et=et.added[at],It=v.indexOf(Et);if(It===-1){for(let mt=0;mt<y.length;mt++)if(mt>=v.length){v.push(Et),It=mt;break}else if(v[mt]===null){v[mt]=Et,It=mt;break}if(It===-1)break}let Dt=y[It];if(Dt)Dt.connect(Et)}}function tt(et,at){if(at===null)et.matrixWorld.copy(et.matrix);else et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix);et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let{near:at,far:Et}=et;if(_.texture!==null){if(_.depthNear>0)at=_.depthNear;if(_.depthFar>0)Et=_.depthFar}if(L.near=I.near=A.near=at,L.far=I.far=A.far=Et,U!==L.near||D!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,D=L.far;L.layers.mask=et.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let It=et.parent,Dt=L.cameras;tt(L,It);for(let mt=0;mt<Dt.length;mt++)tt(Dt[mt],It);if(L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&et.isPerspectiveCamera)S={camera:et,fov:et.fov,zoom:et.zoom};q(et,L,It)};function q(et,at,Et){if(Et===null)et.matrix.copy(at.matrixWorld);else et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld);if(et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera)et.fov=Nr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(et){if(o=et,u!==null)u.fixedFoveation=et;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=et},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(et){return p[et]};let j=null;function ct(et,at){if(c=at.getViewerPose(l||r),m=at,c!==null){let Et=c.views;if(d!==null)t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b);let It=!1;if(Et.length!==L.cameras.length)L.cameras.length=0,It=!0;for(let Gt=0;Gt<Et.length;Gt++){let Pt=Et[Gt],Yt=null;if(d!==null)Yt=d.getViewport(Pt);else{let Z=h.getViewSubImage(u,Pt);if(Yt=Z.viewport,Gt===0)t.setRenderTargetTextures(b,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(b)}let P=C[Gt];if(P===void 0)P=new Ve,P.layers.enable(Gt),P.viewport=new ye,C[Gt]=P;if(P.matrix.fromArray(Pt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Pt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Gt===0)L.matrix.copy(P.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(It===!0)L.cameras.push(P)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Gt=h.getDepthInformation(Et[0]);if(Gt&&Gt.isValid&&Gt.texture)_.init(Gt,i.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<Et.length;Gt++){let Pt=Et[Gt].camera;if(Pt){let Yt=p[Pt];if(!Yt)Yt=new ea,p[Pt]=Yt;let P=h.getCameraImage(Pt);Yt.sourceTexture=P}}}}for(let Et=0;Et<y.length;Et++){let It=v[Et],Dt=y[Et];if(It!==null&&Dt!==void 0)Dt.update(It,at,l||r)}if(j)j(et,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});m=null}let lt=new Ju;lt.setAnimationLoop(ct),this.setAnimationLoop=function(et){j=et},this.dispose=function(){}}}var Jx=new le,pd=new Zt;pd.set(-1,0,0,0,1,0,0,0,1);function Kx(t,e){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Ul(t)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,M,b,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial){if(r(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(p,f),u(p,f);else if(f.isMeshPhongMaterial){if(r(p,f),h(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(p,f),d(p,f),f.isMeshPhysicalMaterial)m(p,f,y)}else if(f.isMeshMatcapMaterial)r(p,f),x(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),_(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,M,b);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===qe)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===qe)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let M=e.get(f),{envMap:b,envMapRotation:y}=M;if(b){if(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(pd);p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,b){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=b*.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function d(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function m(p,f,M){if(p.ior.value=f.ior,f.diffuseRoughness>0){if(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.retroreflectivity>0)p.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,f){if(f.matcap)p.matcap.value=f.matcap}function _(p,f){let M=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jx(t,e,n,i){let s={},r={};function a(M,b){let y=b.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,b){let y=s[M.id];if(y===void 0)x(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p);let v=b.program;i.updateUBOMapping(M,v);let w=e.render.frame;if(r[M.id]!==w)c(M),r[M.id]=w}function l(M){let b=t.createBuffer(),{__size:y,usage:v}=M;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,y,v),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],{uniforms:y,__cache:v}=M;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let w=0,g=y.length;w<g;w++){let S=y[w];if(Array.isArray(S))for(let A=0,I=S.length;A<I;A++)h(S[A],w,A,v);else h(S,w,0,v)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(M,b,y,v){if(d(M,b,y,v)===!0){let{__offset:w,value:g}=M;if(Array.isArray(g)){let S=0;for(let A=0;A<g.length;A++){let I=g[A],C=_(I,!0);u(I,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,M.__data)}}function u(M,b,y){if(typeof M==="number"||typeof M==="boolean")b[y]=M;else if(M.isMatrix3)b[y]=M.elements[0],b[y+1]=M.elements[1],b[y+2]=M.elements[2],b[y+3]=0,b[y+4]=M.elements[3],b[y+5]=M.elements[4],b[y+6]=M.elements[5],b[y+7]=0,b[y+8]=M.elements[6],b[y+9]=M.elements[7],b[y+10]=M.elements[8],b[y+11]=0;else if(ArrayBuffer.isView(M))b.set(M.subarray(0,b.length-y),y);else M.toArray(b,y)}function d(M,b,y,v){let w=M.value,g=b+"_"+y;if(Array.isArray(w)){if(v[g]===void 0)v[g]=[];let S=v[g],A=!1;for(let I=0;I<w.length;I++)if(m(w[I],S,I)===!0)A=!0;return A}return m(w,v,g)}function m(M,b,y){if(b[y]===void 0){if(typeof M==="number"||typeof M==="boolean")b[y]=M;else if(ArrayBuffer.isView(M))b[y]=M.slice();else b[y]=M.clone();return!0}else{let v=b[y];if(typeof M==="number"||typeof M==="boolean"){if(v!==M)return b[y]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function x(M){let b=M.uniforms,y=0,v=16;for(let g=0,S=b.length;g<S;g++){let A=Array.isArray(b[g])?b[g]:[b[g]];for(let I=0,C=A.length;I<C;I++){let L=A[I],U=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[g])||Array.isArray(L.value),k=y;for(let z=0,tt=U.length;z<tt;z++){let q=U[z],j=_(q,D),ct=y%v,lt=ct%j.boundary,et=ct+lt;if(y+=lt,et!==0&&v-et<j.storage)y+=v-et;if(z===0)k=y;y+=j.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let w=y%v;if(w>0)y+=v-w;return M.__size=y,M.__cache={},this}function _(M,b){let y={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")y.boundary=4,y.storage=4;else if(M.isVector2)y.boundary=8,y.storage=8;else if(M.isVector3||M.isColor)y.boundary=16,y.storage=12;else if(M.isVector4)y.boundary=16,y.storage=16;else if(M.isMatrix3)y.boundary=16,y.storage=48;else if(M.isMatrix4)y.boundary=16,y.storage=64;else if(M.isTexture)Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))y.boundary=16,y.storage=M.byteLength;else Xt("WebGLRenderer: Unsupported uniform value type.",M);if(b===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function p(M){let b=M.target;b.removeEventListener("dispose",p),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let M in s)t.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function tb(){if(wn===null)wn=new Kr(Qx,16,16,Si,Sn),wn.name="DFG_LUT",wn.minFilter=nn,wn.magFilter=nn,wn.wrapS=Or,wn.wrapT=Or,wn.generateMipmaps=!1,wn.needsUpdate=!0;return wn}class ic{constructor(t={}){let{canvas:e=fu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=d,_=new Set([No,Do,Lo]),p=new Set([dn,Qn,Ls,vi,Io,Po]),f=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,w=[],g=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,C=null,L=null,U=null,D=null;this._outputColorSpace=Ds;let k=0,V=0,z=null,tt=-1,q=null,j=new ye,ct=new ye,lt=null,et=new Lt(0),at=0,{width:Et,height:It}=e,Dt=1,mt=null,Kt=null,Gt=new ye(0,0,Et,It),Pt=new ye(0,0,Et,It),Yt=!1,P=new xi,Z=new jr,H=!1,J=!1,it=new le,vt=new O,yt=new ye,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ft(){return z===null?Dt:1}let F=n;function ue(T,B){return e.getContext(T,B)}let qt,de,gt,fe,Wt,Jt,Te,R,E,G,ot,st,dt,xt,K,nt,pt,zt,N,Q,rt,ht,Mt;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${_h}`);if(e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),F===null){if(F=ue("webgl2",T),F===null)if(ue("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(T){throw e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Vt("WebGLRenderer: "+T.message),T}function Tt(){if(qt=new ug(F),qt.init(),rt=new $x(F,qt),de=new tg(F,qt,t,rt),gt=new Xx(F,qt),de.reversedDepthBuffer&&u)gt.buffers.depth.setReversed(!0);L=F.createFramebuffer(),U=F.createFramebuffer(),D=F.createFramebuffer(),fe=new pg(F),Wt=new Px,Jt=new qx(F,qt,gt,Wt,de,rt,fe),Te=new hg(A),R=new fp(F),ht=new j0(F,R),E=new dg(F,R,fe,ht),G=new gg(F,E,R,ht,fe),zt=new mg(F,de,Jt),K=new eg(Wt),ot=new Ix(A,Te,qt,de,ht,K),st=new Kx(A,Wt),dt=new Dx,xt=new kx(qt),pt=new K0(A,Te,gt,G,m,o),nt=new Vx(A,G,de),Mt=new jx(F,fe,de,gt),N=new Q0(F,qt,fe),Q=new fg(F,qt,fe),fe.programs=ot.programs,A.capabilities=de,A.extensions=qt,A.properties=Wt,A.renderLists=dt,A.shadowMap=nt,A.state=gt,A.info=fe}if(x!==dn)S=new bg(x,e.width,e.height,a,i,s);let Ct=new fd(A,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=qt.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=qt.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(T){if(T===void 0||T===Dt)return;Dt=T,this.setSize(Et,It,!1)},this.getSize=function(T){return T.set(Et,It)},this.setSize=function(T,B,Y=!0){if(Ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=T,It=B,e.width=Math.floor(T*Dt),e.height=Math.floor(B*Dt),Y===!0)e.style.width=T+"px",e.style.height=B+"px";if(S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Et*Dt,It*Dt).floor()},this.setDrawingBufferSize=function(T,B,Y){if(Et=T,It=B,Dt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(B*Y),S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===dn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,B,Y,W){if(T.isVector4)Gt.set(T.x,T.y,T.z,T.w);else Gt.set(T,B,Y,W);gt.viewport(j.copy(Gt).multiplyScalar(Ft()).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,B,Y,W){if(T.isVector4)Pt.set(T.x,T.y,T.z,T.w);else Pt.set(T,B,Y,W);gt.scissor(ct.copy(Pt).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){gt.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){mt=T},this.setTransparentSort=function(T){Kt=T},this.getClearColor=function(T){return T.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let W=0;if(T){let X=!1;if(z!==null){let bt=z.texture.format;X=_.has(bt)}if(X){let bt=z.texture.type,Nt=p.has(bt),_t=pt.getClearColor(),At=pt.getClearAlpha(),{r:Ht,g:$t,b:se}=_t;if(Nt)f[0]=Ht,f[1]=$t,f[2]=se,f[3]=At,F.clearBufferuiv(F.COLOR,0,f);else M[0]=Ht,M[1]=$t,M[2]=se,M[3]=At,F.clearBufferiv(F.COLOR,0,M)}else W|=F.COLOR_BUFFER_BIT}if(B)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),S!==null)S.dispose();pt.dispose(),dt.dispose(),xt.dispose(),Jt.dispose(),Wt.dispose(),Te.dispose(),G.dispose(),E.dispose(),ht.dispose(),Mt.dispose(),ot.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Sc),Ct.removeEventListener("sessionend",wc),oi.stop()};function ft(T){T.preventDefault(),vl("WebGLRenderer: Context Lost."),I=!0}function jt(){vl("WebGLRenderer: Context Restored."),I=!1;let T=fe.autoReset,B=nt.enabled,Y=nt.autoUpdate,W=nt.needsUpdate,X=nt.type;Tt(),fe.autoReset=T,nt.enabled=B,nt.autoUpdate=Y,nt.needsUpdate=W,nt.type=X}function Bt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let B=T.target;B.removeEventListener("dispose",St),te(B)}function te(T){we(T),Wt.remove(T)}function we(T){let B=Wt.get(T).programs;if(B!==void 0){if(B.forEach(function(Y){ot.releaseProgram(Y)}),T.isShaderMaterial||T.isNodeMaterial)ot.releaseShaderCache(T)}}this.renderBufferDirect=function(T,B,Y,W,X,bt){if(B===null)B=kt;let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Jd(T,B,Y,W,X);gt.setMaterial(W,Nt);let At=Y.index,Ht=1;if(W.wireframe===!0){if(At=E.getWireframeAttribute(Y),At===void 0)return;Ht=2}let $t=Y.drawRange,se=Y.attributes.position,Ot=$t.start*Ht,ne=($t.start+$t.count)*Ht;if(bt!==null)Ot=Math.max(Ot,bt.start*Ht),ne=Math.min(ne,(bt.start+bt.count)*Ht);if(At!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,At.count);else if(se!==void 0&&se!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,se.count);let Me=ne-Ot;if(Me<0||Me===1/0)return;ht.setup(X,W,_t,Y,At);let be,me=N;if(At!==null)be=R.get(At),me=Q,me.setIndex(be);if(X.isMesh)if(W.wireframe===!0)gt.setLineWidth(W.wireframeLinewidth*Ft()),me.setMode(F.LINES);else me.setMode(F.TRIANGLES);else if(X.isLine){let Fe=W.linewidth;if(Fe===void 0)Fe=1;if(gt.setLineWidth(Fe*Ft()),X.isLineSegments)me.setMode(F.LINES);else if(X.isLineLoop)me.setMode(F.LINE_LOOP);else me.setMode(F.LINE_STRIP)}else if(X.isPoints)me.setMode(F.POINTS);else if(X.isSprite)me.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(!qt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Fe,_multiDrawCounts:Ut,_multiDrawCount:Ge}=X,ce=At?R.get(At).bytesPerElement:1,li=Wt.get(W).currentProgram.getUniforms();for(let Oe=0;Oe<Ge;Oe++)li.setValue(F,"_gl_DrawID",Oe),me.render(Fe[Oe]/ce,Ut[Oe])}else me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)me.renderInstances(Ot,Me,X.count);else if(Y.isInstancedBufferGeometry){let Fe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Fe);me.renderInstances(Ot,Me,Ut)}else me.render(Ot,Me)};function Qe(T,B,Y,W){if(C!==null&&T.isNodeMaterial)C.setObject(W,T);if(H===!0)K.setState(T,Y,!1);if(T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1)T.side=qe,T.needsUpdate=!0,us(T,B,W),T.side=ts,T.needsUpdate=!0,us(T,B,W),T.side=yn;else us(T,B,W)}this.compile=function(T,B,Y=null){if(Y===null)Y=T;if(C!==null)C.renderStart(T,B,Y);if(v=xt.get(Y),v.init(B),g.push(v),Y.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(v.pushLight(X),X.castShadow)v.pushShadow(X)}}),T!==Y)T.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(v.pushLight(X),X.castShadow)v.pushShadow(X)}});if(v.setupLights(),C!==null)C.updateLights(v.state.lightsArray);if(J=this.localClippingEnabled,H=K.init(this.clippingPlanes,J),H===!0)K.setGlobalState(this.clippingPlanes,B);if(C!==null)nt.render(v.state.shadowsArray,Y,B);let W=new Set;if(T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let _t=bt[Nt];Qe(_t,Y,B,X),W.add(_t)}else Qe(bt,Y,B,X),W.add(bt)}),v=g.pop(),C!==null)C.renderEnd();return W},this.compileAsync=function(T,B,Y=null){let W=this.compile(T,B,Y);return new Promise((X)=>{function bt(){if(W.forEach(function(Nt){let At=Wt.get(Nt).currentProgram;if(At===void 0||At.isReady())W.delete(Nt)}),W.size===0){X(T);return}setTimeout(bt,10)}if(qt.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let La=null;function Yd(T){if(La)La(T)}function Sc(){oi.stop()}function wc(){oi.start()}let oi=new Ju;if(oi.setAnimationLoop(Yd),typeof self<"u")oi.setContext(self);this.setAnimationLoop=function(T){La=T,Ct.setAnimationLoop(T),T===null?oi.stop():oi.start()},Ct.addEventListener("sessionstart",Sc),Ct.addEventListener("sessionend",wc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C!==null)C.renderStart(T,B);let Y=Ct.enabled===!0&&Ct.isPresenting===!0,W=S!==null&&(z===null||Y)&&S.begin(A,z);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ct.enabled===!0&&Ct.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ct.cameraAutoUpdate===!0)Ct.updateCamera(B);B=Ct.getCamera()}if(T.isScene===!0)T.onBeforeRender(A,T,B,z);if(v=xt.get(T,g.length),v.init(B),v.state.textureUnits=Jt.getTextureUnits(),g.push(v),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)Z.setFromArrayCamera(B);else P.setFromProjectionMatrix(it,yl,B.reversedDepth);if(J=this.localClippingEnabled,H=K.init(this.clippingPlanes,J),y=dt.get(T,w.length),y.init(),w.push(y),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();if(Nt!==null)Da(Nt,B,-1/0,A.sortObjects)}if(Da(T,B,0,A.sortObjects),y.finish(),C!==null)C.updateLights(v.state.lightsArray);if(A.sortObjects===!0)y.sort(mt,Kt);if(Rt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Rt)pt.addToRenderList(y,T);if(this.info.autoReset===!0)this.info.reset();if(H===!0)K.beginShadows();let X=v.state.shadowsArray;if(nt.render(X,T,B),H===!0)K.endShadows();if((W&&S.hasRenderPass())===!1){let Nt=y.opaque,_t=y.transmissive;if(v.setupLights(),B.isArrayCamera){let At=B.cameras;if(_t.length>0)for(let Ht=0,$t=At.length;Ht<$t;Ht++){let se=At[Ht];Tc(Nt,_t,T,se)}if(Rt)pt.render(T);for(let Ht=0,$t=At.length;Ht<$t;Ht++){let se=At[Ht];Ec(y,T,se,se.viewport)}}else{if(_t.length>0)Tc(Nt,_t,T,B);if(Rt)pt.render(T);Ec(y,T,B)}}if(z!==null&&V===0)Jt.updateMultisampleRenderTarget(z),Jt.updateRenderTargetMipmap(z);if(W)S.end(A);if(T.isScene===!0)T.onAfterRender(A,T,B);if(ht.resetDefaultState(),tt=-1,q=null,g.pop(),g.length>0){if(v=g[g.length-1],Jt.setTextureUnits(v.state.textureUnits),H===!0)K.setGlobalState(A.clippingPlanes,v.state.camera)}else v=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(C!==null)C.renderEnd()};function Da(T,B,Y,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(B)}else if(T.isLight){if(v.pushLight(T),T.castShadow)v.pushShadow(T)}else if(T.isSprite){let Nt=B.isArrayCamera?Z:P;if(!T.frustumCulled||T.intersectsFrustum(Nt)){if(W)yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let _t=G.update(T),At=T.material;if(At.visible)y.push(T,_t,At,Y,yt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=B.isArrayCamera?Z:P;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let _t=G.update(T),At=T.material;if(W){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();yt.copy(T.boundingSphere.center)}else{if(_t.boundingSphere===null)_t.computeBoundingSphere();yt.copy(_t.boundingSphere.center)}yt.applyMatrix4(T.matrixWorld).applyMatrix4(it)}if(Array.isArray(At)){let Ht=_t.groups;for(let $t=0,se=Ht.length;$t<se;$t++){let Ot=Ht[$t],ne=At[Ot.materialIndex];if(ne&&ne.visible)y.push(T,_t,ne,Y,yt.z,Ot,B)}}else if(At.visible)y.push(T,_t,At,Y,yt.z,null,B)}}}let bt=T.children;for(let Nt=0,_t=bt.length;Nt<_t;Nt++)Da(bt[Nt],B,Y,W)}function Ec(T,B,Y,W){let{opaque:X,transmissive:bt,transparent:Nt}=T;if(v.setupLightsView(Y),H===!0)K.setGlobalState(A.clippingPlanes,Y);if(W)gt.viewport(j.copy(W));if(X.length>0)nr(X,B,Y);if(bt.length>0)nr(bt,B,Y);if(Nt.length>0)nr(Nt,B,Y);gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Tc(T,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Ot=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new sn(1,1,{generateMipmaps:!0,type:Ot?Sn:dn,minFilter:ns,samples:Math.max(4,de.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let bt=v.state.transmissionRenderTarget[W.id],Nt=W.viewport||j;bt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),At=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();if(A.setRenderTarget(bt),A.getClearColor(et),at=A.getClearAlpha(),at<1)A.setClearColor(16777215,.5);if(A.clear(),Rt)pt.render(Y);let $t=A.toneMapping;A.toneMapping=vn;let se=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(v.setupLightsView(W),H===!0)K.setGlobalState(A.clippingPlanes,W);if(nr(T,Y,W),Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ne=0,Me=B.length;ne<Me;ne++){let be=B[ne],{object:me,geometry:Fe,material:Ut,group:Ge}=be;if(Ut.side===yn&&me.layers.test(W.layers)){let ce=Ut.side;Ut.side=qe,Ut.needsUpdate=!0,Ac(me,Y,W,Fe,Ut,Ge),Ut.side=ce,Ut.needsUpdate=!0,Ot=!0}}if(Ot===!0)Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt)}if(A.setRenderTarget(_t,At,Ht),A.setClearColor(et,at),se!==void 0)W.viewport=se;A.toneMapping=$t}function nr(T,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,bt=T.length;X<bt;X++){let Nt=T[X],{object:_t,geometry:At,group:Ht}=Nt,$t=Nt.material;if($t.allowOverride===!0&&W!==null)$t=W;if(_t.layers.test(Y.layers))Ac(_t,B,Y,At,$t,Ht)}}function Ac(T,B,Y,W,X,bt){if(C!==null&&X.isNodeMaterial)C.setObject(T,X);if(T.onBeforeRender(A,B,Y,W,X,bt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,B,Y,W,T,bt),X.transparent===!0&&X.side===yn&&X.forceSinglePass===!1)X.side=qe,X.needsUpdate=!0,A.renderBufferDirect(Y,B,W,X,T,bt),X.side=ts,X.needsUpdate=!0,A.renderBufferDirect(Y,B,W,X,T,bt),X.side=yn;else A.renderBufferDirect(Y,B,W,X,T,bt);T.onAfterRender(A,B,Y,W,X,bt)}function Rc(T){let B=0;for(let Y of T)if(Y.texture!==null)B++;return B}function us(T,B,Y){if(B.isScene!==!0)B=kt;let W=Wt.get(T),X=v.state.lights,bt=v.state.shadowsArray,Nt=X.state.version,_t=ot.getParameters(T,X.state,bt,B,Y,v.state.lightProbeGridArray),At=ot.getProgramCacheKey(_t),Ht=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let $t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(W.envMap=Te.get(T.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ht===void 0)T.addEventListener("dispose",St),Ht=new Map,W.programs=Ht,W.programVariants=new Map;let se=Ht.get(At);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Nt)return Ic(T,_t),se}else{if(_t.uniforms=ot.getUniforms(T),C!==null&&T.isNodeMaterial)C.build(T,Y,_t);T.onBeforeCompile(_t,A),se=ot.acquireProgram(_t,At),Ht.set(At,se),W.uniforms=_t.uniforms}let Ot=W.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ot.clippingPlanes=K.uniform;if(Ic(T,_t),W.needsLights=jd(T),W.lightsStateVersion=Nt,W.needsLights)Ot.ambientLightColor.value=X.state.ambient,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=Rc(v.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function Zd(T,B,Y,W,X){let bt=Wt.get(T),Nt=bt.currentProgram.id+","+W+","+X,_t=bt.programVariants.get(Nt);if(_t===void 0)_t=us(T,B,Y),bt.programVariants.set(Nt,_t);else bt.currentProgram=_t,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=X;return _t}function Cc(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Zs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ic(T,B){let Y=Wt.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Jd(T,B,Y,W,X){if(B.isScene!==!0)B=kt;Jt.resetTextureUnits();let bt=B.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_t=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:re.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=Te.get(W.envMap||Nt,At),$t=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,se=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color,be=vn;if(W.toneMapped){if(z===null||z.isXRRenderTarget===!0)be=A.toneMapping}let me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Fe=me!==void 0?me.length:0,Ut=Wt.get(W),Ge=v.state.lights;if(H===!0){if(J===!0||T!==q){let _e=T===q&&W.id===tt;K.setState(W,T,_e)}}let ce=!1,li=!1;if(W.version===Ut.__version){if(Ut.needsLights&&Ut.lightsStateVersion!==Ge.state.version)ce=!0;else if(X.isBatchedMesh&&Ut.batching===!1)ce=!0;else if(!X.isBatchedMesh&&Ut.batching===!0)ce=!0;else if(X.isBatchedMesh&&Ut.batchingColor===!0&&X._colorsTexture===null)ce=!0;else if(X.isBatchedMesh&&Ut.batchingColor===!1&&X._colorsTexture!==null)ce=!0;else if(X.isInstancedMesh&&Ut.instancing===!1)ce=!0;else if(!X.isInstancedMesh&&Ut.instancing===!0)ce=!0;else if(X.isSkinnedMesh&&Ut.skinning===!1)ce=!0;else if(!X.isSkinnedMesh&&Ut.skinning===!0)ce=!0;else if(X.isInstancedMesh&&Ut.instancingColor===!0&&X.instanceColor===null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingColor===!1&&X.instanceColor!==null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingMorph===!0&&X.morphTexture===null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingMorph===!1&&X.morphTexture!==null)ce=!0;else if(Ut.envMap!==Ht)ce=!0;else if(W.fog===!0&&Ut.fog!==bt)ce=!0;else if(Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection))ce=!0;else if(Ut.vertexAlphas!==$t)ce=!0;else if(Ut.vertexTangents!==se)ce=!0;else if(Ut.morphTargets!==Ot)ce=!0;else if(Ut.morphNormals!==ne)ce=!0;else if(Ut.morphColors!==Me)ce=!0;else if(Ut.morphTargetsCount!==Fe)ce=!0;else if(Ut.numLightProbeGrids!==Rc(v.state.lightProbeGridArray))ce=!0;else if(Ut.outputColorSpace!==_t||Ut.toneMapping!==be)li=!0}else ce=!0,Ut.__version=W.version;let Oe=Ut.currentProgram;if(ce===!0||li===!0){if(Oe=li===!0?Zd(W,B,X,_t,be):us(W,B,X),C&&W.isNodeMaterial)C.onUpdateProgram(W,Oe,Ut)}let ir=!1,Xn=!1,ci=!1,ae=Oe.getUniforms(),Ie=Ut.uniforms;if(gt.useProgram(Oe.program))ir=!0,Xn=!0,ci=!0;if(W.id!==tt)tt=W.id,Xn=!0;if(ir||q!==T){if(gt.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();ae.setValue(F,"projectionMatrix",T.projectionMatrix),ae.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ae=ae.map.cameraPosition;if(Ae!==void 0)Ae.setValue(F,vt.setFromMatrixPosition(T.matrixWorld));if(de.logarithmicDepthBuffer)ae.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ae.setValue(F,"isOrthographic",T.isOrthographicCamera===!0);if(q!==T)q=T,Xn=!0,ci=!0}if(Ut.needsLights){if(Ge.state.sunShadowMap.length>0)ae.setValue(F,"sunShadowMap",Ge.state.sunShadowMap,Jt);if(Ge.state.directionalShadowMap.length>0)ae.setValue(F,"directionalShadowMap",Ge.state.directionalShadowMap,Jt);if(Ge.state.spotShadowMap.length>0)ae.setValue(F,"spotShadowMap",Ge.state.spotShadowMap,Jt);if(Ge.state.pointShadowMap.length>0)ae.setValue(F,"pointShadowMap",Ge.state.pointShadowMap,Jt)}if(X.isSkinnedMesh){ae.setOptional(F,X,"bindMatrix"),ae.setOptional(F,X,"bindMatrixInverse");let _e=X.skeleton;if(_e){if(_e.boneTexture===null)_e.computeBoneTexture();ae.setValue(F,"boneTexture",_e.boneTexture,Jt)}}if(X.isBatchedMesh){if(ae.setOptional(F,X,"batchingTexture"),ae.setValue(F,"batchingTexture",X._matricesTexture,Jt),ae.setOptional(F,X,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",X._indirectTexture,Jt),ae.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null)ae.setValue(F,"batchingColorTexture",X._colorsTexture,Jt)}let on=Y.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)zt.update(X,Y,Oe);if(Xn||Ut.receiveShadow!==X.receiveShadow)Ut.receiveShadow=X.receiveShadow,ae.setValue(F,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null)Ie.envMapIntensity.value=B.environmentIntensity;if(Ie.dfgLUT!==void 0)Ie.dfgLUT.value=tb();if(Xn){if(ae.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights)Kd(Ie,ci);if(bt&&W.fog===!0)st.refreshFogUniforms(Ie,bt);if(st.refreshMaterialUniforms(Ie,W,Dt,It,v.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let _e=b,Ae=0;for(let fn of v.state.lightProbeGridArray){if(fn.texture===null)continue;_e.textures[Ae]=fn.texture,_e.min[Ae]=fn.boundingBox.min,_e.max[Ae]=fn.boundingBox.max,_e.resolution[Ae]=fn.resolution,_e.intensity[Ae]=fn.intensity,Ae++}for(let fn in _e)_e[fn].length=Ae;Ie.probesSH.value=_e.textures,Ie.probesMin.value=_e.min,Ie.probesMax.value=_e.max,Ie.probesResolution.value=_e.resolution,Ie.probesIntensity.value=_e.intensity}Zs.upload(F,Cc(Ut),Ie,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Zs.upload(F,Cc(Ut),Ie,Jt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ae.setValue(F,"center",X.center);if(ae.setValue(F,"modelViewMatrix",X.modelViewMatrix),ae.setValue(F,"normalMatrix",X.normalMatrix),ae.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let _e=W.uniformsGroups;for(let Ae=0,fn=_e.length;Ae<fn;Ae++){let Lc=_e[Ae];Mt.update(Lc,Oe),Mt.bind(Lc,Oe)}}return Oe}function Kd(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function jd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,B,Y){let W=Wt.get(T);if(W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Wt.get(T.texture).__webglTexture=B,Wt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Y=Wt.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){z=T,k=B,V=Y;let W=null,X=!1,bt=!1;if(T){let _t=Wt.get(T);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),j.copy(T.viewport),ct.copy(T.scissor),lt=T.scissorTest,gt.viewport(j),gt.scissor(ct),gt.setScissorTest(lt),tt=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Jt.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(_t.__boundDepthTexture!==$t){if($t!==null&&Wt.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}let At=T.texture;if(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)bt=!0;let Ht=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Ht[B]))W=Ht[B][Y];else W=Ht[B];X=!0}else if(T.samples>0&&Jt.useMultisampledRTT(T)===!1)W=Wt.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Ht))W=Ht[Y];else W=Ht;j.copy(T.viewport),ct.copy(T.scissor),lt=T.scissorTest}else j.copy(Gt).multiplyScalar(Dt).round(),ct.copy(Pt).multiplyScalar(Dt).round(),lt=Yt;if(Y!==0)W=L;if(gt.bindFramebuffer(F.FRAMEBUFFER,W))gt.drawBuffers(T,W);if(gt.viewport(j),gt.scissor(ct),gt.setScissorTest(lt),X){let _t=Wt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,Y)}else if(bt){let _t=B;for(let At=0;At<T.textures.length;At++){let Ht=Wt.get(T.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Ht.__webglTexture,Y,_t)}}else if(T!==null&&Y!==0){let _t=Wt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Y)}tt=-1};function Pc(T){let B=Wt.get(T);if(B.__readFormat!==T.format||B.__readType!==T.type)B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=de.textureFormatReadable(T.format),B.__typeReadable=de.textureTypeReadable(T.type);return B}if(this.readRenderTargetPixels=function(T,B,Y,W,X,bt,Nt,_t=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At){let Ht=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let $t=T.textures[_t],{format:se,type:Ot}=$t;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=Pc($t);if(ne.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=T.width-W&&(Y>=0&&Y<=T.height-X))F.readPixels(B,Y,W,X,rt.convert(se),rt.convert(Ot),bt)}finally{gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,W,X,bt,Nt,_t=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At)if(B>=0&&B<=T.width-W&&(Y>=0&&Y<=T.height-X)){let Ht=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);let $t=T.textures[_t],{format:se,type:Ot}=$t;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=Pc($t);if(ne.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(B,Y,W,X,rt.convert(se),rt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);let be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mu(F,be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(be),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(T.image.width*W),bt=Math.floor(T.image.height*W),Nt=B!==null?B.x:0,_t=B!==null?B.y:0;Jt.setTexture2D(T,0),gt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Nt,_t,X,bt),gt.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,W=null,X=0,bt=0){let Nt,_t,At,Ht,$t,se,Ot,ne,Me,be=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,$t=Y.min.y,se=Y.isBox3?Y.min.z:0;else{let ae=Math.pow(2,-X);if(Nt=Math.floor(T.width*ae),_t=Math.floor(T.height*ae),T.isDataArrayTexture)At=be.depth;else if(T.isData3DTexture)At=Math.floor(be.depth*ae);else At=1;Ht=0,$t=0,se=0}if(W!==null)Ot=W.x,ne=W.y,Me=W.z;else Ot=0,ne=0,Me=0;let me=rt.convert(B.format),Fe=rt.convert(B.type),Ut;if(B.isData3DTexture)Jt.setTexture3D(B,0),Ut=F.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Jt.setTexture2DArray(B,0),Ut=F.TEXTURE_2D_ARRAY;else Jt.setTexture2D(B,0),Ut=F.TEXTURE_2D;gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Ge=gt.getParameter(F.UNPACK_ROW_LENGTH),ce=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),li=gt.getParameter(F.UNPACK_SKIP_PIXELS),Oe=gt.getParameter(F.UNPACK_SKIP_ROWS),ir=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),gt.pixelStorei(F.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let Xn=T.isDataArrayTexture||T.isData3DTexture,ci=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ae=Wt.get(T),Ie=Wt.get(B),on=Wt.get(ae.__renderTarget),_e=Wt.get(Ie.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,on.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ae=0;Ae<At;Ae++){if(Xn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,X,se+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(B).__webglTexture,bt,Me+Ae);F.blitFramebuffer(Ht,$t,Ht+Nt,$t+_t,Ot,ne,Ot+Nt,ne+_t,F.DEPTH_BUFFER_BIT,F.NEAREST)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Wt.has(T)){let ae=Wt.get(T),Ie=Wt.get(B);gt.bindFramebuffer(F.READ_FRAMEBUFFER,U),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let on=0;on<At;on++){if(Xn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ae.__webglTexture,X,se+on);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae.__webglTexture,X);if(ci)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.__webglTexture,bt,Me+on);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ie.__webglTexture,bt);if(X!==0)F.blitFramebuffer(Ht,$t,Ht+Nt,$t+_t,Ot,ne,Ot+Nt,ne+_t,F.COLOR_BUFFER_BIT,F.NEAREST);else if(ci)F.copyTexSubImage3D(Ut,bt,Ot,ne,Me+on,Ht,$t,Nt,_t);else F.copyTexSubImage2D(Ut,bt,Ot,ne,Ht,$t,Nt,_t)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ci)if(T.isDataTexture||T.isData3DTexture)F.texSubImage3D(Ut,bt,Ot,ne,Me,Nt,_t,At,me,Fe,be.data);else if(B.isCompressedArrayTexture)F.compressedTexSubImage3D(Ut,bt,Ot,ne,Me,be.width,be.height,At,me,be.data);else F.texSubImage3D(Ut,bt,Ot,ne,Me,Nt,_t,At,me,Fe,be);else if(T.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,me,Fe,be.data);else if(T.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Ot,ne,be.width,be.height,me,be.data);else F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,me,Fe,be);if(gt.pixelStorei(F.UNPACK_ROW_LENGTH,Ge),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,li),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Oe),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,ir),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)F.generateMipmap(Ut);gt.unbindTexture()},this.initRenderTarget=function(T){if(Wt.get(T).__webglFramebuffer===void 0)Jt.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)Jt.setTextureCube(T,0);else if(T.isData3DTexture)Jt.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)Jt.setTexture2DArray(T,0);else Jt.setTexture2D(T,0);gt.unbindTexture()},this.resetState=function(){k=0,V=0,z=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}var Gn=new Lt,Js=new Lt,sc=new le,eb=new ze,nb=new Ke;class ee{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(t,e,n=0,i=0,s=0,r={}){let a={...this.base,...r},o=t.index?t.toNonIndexed():t,l=o.getAttribute("position"),c=o.getAttribute("normal"),h=new Zt;if(sc.compose(new O(n,i,s),eb.setFromEuler(nb.set(...a.rot??[0,0,0])),new O(...a.s??[1,1,1])),h.getNormalMatrix(sc),Gn.set(e),a.top)Js.set(a.top);let u=new O,d=this.pos.length/3,m=a.pivot??[0,0,0],x=0,_=1,p=1;if(a.top){x=1/0,_=-1/0;for(let f=0;f<l.count;f++){let M=l.getY(f);x=Math.min(x,M),_=Math.max(_,M)}}for(let f=0;f<l.count;f++){let M=a.top?(l.getY(f)-x)/(_-x||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(sc),a.jitter&&f%3===0)p=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*a.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Gn.r+(Js.r-Gn.r)*M)*p,(Gn.g+(Js.g-Gn.g)*M)*p,(Gn.b+(Js.b-Gn.b)*M)*p),this.mat.push(a.team??0,a.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(m[0],m[1],m[2],a.part?a.part+.98:0)}return this}skin(t){let e=this.pos.length/3,n=t.pos.length/3;for(let i of t.idx)this.idx.push(e+i);for(let[i,s]of[[this.pos,t.pos],[this.col,t.col],[this.nrm,t.nrm],[this.part,t.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(t,e,n,i,s,r,a,o){return this.add(new ni(t,e,n),i,s,r,a,o)}brick(t,e,n,i,s,r,a,o,l=.05){let c=Math.min(l,t/3,e/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let m of[-1,1])for(let x=0;x<3;x++)h.push(new O(u*t/2-(x===0?0:u*c),d*e/2-(x===1?0:d*c),m*n/2-(x===2?0:m*c)));return this.add(ib(h),i,s,r,a,o)}cyl(t,e,n,i,s,r,a,o,l){return this.add(new zn(t,e,n,i),s,r,a,o,l)}cone(t,e,n,i,s,r,a,o){return this.add(new ks(t,e,n),i,s,r,a,o)}ball(t,e,n,i,s,r){return this.add(new Vs(t,t<.09?7:11,t<.09?5:8),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new zs(t,0),e,n,i,s,r)}rod(t,e,n,i,s,r={},a=6){let o=new O(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new Ke().setFromQuaternion(new ze().setFromUnitVectors(new O(0,1,0),o.divideScalar(l)));return this.add(new zn(i,n,l,a),s,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(t,e,n,i,s,r,a,o={}){let c=[...t],h=[...e];for(let u=0;u<5;u++){let d=Math.hypot(...h),m=c.map((_,p)=>_+h[p]/d*(i/5)),x=u/4;Gn.set(r).lerp(Js.set(a),x),this.rod(c,m,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Gn.getHexString(),o,7),c=m,h=h.map((_,p)=>_/d+n[p]/5)}return this}roof(t,e,n,i,s,r,a,o={},l=!1){let c=new Ws(new Gs([new ut(-e/2,0),new ut(e/2,0),new ut(0,n)]),{depth:t,bevelEnabled:!1});if(c.translate(0,0,-t/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,a,{...o});let h=4,u=Math.atan2(n,e/2),d=Math.hypot(n,e/2),m=new Lt;for(let x of[-1,1])for(let _=0;_<h;_++){let p=(_+.5)/h,f=x*(e/2)*(1-p),M=n*p+.03,b="#"+m.set(i).multiplyScalar(_%2?.8:.64).getHexString();this.box(l?d/h+.03:t+.06,.05,l?t+.06:d/h+.03,b,s+(l?f:0),r+M,a+(l?0:f),{...o,jitter:0,rot:l?[0,0,-x*(u-.07)]:[x*(u-.07),0,0]})}return this.box(l?.1:t+.1,.08,l?t+.1:.1,"#"+m.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,a,{...o,jitter:0})}flag(t,e,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",t,e+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",t+.21*s,e+i-.14*s,n,{team:1})}build(){let t=new Se,e=(n,i,s)=>t.setAttribute(n,new ge(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return e("position",this.pos,3),e("color",this.col,3),e("aMat",this.mat,2),e("aPart",this.part,4),e("normal",this.nrm,3),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function ib(t){let e=[],n=t.length,i=t.reduce((c,h)=>c.add(h),new O).divideScalar(n),s=new Set,r=new O,a=new O,o=new O;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(o.crossVectors(r.subVectors(t[h],t[c]),a.subVectors(t[u],t[c])),o.lengthSq()<1e-12)continue;o.normalize();let d=o.dot(t[c]);if(o.dot(i)>d)o.negate();let m=o.dot(t[c]);if(t.some((b)=>o.dot(b)>m+1e-6))continue;let x=[o.x,o.y,o.z,m].map((b)=>Math.round(b*1e3)).join();if(s.has(x))continue;s.add(x);let _=t.filter((b)=>Math.abs(o.dot(b)-m)<1e-6),p=_.reduce((b,y)=>b.add(y),new O).divideScalar(_.length),f=_[0].clone().sub(p).normalize(),M=new O().crossVectors(o,f);_.sort((b,y)=>Math.atan2(b.clone().sub(p).dot(M),b.clone().sub(p).dot(f))-Math.atan2(y.clone().sub(p).dot(M),y.clone().sub(p).dot(f)));for(let b=1;b<_.length-1;b++)for(let y of[_[0],_[b],_[b+1]])e.push(y.x,y.y,y.z)}let l=new Se;return l.setAttribute("position",new ge(e,3)),l.computeVertexNormals(),l}var md=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function gd(t,e,n,i){let s=[t,e,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(t&&n)return[2,0];if(e&&i)return[2,1];return[3,t&&e?0:e&&n?1:n&&i?2:3]}function si(t,e,n,i,s,r,a,o,l,c={}){let h=new zn(e,n,i,s).toNonIndexed();return h.computeVertexNormals(),t.add(h,r,a,o,l,c)}var va=(t)=>{let e=Math.sin(t*127.1+3.7)*43758.5;return e-Math.floor(e)},sb=(t,e)=>Math.PI/2-(t+.5)/e*Math.PI*2,$e=(t,e,n,i,s,r,a,o,l={},c=.02)=>c>.02?t.brick(s,r,a,o,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]},c):t.box(s,r,a,o,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]}),rb=.76,ab=(t)=>.8+t*.1;function xd(t,e){let n=new ee,i=md[e],s=(r,a,o,l,c)=>{let h=va(c)>.5?t.wood:t.woodDark;si(n,o,o*1.05,l,7,h,r,l/2,a,{rot:[0,c,0]}),n.cone(o,o*1.5,7,t.woodLight,r,l+o*.75,a,{rot:[0,c,0]})};if(i.forEach(([r,a],o)=>{for(let l of[.13,.38])s(r*l,a*l,.135,.86+va(o*7+l*40)*.1,o*3+l*20);for(let l of[-1,1])for(let c of[.28,.66])n.box(r?.5:.06,.09,r?.06:.5,t.woodLight,r*.25+(r?0:l*.16),c,a*.25+(r?l*.16:0))}),e!==2&&e!==4)s(0,0,.2,1.02,2),n.cyl(.215,.215,.09,8,t.woodLight,0,.68,0);return n}function bd(t,e,n){let i=new ee,[s,r,a]=t.stone[e],o=ab(e),l=md[n],c=rb,h=n!==2&&n!==4,u=(d,m,x,_,p)=>{let f=_-x,M=(x+_)/2,b=d!==0,y=(v,w,g,S,A,I,C,L,U)=>{let D=b?d*A:C,k=b?C:m*A;return U?i.brick(b?v:g,w,b?g:v,S,D,I,k,L,U):i.box(b?v:g,w,b?g:v,S,D,I,k,L)};if(y(f,o,c-.1,s,M,o/2,0),y(f,.16,c,a,M,.08,0),y(f,.07,c,r,M,o+.005,0),y(f,.02,c-.36,e<2?t.woodLight:a,M,o+.05,0),e>3)y(f,.045,c-.07,t.gold,M,o-.07,0,{glow:.12});for(let v of[-1,1]){let w=Math.round(f/.5);for(let g=0;g<w;g++){let S=x+(g+.5)*(f/w);y(.27,.22,.17,r,S,o+.14,v*(c/2-.085),{},.03);let A=va(p+g*5+v);y(.17,.11,.03,A>.5?r:a,S-.1+A*.2,.26+A*(o-.5),v*(c/2-.045),{},.012)}if(e>2)y(.18,o*.86,.08,a,M,o*.43,v*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([x,_],p)=>u(x,_,.3,.5,20+p));let d=.5,m=o+.14;if(si(i,d*.94,d,m,8,s,0,m/2,0,{rot:[0,.3927,0]}),si(i,d+.02,d+.05,.16,8,a,0,.08,0,{rot:[0,.3927,0]}),si(i,d+.03,d*.96,.1,8,r,0,m+.02,0,{rot:[0,.3927,0]}),si(i,d*.72,d*.72,.03,8,e<2?t.woodLight:a,0,m+.075,0,{rot:[0,.3927,0]}),e>1)si(i,.16,.16,.03,8,"#ffffff",0,m+.095,0,{team:1,rot:[0,.3927,0]});for(let x=0;x<8;x++)$e(i,x/8*6.283,d-.06,m+.17,.15,.22,.2,r,{},.03);if(e>3)si(i,d*.97,d*.97,.045,8,t.gold,0,m-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function Ma(t,e,n,i,s=.37){let[r,a,o]=e.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(f,M,b,y,v,w={})=>si(t,f,M,b,8,y,0,v,0,{...h,...w}),d=(f)=>sb(f,8)-Math.PI/8,m=n>=2,x=m?l:n===1?l*.52:0;if(x){let f=m?s*.9:s*.97;u(f,s,x,r,x/2),u(s+.05,s+.09,.13,o,.065);let M=m?9:4;for(let v=0;v<M;v++){let w=va(v*3+n+i*7),g=(v*3+1)%8,S=.24+(v+.5)/M*(x-.4),A=(s+(f-s)*(S/x))*Math.cos(Math.PI/8);$e(t,d(g)+(w-.5)*.2,A,S,.05,.1,.17,v%2?a:o,{},.015)}let b=s*Math.cos(Math.PI/8),y=d(7);if($e(t,y,b+.01,.2,.05,.32,.2,e.woodDark,{},.012),$e(t,y,b+.015,.385,.08,.06,.28,a,{},.015),$e(t,y,b+.09,.03,.14,.06,.26,a,{},.015),m)for(let v of l>.95?[0,2,4,6,7]:[0,2,4,6]){let w=l*(v===7?.64:v%4?.58:.46),g=(s+(f-s)*(w/l))*Math.cos(Math.PI/8);$e(t,d(v),g,w,.03,.2,.08,"#25222a",{},.01),$e(t,d(v),g+.012,w-.125,.05,.035,.15,a,{},.01),$e(t,d(v),g+.012,w+.12,.045,.035,.13,a,{},.01)}if(m&&n>2)for(let v of[1,3,5,7]){let w=d(v)+Math.PI/8;t.rod([Math.cos(w)*(s+.13),0,Math.sin(w)*(s+.13)],[Math.cos(w)*s*.9,l*.7,Math.sin(w)*s*.9],.085,.055,o,{},4)}if(m&&n>1)u(f+.035,f+.035,.05,n>3?e.gold:a,l*.76,{glow:n>3?.12:0})}if(!m){let f=x;if(x)u(s+.02,s+.02,.05,a,x);for(let v of[-1,1])for(let w of[-1,1])t.rod([v*(x?.27:.36),f,w*(x?.27:.36)],[v*.27,l,w*.27],.06,.055,e.woodDark,{},6);if(!x)for(let v of[-1,1]){t.rod([-.32,.1,v*.33],[.27,l*.58,v*.29000000000000004],.032,.032,e.woodLight,{},5).rod([v*.33,.1,.32],[v*.29000000000000004,l*.58,-.27],.032,.032,e.woodLight,{},5);for(let w=0;w<4;w++)t.box(.2,.03,.04,e.woodLight,0,.14+w*(l/5),.33-w*.012)}let b=x||l*.55,y=l-b;for(let v=0;v<3;v++)t.box(.5,y/3-.012,.5,v%2?e.wood:e.woodLight,0,b+(v+.5)*(y/3),0);t.box(.14,.13,.52,"#2b2018",0,b+y*.55,0).box(.52,.13,.14,"#2b2018",0,b+y*.55,0)}let _=Math.max(.45,s+.08),p=l+.1;for(let f=0;f<8;f++)$e(t,d(f),_-.1,l-.02,.16,.11,.1,m?o:e.woodDark,{},.025);if(u(_+.03,_-.02,.1,m?a:e.wood,l+.07),u(_-.02,_-.02,.02,"#ffffff",l+.125,{team:1}),u(_-.1,_-.1,.02,m&&n>2?o:e.woodLight,l+.14),m)for(let f=0;f<8;f++)$e(t,d(f),_-.045,p+.13,.12,.21,.21,a,{},.03);if(n>3)for(let f=0;f<8;f++)$e(t,d(f),_-.045,p+.255,.14,.045,.23,e.gold,{glow:.12},.012);if(!m)for(let f=0;f<8;f++)$e(t,d(f),_-.02,p+.11,.05,.17,.33,f%2?e.woodLight:e.wood,{},.012);for(let f of[1,3,5,7]){let M=d(f),b=_+.035;if(f===7&&m&&l>.95)continue;$e(t,M,b,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),$e(t,M,b,l+.07,.04,.035,.25,n>2?e.gold:e.woodDark,{},.008)}return l+.15}var yd=(t)=>t>=4;function Ks(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Pe(t,e,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),a=(c)=>c*c*(3-2*c),o=a(t-s),l=a(e-r);return(i(s,r)*(1-o)+i(s+1,r)*o)*(1-l)+(i(s,r+1)*(1-o)+i(s+1,r+1)*o)*l}var _d=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var Sa=(t)=>Uint8Array.from(t,(e)=>e.charCodeAt(0)-48);var ob=2048,f1=Array.from({length:ob},()=>[]);function vd(t,e,n,i,s=!1){for(let r of i){let a=new Float64Array(e*e).fill(1/0),o=new Int32Array(e*e).fill(-1),l=[n];a[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%e,m=Math.floor(u/e);for(let x=0;x<4;x++){let _=d+_d[x][0],p=m+_d[x][1];if(_<2||p<2||_>=e-2||p>=e-2)continue;let f=p*e+_,M=t[f];if(M===7||M===8||M===10)continue;let b=a[u]+(M===3?.5:M<4?1:9);if(b<a[f]-1e-9)a[f]=b,o[f]=u,l.push(f)}}let c=(h)=>h%e>1&&h%e<e-2&&h>e*2&&h<e*(e-2)&&(t[h]===4||t[h]===5||t[h]===6);for(let h=o[r];h>=0&&h!==n;h=o[h]){let u=t[h];if(u>=4){for(let d of[h+1,h+e])if(c(d))t[d]=0}if(u>=4||s&&u!==2)t[h]=s?3:0}}}function Md(t,e,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((o)=>t[o]<4)),a=()=>{let o=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=o.get(u))h.push(u);return h}for(let h of[1,e,-1,-e]){let u=c+h;if(!o.has(u)&&t[u]<4&&!r.has(u))o.set(u,c),l.push(u)}}return null};for(let o=a(),l=0;o&&l<40;o=a(),l++)r.add(o.find((c)=>!s.has(c))??o[0]);for(let o of[...r])if(r.delete(o),a())r.add(o);i.gates=[...r]}var js=3;var Ea=[60,40],rc=50;function Sd(t,e,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=t.w||s+n.size>=t.h)return!1;if(n.vein&&!t.veins.some(([a,o])=>a===i&&o===s))return!1;let r=t.sockets.some(([a,o])=>i<a+2&&i+n.size>a&&s<o+2&&s+n.size>o);if(n.socket?!t.sockets.some(([a,o])=>a===i&&o===s):r)return!1;for(let a=0;a<n.size*n.size;a++){let o=(s+Math.floor(a/n.size))*t.w+i+a%n.size,l=t.tiles[o];if(e(o)||(n.vein?l!==7:yd(l)||l===1))return!1}return!0}function wd(t,e,n,i){if(e.vein||e.socket){let s=(e.vein?t.veins:t.sockets).find(([r,a])=>n>=r-1&&n<=r+2&&i>=a-1&&i<=a+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(e.size-1)/2),Math.floor(i-(e.size-1)/2)]}var Ta=(t,e,n=1)=>t.cost[e]?.map((i)=>Math.round(i*n))??null,Qs=(t,e)=>e.every((n,i)=>(t[i]??0)>=n);var Ed=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
#view { touch-action: none; }
#right { display: none; }
#left { flex: none !important; width: 52% !important; }
.hud { position: fixed; z-index: 2; pointer-events: none; }
.hud > *, .b-sheet, .b-build { pointer-events: auto; }
.hud[hidden], .b-sheet[hidden], .b-build[hidden] { display: none; }
.b-top { left: max(8px, env(safe-area-inset-left)); right: 56px; top: max(6px, env(safe-area-inset-top)); display: flex; flex-wrap: wrap; align-items: start; gap: 6px; }
.chip { display: flex; align-items: center; gap: 9px; min-height: 40px; padding: 4px 11px; border-radius: 12px; background: color-mix(in srgb, var(--card) 86%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--ink) 14%, transparent); font-weight: 750; font-size: 16px; font-variant-numeric: tabular-nums; }
.chip small { font-size: 12px; font-weight: 600; color: var(--soft); display: block; line-height: 1.15; }
.chip b { font-family: var(--title); font-weight: 400; font-size: 17px; line-height: 1.1; }
.good { display: inline-flex; align-items: center; gap: 3px; }
.good svg { width: 1.15em; height: 1.15em; flex: none; }
.good.miss { color: #ff8f7a; }
.b-tip { left: 122px; right: 12px; top: calc(max(6px, env(safe-area-inset-top)) + 98px); display: grid; justify-items: center; pointer-events: none; }
.b-tip p { max-width: 440px; padding: 7px 14px; border-radius: 12px; background: color-mix(in srgb, var(--card) 88%, transparent); font-weight: 600; font-size: 15px; line-height: 1.3; text-align: center; text-wrap: balance; }
.b-toast { left: 50%; top: 27%; translate: -50% -50%; text-align: center; pointer-events: none; width: 92vw; }
.b-toast p { font: 400 clamp(28px, 8vw, 54px)/1.02 var(--title); color: var(--accent); text-shadow: 0 2px 0 #0008, 0 0 22px #000a; text-wrap: balance; }
.b-toast small { display: block; margin-top: 6px; font: 700 clamp(15px, 4vw, 20px)/1.25 system-ui, sans-serif; color: #fff; text-shadow: 0 1px 6px #000; }
.b-toast.off { opacity: 0; transition: opacity .5s; }
.b-acts { right: max(14px, env(safe-area-inset-right)); bottom: max(18px, env(safe-area-inset-bottom)); display: grid; justify-items: end; gap: 12px; }
.b-acts button { border-radius: 50%; display: grid; place-items: center; align-content: center; gap: 1px; padding: 0; font: 400 15px/1 var(--title); touch-action: none; box-shadow: 0 3px 0 #0006, inset 0 0 0 2px #ffffff2e; }
.b-acts svg { width: 46%; height: auto; }
.b-acts .main { width: 96px; height: 96px; background: var(--accent); color: var(--on-accent); }
.b-acts .run { width: 70px; height: 70px; font-size: 13px; background: var(--second); color: var(--on-accent); position: relative; overflow: hidden; }
.b-acts .run.wait { opacity: .55; }
.b-acts .wide { border-radius: 16px; width: auto; min-height: 46px; padding: 0 16px; grid-auto-flow: column; gap: 8px; font-size: 17px; background: var(--card); color: var(--ink); }
.b-mode { left: 50%; bottom: max(18px, env(safe-area-inset-bottom)); translate: -50% 0; width: min(94vw, 460px); display: flex; gap: 10px; align-items: center; padding: 9px 10px 9px 14px; border-radius: 16px; background: var(--card); box-shadow: 0 4px 22px #0007; }
.b-mode div { flex: 1; min-width: 0; font-size: 14px; line-height: 1.25; }
.b-mode b { font: 400 18px/1.1 var(--title); display: block; color: var(--accent); }
.b-mode button { flex: none; min-height: 48px; background: var(--accent); color: var(--on-accent); font: 400 17px/1 var(--title); }
.b-build, .b-sheet { position: fixed; z-index: 3; left: 50%; bottom: 0; translate: -50% 0; width: min(100vw, 600px); max-height: 68vh; overflow: auto; overscroll-behavior: contain; padding: 12px 12px max(14px, env(safe-area-inset-bottom)); border-radius: 20px 20px 0 0; background: color-mix(in srgb, var(--card) 97%, transparent); box-shadow: 0 -6px 30px #0008; touch-action: pan-y; }
.b-build header, .b-sheet header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.b-build h2, .b-sheet h2 { font-size: 21px; color: var(--accent); }
.b-build header button, .b-sheet header button { min-width: 44px; min-height: 40px; padding: 0 12px; font-size: 20px; line-height: 1; }
.b-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 7px; }
.b-grid button { display: grid; justify-items: center; align-content: start; gap: 1px; padding: 3px 0 7px; border-radius: 13px; background: var(--row); font-size: 12px; line-height: 1.1; min-height: 104px; position: relative; }
.b-grid canvas { width: 100%; max-width: 64px; height: auto; aspect-ratio: 1; }
.b-grid .price { display: flex; flex-wrap: wrap; justify-content: center; gap: 1px 6px; font-size: 12.5px; font-weight: 700; margin-top: 2px; }
.b-grid button.no canvas { filter: grayscale(.9) brightness(.75); }
.b-grid kbd { position: absolute; left: 6px; top: 5px; font: 600 11px/1 system-ui; color: var(--soft); display: none; }
@media (pointer: fine) and (hover: hover) { .b-grid kbd { display: block; } }
.b-sheet p { font-size: 14.5px; line-height: 1.35; }
.steps { display: flex; gap: 6px; margin: 10px 0; }
.steps figure { position: relative; flex: 1 1 0; max-width: 96px; margin: 0; border-radius: 12px; background: var(--row); opacity: 0.72; }
.steps figure.on { opacity: 1; outline: 2.5px solid var(--accent); outline-offset: -1px; } .steps figure.done { opacity: 0.45; }
.steps canvas { display: block; width: 100%; height: auto; } .steps figcaption { position: absolute; left: 7px; top: 4px; font-size: 12.5px; font-weight: 750; }
.b-sheet .stats { display: flex; flex-wrap: wrap; gap: 5px; margin: 8px 0; }
.b-sheet .stats span { padding: 4px 9px; border-radius: 9px; background: var(--row); font-size: 13.5px; font-weight: 650; }
.b-sheet .stats i { font-style: normal; color: #8fe07a; }
.b-sheet .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; }
.b-sheet .row button { flex: 1 1 auto; min-height: 50px; display: flex; align-items: center; justify-content: center; gap: 9px; flex-wrap: wrap; }
.b-sheet .row .yes { background: var(--accent); color: var(--on-accent); }
.b-sheet button:disabled { opacity: .5; cursor: default; }
.b-sheet .row .yes .miss { color: #a3200c; }
.b-sheet ul { display: grid; gap: 6px; margin-top: 9px; }
.b-sheet li { display: flex; align-items: center; gap: 9px; padding: 6px 6px 6px 12px; border-radius: 12px; background: var(--row); }
.b-sheet li > span:first-child { flex: 1; min-width: 0; font-size: 13.5px; line-height: 1.25; }
.b-sheet li b { display: block; font-size: 15px; }
.b-sheet li button { flex: none; display: flex; align-items: center; gap: 7px; font-size: 14px; }
.b-grab { left: 50%; bottom: max(26px, env(safe-area-inset-bottom)); translate: -50% 0; width: min(88vw, 380px); }
.b-grab button { width: 100%; min-height: 108px; border-radius: 24px; background: var(--accent); color: var(--on-accent); font: 400 27px/1.05 var(--title); position: relative; overflow: hidden; touch-action: none; }
.b-grab i { position: absolute; left: 0; bottom: 0; height: 12px; background: var(--second); transition: width .15s; }
.b-list { right: 14px; top: 64px; display: grid; gap: 6px; width: 250px; }
.b-list div { display: flex; align-items: center; gap: 9px; padding: 6px 12px; border-radius: 11px; background: color-mix(in srgb, var(--card) 84%, transparent); font-weight: 700; }
.b-list div.out { opacity: .65; }
.b-list span:nth-child(2) { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (orientation: landscape) { .b-tip { left: 140px; right: 140px; top: calc(max(6px, env(safe-area-inset-top)) + 50px); } .b-build, .b-sheet { max-height: 88vh; } .b-acts .main { width: 84px; height: 84px; } #left { width: 34% !important; } }
.b-sheet h2 small { font: 600 14px/1 system-ui, sans-serif; }
/* Kein Platz für Ansage und Tipp zugleich: die Ansage geht vor */
@media (orientation: landscape) and (max-height: 520px) {
  .b-build { width: min(100vw, 700px); }
  .card.result h1 { font-size: 27px; }
  .b-toast { scale: .62; transform-origin: top; }
  body:has(.b-toast:not(.off)) .b-tip { visibility: hidden; }
  .b-grid { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); }
  .b-grid button { min-height: 92px; }
  .b-grid canvas { max-width: 52px; }
}
body:has(.card.result) .b-toast { display: none; }
`;var ac="#e8b48a",cb="#8a5a33",hb="#4b3020",ub="#8d99a6";function Ad(t){let e=new ee,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])e.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),e.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,ac,.07,.41,s*.29,i(s));e.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,hb,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),e.ball(.165,ac,.015,.87,0,{s:[1,1.05,1]}).ball(.035,ac,.18,.86,0);for(let s of[-1,1])e.ball(.024,"#1c1512",.155,.905,s*.062);if(t==="stroh")e.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else e.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return e.rod([.05,.4,.29],[.3,.56,.3],.018,.018,cb,i(1)).brick(.1,.18,.1,ub,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function Rd(){return{chip:()=>new ee().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new ee().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new ee().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new ee().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new ee().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new ee().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new ee().add(new ee().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new ee().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function Aa(t){let e=new ee;e.rock(.55,t,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,t,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,t,.35,.1,-.5,{jitter:.25}).rock(.3,t,-.45,.08,.5,{jitter:.25});for(let[i,s,r,a]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])e.add(new ee().rock(a,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return e}var db="#6b4c33";function oc(t,e,n,i,s=db,r=.78){let a=new ee().rod([0,0,0],[.04,t*.65,.02],.1,.06,s);for(let[o,l,c,h]of e){if(Math.hypot(o,c)>.2)a.rod([.03,t*.45,0],[o*.8,l*t-h*.3,c*.8],.045,.025,s);a.add(new ee().rock(h,n,0,0,0).build(),n,o,l*t,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,o*9,0]}).ball(h*.82,n,o,l*t+h*.16,c,{top:i,s:[1,r,1]})}return a}function Ye(t,e,n=5,i=.22){let s=new ee;for(let r=0;r<n;r++){let a=r/n*6.3,o=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,t,Math.cos(a)*o,i*.4,Math.sin(a)*o,{top:e,rot:[Math.sin(a)*.35,0,-Math.cos(a)*.35]})}return s}function tr(t,e,n){let i=new ee,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,a,o,l,c]of s)i.add(new ee().rock(l,t,0,0,0).build(),t,r,a,o,{top:e,s:c,jitter:.2,rot:[r*3,n+o*4,0]});return i}var Pi={uTime:{value:0}},fb=`
attribute vec2 aMat; attribute vec4 aPart; attribute vec3 iTeam;
attribute vec4 iAnim; // Wesen: Schrittphase, Gehstärke, Stoß 0..1, Treffer. Gebäude: Baufortschritt, Zielrichtung, Rückstoß, Treffer
uniform float uTime; varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void animate(inout vec3 p, inout vec3 n) {
  float k = floor(aPart.w + .001), wt = min(1., (aPart.w - k) / .98), ph = iAnim.x, w = iAnim.y, t = uTime + instanceMatrix[3].x * 3.;
  vec3 q = p, m = n;
  if (k < .5) return;
  if (k < 2.5) { float a = sin(ph + (k > 1.5 ? 3.1416 : 0.)) * .6 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); q.y += max(0., cos(ph + (k > 1.5 ? 3.1416 : 0.))) * .07 * w; }
  else if (k < 3.5) { float a = iAnim.z > 0. ? sin(iAnim.z * 3.1416) * .62 - .25 * (1. - iAnim.z) : sin(t * 1.4) * .04 + sin(ph * 2.) * .05 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 4.5) { float a = sin(t * 3.1 + p.y * 2.) * .35; q.yz = aPart.yz + rot2(q.yz - aPart.yz, a); }
  else if (k < 6.5) { float s = k < 5.5 ? 1. : -1., a = (sin(t * 9.) * .75 + .15) * s; q.zy = aPart.zy + rot2(q.zy - aPart.zy, a * s * sign(p.z - aPart.z) * 1.); m.zy = rot2(m.zy, a); }
  else if (k < 7.5) { float a = iAnim.z > 0. ? 1.9 - iAnim.z * 2.3 : sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 8.5) { float a = -sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 20.5) { q.x -= iAnim.z * .14; q.xz = aPart.xz + rot2(q.xz - aPart.xz, iAnim.y); m.xz = rot2(m.xz, iAnim.y); }
  else if (k < 21.5) { float a = t * 1.3; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else if (k < 22.5) { float a = -t * 5.; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 23.5) { float a = t * .8; q.y += sin(t * 1.9) * .05 + .03; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else { float h = max(0., p.y - aPart.y); q.xz += vec2(sin(t * 9. + p.y * 7.), cos(t * 7.3 + p.y * 9.)) * h * .22; q.y = aPart.y + h * (1. + sin(t * 11.) * .14); }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}`;function Li(t){let e=t.depth?new Xs({depthPacking:ul}):new ii({vertexColors:!0,transparent:!!t.clear,opacity:t.clear??1,depthWrite:!t.clear});return e.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Pi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+fb).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${t.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${t.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!t.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burg"+JSON.stringify(t),e}var pb=new Lt("#ffffff");class lc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(t,e,n,i){this.geo=t;this.scene=e;if(this.mesh=new Os(t,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),e.add(this.mesh)}grow(t){let e=(i,s)=>{let r=new Float32Array(t*s);if(i)r.set(i.array);let a=new Kn(r,s);return a.setUsage(bl),a};this.cap=t,this.mats=e(this.mats,16),this.team=e(this.team,3),this.anim=e(this.anim,4);let n=new Se;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(t,e,n,i,s,r=pb,a=0,o=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,m=this.n*16,x=Math.cos(i),_=Math.sin(i),p=Math.cos(u),f=Math.sin(u);d[m]=x*p*s,d[m+1]=f*s,d[m+2]=-_*p*s,d[m+3]=0,d[m+4]=-x*f*h,d[m+5]=p*h,d[m+6]=_*f*h,d[m+7]=0,d[m+8]=_*s,d[m+9]=0,d[m+10]=x*s,d[m+11]=0,d[m+12]=t,d[m+13]=e,d[m+14]=n,d[m+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.mats,this.team,this.anim])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}class os{size;list=[];where=new Map;falling=[];group=new _n;constructor(t=12){this.size=t}kind(t,e,n){return this.list.push({geo:t,mat:e,depth:n,chunks:new Map})-1}put(t,e,n,i,s,r,a,o=a){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[t].chunks,h=new le().compose(new O(n,i,s),new ze().setFromAxisAngle(new O(0,1,0),r),new O(a,o,a)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:e,m:h})}finish(){for(let t of this.list)for(let e of t.chunks.values()){let n=new Se;for(let s in t.geo.attributes)n.setAttribute(s,t.geo.attributes[s]);n.setIndex(t.geo.index),n.setAttribute("iTeam",new Kn(new Float32Array(e.length*3).fill(1),3)),n.setAttribute("iAnim",new Kn(new Float32Array(e.length*4),4));let i=new Os(n,t.mat,e.length);if(e.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,t.depth)i.castShadow=!0,i.customDepthMaterial=t.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(t,e=!1){let n=this.where.get(t);if(!n)return;this.where.delete(t),this.falling.push({...n,t:e?1:0,dir:t*2.4})}tick(t){for(let e of this.falling){e.t+=t*1.1;let n=new O,i=new ze,s=new O;if(e.m.decompose(n,i,s),e.t>=1)s.setScalar(0);else{let r=e.t*e.t*1.5;if(i.premultiply(new ze().setFromAxisAngle(new O(Math.cos(e.dir),0,Math.sin(e.dir)),r)),e.t>.8)s.multiplyScalar((1-e.t)*5)}e.mesh.setMatrixAt(e.i,new le().compose(n,i,s)),e.mesh.instanceMatrix.needsUpdate=!0}for(let e=this.falling.length-1;e>=0;e--)if(this.falling[e].t>=1)this.falling.splice(e,1)}}var mb=.42;class cc{theme;big;canvas=document.createElement("canvas");gl;scene=new Yr;cam=new Ve(36,1,1,260);sun=new fa;air=new ha;batches=new Map;world=new _n;scenery=new os;blocks=new os;ground;chips=[];flights=[];mats={solid:Li({}),rise:Li({rise:!0}),sway:Li({sway:!0}),clear:Li({clear:.45}),depth:Li({depth:!0}),depthRise:Li({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(t,e){this.theme=t;this.big=e;this.gl=new ic({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Rs,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Fr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Lt(t.sky),this.scene.fog=new Fs(t.sky,...t.haze),this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(t.air),this.air.groundColor.set(t.earth),this.air.intensity=t.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(t,e,n="solid"){if(!this.batches.has(t))this.batches.set(t,new lc(e().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(t){return this.batches.has(t)}at(t){return this.batches.get(t)}begin(){for(let t of this.batches.values())t.begin()}tile(t,e){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(t),a=Math.floor(e);return r<0||a<0||r>=n||a>=i?5:s[a*n+r]}height(t,e){let n=t-.5,i=e-.5,s=Math.floor(n),r=Math.floor(i),a=(h)=>h*h*(3-2*h),o=a(n-s),l=a(i-r),c=(h,u)=>this.tile(h,u)===2?mb:0;return(c(s,r)*(1-o)+c(s+1,r)*o)*(1-l)+(c(s,r+1)*(1-o)+c(s+1,r+1)*o)*l}build(t){this.ground=t,this.world.traverse((L)=>{if(L instanceof Ue)L.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:e,h:n,tiles:i,zone:s}=t,r=this.theme,a=11,o=2,l=e*o+1,c=n*o+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),m=[],x=(L)=>new Lt(L),_=r.soil.map((L)=>L.map(x)),p=r.hill.map((L)=>L.map(x)),f=r.rock.map(x),M=x(r.mud),b=x(r.road),y=x(r.bed),v=new Lt,w=new Lt;for(let L=0;L<c;L++)for(let U=0;U<l;U++){let D=U/o,k=L/o,V=L*l+U,z=Pe(D/2.2,k/2.2,a),tt=Pe(D/6,k/6,a+1),q=Pe(D*1.7,k*1.7,a+2),j=!0,ct=!0,lt=0;v.setRGB(0,0,0);for(let[Dt,mt]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let Kt=Math.max(0,Math.min(e-1,Math.floor(D+Dt))),Gt=Math.max(0,Math.min(n-1,Math.floor(k+mt))),Pt=i[Gt*e+Kt],Yt=s[Gt*e+Kt]%_.length;if(Pt!==5)j=!1;if(Pt!==4)ct=!1;if(w.copy(_[Yt][0]).lerp(_[Yt][1],Math.max(0,Math.min(1,z*.75+tt*.7-.25))),Pt===2)w.copy(p[Yt][0]).lerp(p[Yt][1],z);else if(Pt===3)w.lerp(b,.55+q*.45);else if(Pt===1)w.lerp(M,.8+q*.2);else if(Pt===4)w.copy(y);else if(Pt===5)w.lerp(f[Yt],.8);v.add(w),lt++}v.multiplyScalar(1/lt*(.9+q*.2));let et=this.height(D,k)+(z-.5)*.07,at=!j&&!ct&&this.touches(D,k,4),Et=at?(Pe(D*1.1,k*1.1,a+3)-.5)*.8:0,It=at?(Pe(D*1.1+30,k*1.1,a+4)-.5)*.8:0;if(h[V*3]=D+Et,h[V*3+2]=k+It,h[V*3+1]=j?et+.45+tt*.5+q*.3:ct?-.5:at?-.06:et,u.set([v.r,v.g,v.b],V*3),d[V*2]=D/5,d[V*2+1]=k/5,U<l-1&&L<c-1)m.push(V,V+l,V+1,V+1,V+l,V+l+1)}let g=new Se;g.setAttribute("position",new Ne(h,3)),g.setAttribute("color",new Ne(u,3)),g.setAttribute("uv",new Ne(d,2)),g.setIndex(m),g.computeVertexNormals();let S=new Ue(g,new ii({vertexColors:!0,map:gb(this.gl)}));if(S.receiveShadow=!0,this.world.add(S),r.paving&&t.deco)this.pave(h,m,l,o);let A=new Ue(new Ti(e*5,n*5).rotateX(-Math.PI/2),new ii({color:f[0]}));A.position.set(e/2,-.3,n/2),this.world.add(A);let I=[],C=[];for(let L=0;L<n;L++)for(let U=0;U<e;U++){let D=!1;for(let V=-1;V<=1&&!D;V++)for(let z=-1;z<=1;z++)if(i[(L+V)*e+U+z]===4&&U+z>=0&&U+z<e)D=!0;if(!D)continue;let k=I.length/3;I.push(U,0,L,U,0,L+1,U+1,0,L,U+1,0,L+1),C.push(k,k+1,k+2,k+2,k+1,k+3)}if(C.length){let L=new Se;L.setAttribute("position",new ge(I,3)),L.setIndex(C),L.computeVertexNormals();let U=new Ue(L,xb(r.water));U.position.y=-.15,U.receiveShadow=!0,this.world.add(U)}this.dress()}pave(t,e,n,i){let{w:s,h:r,tiles:a,zone:o}=this.ground,l=this.ground.deco,c=this.theme.paving,h=c.worn.map(([,m])=>new Lt(m)),u=t.length/3,d=this.world.children[0].geometry.getAttribute("normal");for(let m of c.types){let x=new Float32Array(u*4),_=new Float32Array(u*2),p=(v,w)=>v>=0&&w>=0&&v<s&&w<r&&l[w*s+v]===m&&a[w*s+v]<8&&a[w*s+v]!==4,f=[];for(let v=0;v<u;v++){let w=v%n/i,g=Math.floor(v/n)/i,S=Math.min(s-1,Math.floor(w)),A=Math.min(r-1,Math.floor(g)),I=o[A*s+S]%c.worn.length,C=[[0,0],[-1,0],[0,-1],[-1,-1]].filter(([U,D])=>{let k=Math.floor(w+(U?-.01:.01)),V=Math.floor(g+(D?-.01:.01));return!p(k,V)&&a[V*s+k]!==8&&a[V*s+k]!==10}).length,L=Pe(w/1.8,g/1.8,33)*.75+Pe(w/.7,g/.7,34)*.25;_[v*2]=w/4,_[v*2+1]=-g/4,x.set([h[I].r,h[I].g,h[I].b,Math.max(0,Math.min(1,(c.worn[I][0]-L)*5+.5))*(C?.45:1)],v*4)}for(let v=0;v<e.length;v+=6){let w=e[v];if(p(Math.floor(w%n/i+.01),Math.floor(Math.floor(w/n)/i+.01)))for(let g=0;g<6;g++)f.push(e[v+g])}if(!f.length)continue;let M=new Se;M.setAttribute("position",new Ne(t,3)),M.setAttribute("normal",d),M.setAttribute("color",new Ne(x,4)),M.setAttribute("uv",new Ne(_,2)),M.setIndex(f);let b=this.floors.get(m);if(!b)b=new Bs(c.draw(m)),b.wrapS=b.wrapT=Ps,b.colorSpace=Ds,b.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.floors.set(m,b);let y=new Ue(M,new ii({vertexColors:!0,map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));y.receiveShadow=!0,y.renderOrder=-1,this.world.add(y)}}floors=new Map;touches(t,e,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(t+i,e+s)===n)}dress(){let{w:t,h:e,tiles:n,zone:i}=this.ground,s=this.theme,r=Ks(77),a=this.scenery=new os,{solid:o,sway:l,depth:c}=this.mats,h=(b,y=o,v=c)=>b.map((w)=>a.kind(w().build(),y,v)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),m=h(s.wall),[x,_,p]=h([s.prop,s.rubble,s.vein]),f=s.decor.map((b)=>h(b,l,null));for(let b=0;b<e;b++)for(let y=0;y<t;y++){let v=b*t+y,w=n[v],g=i[v],S=y+.5,A=b+.5,I=()=>(r()-.5)*.35,C=this.height(S,A);if(w===6){let L=u[g%u.length];a.put(L[Math.floor(r()*L.length)],v,S+I(),C,A+I(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(w===5){let L=3;for(let D=1;D<3&&L===3;D++)for(let[k,V]of[[D,0],[-D,0],[0,D],[0,-D]])if(this.tile(S+k,A+V)!==5){L=D;break}if(L>2&&r()<.45)continue;let U=.85+r()*.3+L*.1;a.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,S+I()*.5,L>1?.3:-.05,A+I()*.5,r()*6.3,U,U*(.8+L*.28+Pe(y/3,b/3,5)*.7))}else if(s.dress&&(w===8||w===10))continue;else if(w===8){let L=Pe(y/2.3,b/2.3,9);a.put(m[Math.min(m.length-1,Math.floor(L*1.15*m.length))],-1,S,C,A,Math.floor(r()*4)*Math.PI/2,1,.8+Pe(y/1.7,b/1.7,4)*.65)}else if(w===10)a.put(x,-1,S,C,A,r()*6.3,1,.6+r()*.7);else if(w===9)a.put(_,v,S,C,A,r()*6.3,.9+r()*.25);else if(w<4&&w!==3&&w!==1&&r()<s.decorChance[g%s.decorChance.length]*(this.ground.deco?.[v]?.3:1)){let L=f[g%f.length];if(L.length)a.put(L[Math.floor(r()*L.length)],-1,S+I()*2,C,A+I()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<e+7;b+=2)for(let y=-7;y<t+7;y+=2){if(y>-1&&b>-1&&y<t&&b<e)continue;let v=1.5+r()*.9;a.put(d[Math.floor(r()*d.length)],-1,y+r(),.1,b+r(),r()*6.3,v,v*(.9+r()*.7))}for(let[b,y]of this.ground.veins)a.put(p,y*t+b+1e6,b+1,this.height(b+1,y+1),y+1,r()*6.3,1);let M=this.blocks=new os(18);s.dress?.({ground:this.ground,kind:(b,y)=>M.kind(b().build(),o,y?null:c),put:(b,y,v,w,g)=>M.put(b,-1,y,v,w,g,1),find:(b,y,v,w,g,S)=>M.put(b,y,v,w,g,S,1),height:(b,y)=>this.height(b,y)}),this.world.add(a.finish(),M.finish())}cover(t){this.blocks.drop(t,!0)}clear(t,e=!1){this.ground.tiles[t]=0,this.scenery.drop(t,e)}burst(t,e,n,i,s,r,a=.12,o=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=o*(.6+Math.random()*.6);this.chips.push({x:t,y:e,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:a*(.6+Math.random()*.7),color:new Lt(r[c%r.length]),g:l})}}effects(t){let e=this.at("chip");for(let n of this.chips){if(n.left-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=n.g*t,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)e.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=t*1e3;let s=Math.min(1,i.t/i.time),[r,a,o]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(a-i.y0)*s+l,u=i.z0+(o-i.z0)*s;if(s>=1){i.end?.(r,a,o),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,o-i.z0)||1,m=(a-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(o-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(m))}}render(t,e,n,i=0){if(Pi.uTime.value=(Pi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(t*this.ratio)||this.canvas.height!==Math.round(e*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(t,e,!1);let s=this.eye,r=e-i,a=Math.tan(this.cam.fov*Math.PI/360),o=t/r,l=(o<1?s.span/o:s.span)/(2*a)*(e/r)*(o<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Pi.uTime.value*61)*c,u=Math.cos(Pi.uTime.value*53)*c;this.cam.aspect=t/e,this.cam.setViewOffset(t,e,0,i/2,t,e),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let m=Math.min(60,s.span*(o<1?.75/o:.75*o)+5),x=m*2/this.sun.shadow.mapSize.x,_=Math.round(s.x/x)*x,p=Math.round(s.y/x)*x,f=this.sun.shadow.camera;if(this.sun.position.set(_-22,40,p+13),this.sun.target.position.set(_,0,p),f.right!==m)f.left=f.bottom=-m,f.right=f.top=m,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.blocks.tick(n),this.effects(n);for(let M of this.batches.values())M.end();this.gl.render(this.scene,this.cam)}adapt(t){if(this.frames++,this.spent+=t,this.spent<2)return;let e=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=e<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new O;screen(t,e,n,i,s){return this.v.set(t,n,e).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(t,e,n,i){let s=0,r=0,a=0;for(let o=0;o<3;o++){this.v.set(t/n*2-1,-(e/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(a-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,a=this.height(s,r)}return[s,r]}portrait(t,e,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),a=this.at(t);r.width=r.height=e,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();a.begin(),a.add(0,0,0,-.5,1,new Lt(i),1,.6),a.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let o=a.mesh.geometry.boundingSphere??(a.mesh.geometry.computeBoundingSphere(),a.mesh.geometry.boundingSphere),l=new Ve(24,1,.1,60),c=o.radius*2.35/n+.4;return l.position.set(o.center.x+c*1.1,o.center.y+c*1.15,o.center.z+c*1.9),l.lookAt(o.center),this.gl.setPixelRatio(1),this.gl.setSize(e,e,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,a.begin(),a.end(),r}}function gb(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=Ks(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(o,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(o+u>-c&&o+u<512+c&&l+d>-c&&l+d<512+c)h(o+u,l+d)};for(let o=0;o<120;o++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let m=i.createRadialGradient(u,d,0,u,d,l);m.addColorStop(0,`rgba(${c},${c},${c},${h})`),m.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=m,i.fillRect(u-l,d-l,l*2,l*2)})}for(let o=0;o<5200;o++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let a=new Bs(n);return a.wrapS=a.wrapT=Ps,a.colorSpace=Ds,a.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),a}function xb(t){let e=new oa({color:t,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return e.onBeforeCompile=(n)=>{n.uniforms.uTime=Pi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},e}var hc=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],bb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',_b='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',Ra=(t,e)=>t.map((n,i)=>n?`<span class="good${e&&e[i]<n?" miss":""}">${hc[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',Cd=(t)=>t.toLocaleString("de",{maximumFractionDigits:1});class uc{v;icons=[];inset=0;root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(t){return this.root.querySelector(t)}constructor(t){this.v=t;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${_b}<span>Sprint</span></button><button class="main" data-b="menu">${bb}<span>Bauen</span></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let e of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(e).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(e)=>{let n=e.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(e.preventDefault(),n.dataset.b==="run")t.send({c:"run"}),pn(12);else if(n.dataset.c)t.send({c:n.dataset.c}),pn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("click",(e)=>{let n=e.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Le("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")t.send({c:"up",id:t.picked});else if(i.b==="all")t.send({c:"up",id:t.picked,all:1});else if(i.b==="sell")t.send({c:"sell",id:t.picked}),this.cancel();else if(i.b==="tech")t.send({c:"tech",n:s});else if(i.b==="trade")t.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")t.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${t.name(Number(i.a))}`)})}set(t,e){let n=this.el(t);if(this.html.get(n)===e)return!1;return this.html.set(n,e),n.innerHTML=e,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let t of this.root.children)t.hidden=!t.classList.contains("b-toast");this.open=""}toast(t,e=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${oe(t)}</p>${e?`<small>${oe(e)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(t){let e=this.list()[t];if(e===void 0||!this.open_(e))return;this.v.choose(e),this.show("")}placed(){let t=this.v.game.defs.builds[this.v.placing];if(!t.shot||t.most)this.cancel()}show(t){if(this.open=t,t!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((t,e)=>t.hidden?[]:[e])}mine(t){let e=this.v.game.defs.builds.findIndex((n)=>n.id===t);return Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you&&n[7]).length}open_(t){let e=this.v.game.defs.builds[t];return(!e.need||this.mine(e.need)>0)&&(!e.most||Object.values(this.s.b).filter((n)=>n[0]===t&&n[5]===this.v.you).length<e.most)}update(t){this.s=t;let e=this.v,{you:n,game:i}=e,s=i.defs,r=n>=0&&!t.over,a=i.info(t,e),o=t.r[n],l=r?i.grab?.(t,e)??null:null;if(this.el(".b-top").hidden=t.over,t.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(o?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${o.map((m,x)=>`<span class="good">${hc[x]}${m}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${oe(a.title)}</b><small>${oe(a.text)}</small></span></div>`+(o?`<div class="chip" aria-label="Herzen">${yb(t.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||e.placing>=0||!!this.open;let c=n>=0?t.h[n][8]:0;if(this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0),this.el(".b-grab").hidden=!l,l){let m=this.el(".b-grab button");if(m.dataset.c=l.c,this.set(".b-grab button",`${oe(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||e.placing>=0)e.placing=-1,this.open=""}let h=r&&!l?i.tip(t,e):"";if(h!==this.tipText)this.tipText=h,this.tipUntil=performance.now()+14e3,this.set(".b-tip",h?`<p>${oe(h)}</p>`:"");this.el(".b-tip").hidden=!h||performance.now()>this.tipUntil||!!this.open||e.placing>=0;let u=this.el(".b-list");if(u.hidden=n>=0,n<0)this.set(".b-list",t.h.map((m,x)=>`<div class="${m[5]?"out":""}"><span class="dot" style="background:${tn[e.lobby.seats[x]?.color??7]}"></span><span>${oe(e.name(x))}</span><small>${t.k[x][0]} erlegt</small></div>`).join(""));let d=this.el(".b-mode");if(d.hidden=!(r&&e.placing>=0&&!this.open),!d.hidden){let m=s.builds[e.placing],x=m.size===1&&!m.shot&&!m.lure;this.set(".b-mode",`<div><b>${oe(m.name)}</b>${Ra(Ta(m,0,this.factor(e.placing,0)),o)} ${x?"Felder antippen oder Linie ziehen":m.vein?"Goldader antippen":m.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(t,e,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,t,e,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}build(t){let e=this.el(".b-build");if(e.hidden=!t||this.open!=="build",e.hidden)return;let n=this.s.r[this.v.you],i=`<header><h2>Was baust du?</h2><button data-b="close" aria-label="Schließen">×</button></header><div class="b-grid">${this.list().map((s,r)=>{let a=this.v.game.defs.builds[s],o=Ta(a,0,this.factor(s,0)),l=this.open_(s),c=l?"":a.need&&!this.mine(a.need)?"braucht Werkstatt":"schon gebaut";return`<button data-b="pick" data-n="${r}" data-k="${s}" class="${l&&Qs(n,o)?"":"no"}"${l?"":" disabled"} title="${oe(a.text)}"><kbd>${r<10?(r+1)%10:""}</kbd>${oe(a.name)}<span class="price">${c?`<small>${c}</small>`:Ra(o,n)}</span></button>`}).join("")}</div>`;if(this.set(".b-build",i))for(let s of e.querySelectorAll("[data-k]"))s.querySelector("kbd").after(Id(this.icons[Number(s.dataset.k)][0]))}sheet(t){let e=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(e.hidden=!t||this.open!=="goods"&&!(this.open==="pick"&&n.picked),e.hidden)return;let r=i.r[n.you],a=n.game.lab(i,n),o=(v)=>`<header><h2>${v}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=e.scrollTop,c=()=>`<ul>${s.goods.flatMap((v,w)=>s.goods.map((g,S)=>w===S?"":`<li><span>${Ea[0]} ${v} gegen ${Ea[1]} ${g}</span><button data-b="trade" data-a="${w}" data-n="${S}"${a&&r[w]>=Ea[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let v=n.lobby.seats.map((w,g)=>g===n.you?"":`<li><span><b>${oe(w.name)}</b>${i.r[g].map((S,A)=>`${S} ${s.goods[A]}`).join(", ")}</span>${s.goods.map((S,A)=>`<button data-b="gift" data-a="${g}" data-n="${A}" aria-label="${rc} ${s.goods[A]} schenken"${r[A]>0?"":" disabled"}>${hc[A].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${o("Vorräte")}<p>${rc} verschenken: auf den Rohstoff tippen.</p><ul>${v}</ul><p style="margin-top:12px">${a?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${a?c():""}`))e.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],m=h[5]===n.you,x=u.cost[d+1]?Ta(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,_=m?Object.values(i.b).filter((v)=>v[0]===h[0]&&v[5]===n.you&&v[3]<=d).length:0,p=(v,w,g="")=>{let S=w(d),A=x?w(d+1):void 0;return S===void 0?"":`<span>${v} ${Cd(S)}${g}${A!==void 0&&A!==S?` <i>→ ${Cd(A)}${g}</i>`:""}</span>`},f=p("Haltbarkeit",(v)=>u.hp[v])+p("Schaden",(v)=>u.shot?.[v].dmg)+p("Reichweite",(v)=>u.shot?.[v].range)+p("Gift je Sekunde",(v)=>u.shot?.[v].burn?.[0])+p("Bremst um",(v)=>{let w=u.shot?.[v].slow?.[0];return w===void 0?void 0:Math.round((1-w)*100)}," %")+p("Gold je Sekunde",(v)=>u.make?.[v][0])+p(`${s.goods[u.take?.good??1]} je Sekunde`,(v)=>u.take?.rate[v])+p("Flickt je Sekunde",(v)=>u.mend?u.mend.share[v]*100:void 0," %")+p("Stacheln",(v)=>u.thorns?.[v]),M=m&&a&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${oe(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((v,w)=>{let g=i.tech[n.you][w],S=v.cost[g];return`<li><span><b>${oe(v.name)} ${g}/${v.cost.length}</b>${oe(v.text)}</span>${S?`<button data-b="tech" data-n="${w}"${Qs(r,S)?"":" disabled"}>${Ra(S,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",b=n.game.note?.(i,n,n.picked)??"",y=`${o(`${oe(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${oe(u.text)}${b&&b!=="lab"?` ${oe(b)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${m?"":` Gehört ${oe(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((v,w)=>`<figure data-l="${w}"${w===d?' class="on"':w<d?' class="done"':""}><figcaption>${w+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${f}</div>${m?`<div class="row">${x?`<button class="yes" data-b="up"${h[6]<100||!Qs(r,x)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${Ra(x,r)}`}</button>${_>1?`<button data-b="all"${Qs(r,x)?"":" disabled"}>Alle ${_} ausbauen</button>`:""}`:u.hp.length>1?"<button disabled>Höchste Stufe</button>":""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${M}`;if(this.set(".b-sheet",y)){for(let v of e.querySelectorAll(".steps [data-l]"))v.prepend(Id(this.icons[h[0]][Number(v.dataset.l)]));e.scrollTop=l}}}var Id=(t)=>{let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e},yb=(t)=>Array.from({length:js},(e,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${t>=n+.95?"#ff5470":t>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var dc=new Lt("#ffffff");class fc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];me=null;constructor(t){this.game=t;let e=document.createElement("style");e.textContent=Ed,document.head.append(e),window.burg=this}get you(){return this.lobby.you}send(t){window.kit.send({t:"in",...t})}name(t){return this.lobby.seats[t]?.name??"?"}start(t,e){this.lobby=e,this.seen=0,this.land={...t,tiles:Sa(t.tiles),zone:Sa(t.zone),deco:t.deco?Sa(t.deco):void 0},this.taken=new Int32Array(t.w*t.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=0,this.placing=-1,this.picked=0,this.me=null;let n=e.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new cc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[a,o]of Object.entries({...Rd(),...this.game.more}))i.model(a,o);i.model("hero",()=>Ad(this.game.hat)),r.forEach((a,o)=>i.model("m"+o,this.game.mobs[a.id])),s.forEach((a,o)=>{a.hp.forEach((l,c)=>i.model(`b${o}-${c}`,()=>this.game.build(a.id,c),"rise")),i.model("g"+o,()=>this.game.build(a.id,0),"clear")}),this.panel??=new uc(this),this.panel.icons=s.map((a,o)=>a.hp.map((l,c)=>i.portrait(`b${o}-${c}`,128,1.3,"#ffb52e")))}if(this.stage.build(this.land),this.drawMini(),this.colors=e.seats.map((i)=>new Lt(tn[i.color])),this.stage.eye.x=t.w/2,this.stage.eye.y=t.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}snap(t,e){if(this.lobby=e,this.s=t,e.seats.length!==this.colors.length||this.seen===0)this.colors=e.seats.map((n)=>new Lt(tn[n.color]));for(let n in t.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in t.b){let i=t.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++){let a=(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size;this.taken[a]=Number(n),this.stage.cover(a)}}if(this.picked&&!t.b[this.picked])this.picked=0;for(let n of t.ev)this.happen(n,t);this.panel.update(t)}near(t,e){let n=Math.hypot(t-this.stage.eye.x,e-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(t,e,...n){let i=this.near(t,e);if(i>.06)Le(n[0],n[1],n[2],n[3],n[4]*i)}float(t,e,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:t,y:e,z:s,text:n,color:i,t:0})}happen(t,e){let[n,i,s,r,a,o]=t,l=this.stage,c=this.game.defs;if(n==="shot"){let h=e.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,m=h[2]+u.size/2,x=this.tower(String(i)),_=this.game.fly[u.id],p=l.height(d,m)+(u.size>1?1.3:1.25+h[3]*.1);if(x.aim=Math.atan2(r-m,s-d),x.kick=1,!_){this.bolts.push({a:[d,p+.15,m],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,m,"sawtooth",1900,240,.16,.06);return}let[f,M,b]=_,y=(u.shot?.[h[3]].splash??0)>0,v=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:p,z0:m,arc:M*Math.min(1,Math.hypot(s-d,r-m)/5),t:0,time:Math.max(60,a),size:b,to:()=>{let w=this.bodies.get("m"+o);if(w)v[0]=w.x,v[2]=w.y,v[1]=l.height(w.x,w.y)+.45;return v},end:(w,g,S)=>{let A=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:y?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(w,g,S,y?12:3,y?3.2:1.6,A,y?.14:.07,.5),y)this.play(w,S,"noise",700,90,.28,.16)}}),u.size>1||M>1)this.play(d,m,"noise",420,120,.16,.1);else this.play(d,m,"triangle",520,210,.07,.05)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,a)+.5,a],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),a===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),a===this.you)pn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${a} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Le("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Le("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(t,e,this)}tower(t){let e=this.towers.get(t);if(!e)this.towers.set(t,e={aim:.6,kick:0,hit:0,hp:100});return e}draw(t,e,n,i,s,r){if(!this.stage)return;let a=this.stage,o=innerWidth,l=innerHeight,c=l>o&&this.you>=0,h=c?l-e.h:0,u=this.game.defs;this.size={w:o,h:l,lift:h*.62},a.begin(),i.h.forEach((x,_)=>{let p=n.h[_]??x,f=Math.hypot(x[0]-p[0],x[1]-p[1])>3,M=f?x[0]:hi(p[0],x[0],s),b=f?x[1]:hi(p[1],x[1],s),y=this.body("h"+_,M,b,x[4],r,7.5),v=x[3];if(_===this.you)this.me={x:M,y:b};let w=this.standing(M,b),g=v>1?1-Di()*(v===4?2.4:1.8)%1:0;if(v>1&&g<.12&&y.act<=0){y.act=.3;let A=M+Math.cos(x[2])*.7,I=b+Math.sin(x[2])*.7;a.burst(A,w+.5,I,2,1.3,v===2?["#c99a5c","#7da044"]:v===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(M,b,v===2?"noise":"triangle",v===2?800:900,v===2?200:500,.06,.07)}if(y.act-=r,!(x[6]&&!x[5]&&Math.sin(Di()*22)>.2))a.at("hero").add(M,w,b,-Ba(p[2],x[2],s),1,this.colors[_]??dc,y.phase,y.walk,g,y.hit,1,x[5]&&this.game.lies?1.35:0);if(x[7]&&Math.random()<r*30)a.burst(M,.1,b,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let x in i.m){let _=i.m[x],p=n.m[x]??_,f=hi(p[1],_[1],s),M=hi(p[2],_[2],s),b=u.mobs[_[0]],y=this.body("m"+x,f,M,_[4],r,4.6/Math.sqrt(b.size+.2));if(d.add("m"+x),_[5]&16&&y.act<=0)y.act=1;if(y.act>0)y.act=Math.max(0,y.act-r*2.6);let v=_[5]&1?this.game.muddy?3:1.2:_[5]&2?2.2:Math.min(1,y.hit),w=a.height(f,M)+(b.fly?1.25+Math.sin(Di()*2.5+Number(x))*.12:0);if(a.at("m"+_[0]).add(f,w,M,-Ba(p[3],_[3],s),1,dc,y.phase,y.walk,y.act,v,1,_[5]&4?Math.sin(Di()*30)*.05:0),_[5]&8){if(Math.random()<.6)a.burst(f-Math.cos(_[3]),.15,M-Math.sin(_[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(b.size>.8&&y.walk>.5&&Math.sin(y.phase)>.97){let g=this.near(f,M);if(b.size>1)a.shake=Math.max(a.shake,.3*g);this.play(f,M,"sine",62,34,.14,.2)}}for(let x of this.bodies.keys())if(x[0]==="m"&&!d.has(x))this.bodies.delete(x);for(let x in i.b){let _=i.b[x],p=u.builds[_[0]],[f,M]=p.id==="wall"?this.joint(_[1],_[2]):[void 0,0],b=`b${_[0]}-${_[3]}${f===void 0?"":"-"+f}`,y=_[1]+p.size/2,v=_[2]+p.size/2,w=this.tower(x);if(!a.has(b))a.model(b,()=>this.game.build(p.id,_[3],f),"rise");w.kick=Math.max(0,w.kick-r*5),w.hit=Math.max(0,w.hit-r*5);let g=p.size>1&&!p.shot?-1.5708:M*-1.5708;a.at(b).add(y,a.height(y,v),v,g,1,this.colors[_[5]]??dc,_[7]?1:_[6]/100,w.aim,w.kick,w.hit*.7)}for(let x of this.towers.keys())if(!i.b[x])this.towers.delete(x);let m=i.q[this.you];if(m)for(let x=1;x<m.length;x+=3)this.phantom(m[x],m[x+1],m[x+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),a.render(o,l,r,this.size.lift),this.overlay(t,i,r)}joint(t,e){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],m=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return m?m.id==="wall"?2:m.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},a=r(t+1,e),o=r(t,e+1),l=r(t-1,e),c=r(t,e-1);return gd(a+Math.min(l,1)>1&&a>0,o+Math.min(c,1)>1&&o>0,l+Math.min(a,1)>1&&l>0,c+Math.min(o,1)>1&&c>0)}phantom(t,e,n,i){let s=this.game.defs.builds[t].size/2,r=this.game.defs.builds[t].id==="wall";this.stage.at("g"+t).add(e+s,this.stage.height(e+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[t].shot?-1.5708:r?this.joint(e,n)[1]*-1.5708:0,1,new Lt(i),1,.6,0,0)}standing(t,e){let n=this.taken[Math.floor(e)*this.land.w+Math.floor(t)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(t%1,1-t%1,e%1,1-e%1)*4);return this.stage.height(t,e)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(t,e,n,i,s,r){let a=this.bodies.get(t);if(!a)this.bodies.set(t,a={x:e,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let o=Math.min(.5,Math.hypot(e-a.x,n-a.y)),l=o/Math.max(s,.001);return a.phase+=o*r,a.walk+=(Math.min(1,l/1.2)-a.walk)*Math.min(1,s*10),a.x=e,a.y=n,a.hit=i<a.hp?1:Math.max(0,a.hit-s*7),a.hp=i,a}keep(t,e,n){let i=Math.min(e/2,Math.max(0,n));return Math.max(i,Math.min(e-i,t))}camera(t,e){let n=this.stage.eye,i=(d)=>1-Math.exp(-e*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[m,x]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],_=Math.hypot(m-n.x,x-n.y)>14,p=_?1:i(this.fingers.size?30:9);n.x+=(m-n.x)*p,n.y+=(x-n.y)*p,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=e,s.until<=0||s.mob&&!t.m[s.mob]&&s.until>1.5){let d=1.5,m=s.mob;s.mob="";for(let x in t.m){let _=t.m[x],p=_[5]&16?1.5:0;for(let f in t.m){let M=t.m[f];if(Math.abs(M[1]-_[1])<6&&Math.abs(M[2]-_[2])<6)p+=r[M[0]].size}if(p<1)continue;for(let f in t.b){let M=t.b[f];if(Math.abs(M[1]-_[1])<4&&Math.abs(M[2]-_[2])<4){p+=2;break}}for(let f of t.h)if(!f[5]&&Math.hypot(f[0]-_[1],f[1]-_[2])<6)p+=2;if(x===m)p+=1;if(p>d)d=p,s.mob=x}if(!s.mob){s.i=(s.i+1)%t.h.length;for(let x=0;x<t.h.length&&t.h[s.i][5];x++)s.i=(s.i+1)%t.h.length}s.until=s.mob?6:9}let a=t.m[s.mob],o=[...t.h[s.i]??[]];if(!a&&!o.length)return;if(!a){let d=0,m=0,x=0;for(let _ in t.b){let p=t.b[_];if(p[5]===s.i)d++,m+=p[1],x+=p[2]}if(d>2)o[0]=m/d+.5,o[1]=x/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(a?a[1]:o[0],this.land.w,l-5),h=this.keep(a?a[2]:o[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(t,e,n){return this.stage.screen(t,e,n+this.stage.height(t,e),this.size.w,this.size.h)}ring(t,e,n,i,s,r="",a=2,o=[]){t.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(e+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?t.lineTo(h.x,h.y):t.moveTo(h.x,h.y)}if(t.setLineDash(o),r)t.fillStyle=r,t.fill();t.lineWidth=a,t.strokeStyle=s,t.stroke(),t.setLineDash([])}guide(t,e,n,i,s,r=1.4){let a=this.at(e,n,r),{w:o,h:l,lift:c}=this.size,u=l-c-20,m=Math.max(13,Math.min(18,o/30));if(a.on&&a.x>26&&a.x<o-26&&a.y>96&&a.y<u){Ui(t,i,a.x,a.y-8+Math.sin(Di()*4)*3,m,s),t.fillStyle=s,t.beginPath(),t.moveTo(a.x-6,a.y+5),t.lineTo(a.x+6,a.y+5),t.lineTo(a.x,a.y+13),t.fill();return}if(!this.me)return;let x=Math.atan2(n-this.me.y,e-this.me.x),_=o/2,p=(96+u)/2,f=Math.min((o/2-26-14)/Math.max(.01,Math.abs(Math.cos(x))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(x)))),M=_+Math.cos(x)*f,b=p+Math.sin(x)*f;t.save(),t.translate(M,b),t.rotate(x),t.fillStyle=s,t.strokeStyle="rgba(0,0,0,.6)",t.lineWidth=3,t.beginPath(),t.moveTo(15,0),t.lineTo(-7,-11),t.lineTo(-2,0),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.restore();let y=t.measureText(i).width/2+8;Ui(t,i,Math.max(y,Math.min(o-y,M-Math.cos(x)*30)),b-Math.sin(x)*26+(Math.abs(Math.sin(x))<.5?20:0),m*.85,s)}bar(t,e,n,i,s,r,a=5){t.fillStyle="rgba(10,8,6,.72)",t.beginPath(),t.roundRect(e-i/2-1,n-1,i+2,a+2,3),t.fill(),t.fillStyle=r,t.beginPath(),t.roundRect(e-i/2,n,Math.max(2,i*s),a,2),t.fill()}overlay(t,e,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&e.b[this.picked]){let r=e.b[this.picked],a=i.builds[r[0]],o=r[1]+a.size/2,l=r[2]+a.size/2,c=a.shot?.[r[3]],h=c?.range??a.take?.reach??a.mend?.reach??a.lure;if(this.ring(t,o,l,a.size*.72,"#ffffff","",3),h)this.ring(t,o,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],a=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.lure;if(this.grid(t,r.size),this.ghost&&a)this.ring(t,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,a,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[o,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+o])this.ring(t,o+1,l+1,1.25+Math.sin(Di()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(e,this,t);for(let r=this.marks.length-1;r>=0;r--){let a=this.marks[r];if(a.t+=n*2.4,a.t>1){this.marks.splice(r,1);continue}this.ring(t,a.x,a.y,.5*(1-a.t)+.08,`rgba(160,255,140,${1-a.t})`,"",3)}for(let r in e.b){let a=e.b[r],o=i.builds[a[0]];if(a[4]>=99&&a[6]>=100)continue;let l=this.at(a[1]+o.size/2,a[2]+o.size/2,o.size>1?1.9:1.5);if(!l.on)continue;let c=(o.size>1?44:28)*s;if(a[4]<99)this.bar(t,l.x,l.y,c,a[4]/100,a[4]>55?"#8fd65c":a[4]>25?"#ffc640":"#ff5a3c");if(a[6]<100)this.bar(t,l.x,l.y-8,c,a[6]/100,"#7fc8ff",4)}for(let r in e.m){let a=e.m[r],o=this.bodies.get("m"+r),l=i.mobs[a[0]];if(!o||a[4]>=100&&!l.boss)continue;let c=this.at(o.x,o.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(t,c.x,c.y,(20+l.size*42)*s,a[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)Ui(t,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}e.h.forEach((r,a)=>{let o=this.bodies.get("h"+a);if(!o)return;let l=this.at(o.x,o.y,1.45+this.standing(o.x,o.y)-this.stage.height(o.x,o.y));if(!l.on)return;if(Ui(t,this.name(a),l.x,l.y,Math.max(11,13.5*s),Ni(tn[this.lobby.seats[a]?.color??7],.25)),!r[5]&&r[4]<js)this.bar(t,l.x,l.y+10,34*s,r[4]/js,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let a=this.bolts[r];if(a.t+=n*5,a.t>=1){this.bolts.splice(r,1);continue}let o=this.stage.screen(a.a[0],a.a[2],a.a[1],this.size.w,this.size.h),l=this.stage.screen(a.b[0],a.b[2],a.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-o.x,l.y-o.y)*.1;for(let[u,d]of[[7*s,`rgba(120,170,255,${.35*(1-a.t)})`],[2.4*s,`rgba(235,245,255,${1-a.t})`]]){t.beginPath(),t.moveTo(o.x,o.y);for(let m=1;m<c;m++)t.lineTo(hi(o.x,l.x,m/c)+Math.sin(a.seed*7+m*12.9+Math.floor(a.t*4)*3)*h,hi(o.y,l.y,m/c)+Math.cos(a.seed*5+m*7.7+Math.floor(a.t*4)*5)*h);t.lineTo(l.x,l.y),t.lineWidth=u,t.strokeStyle=d,t.lineJoin="round",t.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let a=this.floats[r];if(a.t+=n*.9,a.t>=1){this.floats.splice(r,1);continue}let o=this.at(a.x,a.y,a.z+a.t*.9);t.globalAlpha=Math.min(1,(1-a.t)*2),Ui(t,a.text,o.x,o.y,Math.max(13,16*s),a.color),t.globalAlpha=1}if(!e.over)this.minimap(t,e)}grid(t,e){let n=this.ghost?{x:this.ghost[0]+e/2,y:this.ghost[1]+e/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);t.lineWidth=1;for(let a=r-i;a<=r+i;a++)for(let o=s-i;o<=s+i;o++){let l=a*this.land.w+o,c=Math.hypot(o+.5-n.x,a+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[o,a],[o+1,a],[o+1,a+1],[o,a+1]].map(([u,d])=>this.at(u,d,.03));t.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,t.beginPath(),h.forEach((u,d)=>d?t.lineTo(u.x,u.y):t.moveTo(u.x,u.y)),t.closePath(),t.stroke()}}drawMini(){this.mini=pc(this.land,this.game.map)}minimap(t,e){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,a=i/this.land.w;this.miniAt={x:s,y:r,s:i},t.save(),t.beginPath(),t.roundRect(s,r,i,i,10),t.globalAlpha=.93,t.fillStyle="#000",t.fill(),t.clip(),t.imageSmoothingEnabled=!1,t.drawImage(this.mini,s,r,i,i),t.globalAlpha=1;for(let o in e.b){let l=e.b[o],c=this.game.defs.builds[l[0]].size;t.fillStyle=tn[this.lobby.seats[l[5]]?.color??7],t.fillRect(s+l[1]*a,r+l[2]*a,Math.max(1.6,c*a),Math.max(1.6,c*a))}if(Math.sin(Di()*7)>-.3)for(let o of this.game.marks?.(e,this)??[])t.strokeStyle=o.c,t.lineWidth=n?4:2.5,t.beginPath(),t.arc(s+o.x*a,r+o.y*a,n?11:6,0,7),t.stroke();for(let o in e.m){let l=e.m[o],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);t.fillStyle="#ff2a1e",t.beginPath(),t.arc(s+l[1]*a,r+l[2]*a,c,0,7),t.fill()}e.h.forEach((o,l)=>{t.fillStyle=tn[this.lobby.seats[l]?.color??7],t.strokeStyle=l===this.you?"#fff":"#000",t.lineWidth=1.5,t.beginPath(),t.arc(s+o[0]*a,r+o[1]*a,l===this.you?4:n?5:3,0,7),t.fill(),t.stroke()}),t.restore(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=1.5,t.beginPath(),t.roundRect(s,r,i,i,10),t.stroke()}allowed(t,e,n){let i=this.game.defs.builds[t];return Sd(this.land,(s)=>this.taken[s]>0,i,e,n)&&(this.game.may?.(this.s,this,t,e,n)??!0)}spot(t,e){return this.stage.pick(t,e,this.size.w,this.size.h)}aim(t,e){let[n,i]=this.spot(t,e),s=this.game.defs.builds[this.placing],r=wd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[t,e]=this.ghost,n=e*this.land.w+t;if(this.painted.has(n))return;if(!this.allowed(this.placing,t,e)){if(!this.painted.size)this.float(t+.5,e+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:t,y:e}),pn(10)}choose(t){this.placing=t,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let t=this.game.defs.builds[this.placing];return t.size===1&&!t.shot&&!t.lure}listen(){let t=document.querySelector("#view"),e=this.fingers;t.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{t.setPointerCapture(i.pointerId)}catch{}if(e.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,e.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),t.addEventListener("pointermove",(i)=>{let s=e.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(e.size===2){let[o,l]=[...e.values()],c=Math.hypot(o.x-l.x,o.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let o=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*o)),this.look.y=Math.max(-16,Math.min(16,this.look.y-a*o*1.2))}});let n=(i,s)=>{let r=e.get(i.pointerId);e.delete(i.pointerId);let a=this.pinch>0;if(!r||a){if(!e.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let o=this.painted.size;if(this.place(),this.painted.size>o)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};t.addEventListener("pointerup",(i)=>n(i,!0)),t.addEventListener("pointercancel",(i)=>n(i,!1)),t.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(t,e){let n=this.miniAt;if(t>n.x&&t<n.x+n.s&&e>n.y&&e<n.y+n.s){let a=this.land.w/n.s;this.go((t-n.x)*a,(e-n.y)*a);return}let[i,s]=this.spot(t,e),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,a]=this.spot(t,e+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(a)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Le("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(t,e){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:t,y:e}),this.marks.push({x:Math.floor(t)+.5,y:Math.floor(e)+.5,t:0}),this.look.x=this.look.y=0}input(t){if(t.aEdge)this.panel.menu();if(t.bEdge)this.send({c:"run"});if(Math.hypot(t.x,t.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(t.x*20)/20,y:Math.round(t.y*20)/20}}result(t,e){return this.lobby=e,this.s=t,this.panel.hide(),this.game.result(t,this)}zone(t,e){return this.land.zone[Math.floor(e)*this.land.w+Math.floor(t)]??0}}var Di=()=>performance.now()/1e3;function pc(t,e,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:a,veins:o}=t,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=e[a[h]%e.length];c.fillStyle=u===4?n:u===5?Ni(d,-.5):u===6?Ni(d,-.3):u===8||u===10?"#3b3a3d":u===1?Ni(d,-.4):u===3?Ni(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of o)c.fillRect(h*2,u*2,4,4);return l}var mc={goods:["Gold","Holz"],start:[70,90],store:{6:110,7:4500},builds:[{id:"wall",name:"Mauer",text:"Hält Nashörner auf. Ihr selbst klettert drüber.",size:1,secs:1.1,hp:[170,430,1e3,2300,5200],cost:[[0,8],[10,8],[26,14],[65,26],[150,55]]},{id:"sling",name:"Steinschleuder",text:"Günstiger Turm gegen alles Kleine.",size:1,secs:2.5,hp:[150,260,420,700,1100],cost:[[35,25],[40,20],[85,35],[180,60],[380,110]],shot:[9,18,35,70,140].map((t,e)=>({way:"pfeil",dmg:t,range:5.6+e*.25,every:.85,speed:13}))},{id:"mine",name:"Goldmine",text:"Muss auf eine Goldader. Die Ader ist irgendwann fast leer.",size:2,secs:4,vein:!0,hp:[260,420,700,1100],cost:[[0,35],[60,30],[150,60],[340,110]],make:[[2.4,0],[4.4,0],[7.5,0],[12,0]]},{id:"saw",name:"Sägewerk",text:"Fällt Bäume im Umkreis. Wer alles fällt, steht im Freien.",size:2,secs:4,hp:[260,420,700],cost:[[35,15],[55,30],[130,60]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:6.5}},{id:"thorn",name:"Dornenwall",text:"Schwächer als Mauer, aber wer dagegen rennt, tut sich weh.",size:1,secs:1.4,hp:[120,300,700,1600],cost:[[12,14],[25,18],[60,30],[140,60]],thorns:[14,34,80,180]},{id:"mud",name:"Schlammwerfer",text:"Bremst alle im Umkreis des Treffers.",size:1,secs:3,hp:[160,280,460],cost:[[70,40],[90,45],[200,80]],shot:[[6,.6],[14,.5],[32,.4]].map(([t,e],n)=>({way:"wucht",dmg:t,range:5.5+n*.4,every:1.6,speed:9,splash:1.3+n*.2,slow:[e,2.2]}))},{id:"shop",name:"Werkstatt",text:"Schaltet Katapult, Speerturm und Forschung frei.",size:2,secs:5,most:1,hp:[320],cost:[[90,80]]},{id:"cata",name:"Katapult",text:"Große Brocken treffen ganze Gruppen. Gut gegen Panzer.",size:2,secs:4.5,need:"shop",hp:[300,480,760,1200],cost:[[130,80],[150,70],[320,120],[650,220]],shot:[34,72,150,310].map((t,e)=>({way:"wucht",dmg:t,range:7.2+e*.3,every:2.3,speed:8,splash:1.7+e*.1}))},{id:"spear",name:"Speerturm",text:"Sehr weit, sehr hart, aber langsam.",size:1,secs:4,need:"shop",hp:[200,340,560,900],cost:[[150,70],[180,70],[380,130],[760,240]],shot:[80,170,350,720].map((t,e)=>({way:"pfeil",dmg:t,range:9+e*.5,every:2.8,speed:20}))},{id:"hut",name:"Flickhütte",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[260,420,680],cost:[[70,60],[120,70],[260,120]],mend:{share:[.008,.015,.026],reach:5}},{id:"salt",name:"Salzstein",text:"Nashörner in der Nähe lecken lieber daran, als euch zu jagen.",size:1,secs:2,most:2,hp:[700,1700,4e3],cost:[[45,30],[110,50],[260,110]],lure:8}],mobs:[{id:"calf",name:"Kalb",hp:42,speed:3.75,size:.36,dmg:9,every:1,gold:5,bite:.5},{id:"rhino",name:"Nashorn",hp:120,speed:3.15,size:.55,dmg:24,every:1.3,gold:11,bite:1},{id:"ram",name:"Rammbock",hp:170,speed:2.9,size:.6,dmg:30,every:1.4,gold:18,bite:1.5},{id:"tank",name:"Panzerbulle",hp:430,speed:2.1,size:.85,dmg:62,every:1.7,gold:38,bite:2,big:!0,soft:{pfeil:.55,wucht:1.35}},{id:"giant",name:"Koloss",hp:1500,speed:1.75,size:1.15,dmg:150,every:2,gold:120,bite:3,big:!0,soft:{pfeil:.8,wucht:1.1}},{id:"boss",name:"Urhorn",hp:5200,speed:2,size:1.6,dmg:300,every:1.9,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.85}}],techs:[{id:"dmg",name:"Scharfe Steine",text:"Türme +18 % Schaden",cost:[[100,40],[240,90],[520,180],[1e3,320]]},{id:"wall",name:"Dicke Balken",text:"Gebäude +22 % Haltbarkeit",cost:[[80,80],[200,160],[440,300],[900,520]]},{id:"yield",name:"Gute Werkzeuge",text:"Minen und Sägewerke +20 %",cost:[[90,50],[220,110],[460,220]]},{id:"boots",name:"Flinke Stiefel",text:"Ihr lauft 9 % schneller",cost:[[60,30],[150,60],[320,120]]}]};var Pd=5;var Ld=[{id:"savanne",name:"Savanne",rock:.1,wood:.24,water:.03},{id:"schlucht",name:"Schlucht",rock:.26,wood:.15,water:0},{id:"oase",name:"Oase",rock:.07,wood:.3,water:.15}],ri=4.5,vb=(t)=>t<=4?60:t<=6?70:80;function Dd(t,e,n){let i=Ld.find((p)=>p.id===t)??Ld[0],s=Ks(n),r=vb(e),a=r/2,o=new Uint8Array(r*r),l=new Uint8Array(r*r),c=(p,f)=>f*r+p,h=(p,f)=>p>0&&f>0&&p<r-1&&f<r-1,u=(p,f)=>Math.hypot(p+.5-a,f+.5-a);for(let p=0;p<r;p++)for(let f=0;f<r;f++){let M=c(f,p),b=u(f,p),y=Pe(f/7,p/7,n),v=Pe(f/5+40,p/5,n+1),w=Pe(f/9,p/9+40,n+2);if(l[M]=Pe(f/12,p/12,n+3)>.55?1:0,!h(f,p)||Math.min(f,p,r-1-f,r-1-p)<2+Pe(f/4,p/4,n+5)*2){o[M]=5;continue}if(b<ri+6){o[M]=b<ri?1:0;continue}if(y>1-i.rock-.16)o[M]=5;else if(w>1-i.water-.12)o[M]=4;else if(v>1-i.wood-.14&&s()<.86)o[M]=6}let d=e+3,m=[],x=[];for(let p=r*.26;m.length<d&&p>7;p-=.5)for(let f=0;f<60&&m.length<d;f++){let M=Math.floor(7+s()*(r-14)),b=Math.floor(7+s()*(r-14));if(u(M,b)<ri+11||m.some((y)=>Math.hypot(y.x-M,y.y-b)<Math.max(p,12)))continue;m.push({x:M,y:b,r:3.4+s()*1.5,kind:m.length%3,gates:[],inner:[]})}for(let p of m){let f=Math.atan2(a-p.y,a-p.x)+(s()-.5)*2.2,M=(.95+s()*.75)/p.r,b=p.kind===1?f+Math.PI*(.7+s()*.5):null;for(let S=Math.floor(p.y-p.r-4);S<=p.y+p.r+4;S++)for(let A=Math.floor(p.x-p.r-4);A<=p.x+p.r+4;A++){if(!h(A,S))continue;let I=c(A,S),C=A-p.x,L=S-p.y,U=Math.hypot(C,L),D=Math.atan2(L,C),k=p.r+(Pe(Math.cos(D)*2+9,Math.sin(D)*2+9,n+p.x)-.5)*1.3,V=(tt,q)=>tt!==null&&Math.abs(Math.atan2(Math.sin(D-tt),Math.cos(D-tt)))<q*(p.r/Math.max(U,1)),z=V(f,M)||V(b,M*.72);if(U<k)o[I]=0,l[I]=2,p.inner.push(I);else if(U<k+1.7)if(z){if(o[I]=0,U<k+1)p.gates.push(I)}else o[I]=p.kind===2&&Math.sin(D*3+p.x)>.1?6:5;else if(z&&U<k+4)o[I]=0;else if(U<k+3.6&&o[I]===0&&s()<.5)o[I]=6}let y=p.inner.filter((S)=>{let A=S%r,I=Math.floor(S/r);return[S+1,S+r,S+r+1].every((C)=>p.inner.includes(C))&&(A-p.x)*Math.cos(f)+(I-p.y)*Math.sin(f)<.5}).sort((S,A)=>(S%r-p.x)*Math.cos(f)+(Math.floor(S/r)-p.y)*Math.sin(f)-(A%r-p.x)*Math.cos(f)-(Math.floor(A/r)-p.y)*Math.sin(f)),v=y[Math.min(y.length-1,1)]??c(p.x,p.y),w=v%r,g=Math.floor(v/r);x.push([w,g]);for(let S of[v,v+1,v+r,v+r+1])o[S]=7;p.inner=p.inner.filter((S)=>o[S]===0)}for(let p=0,f=0;p<3&&f<400;f++){let M=Math.floor(6+s()*(r-12)),b=Math.floor(6+s()*(r-12)),y=[c(M,b),c(M+1,b),c(M,b+1),c(M+1,b+1)];if(u(M,b)<ri+7||y.some((v)=>o[v]!==0||l[v]===2)||x.some(([v,w])=>Math.hypot(v-M,w-b)<9))continue;x.push([M,b]),p++;for(let v of y)o[v]=7}vd(o,r,c(Math.floor(a),Math.floor(a)),m.map((p)=>p.inner[0]??c(p.x,p.y)));for(let p of m)Md(o,r,c(Math.floor(a),Math.floor(a)),p);let _=Array.from({length:Math.max(8,e)},(p,f)=>{let M=f/Math.max(8,e)*Math.PI*2;return[a+Math.cos(M)*(ri+3.4),a+Math.sin(M)*(ri+3.4)]});return{w:r,h:r,tiles:o,zone:l,veins:x,sockets:[],spots:m,starts:_,doors:[[a,a]]}}var Ca="#1d1612",Mb="#dfe6ec",Tn=(t)=>{t(1),t(-1)},xc=(t,e,n)=>t.stone[e>=n?4:e+1];function Nd(t,e,n,i,s,r,a){let o=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;Tn((c)=>{t.box(e,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*o,0,0]});for(let h of[-1,1])t.rod([s+h*e/2,0,r+c*(n/2+.03)],[s+h*e/2,i+.12,r-c*.05],.03,.025,a.woodDark)}),t.rod([s-e/2-.08,i+.03,r],[s+e/2+.08,i+.03,r],.03,.03,a.woodLight)}function Ud(t,e,[n,i,s],r,a=22,o=r.woodDark){let l={part:a,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;t.box(.09,6.4*e/10,.09,o,n+Math.cos(h)*e,i+Math.sin(h)*e,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)t.box(e*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});t.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var gc=(t,e,n,i,s)=>{t.brick(.36,.2,.28,s.iron,e,.21,n,{},.03);for(let r of[-.11,.11])Tn((a)=>t.cyl(.065,.065,.04,8,"#39424c",e+r,.07,n+a*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)t.rock(.08,"#ffcf3f",e-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function Fd(t,e,n){let i=Aa(n),[s,r,a]=xc(t,e-1,2);if(e===0)return Tn((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,t.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,t.woodLight)),i.cyl(.1,.1,.8,8,t.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,t.woodLight).cyl(.13,.1,.18,9,t.woodLight,0,.45,0),gc(i,.74,.1,2,t),i;let o=e>1,l=.72+e*.06;if(i.box(.1,l-.12,.5,Ca,.5,(l-.12)/2,0),o)Tn((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,a,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else Tn((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,t.woodDark)),i.brick(.14,.12,.84,t.wood,.5,l+.02,0).roof(.5,.96,.24,t.woodLight,.36,l+.08,0);let c=1.16+e*.18,h=.2+e*.03,u=e>2?t.gold:t.woodDark;for(let d of[-.72,-.22])Tn((m)=>i.rod([d,.1,m*.34],[-.47,c,m*.15],.055,.045,o?t.wood:t.woodDark));i.box(.5,.05,.05,t.woodLight,-.47,c*.55,.26).box(.5,.05,.05,t.woodLight,-.47,c*.55,-.26);for(let d of e>2?[-.1,.1]:[0])Ud(i,h,[-.47,c+.05,d],t,22,u);if(e>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,t.gold,-.47,.32,0,{glow:.1},.02);if(Tn((d)=>i.box(.5,.03,.03,t.iron,.78,.02,d*.1)),gc(i,.78,0,2+e*2,t),e>1)gc(i,.66,.66,e*2,t);return i}function Od(t,e){let n=new ee,[i,s,r]=xc(t,e,9),a=[e?.52:.1,.5+e*.06,e?-.3:-.2],o=.3+e*.07,l={part:22,pivot:a},c=e>1?.14:.07;if(e>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(e)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?t.wood:t.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(o,o,.03,20,Mb,...a,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,e>1?t.gold:t.iron,...a,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",a[0]+Math.cos(d)*o,a[1]+Math.sin(d)*o,a[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,t.wood,a[0],a[1]-.06,a[2]+.15).brick(.8,.12,.17,t.wood,a[0],a[1]-.06,a[2]-.15);for(let u of[-.3,.3])Tn((d)=>n.rod([a[0]+u,0,a[2]+d*.24],[a[0]+u,a[1]-.08,a[2]+d*.14],.04,.04,t.woodDark));if(n.cyl(.1,.1,.7,9,t.woodLight,a[0]-.16,a[1]+.08,a[2]+.15,{rot:[0,0,1.571]}),e===0)Nd(n,.8,.8,.62,-.45,-.3,t);if(e===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,t.woodDark);n.roof(1.16,1.26,.42,t.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(e===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,Ca,.145,.43,-.3).brick(.06,.08,.76,t.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),Ud(n,.34,[-.36,.52,.4],t,22,t.gold);let h=[[3,0],[2,1],[1,2]].slice(0,e+1);for(let[u,d]of h)for(let m=0;m<u;m++)n.cyl(.105,.105,.8,8,(m+d)%2?t.woodLight:t.wood,.3,c+.1+d*.18,.66+(m-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function Bd(t,e){let n=new ee,[i,s,r]=xc(t,e,9);if(e===0)Nd(n,1.3,1.3,.98,-.15,0,t),n.box(.02,.6,.4,Ca,.3,.32,0).brick(.34,.26,.5,t.wood,.68,.13,.55).cyl(.13,.13,.3,9,t.woodLight,.7,.15,-.55);if(e===1){n.cyl(.7,.76,.66,12,t.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let a=0;a<8;a++){let o=a/8*6.283+.39;n.rod([-.1+Math.cos(o)*.77,0,Math.sin(o)*.77],[-.1+Math.cos(o)*.72,.68,Math.sin(o)*.72],.05,.045,t.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,Ca,.66,.26,0).brick(.06,.06,.46,t.woodDark,.68,.52,0)}if(e===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,t.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),Tn((a)=>n.box(.04,.24,.2,"#ffd985",.505,.55,a*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,t.iron,.74,.36,-.5).brick(.2,.24,.2,t.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,t.woodDark).brick(.05,.3,.36,t.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,t.woodDark,.895,.79,.72).box(.03,.08,.2,e>1?t.gold:t.iron,.9,.9,.72),n}function kd(t,e){let n=new ee,[i,s,r]=t.stone[e>2?4:e+1];if(e<2){let l=3+e*2;n.rod([-.48,.34,0],[.48,.34,0],.07,.07,t.woodDark,{},7);for(let c=0;c<l;c++){let h=((c+.5)/l-.5)*.92;Tn((u)=>n.rod([h,0,u*.42],[h+.02,.62,-u*.3],.05,.045,c%2?t.wood:t.woodLight).rod([h+.02,.61,-u*.29],[h+.03,.82,-u*.52],.045,.004,"#efd2a0"))}if(e)n.brick(.98,.16,.5,"#8b6a42",0,.06,0,{},.05);return n}if(n.brick(.98,.14,.98,r,0,.07,0,{},.03).brick(.86,.3,.86,i,0,.26,0,{},.04).brick(.92,.07,.92,s,0,.42,0,{},.02),e>2)n.brick(.9,.05,.9,t.gold,0,.35,0,{glow:.1},.02);let a=e>2?"#f3f7fb":"#cfd9e2",o=e>2?.6:.44;for(let[l,c]of[[0,0],[.28,.28],[-.28,.28],[.28,-.28],[-.28,-.28]])n.cyl(.085,.1,.06,6,t.iron,l,.47,c).cone(.07,o,5,t.iron,l,.49+o/2,c,{top:a});for(let l=0;l<8;l++){let c=l/8*6.283+.2;n.rod([Math.cos(c)*.38,.26,Math.sin(c)*.38],[Math.cos(c)*(.66+e*.02),.44,Math.sin(c)*(.66+e*.02)],.05,.004,a)}return n}var bc=(t,e,n)=>Math.sin(t*9.1+Math.sin(n*13.7)*1.3)*Math.sin(e*11.3+t*4.1)*Math.sin(n*12.7+e*5.3);function zd(t,e){let n=t.length,{cell:i,blend:s}=e,r=e.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let A of t)for(let I of[A.a,A.b])for(let C=0;C<3;C++){let L=Math.max(...A.r)*(C===2?Math.max(1,A.wide??1):1)+s+i*2;o[C]=Math.min(o[C],I[C]-L),l[C]=Math.max(l[C],I[C]+L)}o[1]=Math.max(o[1],-i*2);let c=10,h=new Float64Array(n*c);t.forEach((A,I)=>{let C=A.wide??1,L=A.b[0]-A.a[0],U=A.b[1]-A.a[1],D=(A.b[2]-A.a[2])/C;h.set([...A.a,L,U,D,1/(L*L+U*U+D*D||1),A.r[0],A.r[1]-A.r[0],1/C],I*c)});let u=(A,I,C)=>{let L=1e9;for(let D=0;D<n;D++){let k=D*c,V=A-h[k],z=I-h[k+1],tt=(C-h[k+2])*h[k+9],q=h[k+3],j=h[k+4],ct=h[k+5],lt=(V*q+z*j+tt*ct)*h[k+6];lt=lt<0?0:lt>1?1:lt;let et=V-q*lt,at=z-j*lt,Et=tt-ct*lt,It=Math.sqrt(et*et+at*at+Et*Et)-h[k+7]-h[k+8]*lt;if(a[D]=It,It<L)L=It}let U=0;for(let D=0;D<n;D++)if(a[D]-L<s*6)U+=Math.exp((L-a[D])/s);return L-s*(Math.log(U)-.2)+(r?r*bc(A*1.4,I*2.6,C*2.6):0)},d=[0,1,2].map((A)=>Math.ceil((l[A]-o[A])/i/4)*4+1),[m,x,_]=d,p=new Float32Array(m*x*_),f=(A,I,C)=>(C*x+I)*m+A;for(let A=0;A<_;A+=4)for(let I=0;I<x;I+=4)for(let C=0;C<m;C+=4){let L=u(o[0]+(C+1.5)*i,o[1]+(I+1.5)*i,o[2]+(A+1.5)*i),U=Math.abs(L)<i*4.2+r;for(let D=A;D<Math.min(_,A+4);D++)for(let k=I;k<Math.min(x,I+4);k++)for(let V=C;V<Math.min(m,C+4);V++)p[f(V,k,D)]=U?u(o[0]+V*i,o[1]+k*i,o[2]+D*i):L}let M={pos:[],nrm:[],col:[],part:[],idx:[]},b=new Int32Array(m*x*_).fill(-1),y=t.map((A)=>new Lt(A.c)),v=new Lt(e.belly??"#888"),w=new Lt(e.back??"#888"),g=new Lt;for(let A=0;A<_-1;A++)for(let I=0;I<x-1;I++)for(let C=0;C<m-1;C++){let L=0,U=0,D=0,k=0,V=(J)=>p[f(C+(J&1),I+(J>>1&1),A+(J>>2))];for(let J=0;J<8;J++)for(let it of[1,2,4]){if(J&it)continue;let vt=V(J),yt=V(J|it);if(vt<0===yt<0)continue;let kt=vt/(vt-yt);L+=(J&1)+(it===1?kt:0),U+=(J>>1&1)+(it===2?kt:0),D+=(J>>2)+(it===4?kt:0),k++}if(!k)continue;let z=o[0]+(C+L/k)*i,tt=o[1]+(I+U/k)*i,q=o[2]+(A+D/k)*i;b[f(C,I,A)]=M.pos.length/3,M.pos.push(z,Math.max(0,tt),q);let j=0,ct=0,lt=0;for(let J=0;J<8;J++){let it=V(J);j+=J&1?it:-it,ct+=J&2?it:-it,lt+=J&4?it:-it}let et=Math.hypot(j,ct,lt)||1;j/=et,ct/=et,lt/=et,M.nrm.push(j,ct,lt),u(z,tt,q);let at=0,Et=0,It=0,Dt=0,mt=0,Kt=-1,Gt=0,Pt=Math.min(...a),Yt=new Map;for(let J=0;J<n;J++){let it=Math.exp((Pt-a[J])/(s*.8));if(it<.01)continue;at+=it,Et+=y[J].r*it,It+=y[J].g*it,Dt+=y[J].b*it;let vt=t[J];if(!vt.part){mt+=it;continue}let yt=vt.part+"|"+vt.pivot.join(),kt=(Yt.get(yt)??0)+it;if(Yt.set(yt,kt),kt>Gt)Gt=kt,Kt=J}g.setRGB(Et/at,It/at,Dt/at);let P=Math.min(1,mt/at+.35);g.lerp(w,Math.max(0,ct-.35)*.85*P).lerp(v,Math.max(0,-ct-.1)*.8*P);let Z=1+bc(z*3.1+2,tt*3.7,q*3.3)*.16+bc(z*.9,tt*1.3+1,q)*.14,H=1-Math.max(0,-ct)*.22;if(M.col.push(g.r*Z*H,g.g*Z*H,g.b*Z*H),Kt<0)M.part.push(0,0,0,0);else{let J=t[Kt];M.part.push(...J.pivot,J.part+.98*(Gt/(Gt+mt)))}}let S=(A,I,C,L,U)=>{if(A<0||I<0||C<0||L<0)return;if(U)M.idx.push(A,C,I,I,C,L);else M.idx.push(A,I,C,I,L,C)};for(let A=1;A<_-1;A++)for(let I=1;I<x-1;I++)for(let C=1;C<m-1;C++){let L=p[f(C,I,A)]<0;if(L!==p[f(C+1,I,A)]<0)S(b[f(C,I-1,A-1)],b[f(C,I,A-1)],b[f(C,I-1,A)],b[f(C,I,A)],!L);if(L!==p[f(C,I+1,A)]<0)S(b[f(C-1,I,A-1)],b[f(C,I,A-1)],b[f(C-1,I,A)],b[f(C,I,A)],L);if(L!==p[f(C,I,A+1)]<0)S(b[f(C-1,I-1,A)],b[f(C,I-1,A)],b[f(C-1,I,A)],b[f(C,I,A)],!L)}return M}function ls(t){let{bulk:e,head:n}=t,i=[.42,.66,0],s={part:3,pivot:i},r=[],a=.42*t.leg,o=(u,d,m,x,_={})=>r.push({a:[u[0],u[1]+a-.42,u[2]],b:[d[0],d[1]+a-.42,d[2]],r:[m,x],c:t.hide,..._});o([.3,.7,0],[-.1,.66,0],.32*e,.33*e,{wide:1.02}),o([-.1,.66,0],[-.52,.7,0],.33*e,.29*e,{wide:1.02}),o([.38,.95,0],[.16,.97,0],.18*e,.13*e),o([-.5,.86,0],[-.62,.84,0],.16*e,.13*e),o([.42,.74,0],[.76,.68,0],.25*n,.185*n,s),o([.76,.66,0],[1.14,.5,0],.18*n,.118*n,{...s,wide:1.06}),o([1.12,.49,0],[1.26,.4,0],.13*n,.1*n,{...s,wide:1.25}),o([.8,.54,0],[1.14,.37,0],.14*n,.085*n,{...s,c:t.belly});for(let u of[-1,1]){let d={part:u>0?1:2,pivot:[.3,.6*t.leg,0]},m={part:u>0?2:1,pivot:[-.48,.6*t.leg,0]},x=(_,p,f)=>{r.push({a:[_,.62*t.leg,u*.2*e],b:[_+.02,.3*t.leg,u*.21*e],r:[f*1.45,f],c:t.hide,...p},{a:[_+.02,.3*t.leg,u*.21*e],b:[_+.03,.09,u*.21*e],r:[f,f*.95],c:t.hide,...p})};x(.3,d,.112*Math.sqrt(e)),x(-.48,m,.12*Math.sqrt(e))}let l=new ee().skin(zd(r,{cell:t.cell??.058,blend:.045,belly:t.belly,back:t.back})),c=a-.42,h=s;for(let u of[-1,1]){l.cone(.085,.3,7,t.hide,.68,.94+c+(n-1)*.15,u*.16*n,{...h,rot:[u*.42,0,.2],s:[.55,1,1]}).cone(.055,.2,6,"#b98a7a",.712,.925+c+(n-1)*.15,u*.165*n,{...h,rot:[u*.42,0,.2],s:[.5,1,1]}),l.ball(.036*n,t.eye??"#16100c",.95,.655+c,u*.15*n,{...h,glow:t.eye?1:0}).ball(.05*n,t.back,.94,.69+c,u*.14*n,{...h,s:[1.3,.55,.8]}),l.ball(.02,"#2a201b",1.32,.44+c,u*.06*n,h);for(let[d,m]of[[.33,u>0?1:2],[-.45,u>0?2:1]])for(let x of[-1,0,1])l.ball(.04,"#cfc4b2",d+.095-Math.abs(x)*.02,.045,u*.21*e+x*.065,{part:m,pivot:[d-.03,.6*t.leg,0],s:[.9,.9,.9]})}if(l.rod([-.8,.84+c,0],[-.94,.5+c,0],.03,.018,t.hide,{part:4,pivot:[-.8,.84+c,0]}).cone(.045,.15,5,"#2b211b",-.95,.45+c,0,{part:4,pivot:[-.8,.84+c,0],rot:[0,0,3]}),l.horn([1.2,.54+c,0],[.5,1,0],[-.8,.35,0],t.h1*1.35,.105*n*Math.min(1.3,.6+t.h1),t.horn,t.tip,h),t.h2)l.horn([1.02,.66+c,0],[.3,1,0],[-.5,.2,0],t.h2*1.3,.08*n*Math.min(1.3,.7+t.h2),t.horn,t.tip,h);return t.extra?.(l,h),Sb(l,t.scale)}var Sb=(t,e)=>{let n=t.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*e,i.getY(r)*e,i.getZ(r)*e),s.setXYZW(r,s.getX(r)*e,s.getY(r)*e,s.getZ(r)*e,s.getW(r));return Object.assign(new ee,{build:()=>n})},Gd={calf:()=>ls({hide:"#b39d8c",back:"#c8b29e",belly:"#dcc8b4",horn:"#8a7a66",tip:"#d8ccb4",h1:.14,h2:0,bulk:.9,head:1.22,leg:.95,scale:.55,cell:.07}),rhino:()=>ls({hide:"#7f7a78",back:"#9a9592",belly:"#b3a79d",horn:"#6a5c4b",tip:"#e2d6bd",h1:.42,h2:.2,bulk:1,head:1,leg:1,scale:.82}),ram:()=>ls({hide:"#9a5a3c",back:"#b4714c",belly:"#cf9f7c",horn:"#3b2a22",tip:"#ffd9a0",h1:.7,h2:.26,bulk:.94,head:1.05,leg:1.08,scale:.9,extra:(t,e)=>{for(let n of[-1,1]){t.box(.3,.035,.02,"#ffe9c9",.9,.58,n*.172,{...e,rot:[0,0,-.45]}).box(.24,.035,.02,"#d33a26",.86,.52,n*.178,{...e,rot:[0,0,-.45]});for(let i of[-.1,-.3,-.5])t.box(.05,.3,.02,"#d33a26",i,.79,n*.275,{rot:[n*.45,0,.25]})}}}),tank:()=>ls({hide:"#5b646e",back:"#6e7985",belly:"#8b8f93",horn:"#2e3338",tip:"#c9d3dc",h1:.46,h2:.3,bulk:1.16,head:1.1,leg:.84,scale:1.18,cell:.066,extra:(t,e)=>{for(let[n,i]of[[.3,.43],[-.06,.465],[-.42,.43]]){t.add(wb(i,.33),"#8fa0ae",n,.58,0,{jitter:.1});for(let s of[-1.1,-.55,0,.55,1.1])t.ball(.026,"#d9e4ec",n+.11,.58+Math.cos(s)*(i+.015),Math.sin(s)*(i+.015))}t.brick(.3,.05,.3,"#8fa0ae",.84,.86,0,{...e,rot:[0,0,-.42]});for(let n of[.3,-.06,-.42])t.cone(.05,.17,5,"#dfe8ee",n,1.1,0)}}),giant:()=>ls({hide:"#6f6a5c",back:"#7d8a4e",belly:"#8d8470",horn:"#584a38",tip:"#efe2c4",h1:.66,h2:.4,bulk:1.2,head:1.05,leg:.95,scale:1.58,cell:.06,extra:(t)=>{for(let[e,n,i]of[[.25,.12,.13],[-.1,-.14,.16],[-.4,.08,.14],[.05,.18,.1]])t.ball(i,"#6d8a35",e,1-Math.abs(n)*.25,n,{top:"#a9c254",s:[1.2,.55,1.1]});t.rod([-.12,1.05,-.05],[-.16,1.36,-.06],.03,.02,"#6b4c33").ball(.16,"#5f7d2e",-.16,1.42,-.06,{top:"#a9c254",s:[1,.75,1]});for(let e of[-1,1])t.rock(.12,"#8f8a7c",-.3,.72,e*.4).rock(.1,"#8f8a7c",.12,.85,e*.35)}}),boss:()=>ls({hide:"#3a2b2e",back:"#4d3538",belly:"#5c4040",horn:"#1b1416",tip:"#ff7a2a",h1:.95,h2:.55,bulk:1.18,head:1.14,leg:.98,scale:2.15,cell:.055,eye:"#ffb43a",extra:(t,e)=>{for(let n of[-1,1]){t.horn([.78,.84,n*.16],[.1,.8,n*.8],[.7,.3,0],.5,.07,"#1b1416","#ff7a2a",e);for(let[i,s,r,a]of[[.1,.78,.385,.5],[-.2,.6,.415,-.6],[-.45,.8,.345,.3],[.32,.55,.375,-.3]])t.box(.2,.028,.02,"#ff6a1e",i,s,n*r*.93,{glow:1.1,rot:[n*-.2,0,a]})}for(let n=0;n<6;n++)t.cone(.07,.24-Math.abs(n-2)*.025,5,"#1b1416",.4-n*.2,1.12-Math.abs(n-1.5)*.02,0,{rot:[0,0,.35]})}})};function wb(t,e){let n=new ee;for(let s=0;s<9;s++){let r=-1.35+s/8*2.7;n.box(e,.045,t*.36,"#ffffff",0,Math.cos(r)*t,Math.sin(r)*t,{rot:[r,0,0]})}return n.build()}var _c="#9a6a3c",Wn="#7d5230",er="#b98a55",Eb="#a39a8c",yc="#8a8276",Vn="#77838f",ai="#ffc640",Tb="#d8c08a",An={stone:[["#c7ad84","#dcc7a1","#a48a66"],["#c7ad84","#dcc7a1","#a48a66"],["#aaa79c","#c8c5ba","#85827a"],["#8b97a6","#afbac7","#66717f"],["#596375","#788498","#3f4756"]],wood:"#a06d3f",woodLight:"#c6945c",woodDark:"#754c2c",iron:"#5f6b78",gold:"#f2b93c"},Ab=(t,e)=>t?bd(An,t,e):xd(An,e),he={part:20,pivot:[0,0,0]},Rb={sling(t){let e=new ee,n=Ma(e,An,t,.8),i=1+t*.07,s=t>3?ai:Vn;e.cyl(.11,.14,.1,8,t>1?s:Wn,0,n+.05,0,he).rod([0,n,0],[0,n+.34*i,0],.065,.055,Wn,he,8);for(let r of[-1,1])if(e.rod([0,n+.3*i,0],[.05,n+.66*i,r*.26*i],.058,.042,er,he,8).rod([.05,n+.62*i,r*.25*i],[-.28,n+.45*i,0],.018,.018,"#5b2c2c",he),t>1)e.cyl(.056,.056,.07,8,s,.045,n+.6*i,r*.235*i,he);return e.rock(.1*i,"#8b8379",-.28,n+.45*i,0,he)},mud(t){let e=new ee,n=Ma(e,An,t,.58,.4),i=t>1?ai:Vn;e.cyl(.33,.25,.38+t*.05,12,Wn,0,n+.2,0,he);for(let s of[.12,.32+t*.04])e.cyl(.29+s*.14,.28+s*.14,.05,12,i,0,n+s,0,he);return e.cyl(.28,.28,.04,12,"#4e3019",0,n+.39+t*.05,0,he).rock(.07,"#6b4324",.08,n+.42+t*.05,.08,he).rod([.1,n+.26,0],[.58,n+.5,0],.1,.15,i,he,10).cyl(.11,.11,.02,10,"#2a1a0e",.59,n+.505,0,{...he,rot:[0,0,-1.11]})},spear(t){let e=new ee,n=Ma(e,An,t+1,1.02,.35),i=1+t*.08,s=t>2?ai:Vn;e.cyl(.13,.18,.2,8,Vn,0,n+.1,0,he).brick(.98*i,.11,.16,_c,.03,n+.26,0,he).brick(.14,.17,.3,s,.34*i,n+.28,0,he);for(let r of[-1,1]){let a=[.36*i,n+.3,r*.08];for(let o=1;o<=3;o++){let l=o/3,c=[(.36-.24*l*l)*i,n+.3+l*.05,r*(.08+.48*l)*i];e.rod(a,c,.055-o*.008,.048-o*.008,t>1?s:Wn,he,7),a=c}e.rod(a,[-.34,n+.34,0],.012,.012,Tb,he)}e.rod([-.36,n+.36,0],[.62*i,n+.36,0],.027,.027,er,he).cone(.07,.22,6,t>2?ai:"#dfe8f0",.72*i,n+.36,0,{...he,rot:[0,0,-1.57]});for(let r of[-1,1])e.box(.15,.012,.08,"#ffffff",-.28,n+.36,r*.045,{...he,team:1,rot:[r*.5,0,0]});return e},cata(t){let e=new ee,n=1+t*.05,i=t>0,[s,r,a]=An.stone[t+1];if(!i)for(let o=0;o<7;o++)e.brick(1.78,.14,.235,o%2?_c:er,0,.1,(o-3)*.245,{},.025);else{e.brick(1.84,.16,1.84,a,0,.08,0,{},.04).brick(1.72,.08,1.72,s,0,.18,0,{},.03);for(let o of[-1,1])for(let l of[-.3,.3])e.brick(.36,.2,.14,r,l,.3,o*.82,{},.03).brick(.14,.2,.36,r,o*.82,.3,l,{},.03)}for(let[o,l]of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]]){let c=.42+t*.1;if(e.brick(.26,c,.26,i?s:Wn,o,c/2,l,{},.03).brick(.3,.07,.3,"#ffffff",o,c+.03,l,{team:1},.025),t>2)e.cone(.1,.16,4,ai,o,c+.14,l,{rot:[0,.785,0]})}for(let o of[-1,1]){e.brick(1.3,.15,.13,_c,0,.42,o*.34,he).rod([.28,.45,o*.34],[.05,1.06*n,o*.3],.07,.055,Wn,he).rod([-.42,.45,o*.34],[.02,1.04*n,o*.3],.055,.045,Wn,he);for(let l of[-.46,.46])e.cyl(.24,.24,.09,12,er,l,.34,o*.46,{...he,rot:[1.571,0,0]}).cyl(.07,.07,.12,8,Vn,l,.34,o*.46,{...he,rot:[1.571,0,0]})}return e.rod([.03,1.02*n,-.36],[.03,1.02*n,.36],.05,.05,Vn,he).rod([.32,.62,0],[-.72,1.34*n,0],.06,.05,er,he).cyl(.2,.13,.13,9,t>2?ai:Vn,-.76,1.4*n,0,he).rock(.17,"#7d756c",-.77,1.52*n,0,he).brick(.34,.34,.42,t>2?"#4b545e":yc,.38,.6,0,he),e},thorn:(t)=>kd(An,t),mine:(t)=>Fd(An,t,"#8d7863"),saw:(t)=>Od(An,t),shop:()=>{let t=new ee;t.brick(1.8,.14,1.7,yc,0,.07,0).brick(1.5,.8,1.35,"#d9c29a",-.05,.5,0);for(let[e,n]of[[-.8,-.68],[.7,-.68],[-.8,.68],[.7,.68]])t.brick(.14,.9,.14,Wn,e,.52,n);t.roof(1.8,1.75,.72,"#efe6d6",-.05,.92,0,{team:.9}),t.box(.05,.56,.4,Wn,.72,.42,.28).box(.05,.28,.3,"#ffd985",.72,.58,-.3,{glow:.5}).brick(.3,1.1,.3,Eb,-.5,1.25,-.35).ball(.1,"#ff8a3a",-.5,1.82,-.35,{glow:.9,part:24,pivot:[-.5,1.78,-.35]}),t.cyl(.26,.26,.09,8,Vn,.8,1.16,0,{rot:[0,0,1.571],part:0});for(let e=0;e<8;e++){let n=e/8*6.283;t.box(.09,.1,.09,Vn,.8,1.16+Math.cos(n)*.28,Math.sin(n)*.28,{rot:[n,0,0]})}return t.cyl(.09,.09,.11,8,ai,.8,1.16,0,{rot:[0,0,1.571]})},hut:(t)=>Bd(An,t),salt(t){let e=new ee;e.cyl(.42,.48,.16,8,t>1?ai:yc,0,.08,0,{jitter:.1});for(let[n,i,s,r]of[[0,0,.85,.24],[.22,.14,.52,.16],[-.2,.18,.44,.15],[-.1,-.24,.58,.16],[.2,-.16,.4,.13]])e.cyl(r*.45,r,s*(1+t*.15),6,"#f3d9e0",n,.14+s*(1+t*.15)/2,i,{top:"#ffffff",rot:[i*.6,n*9,-n*.6],glow:.14});return e}},Wd=(t,e,n=2)=>t==="wall"?Ab(e,n):Rb[t](e),cs=(t)=>oc(1.5+t*.16,[[0,1,0,.5],[.42,.94,.12,.38],[-.34,.92,.28,.38],[-.12,.97,-.4,.36]],t%2?"#6a7f2c":"#59752f",t%2?"#b6bd55":"#9fb54c","#7a5a3e",.5),hs=()=>oc(.95,[[0,.72,0,.42],[.25,.52,.2,.3],[-.26,.55,-.1,.32]],"#4d6f2f","#93b04c"),vc=()=>{let t=new ee().rod([0,0,0],[.12,.7,.03],.1,.08,"#8a6a44").rod([.12,.7,.03],[.34,1.55,.06],.08,.06,"#8a6a44");for(let e=0;e<8;e++){let n=e/8*6.283,i=Math.cos(n),s=Math.sin(n);t.rod([.34,1.55,.06],[.34+i*.45,1.68,.06+s*.45],.05,.09,"#4f8a35",{},3).rod([.34+i*.45,1.68,.06+s*.45],[.34+i*.85,1.38,.06+s*.85],.09,.008,"#7cb046",{},3)}for(let e of[0,2,4])t.ball(.08,"#6b4526",.34+Math.cos(e)*.1,1.48,.06+Math.sin(e)*.1);return t},Hd=()=>new ee().cone(.3,.8,7,"#b06a3c",0,.38,0,{jitter:.2}).cone(.18,.5,6,"#a8623a",.2,.22,.1,{jitter:.2}),Cb=()=>{let t=new ee;for(let e=0;e<4;e++)for(let n of[-1,1])t.horn([e*.14-.2,.02,n*.04],[0,.6,n],[0,.2,-n*1.6],.34,.022,"#e9dfc8","#fff8e6");return t.ball(.09,"#efe6d0",.42,.08,0,{s:[1.4,1,1]})},Vd=(t)=>{let e=t==="schlucht",n=t==="oase";return{sky:e?"#e9b98a":n?"#bfe0dc":"#f0d3a0",haze:[16,60],sun:"#ffe3b4",sunPower:3.1,air:"#cfe0ff",earth:"#a8764a",airPower:1.5,water:"#2f8f9d",soil:e?[["#c07a45","#d6995c"],["#b56c3c","#cc8a50"],["#dcae74","#e6c08a"]]:n?[["#a8a94e","#c4b964"],["#8da447","#aeb559"],["#d9c084","#e6d29c"]]:[["#c6a458","#d8ba6c"],["#aea14c","#c2b25c"],["#d9b577","#e7ca90"]],rock:e?["#a35a34","#9a5230","#a35a34"]:["#a27c58","#94755a","#a27c58"],mud:"#6a4a30",road:"#b08a58",hill:[["#cdb06a","#dcc47e"]],bed:"#c9b57e",trees:n?[[vc,()=>cs(0),hs],[vc,hs],[hs,vc]]:[[()=>cs(0),()=>cs(1),hs],[()=>cs(1),()=>cs(2),hs],[hs,()=>cs(0)]],rocks:[0,1,2].map((i)=>()=>e?tr("#a4552f","#dd9a63",i):tr("#96704f","#d3ab7c",i)),wall:[()=>tr("#96704f","#d3ab7c",0)],prop:Hd,rubble:()=>tr("#96704f","#d3ab7c",2),vein:()=>Aa("#8d7863"),decor:[[()=>Ye("#8f8a3a","#e6d47c"),()=>Ye("#a2943f","#f0dd8c",7,.3),()=>Ye("#8f8a3a","#e6d47c",4,.16),()=>Ye("#a2943f","#f0dd8c",8,.34),()=>Ye("#8f8a3a","#e6d47c",6,.26),()=>Ye("#9a8f40","#ead884",5,.2),Hd],[()=>Ye("#6d8436","#c6cf6a"),()=>Ye("#7d8c3a","#d6d677",7,.3),()=>Ye("#8f9a40","#e0de86",9,.36),()=>Ye("#6d8436","#c6cf6a",5,.2),()=>Ye("#7d8c3a","#d6d677",6,.26),()=>Ye("#5d7a30","#b6c85a"),Cb],[()=>Ye("#a2943f","#f0dd8c",4,.18)]],decorChance:[.3,.34,.1]}};var Ia={savanne:["#c9ab5e","#b0a450","#e6cc92"],schlucht:["#c98350","#bb7442","#e4c08c"],oase:["#b3b356","#96ab4d","#e2ce98"]},Ib=(t)=>mc.builds.findIndex((e)=>e.id===t),Rn=(t,e,n)=>{let i=Ib(n);return Object.values(t.b).filter((s)=>s[0]===i&&s[5]===e.you)},Xd=(t)=>t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`${t} s`;function Mc(t,e){let n=t.h[e.you];if(!n)return[];return e.land.spots.filter((i)=>!Object.values(t.b).some((s)=>s[5]!==e.you&&Math.hypot(s[1]-i.x,s[2]-i.y)<6)).map((i)=>({...i,d:Math.hypot(i.x-n[0],i.y-n[1])})).sort((i,s)=>i.d-s.d)}var $d={defs:mc,hat:"stroh",muddy:!0,theme:Vd,build:Wd,mobs:Gd,map:Ia.savanne,fly:{sling:["stone",.5,1],mud:["mud",1.1,1],cata:["boulder",2.2,1.1],spear:["spear",.25,1]},info:(t)=>({title:t.final?"Das Urhorn ist da":t.herd?`Herde ${t.herd} von ${t.herds}`:"Die Suhle ist ruhig",text:t.herd>=t.herds?`noch ${Xd(t.next)} durchhalten, ${t.lives} Leben`:`${t.herd?"nächste":"erste Herde"} in ${Xd(t.next)}, ${t.lives} Leben`}),lab:(t,e)=>Rn(t,e,"shop").some((n)=>n[7]),tip(t,e){let n=t.h.findIndex((i,s)=>i[5]&&s!==e.you);if(n>=0)return`${e.name(n)} sitzt in der Suhle. Stell dich 2 Sekunden in den hellen Kreis daneben.`;if(!Rn(t,e,"wall").length)return Rn(t,e,"mine").length||Mc(t,e)[0]?.d<5?"Gute Stelle. Mauer jetzt den Eingang zu: Bauen, dann Mauer.":"Lauf zu einer Nische mit Goldader, dort kannst du dich einmauern.";if(!Rn(t,e,"mine").length)return"Setz eine Goldmine auf die Ader. Ohne Gold keine Burg.";if(!Rn(t,e,"sling").length)return"Jetzt eine Steinschleuder hinter die Mauer, in die Nähe des Eingangs.";if(!Rn(t,e,"saw").length)return t.r[e.you][1]<40?"Holz wird knapp. Tipp auf einen Baum oder bau ein Sägewerk.":"Ein Sägewerk bringt laufend Holz.";if(t.herd>=2&&Rn(t,e,"wall").some((i)=>i[3]===0))return"Tipp auf deine Mauer und bau sie aus. Die Nashörner werden stärker.";if(t.herd>=4&&!Rn(t,e,"shop").length)return"Die Werkstatt schaltet Katapult, Speerturm und Forschung frei.";return""},may:(t,e,n,i,s)=>{let r=e.land.w/2;return Math.hypot(i+.5-r,s+.5-r)>ri+1&&Math.hypot(i+.5-t.ring[0],s+.5-t.ring[1])>2.2},grab:(t,e)=>t.h[e.you][5]?{text:"Tippen zum Ausbrechen",done:t.taps[e.you]/100,c:"tap"}:null,marks:(t,e)=>e.you>=0&&!Rn(t,e,"wall").length?Mc(t,e).slice(0,2).map((n)=>({x:n.x,y:n.y,c:"#a8f0ff"})):t.h.some((n)=>n[5])?[{x:t.ring[0],y:t.ring[1],c:"#fff2a8"}]:[],overlay(t,e,n){let i=t.h.some((o)=>o[5]),[s,r]=t.ring,a=performance.now()/1e3;if(i){if(e.ring(n,s,r,1.5,"#fff2a8",`rgba(255,236,140,${.2+Math.sin(a*4)*.08})`,4),t.help>0)e.ring(n,s,r,1.5*t.help,"#8dff8a","rgba(120,255,120,.35)",3);if(e.you>=0&&!t.h[e.you][5])e.guide(n,s,r,"Befreien","#fff2a8",.3)}if(e.you>=0&&!t.h[e.you][5]&&!Rn(t,e,"wall").length&&t.herd<3){for(let o of Mc(t,e).slice(0,2))if(o.d>4)e.guide(n,o.x,o.y,"Nische","#a8f0ff",.4);else for(let l of o.gates)if(!e.taken[l])e.ring(n,l%e.land.w+.5,Math.floor(l/e.land.w)+.5,.42,"#a8f0ff","rgba(150,230,255,.25)",2)}for(let o in t.m)if(t.m[o][0]===Pd&&e.you>=0)e.guide(n,t.m[o][1],t.m[o][2],"","#ff7a2a",3)},event(t,e,n){let[i,s,r]=t,a=n.you;if(i==="herd")n.panel.toast(s===e.herds?"Das Urhorn kommt":`Herde ${s}`,s===e.herds?"Erlegt es oder haltet durch":s===1?"Ab hinter die Mauer!":s===4?"Rammböcke nehmen Anlauf auf Mauern":s===6?"Panzerbullen: Katapulte helfen":s===9?"Kolosse sind unterwegs":""),Le("sawtooth",s===e.herds?70:105,s===e.herds?38:62,1.3,.22),Le("sawtooth",158,90,1.1,.12,.08),n.stage.shake=Math.max(n.stage.shake,.7);else if(i==="dash"){let o=e.m[s];if(o)n.float(o[1],o[2],"!","#ff5a3c",1.6),n.play(o[1],o[2],"sawtooth",130,260,.3,.16)}else if(i==="crash")n.stage.burst(s,.4,r,16,3.4,["#d8c29a","#a98a5c","#8a8276"],.18,.9),n.stage.shake=Math.min(1,n.stage.shake+.7*n.near(s,r)),n.play(s,r,"noise",500,50,.4,.3);else if(i==="bite"){let o=e.h[s];if(n.stage.burst(o[0],.7,o[1],10,2.6,["#ff5470","#ffd0d8"],.09,.6),s===a)pn(90),n.stage.shake=1,Le("square",210,70,.25,.14)}else if(i==="caught"){if(n.panel.toast(s===a?"Gefangen":`${n.name(s)} ist gefangen`,s===a?"Die anderen können dich befreien":"Der helle Kreis neben der Suhle befreit"),Le("triangle",420,110,.6,.16),s===a)pn(250)}else if(i==="rescue")n.panel.toast("Befreit",`von ${n.name(s)}`),[523,659,784].forEach((o,l)=>Le("triangle",o,o,.16,.12,l*.09));else if(i==="escape")n.panel.toast(s===a?"Ausgebrochen":`${n.name(s)} ist ausgebrochen`,s===a?"Lauf!":""),Le("triangle",400,900,.3,.12);else if(i==="run"){let o=e.h[s];n.stage.burst(o[0],.1,o[1],8,1.8,["#e8d6ae"],.16,.5,2),n.play(o[0],o[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,523,659,784]:[330,277,220,165]).forEach((o,l)=>Le("triangle",o,o,.3,.16,l*.16))},result(t,e){let n=t.h.map((s,r)=>r).sort((s,r)=>t.k[r][0]+t.k[r][2]*5-t.k[s][0]-t.k[s][2]*5),i=Math.floor(t.time/60);return{title:t.win?"Die Burg steht":"Überrannt",text:t.win?`${t.herds} Herden überstanden. Das Urhorn sucht sich eine andere Suhle.`:`Nach ${i} Minuten in Herde ${t.herd} war keiner mehr übrig.`,rows:n.map((s)=>({name:e.name(s),color:tn[e.lobby.seats[s]?.color??7],value:`${t.k[s][0]} erlegt${t.k[s][2]?`, ${t.k[s][2]} befreit`:""}`}))}}},qd=new Map;function Pb(t,e){if(t!=="map")return null;let n=qd.get(e);if(!n){let i=Dd(e,4,7),s=pc(i,Ia[e]);qd.set(e,n=ka(120,72,(r)=>r.drawImage(s,0,24,120,72,0,0,120,72)))}return ka(120,72,(i)=>i.drawImage(n,0,0))}var Pa=new fc($d),Lb=Pa.start.bind(Pa);Pa.start=(t,e)=>{$d.map=Ia[e.settings.map]??Ia.savanne,Lb(t,e)};Bc({id:"nashornalarm",title:"Nashornalarm",right:"buttons",view:Pa,preview:Pb,how:["<b>Gemeinsam:</b> In der Mitte liegt eine Suhle, aus der immer größere Nashörner kommen. Haltet alle Herden durch oder erlegt am Ende das Urhorn.","<b>Einmauern:</b> Such dir eine Nische mit Goldader und mauere den Eingang zu. Ihr Siedler klettert über Mauern, Nashörner nicht.","<b>Laufen:</b> Links den Daumen auflegen und ziehen, oder auf den Boden tippen. Ein Tipp auf einen Baum fällt ihn.","<b>Bauen:</b> Baumenü öffnen, Gebäude wählen, Felder antippen. Mauern lassen sich als Linie ziehen.","<b>Ausbauen:</b> Auf ein eigenes Gebäude tippen. Wer in der Nähe steht, repariert von selbst.","<b>Gold und Holz</b> kommen aus Minen, Sägewerken und erlegten Nashörnern. Oben auf die Vorräte tippen, um etwas zu verschenken.","<b>Gefangen:</b> Wer keine Herzen mehr hat, landet in der Suhle. Ein Mitspieler befreit dich im hellen Kreis daneben, oder du brichst mit viel Tippen selbst aus.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
