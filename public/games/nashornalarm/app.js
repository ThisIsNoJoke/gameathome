function eh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);return{n:new DataView(t.buffer,t.byteOffset).getUint32(0),d:t.subarray(4)}}var Qc=(e)=>typeof e==="object"&&e!==null;function qa(e,t){if(t===void 0)return e;if(!Qc(t)||Array.isArray(t)||!Qc(e))return t;let n=Array.isArray(e)?[...e]:{...e};for(let[i,s]of Object.entries(t))if(s===null)delete n[i];else n[i]=qa(n[i],s);return n}class xr{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(e){this.tickMs=e}push(e,t,n){if(this.queue.push({n:e,s:t}),this.late.push(n-e*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(e,t){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,t(this.b.s,this.b.n)},i=e-this.base-this.delay,s=Math.max(0,e-this.before);if(this.before=e,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}var th=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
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
.slide { flex: 1; display: grid; gap: 4px; } .slide output { font-weight: 700; } .slide input { width: 100%; height: 40px; margin: 0; accent-color: var(--accent); }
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
`;var $a=()=>window.howFull,on=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Ya=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],nh=["","leicht","mittel","schwer"],Je=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),ti={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},ih=(e,t)=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),mn=(e)=>{try{navigator.vibrate?.(e)}catch{}},Zt=null,br=null,Ss=ti.get("kit-mute")==="1";function Za(){if(!Zt)try{Zt=new AudioContext}catch{return}if(Zt.state==="suspended")Zt.resume()}function Nt(e,t,n,i,s=.2,r=0){if(!Zt||Ss||Zt.state!=="running")return;let a=Zt.currentTime+r,o=Zt.createGain();if(o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(Zt.destination),e==="noise"){if(!br){br=Zt.createBuffer(1,Zt.sampleRate,Zt.sampleRate);let h=br.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=Zt.createBufferSource(),c=Zt.createBiquadFilter();l.buffer=br,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i)}else{let l=Zt.createOscillator();l.type=e,l.frequency.setValueAtTime(t,a),l.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(o),l.start(a),l.stop(a+i)}}function sh(e){let t=document.createElement("style");t.textContent=th,document.head.prepend(t),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(L)=>document.querySelector(L),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),a=n("#pads"),o=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??ti.get("kit-pid")??ih(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))ti.set("kit-pid",d);let m=u?"tv"+ih(10,"abcdefghijkmnpqrstuvwxyz"):d,g=(h.get("name")??ti.get("kit-name")??"").slice(0,14),_=null,x=null,f=null,v=null,b=new xr(50),y="",S=!1,w=0,p=(L)=>{if(_?.readyState===1)_.send(JSON.stringify(L))};function M(){_=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${e.id}?${new URLSearchParams({pid:m,name:g,...u?{watch:"1"}:{}})}`),_.binaryType="arraybuffer",_.onopen=()=>{n("#net").hidden=!0},_.onmessage=(L)=>{let G=typeof L.data==="string",H=G?JSON.parse(L.data):{t:"d",...eh(L.data)};if(H.t==="lobby"){let re=x?.running;if(x=H,!x.running){if(f=v=null,re)c.close()}j()}else if(H.t==="start")f=v=null,w=0,b=new xr(H.ms),S=!1,e.view.start(H,x),j();else if(H.t==="s"||H.t==="d"&&v){let re=performance.now(),le=v=H.t==="s"?H.s:G?qa(v,H.d):e.patch(v,H.d);if(w=H.n,x&&x.you<0&&w%3===0)p({t:"got",got:w});if(b.push(H.n,le,re),C.got(re,G?L.data.length:L.data.byteLength),e.view.fresh?.(H.n,le,re),b.waiting>40)b.advance(re,T)}else if(H.t==="pong")C.pong(performance.now()-H.at)},_.onclose=()=>{n("#net").hidden=!1,setTimeout(M,1e3)}}function T(L,G){if(f=L,e.view.snap(L,x,G),L.over!==S)S=L.over,setTimeout(j,1200);if(e.view.buttons&&e.right==="buttons")Ie(e.view.buttons(L))}let C={on:ti.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(L,G,H){if(L.push(G),L.length>H)L.shift()},got(L,G){if(this.last)this.keep(this.gaps,L-this.last,200),this.keep(this.sizes,G,200);this.last=L},pong(L){this.keep(this.pings,L,10)},frame(L,G){if(!this.on)return;if(this.keep(this.frames,G,120),L-this.asked>1e3)this.asked=L,p({t:"ping",at:performance.now()});if(L-this.shown<500||!this.frames.length)return;this.shown=L;let H=(le)=>le.reduce((Fe,ze)=>Fe+ze,0),re=(le)=>Math.round([...le].sort((Fe,ze)=>Fe-ze)[le.length>>1]??0);n("#meter").textContent=`Ping ${re(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(b.delay)} ms · ${Math.round(H(this.sizes)/Math.max(1,H(this.gaps)))} KB/s · ${Math.round(1e3/(H(this.frames)/this.frames.length))} Bilder/s`}};function R(){let L=new URL(location.href);if(g)L.searchParams.set("name",g),ti.set("kit-name",g);history.replaceState(null,"",L),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((G)=>G.json()).then((G)=>{let H=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(y=`${location.protocol}//${H&&G.advertisedHost?G.advertisedHost:location.host}/join`,x)j()}).catch(()=>{}),M()}let P=(L)=>`<span class="dot" style="background:${L}"></span>`;function F(){r.innerHTML=`<section class="card door"><h1>${Je(e.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${Je(g)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let D=()=>{g=(n("#name")?.value??g).trim().slice(0,14)};function B(L,G){let H=L.seats[G],re=G===L.you,le=(H.team+1)%L.sides;return`<li class="${re?"me":""} ${H.on?"":"off"}">${re?`<button class="dot" style="background:${on[H.color]}" data-do="color" aria-label="Andere Farbe"></button>`:P(on[H.color])}
      <span class="who">${Je(H.name)}</span>
      ${H.bot?L.boss?`<button data-do="bot" data-i="${G}" aria-label="Stärke ändern">${nh[H.bot]}</button>`:`<small>${nh[H.bot]}</small>`:""}
      ${L.teams&&!re&&L.boss?`<button data-do="move" data-i="${G}" aria-label="In ${Ya[le].name} verschieben">⇄</button>`:""}
      ${L.boss&&!re?`<button data-do="kick" data-i="${G}" aria-label="${Je(H.name)} entfernen">×</button>`:""}</li>`}let X="",z=(L,G)=>{let H=Math.max(0,L.values.findIndex((re)=>re.v===G));return`<label class="slide"><output>${Je(L.values[H].label)}</output><input type="range" data-slide="${L.key}" min="0" max="${L.values.length-1}" value="${H}" aria-label="${Je(L.label)}" aria-valuetext="${Je(L.values[H].label)}"></label>`},ee=!1;r.addEventListener("input",(L)=>{let G=L.target,H=x?.options.find((le)=>le.key===G.dataset.slide);if(!H)return;ee=!0;let re=H.values[Number(G.value)].label;G.previousElementSibling.textContent=re,G.setAttribute("aria-valuetext",re)}),r.addEventListener("change",(L)=>{let G=L.target,H=x?.options.find((re)=>re.key===G.dataset.slide);if(!H)return;ee=!1,p({t:"set",key:H.key,v:H.values[Number(G.value)].v})});function Y(L){if(ee&&r.querySelector("[data-slide]"))return;let G=L.seats[L.you],H=L.seats.length>=L.max,re=L.seats.find((N)=>!N.bot&&N.on),le=(N)=>L.boss&&!H?`<button class="add" data-do="bot+" data-team="${N}">+ Computer</button>`:"",Fe=(N)=>L.seats.map(($e,Ve)=>!L.teams||$e.team===N?B(L,Ve):"").join("");if(!X&&y&&"qrcode"in window){let N=window.qrcode(0,"M");N.addData(y),N.make(),X=N.createSvgTag({cellSize:4,margin:2,scalable:!0})}let ze=r.scrollTop,it=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${Je(e.title)}</h1></header>
      <div class="cols">
        <div class="seats">${L.teams?`<div class="teams">${Array.from({length:L.sides},(N,$e)=>`<div class="team" style="--team:${Ya[$e].color}"><h2>${Ya[$e].name}</h2><ul>${Fe($e)}</ul>${G&&G.team!==$e?`<button class="add mine" data-do="team" data-team="${$e}">Hierher wechseln</button>`:""}${le($e)}</div>`).join("")}</div>`:`<h2>Mit dabei (${L.seats.length} von ${L.max})</h2><ul>${Fe(0)}</ul>${le(0)}`}
          ${G?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${L.options.map((N)=>`<fieldset${L.boss?"":" disabled"}><legend>${Je(N.label)}</legend><div class="pick${e.preview?.(N.key,N.values[0].v)?" maps":""}">${N.slider?z(N,L.settings[N.key]):N.values.map(($e)=>`<button data-do="set" data-key="${N.key}" data-v="${$e.v}" aria-pressed="${L.settings[N.key]===$e.v}"><span class="pre"></span>${Je($e.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${X&&(u||L.boss)?`<div class="qr">${X}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${L.error?`<p class="err">${Je(L.error)}</p>`:""}${L.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${re?`${Je(re.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${it?" open":""}><summary>So wird gespielt</summary><ul>${e.how.map((N)=>`<li>${N}</li>`).join("")}</ul></details></section>`;for(let N of r.querySelectorAll("[data-do=set]")){let $e=e.preview?.(N.dataset.key,N.dataset.v);if($e)N.querySelector(".pre").append($e)}r.scrollTop=ze}function j(){let L=x;if(!L)return;let G=L.running&&!(f?.over&&S);if(a.hidden=!G||u||L.you<0,n("#menuBtn").hidden=!L.running,document.body.classList.toggle("playing",L.running),!L.running)return Y(L);if(G||!f){r.innerHTML=L.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let H=e.view.result(f,L);if(!H)return;r.innerHTML=`<section class="card result"><h1>${Je(H.title)}</h1><p>${Je(H.text)}</p><ol>${H.rows.map((re)=>`<li>${P(re.color)}<span class="who">${Je(re.name)}</span><b>${Je(re.value)}</b></li>`).join("")}</ol>
      ${L.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function me(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${Ss?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${C.on?"ausblenden":"einblenden"}</button>
      ${e.option?`<button data-do="option">${Je(e.option.label())}</button>`:""}
      ${document.fullscreenEnabled||$a()?'<button data-do="full">Vollbild</button>':""}
      ${x?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(L)=>{Za();let G=L.target.closest("[data-do],#menuBtn");if(!G)return;let H=G.dataset,re=Number(H.i),le=Number(H.team);if(G.id==="menuBtn")return me();if(H.do==="join")return D(),R();if(H.do==="mute")return Ss=!Ss,ti.set("kit-mute",Ss?"1":"0"),he();if(H.do==="option")return e.option?.next(),he();if(H.do==="meter")return C.on=!C.on,ti.set("kit-meter",C.on?"1":"0"),n("#meter").hidden=!C.on,c.close();if(H.do==="full"){if($a())return c.close(),$a()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(H.do==="close")return c.close();if(H.do==="lobby")c.close();if(H.do==="set")return p({t:"set",key:H.key,v:H.v});p({t:H.do,i:re,team:le})});let he=()=>{c.close(),me()},J={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},ne=new Set;function Me(L,G){let H=-1,re=0,le=0,Fe=L.querySelector("i"),ze=L.querySelector("b"),it=($e,Ve)=>{let ft=L.getBoundingClientRect();Fe.style.translate=`${re-ft.left}px ${le-ft.top}px`,ze.style.translate=`${$e-ft.left}px ${Ve-ft.top}px`};L.addEventListener("pointerdown",($e)=>{if(Za(),H>=0)return;H=$e.pointerId;try{L.setPointerCapture(H)}catch{}re=$e.clientX,le=$e.clientY,L.classList.add("on"),it(re,le),G(0,0,!0)}),L.addEventListener("pointermove",($e)=>{if($e.pointerId!==H)return;let Ve=$e.clientX-re,ft=$e.clientY-le,de=Math.hypot(Ve,ft),ot=46;if(de>ot)re+=Ve*(1-ot/de),le+=ft*(1-ot/de),Ve*=ot/de,ft*=ot/de;it($e.clientX,$e.clientY),G(Ve/ot,ft/ot,!0)});let N=($e)=>{if($e.pointerId!==H)return;H=-1,L.classList.remove("on"),Fe.style.translate=ze.style.translate="",G(0,0,!1)};L.addEventListener("pointerup",N),L.addEventListener("pointercancel",N)}if(Me(o,(L,G)=>{J.x=L,J.y=G}),e.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",Me(l,(L,G,H)=>{J.ax=L,J.ay=G,J.aiming=H});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[L,G]of[["#ba","aEdge"],["#bb","bEdge"]])n(L).addEventListener("pointerdown",(H)=>{H.preventDefault(),Za(),J[G]=!0,mn(12)})}let Ie=(L)=>{let G=n("#ba"),H=n("#bb");if(G.textContent!==L.a)G.textContent=L.a;if(H.textContent!==L.b)H.textContent=L.b;H.classList.toggle("dim",!L.bOn)},Ue=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(L)=>{if(Ue()||!x?.running||c.open)return;if(L.code==="Space"||L.code.startsWith("Arrow"))L.preventDefault();if(L.repeat)return;if(ne.add(L.code),L.code==="Space")J.aEdge=!0;if(L.code==="KeyE"||L.code==="ShiftLeft"||L.code==="ShiftRight"||L.code==="Enter")J.bEdge=!0}),window.addEventListener("keyup",(L)=>ne.delete(L.code)),window.addEventListener("blur",()=>ne.clear()),window.addEventListener("pointermove",(L)=>{if(L.pointerType==="mouse")J.mouse={x:L.clientX,y:L.clientY,down:!!(L.buttons&1)}}),window.addEventListener("pointerdown",(L)=>{if(L.pointerType==="mouse")J.mouse={x:L.clientX,y:L.clientY,down:!0}}),window.addEventListener("pointerup",(L)=>{if(L.pointerType==="mouse"&&J.mouse)J.mouse.down=!1}),window.addEventListener("contextmenu",(L)=>{if(x?.running)L.preventDefault()}),document.addEventListener("touchmove",(L)=>{if(x?.running&&!c.open&&!L.target.closest?.(".card"))L.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(L)=>L.preventDefault());let ve=40,et="",We=0,Pe=0;function je(L){if(!x?.running||x.you<0||!f)return;let G=Number(ne.has("KeyD")||ne.has("ArrowRight"))-Number(ne.has("KeyA")||ne.has("ArrowLeft")),H=Number(ne.has("KeyS")||ne.has("ArrowDown"))-Number(ne.has("KeyW")||ne.has("ArrowUp")),re={...J,a:ne.has("Space")};if(G||H){let N=Math.hypot(G,H);re.x=G/N,re.y=H/N}let le=re.aEdge||re.bEdge,Fe=performance.now(),ze={t:"in",...e.view.input(re)},it=JSON.stringify(ze);if(!le&&(it===et||L-We<ve)&&L-We<150)return;if(et=it,We=L,J.aEdge=J.bEdge=!1,_?.readyState===1)_.send(JSON.stringify({...ze,q:++Pe,got:w})),e.view.sent?.(Pe,ze,Fe)}let ie=performance.now();function ce(L){requestAnimationFrame(ce);let G=Math.min(.1,(L-ie)/1e3),H=Math.min(2,devicePixelRatio||1),re=innerWidth,le=innerHeight;if(C.frame(L,L-ie),ie=L,i.width!==Math.round(re*H)||i.height!==Math.round(le*H))i.width=Math.round(re*H),i.height=Math.round(le*H);s.setTransform(H,0,0,H,0,0),s.clearRect(0,0,re,le),je(L);let Fe=x?.running?b.advance(performance.now(),T):null;if(Fe===null||!b.a||!b.b)return;let ze=le>re&&!a.hidden;e.view.draw(s,{x:0,y:0,w:re,h:ze?le-Math.min(le*.4,300):le},b.a.s,b.b.s,Fe,G)}if(n("#meter").hidden=!C.on,requestAnimationFrame(ce),window.kit={ctl:J,send:p,get lobby(){return x},get snap(){return f}},u||g)R();else F()}var bi=(e,t,n)=>e+(t-e)*n,Ja=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function Gi(e,t){let n=parseInt(e.slice(1),16),i=(s)=>Math.round(t<0?s*(1+t):s+(255-s)*t);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function Ka(e,t,n){let i=document.createElement("canvas");return i.width=e,i.height=t,n(i.getContext("2d")),i}function Wi(e,t,n,i,s,r,a="system-ui, sans-serif"){e.font=`700 ${s}px ${a}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=s*.3,e.strokeStyle="rgba(10,10,14,.75)",e.strokeText(t,n,i),e.fillStyle=r,e.fillText(t,n,i)}var Bh="188";var zh=0,Co=1,Hh=2;var Os=1,Zr=2,os=3,ls=0,jt=1,Ln=2,Ai=0,ks=1,Io=2,Po=3,Lo=4,Gh=5;var cs=100,Wh=101,Vh=102,Xh=103,qh=104,$h=200,Yh=201,Zh=202,Jh=203,Kh=204,jh=205,Qh=206,eu=207,tu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,lu=0,cu=1,hu=2,Do=3,uu=4,du=5,fu=6,pu=7,mu=0,gu=1,xu=2,Dn=0,No=1,Uo=2,Fo=3,Bs=4,Oo=5,ko=6,Bo=7;var Ri=301,oi=302,zs=303,Hs=304,Gs=1e3,Jr=1001,bu=1002,rn=1003,Kr=1004;var zo=1005;var cn=1006,_u=1007;var hs=1008;var yn=1009,yu=1010,vu=1011,Ws=1012,Ho=1013,li=1014,Nn=1015,Un=1016,Go=1017,Wo=1018,Ci=1020,Mu=35902,Su=35899,wu=1021,Eu=1022,$n=1023,Ii=1026,Yn=1027,Tu=1028,Vo=1029,Pi=1030,Xo=1031;var qo=1033,jr=33776,Qr=33777,ea=33778,ta=33779,$o=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,jo=37492,Qo=37496,el=37488,tl=37489,na=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,xl=36492,bl=36494,_l=36495,yl=36283,vl=36284,ia=36285,Ml=36286;var Sl=3201;var wl=0,Au=1,Li="",Vs="srgb",El="srgb-linear",Tl="linear",_t="srgb";var Ru=512,Cu=513,Iu=514,Al=515,Pu=516,Lu=517,Rl=518,Cl=519;var Il=35048;var Pl="300 es",Ll=2e3;function wf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Ef={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ef.Float16Array=Float16Array;function Tf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ds(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Du(){let e=Ds("canvas");return e.style.display="block",e}var rh={},rs=null;function Dl(...e){let t="THREE."+e.shift();if(rs)rs("log",t,...e);else console.log(t,...e)}function Nu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ye(...e){e=Nu(e);let t="THREE."+e.shift();if(rs)rs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function qe(...e){e=Nu(e);let t="THREE."+e.shift();if(rs)rs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function In(...e){let t=e.join(" ");if(t in rh)return;rh[t]=!0,Ye(...e)}function Uu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Fu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Zn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,$r=180/Math.PI;function us(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+"-"+Vt[t&255]+Vt[t>>8&255]+"-"+Vt[t>>16&15|64]+Vt[t>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function Af(e,t){return(e%t+t)%t}function Qa(e,t,n){return(1-n)*e+n*t}function sa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Nl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Cf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],g=s[r+3];if(h!==g||o!==u||l!==d||c!==m){let _=o*u+l*d+c*m+h*g;if(_<0)u=-u,d=-d,m=-m,g=-g,_=-_;let x=1-a;if(_<.9995){let f=Math.acos(_),v=Math.sin(f);x=Math.sin(x*f)/v,a=Math.sin(a*f)/v,o=o*x+u*a,l=l*x+d*a,c=c*x+m*a,h=h*x+g*a}else{o=o*x+u*a,l=l*x+d*a,c=c*x+m*a,h=h*x+g*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*d-l*u,e[t+1]=o*m+c*u+l*h-a*d,e[t+2]=l*m+c*d+a*u-o*h,e[t+3]=c*m-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var eo=new O,ah=new qt;class Ke{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],g=i[0],_=i[3],x=i[6],f=i[1],v=i[4],b=i[7],y=i[2],S=i[5],w=i[8];return s[0]=r*g+a*f+o*y,s[3]=r*_+a*v+o*S,s[6]=r*x+a*b+o*w,s[1]=l*g+c*f+h*y,s[4]=l*_+c*v+h*S,s[7]=l*x+c*b+h*w,s[2]=u*g+d*f+m*y,s[5]=u*_+d*v+m*S,s[8]=u*x+d*b+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(to.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(to.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var to=new Ke,oh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:oh,fromXYZ:lh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:oh,fromXYZ:lh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=If();function qn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ss(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vi;class Ul{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Vi===void 0)Vi=Ds("canvas");Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=qn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(qn(t[n]/255)*255);else t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Pf=0;class Xs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(no(i[r].image));else s.push(no(i[r]))}else s=no(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function no(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Ul.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ye("Texture: Unable to serialize Texture."),{}}var Lf=0,io=new O;class Bt extends Zn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Bt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=us(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class St{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],m=o[9],g=o[2],_=o[6],x=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+_)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,y=(x+1)/2,S=(c+u)/4,w=(h+g)/4,p=(m+_)/4;if(v>b&&v>y)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=S/n,s=w/n;else if(b>y)if(b<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(b),n=S/i,s=p/i;else if(y<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=p/s;return this.set(n,i,s,t),this}let f=Math.sqrt((_-m)*(_-m)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(_-m)/f,this.y=(h-g)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fl extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ra extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ol extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class dt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=o,x[2]=l,x[6]=c,x[10]=h,x[14]=u,x[3]=d,x[7]=m,x[11]=g,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),r=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-a*o,t[2]=g-u*l,t[6]=m+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,m=l*c,g=l*h;t[0]=u+g*a,t[4]=m*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-m,t[6]=g+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,m=l*c,g=l*h;t[0]=u-g*a,t[4]=-r*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*c,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=m*l-d,t[8]=u*l+g,t[1]=o*h,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=g-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-g*h}else if(e.order==="XZY"){let u=r*o,d=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,Nf)}lookAt(e,t,n){let i=this.elements;if(tn.subVectors(e,t),tn.lengthSq()===0)tn.z=1;if(tn.normalize(),ni.crossVectors(n,tn),ni.lengthSq()===0){if(Math.abs(n.z)===1)tn.x+=1e-4;else tn.z+=1e-4;tn.normalize(),ni.crossVectors(n,tn)}return ni.normalize(),_r.crossVectors(tn,ni),i[0]=ni.x,i[4]=_r.x,i[8]=tn.x,i[1]=ni.y,i[5]=_r.y,i[9]=tn.y,i[2]=ni.z,i[6]=_r.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],g=n[6],_=n[10],x=n[14],f=n[3],v=n[7],b=n[11],y=n[15],S=i[0],w=i[4],p=i[8],M=i[12],T=i[1],C=i[5],R=i[9],P=i[13],F=i[2],D=i[6],B=i[10],X=i[14],z=i[3],ee=i[7],Y=i[11],j=i[15];return s[0]=r*S+a*T+o*F+l*z,s[4]=r*w+a*C+o*D+l*ee,s[8]=r*p+a*R+o*B+l*Y,s[12]=r*M+a*P+o*X+l*j,s[1]=c*S+h*T+u*F+d*z,s[5]=c*w+h*C+u*D+d*ee,s[9]=c*p+h*R+u*B+d*Y,s[13]=c*M+h*P+u*X+d*j,s[2]=m*S+g*T+_*F+x*z,s[6]=m*w+g*C+_*D+x*ee,s[10]=m*p+g*R+_*B+x*Y,s[14]=m*M+g*P+_*X+x*j,s[3]=f*S+v*T+b*F+y*z,s[7]=f*w+v*C+b*D+y*ee,s[11]=f*p+v*R+b*B+y*Y,s[15]=f*M+v*P+b*X+y*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],g=e[7],_=e[11],x=e[15],f=o*d-l*u,v=a*d-l*h,b=a*u-o*h,y=r*d-l*c,S=r*u-o*c,w=r*h-a*c;return t*(g*f-_*v+x*b)-n*(m*f-_*y+x*S)+i*(m*v-g*y+x*w)-s*(m*b-g*S+_*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],g=e[13],_=e[14],x=e[15],f=t*a-n*r,v=t*o-i*r,b=t*l-s*r,y=n*o-i*a,S=n*l-s*a,w=i*l-s*o,p=c*g-h*m,M=c*_-u*m,T=c*x-d*m,C=h*_-u*g,R=h*x-d*g,P=u*x-d*_,F=f*P-v*R+b*C+y*T-S*M+w*p;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return e[0]=(a*P-o*R+l*C)*D,e[1]=(i*R-n*P-s*C)*D,e[2]=(g*w-_*S+x*y)*D,e[3]=(u*S-h*w-d*y)*D,e[4]=(o*T-r*P-l*M)*D,e[5]=(t*P-i*T+s*M)*D,e[6]=(_*b-m*w-x*v)*D,e[7]=(c*w-u*b+d*v)*D,e[8]=(r*R-a*T+l*p)*D,e[9]=(n*T-t*R-s*p)*D,e[10]=(m*S-g*b+x*f)*D,e[11]=(h*b-c*S-d*f)*D,e[12]=(a*M-r*C-o*p)*D,e[13]=(t*C-n*M+i*p)*D,e[14]=(g*v-m*y-_*f)*D,e[15]=(c*y-h*v+u*f)*D,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,m=s*h,g=r*c,_=r*h,x=a*h,f=o*l,v=o*c,b=o*h,{x:y,y:S,z:w}=n;return i[0]=(1-(g+x))*y,i[1]=(d+b)*y,i[2]=(m-v)*y,i[3]=0,i[4]=(d-b)*S,i[5]=(1-(u+x))*S,i[6]=(_+f)*S,i[7]=0,i[8]=(m+v)*w,i[9]=(_-f)*w,i[10]=(1-(u+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;gn.copy(this);let l=1/r,c=1/a,h=1/o;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=c,gn.elements[5]*=c,gn.elements[6]*=c,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2e3)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2e3)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Xi=new O,gn=new dt,Df=new O(0,0,0),Nf=new O(1,1,1),ni=new O,_r=new O,tn=new O,ch=new dt,hh=new qt;class sn{constructor(e=0,t=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class aa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Uf=0,uh=new O,qi=new qt,zn=new dt,yr=new O,ws=new O,Ff=new O,Of=new qt,dh=new O(1,0,0),fh=new O(0,1,0),ph=new O(0,0,1),mh={type:"added"},kf={type:"removed"},$i={type:"childadded",child:null},so={type:"childremoved",child:null},ro=!0,ao=!0;class Kt extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();let e=new O,t=new sn,n=new qt,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ke}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=ro,this.matrixWorldAutoUpdate=ao,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)yr.copy(e);else yr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)zn.lookAt(ws,yr,this.up);else zn.lookAt(yr,ws,this.up);if(this.quaternion.setFromRotationMatrix(zn),i)zn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(zn),this.quaternion.premultiply(qi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return qe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),$i.child=e,this.dispatchEvent($i),$i.child=null;else qe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(kf),so.child=e,this.dispatchEvent(so),so.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld);return e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ro}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ro=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ao=e}}Kt.DEFAULT_UP=new O(0,1,0);class Pn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Bf={type:"move"};class qs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),x=this._getHandJoint(l,g);if(_!==null)x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius;x.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Bf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function oo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Af(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=oo(r,s,e+.3333333333333333),this.g=oo(r,s,e),this.b=oo(r,s,e-.3333333333333333)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ou[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ye("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(Xt.copy(this),e),Math.round(at(Xt.r*255,0,255))*65536+Math.round(at(Xt.g*255,0,255))*256+Math.round(at(Xt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Xt.copy(this),t);let{r:n,g:i,b:s}=Xt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e="srgb"){ht.workingToColorSpace(Xt.copy(this),e);let{r:t,g:n,b:i}=Xt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(xn),e.getHSL(_i),xn.s===0)xn.h=_i.h;if(_i.s===0)_i.h=xn.h;let n=Qa(xn.h,_i.h,t),i=Qa(xn.s,_i.s,t),s=Qa(xn.l,_i.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Xt=new Le;Le.NAMES=Ou;class $s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new $s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oa extends Kt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var bn=new O,Hn=new O,lo=new O,Gn=new O,Yi=new O,Zi=new O,gh=new O,co=new O,ho=new O,uo=new O,fo=new St,po=new St,mo=new St;class Xn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){bn.subVectors(i,t),Hn.subVectors(n,t),lo.subVectors(e,t);let r=bn.dot(bn),a=bn.dot(Hn),o=bn.dot(lo),l=Hn.dot(Hn),c=Hn.dot(lo),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,m=(r*c-a*o)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Gn)===null)return!1;return Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Gn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Gn.x),o.addScaledVector(r,Gn.y),o.addScaledVector(a,Gn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fo,s.x),r.addScaledVector(po,s.y),r.addScaledVector(mo,s.z),r}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Hn.subVectors(e,t),bn.cross(Hn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Yi.subVectors(i,n),Zi.subVectors(s,n),co.subVectors(e,n);let o=Yi.dot(co),l=Zi.dot(co);if(o<=0&&l<=0)return t.copy(n);ho.subVectors(e,i);let c=Yi.dot(ho),h=Zi.dot(ho);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Yi,r);uo.subVectors(e,s);let d=Yi.dot(uo),m=Zi.dot(uo);if(m>=0&&d<=m)return t.copy(s);let g=d*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Zi,a);let _=c*m-d*h;if(_<=0&&h-c>=0&&d-m>=0)return gh.subVectors(s,i),a=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(gh,a);let x=1/(_+g+u);return r=g*x,a=u*x,t.copy(n).addScaledVector(Yi,r).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,_n);else _n.fromBufferAttribute(s,r);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();vr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();vr.copy(n.boundingBox)}vr.applyMatrix4(e.matrixWorld),this.union(vr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Es),Mr.subVectors(this.max,Es),Ji.subVectors(e.a,Es),Ki.subVectors(e.b,Es),ji.subVectors(e.c,Es),!go(zf,Ji,Ki,ji,Mr))return!1;ii.subVectors(Ki,Ji),si.subVectors(ji,Ki),yi.subVectors(Ji,ji);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-yi.z,yi.y,ii.z,0,-ii.x,si.z,0,-si.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-si.y,si.x,0,-yi.y,yi.x,0];if(!go(t,Ji,Ki,ji,Mr))return!1;return Sr.crossVectors(ii,si),t=[Sr.x,Sr.y,Sr.z],go(t,Ji,Ki,ji,Mr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Wn=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,vr=new Jn,Ji=new O,Ki=new O,ji=new O,ii=new O,si=new O,yi=new O,Es=new O,Mr=new O,Sr=new O,vi=new O,zf=[1,0,0,0,1,0,0,0,1];function go(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){vi.fromArray(e,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=n.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pt=new O,wr=new fe,Hf=0;class zt extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cf(e,this.array)}}class la extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ca extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Gf=new Jn,Ts=new O,xo=new O;class Di{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Gf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(xo)),this.expandByPoint(Ts.copy(e.center).sub(xo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Wf=0,ln=new dt,bo=new Kt,Qi=new O,nn=new Jn,As=new Jn,An=new O,Er=new O,Tr=new O;class Tt extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(wf(e)?ca:la)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Jn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(nn.setFromBufferAttribute(s),this.morphTargetsRelative)Er.addVectors(this.boundingBox.min,nn.min),Tr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Tr);else this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(As.setFromBufferAttribute(a),this.morphTargetsRelative)Er.addVectors(nn.min,As.min),Tr.addVectors(nn.max,As.max),nn.expandByPoint(Er),nn.expandByPoint(Tr);else nn.expandByPoint(As.min),nn.expandByPoint(As.max)}nn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)An.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(An));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(An.fromBufferAttribute(a,l),o)Qi.fromBufferAttribute(e,l),An.add(Qi);i=Math.max(i,n.distanceToSquared(An))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new O,o[M]=new O;let c=new O,h=new O,u=new O,d=new fe,m=new fe,g=new fe,_=new O,x=new O;function f(M,T,C){l[M]=l[T]=l[C]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);if(!isFinite(R))return;_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),x.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[M].add(_),a[T].add(_),a[C].add(_),o[M].add(x),o[T].add(x),o[C].add(x)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let M=0,T=v.length;M<T;++M){let C=v[M],{start:R,count:P}=C;for(let F=R,D=Math.min(e.count,R+P);F<D;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new O,y=new O,S=new O,w=new O;function p(M){S.fromBufferAttribute(i,M),w.copy(S);let T=a[M];if(b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),b.lengthSq()===0){if(Math.abs(w.x)<.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(w,b).normalize()}y.crossVectors(w,T);let R=y.dot(o[M])<0?-1:1;r.setXYZW(M,b.x,b.y,b.z,R)}for(let M=0,T=n.count;M<T;++M)if(l[M])p(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),g=e.getX(u+1),_=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,m=0;for(let g=0,_=o.length;g<_;g++){if(a.isInterleavedBufferAttribute)d=o[g]*a.data.stride+a.offset;else d=o[g]*c;for(let x=0;x<c;x++)u[m++]=l[d++]}return new zt(u,c,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Tt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var _o=new O,Vf=new O,Xf=new Ke;class Cn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_o.subVectors(n,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_o),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xf.getNormalMatrix(e),i=this.coplanarPoint(_o).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var qf=0;class ci extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=us(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Le().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Cn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new fe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Vn=new O,yo=new O,Ar=new O,Rr=new O;class kl{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){yo.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(yo);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ar),a=Rr.dot(this.direction),o=-Rr.dot(Ar),l=Rr.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*o-a,u=r*a-o,m=s*c,h>=0)if(u>=-m)if(u<=m){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-m)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(yo).addScaledVector(Ar,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,m=t.x-r.x,g=t.y-r.y,_=t.z-r.z,x=n.x-r.x,f=n.y-r.y,v=n.z-r.z,b=Math.abs(o),y=Math.abs(l),S=Math.abs(c),w,p,M,T,C,R,P,F,D,B,X,z;if(b>=y&&b>=S)if(M=o,R=h,D=m,z=x,o>=0)w=l,p=c,T=u,C=d,P=g,F=_,B=f,X=v;else w=c,p=l,T=d,C=u,P=_,F=g,B=v,X=f;else if(y>=S)if(M=l,R=u,D=g,z=f,l>=0)w=c,p=o,T=d,C=h,P=_,F=m,B=v,X=x;else w=o,p=c,T=h,C=d,P=m,F=_,B=x,X=v;else if(M=c,R=d,D=_,z=v,c>=0)w=o,p=l,T=h,C=u,P=m,F=g,B=x,X=f;else w=l,p=o,T=u,C=h,P=g,F=m,B=f,X=x;if(M===0)return null;let ee=w/M,Y=p/M,j=1/M,me=T-ee*R,he=C-Y*R,J=P-ee*D,ne=F-Y*D,Me=B-ee*z,Ie=X-Y*z,Ue=Me*ne-Ie*J,ve=me*Ie-he*Me,et=J*he-ne*me;if(i){if(Ue<0||ve<0||et<0)return null}else if((Ue<0||ve<0||et<0)&&(Ue>0||ve>0||et>0))return null;let We=Ue+ve+et;if(We===0)return null;let Pe=j*(Ue*R+ve*D+et*z);if(We>0?Pe<0:Pe>0)return null;return this.at(Pe/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bl extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xh=new dt,Mi=new kl,Cr=new Di,bh=new O,Ir=new O,Pr=new O,Lr=new O,_h=new O,yh=new O,vh=new O,Dr=new fe,Nr=new fe,Ur=new fe,vo=new St,Fr=new St,Mh=new O,Or=new O;class Ht extends Kt{constructor(e=new Tt,t=new Bl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Fr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(vo.fromBufferAttribute(r[l],t),a)Fr.addScaledVector(vo,h);else Fr.addScaledVector(vo.sub(n),h)}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Mi.copy(e.ray).recast(e.near),Cr.containsPoint(Mi.origin)===!1){if(Mi.intersectSphere(Cr,bh)===null)return;if(Mi.origin.distanceToSquared(bh)>(e.far-e.near)**2)return}if(xh.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(xh),n.boundingBox!==null){if(Mi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Mi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let _=u[m],x=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=a.getX(b),w=a.getX(b+1),p=a.getX(b+2);if(i=kr(this,x,e,n,l,c,h,S,w,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let _=m,x=g;_<x;_+=3){let f=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);if(i=kr(this,r,e,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let _=u[m],x=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=b,w=b+1,p=b+2;if(i=kr(this,x,e,n,l,c,h,S,w,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=m,x=g;_<x;_+=3){let f=_,v=_+1,b=_+2;if(i=kr(this,r,e,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function $f(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Or.copy(o),Or.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Or);if(c<n.near||c>n.far)return null;return{distance:c,point:Or.clone(),object:e}}function kr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ir),e.getVertexAttribute("position",l,Pr),e.getVertexAttribute("position",c,Lr);let h=$f(e,t,n,i,Ir,Pr,Lr,Mh);if(h){let u=new O;if(Xn.getBarycoord(Mh,Ir,Pr,Lr,u),s)e.getVertexAttribute("uv",o,Dr),e.getVertexAttribute("uv",l,Nr),e.getVertexAttribute("uv",c,Ur),h.uv=new fe().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z);if(r)e.getVertexAttribute("uv1",o,Dr),e.getVertexAttribute("uv1",l,Nr),e.getVertexAttribute("uv1",c,Ur),h.uv1=new fe().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z);if(a){if(e.getVertexAttribute("normal",o,_h),e.getVertexAttribute("normal",l,yh),e.getVertexAttribute("normal",c,vh),h.normal=new O().addScaledVector(_h,u.x).addScaledVector(yh,u.y).addScaledVector(vh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Xn.getNormal(Ir,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}class ha extends Bt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var es=new dt,Sh=new dt,Br=[],wh=new Jn,Yf=new dt,Rs=new Ht,Cs=new Di;class Ys extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yf)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Jn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),wh.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Di;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Cs.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,es),Sh.multiplyMatrices(n,es),Rs.matrixWorld=Sh,Rs.raycast(e,Br);for(let r=0,a=Br.length;r<a;r++){let o=Br[r];o.instanceId=s,o.object=this,t.push(o)}Br.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Si=new Di,Zf=new fe(.5,.5),zr=new O;class Ei{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,s=new Cn,r=new Cn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],_=s[10],x=s[11],f=s[12],v=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,x-m,y-f).normalize(),i[1].setComponents(l+r,d+c,x+m,y+f).normalize(),i[2].setComponents(l+a,d+h,x+g,y+v).normalize(),i[3].setComponents(l-a,d-h,x-g,y-v).normalize(),n)i[4].setComponents(o,u,_,b).normalize(),i[5].setComponents(l-o,d-u,x-_,y-b).normalize();else if(i[4].setComponents(l-o,d-u,x-_,y-b).normalize(),t===2e3)i[5].setComponents(l+o,d+u,x+_,y+b).normalize();else if(t===2001)i[5].setComponents(o,u,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){Si.center.set(0,0,0);let t=Zf.distanceTo(e.center);return Si.radius=.7071067811865476+t,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Eh=new dt;class ua{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Eh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ei;n[i].setFromProjectionMatrix(Eh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ei;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ua().copy(this)}}class da extends Bt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Bt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi extends Bt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fa extends hi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pa extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends Tt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2));function m(g,_,x,f,v,b,y,S,w,p,M){let T=b/w,C=y/p,R=b/2,P=y/2,F=S/2,D=w+1,B=p+1,X=0,z=0,ee=new O;for(let Y=0;Y<B;Y++){let j=Y*C-P;for(let me=0;me<D;me++){let he=me*T-R;ee[g]=he*f,ee[_]=j*v,ee[x]=F,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[_]=0,ee[x]=S>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(me/w),h.push(1-Y/p),X+=1}}for(let Y=0;Y<p;Y++)for(let j=0;j<w;j++){let me=u+j+D*Y,he=u+j+D*(Y+1),J=u+(j+1)+D*(Y+1),ne=u+(j+1)+D*Y;o.push(me,he,ne),o.push(he,J,ne),z+=6}a.addGroup(d,z,M),d+=z,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kn extends Tt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],m=0,g=[],_=n/2,x=0;if(f(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function f(){let b=new O,y=new O,S=0,w=(t-e)/n;for(let p=0;p<=s;p++){let M=[],T=p/s,C=T*(t-e)+e;for(let R=0;R<=i;R++){let P=R/i,F=P*o+a,D=Math.sin(F),B=Math.cos(F);y.x=C*D,y.y=-T*n+_,y.z=C*B,h.push(y.x,y.y,y.z),b.set(D,w,B).normalize(),u.push(b.x,b.y,b.z),d.push(P,1-T),M.push(m++)}g.push(M)}for(let p=0;p<i;p++)for(let M=0;M<s;M++){let T=g[M][p],C=g[M+1][p],R=g[M+1][p+1],P=g[M][p+1];if(e>0||M!==0)c.push(T,C,P),S+=3;if(t>0||M!==s-1)c.push(C,R,P),S+=3}l.addGroup(x,S,0),x+=S}function v(b){let y=m,S=new fe,w=new O,p=0,M=b===!0?e:t,T=b===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,_*T,0),u.push(0,T,0),d.push(.5,.5),m++;let C=m;for(let R=0;R<=i;R++){let F=R/i*o+a,D=Math.cos(F),B=Math.sin(F);w.x=M*B,w.y=_*T,w.z=M*D,h.push(w.x,w.y,w.z),u.push(0,T,0),S.x=D*.5+.5,S.y=B*.5*T+.5,d.push(S.x,S.y),m++}for(let R=0;R<i;R++){let P=y+R,F=C+R;if(b===!0)c.push(F,F+1,P);else c.push(F+1,F,P);p+=3}l.addGroup(x,p,b===!0?1:2),x+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends Kn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Js(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ma extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(s.slice(),3)),this.setAttribute("uv",new bt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let v=new O,b=new O,y=new O;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],b),d(t[S+2],y),o(v,b,y,f)}function o(f,v,b,y){let S=y+1,w=[];for(let p=0;p<=S;p++){w[p]=[];let M=f.clone().lerp(b,p/S),T=v.clone().lerp(b,p/S),C=S-p;for(let R=0;R<=C;R++)if(R===0&&p===S)w[p][R]=M;else w[p][R]=M.clone().lerp(T,R/C)}for(let p=0;p<S;p++)for(let M=0;M<2*(S-p)-1;M++){let T=Math.floor(M/2);if(M%2===0)u(w[p][T+1]),u(w[p+1][T]),u(w[p][T]);else u(w[p][T+1]),u(w[p+1][T+1]),u(w[p+1][T])}}function l(f){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(f),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function c(){let f=new O;for(let v=0;v<s.length;v+=3){f.x=s[v+0],f.y=s[v+1],f.z=s[v+2];let b=_(f)/2/Math.PI+.5,y=x(f)/Math.PI+.5;r.push(b,1-y)}m(),h()}function h(){for(let f=0;f<r.length;f+=6){let v=r[f+0],b=r[f+2],y=r[f+4],S=Math.max(v,b,y),w=Math.min(v,b,y);if(S>.9&&w<.1){if(v<.2)r[f+0]+=1;if(b<.2)r[f+2]+=1;if(y<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,v){let b=f*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let f=new O,v=new O,b=new O,y=new O,S=new fe,w=new fe,p=new fe;for(let M=0,T=0;M<s.length;M+=9,T+=6){f.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),S.set(r[T+0],r[T+1]),w.set(r[T+2],r[T+3]),p.set(r[T+4],r[T+5]),y.copy(f).add(v).add(b).divideScalar(3);let C=_(y);g(S,T+0,f,C),g(w,T+2,v,C),g(p,T+4,b,C)}}function g(f,v,b,y){if(y<0&&f.x===1)r[v]=f.x-1;if(b.x===0&&b.z===0)r[v]=y/2/Math.PI+.5}function _(f){return Math.atan2(f.z,-f.x)}function x(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.vertices,e.indices,e.radius,e.detail)}}class Ks extends ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new fe:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new dt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,m))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class js extends un{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new fe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class zl extends js{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Th=new O,Ah=new O,Mo=new Hl,So=new Hl,wo=new Hl;class Gl extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Ah.subVectors(i[0],i[1]).add(i[0]),l=Ah;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Th.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Th;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(g<1e-4)g=1;if(m<1e-4)m=g;if(_<1e-4)_=g;Mo.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,g,_),So.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,g,_),wo.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,g,_)}else if(this.curveType==="catmullrom")Mo.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),So.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),wo.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Mo.calc(o),So.calc(o),wo.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rh(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Jf(e,t){let n=1-e;return n*n*t}function Kf(e,t){return 2*(1-e)*e*t}function jf(e,t){return e*e*t}function Ps(e,t,n,i){return Jf(e,t)+Kf(e,n)+jf(e,i)}function Qf(e,t){let n=1-e;return n*n*n*t}function ep(e,t){let n=1-e;return 3*n*n*e*t}function tp(e,t){return 3*(1-e)*e*e*t}function np(e,t){return e*e*e*t}function Ls(e,t,n,i,s){return Qf(e,t)+ep(e,n)+tp(e,i)+np(e,s)}class ga extends un{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ls(e,i.x,s.x,r.x,a.x),Ls(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wl extends un{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ls(e,i.x,s.x,r.x,a.x),Ls(e,i.y,s.y,r.y,a.y),Ls(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xa extends un{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vl extends un{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ba extends un{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ps(e,i.x,s.x,r.x),Ps(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xl extends un{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ps(e,i.x,s.x,r.x),Ps(e,i.y,s.y,r.y),Ps(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _a extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Rh(a,o.x,l.x,c.x,h.x),Rh(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Gl,CubicBezierCurve:ga,CubicBezierCurve3:Wl,EllipseCurve:js,LineCurve:xa,LineCurve3:Vl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Xl,SplineCurve:_a});class ql extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new To[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Yr extends ql{constructor(e){if(super(),this.type="Path",this.currentPoint=new fe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ba(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new ga(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new js(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qs extends Yr{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yr().fromJSON(i))}return this}}function ip(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=ku(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=lp(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let m=e[d],g=e[d+1];if(m<o)o=m;if(g<l)l=g;if(m>h)h=m;if(g>u)u=g}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ns(r,a,n,o,l,c,0),a}function ku(e,t,n,i,s){let r;if(s===_p(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Ch(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Ch(a/i|0,e[a],e[a+1],r);if(r&&as(r,r.next))Fs(r),r=r.next;return r}function Ti(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(as(n,n.next)||wt(n.prev,n,n.next)===0)){if(Fs(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ns(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)fp(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?rp(e,i,s,r):sp(e)){t.push(l.i,e.i,c.i),Fs(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Ns(Ti(e),t,n,i,s,r,1);else if(a===1)e=ap(Ti(e),t),Ns(e,t,n,i,s,r,2);else if(a===2)op(e,t,n,i,s,r);break}}}function sp(e){let t=e.prev,n=e,i=e.next;if(wt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Is(s,o,r,l,a,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rp(e,t,n,i){let s=e.prev,r=e,a=e.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),x=Math.max(h,u,d),f=Ao(m,g,t,n,i),v=Ao(_,x,t,n,i),{prevZ:b,nextZ:y}=e;while(b&&b.z>=f&&y&&y.z<=v){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Is(o,h,l,u,c,d,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,y.x>=m&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Is(o,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(b&&b.z>=f){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Is(o,h,l,u,c,d,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(y&&y.z<=v){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Is(o,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ap(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!as(i,s)&&zu(i,n,n.next,s)&&Us(i,s)&&Us(s,i))t.push(i.i,n.i,s.i),Fs(n),Fs(n.next),n=e=s;n=n.next}while(n!==e);return Ti(n)}function op(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&gp(a,o)){let l=Hu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Ns(a,t,n,i,s,r,0),Ns(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function lp(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=ku(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(mp(c))}s.sort(cp);for(let r=0;r<s.length;r++)n=hp(s[r],n);return n}function cp(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function hp(e,t){let n=up(e,t);if(!n)return t;let i=Hu(n,e);return Ti(i,i.next),Ti(n,n.next)}function up(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(as(e,n))return n;do{if(as(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Bu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Us(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&dp(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function dp(e,t){return wt(e.prev,e,t.prev)<0&&wt(t.next,e,e.next)<0}function fp(e,t,n,i){let s=e;do{if(s.z===0)s.z=Ao(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Ao(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function mp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Bu(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Is(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Bu(e,t,n,i,s,r,a,o)}function gp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xp(e,t)&&(Us(e,t)&&Us(t,e)&&bp(e,t)&&(wt(e.prev,e,t.prev)||wt(e,t.prev,t))||as(e,t)&&wt(e.prev,e,e.next)>0&&wt(t.prev,t,t.next)>0)}function wt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function as(e,t){return e.x===t.x&&e.y===t.y}function zu(e,t,n,i){let s=Gr(wt(e,t,n)),r=Gr(wt(e,t,i)),a=Gr(wt(n,i,e)),o=Gr(wt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Hr(e,n,t))return!0;if(r===0&&Hr(e,i,t))return!0;if(a===0&&Hr(n,e,i))return!0;if(o===0&&Hr(n,t,i))return!0;return!1}function Hr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Gr(e){return e>0?1:e<0?-1:0}function xp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&zu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Us(e,t){return wt(e.prev,e,e.next)<0?wt(e,t,e.next)>=0&&wt(e,e.prev,t)>=0:wt(e,t,e.prev)<0||wt(e,e.next,t)<0}function bp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Hu(e,t){let n=Ro(e.i,e.x,e.y),i=Ro(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ch(e,t,n,i){let s=Ro(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Fs(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Ro(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Gu{static triangulate(e,t,n=2){return ip(e,t,n)}}class wi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return wi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ih(e),Ph(n,e);let r=e.length;t.forEach(Ih);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Ph(n,t[o]);let a=Gu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ih(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Ph(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class er extends Tt{constructor(e=new Qs([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new bt(i,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:yp,v,b=!1,y,S,w,p;if(x){v=x.getSpacedPoints(c),b=!0,u=!1;let ie=x.isCatmullRomCurve3?x.closed:!1;y=x.computeFrenetFrames(c,ie),S=new O,w=new O,p=new O}if(!u)_=0,d=0,m=0,g=0;let M=a.extractPoints(l),{shape:T,holes:C}=M;if(!wi.isClockWise(T))T=T.reverse();for(let ie=0,ce=C.length;ie<ce;ie++){let L=C[ie];if(wi.isClockWise(L))C[ie]=L.reverse()}function P(ie){let G=ie[0];for(let H=1;H<=ie.length;H++){let re=H%ie.length,le=ie[re],Fe=le.x-G.x,ze=le.y-G.y,it=Fe*Fe+ze*ze,N=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(G.x),Math.abs(G.y)),$e=10000000000000001e-36*N*N;if(it<=$e){ie.splice(re,1),H--;continue}G=le}}P(T),C.forEach(P);let F=C.length,D=T;for(let ie=0;ie<F;ie++){let ce=C[ie];T=T.concat(ce)}function B(ie,ce,L){if(!ce)qe("ExtrudeGeometry: vec does not exist");return ie.clone().addScaledVector(ce,L)}let X=T.length;function z(ie,ce,L){let G,H,re,le=ie.x-ce.x,Fe=ie.y-ce.y,ze=L.x-ie.x,it=L.y-ie.y,N=le*le+Fe*Fe,$e=le*it-Fe*ze;if(Math.abs($e)>Number.EPSILON){let Ve=Math.sqrt(N),ft=Math.sqrt(ze*ze+it*it),de=ce.x-Fe/Ve,ot=ce.y+le/Ve,Xe=L.x-it/ft,Qe=L.y+ze/ft,Lt=((Xe-de)*it-(Qe-ot)*ze)/(le*it-Fe*ze);G=de+le*Lt-ie.x,H=ot+Fe*Lt-ie.y;let I=G*G+H*H;if(I<=2)return new fe(G,H);else re=Math.sqrt(I/2)}else{let Ve=!1;if(le>Number.EPSILON){if(ze>Number.EPSILON)Ve=!0}else if(le<-Number.EPSILON){if(ze<-Number.EPSILON)Ve=!0}else if(Math.sign(Fe)===Math.sign(it))Ve=!0;if(Ve)G=-Fe,H=le,re=Math.sqrt(N);else G=le,H=Fe,re=Math.sqrt(N/2)}return new fe(G/re,H/re)}let ee=[];for(let ie=0,ce=D.length,L=ce-1,G=ie+1;ie<ce;ie++,L++,G++){if(L===ce)L=0;if(G===ce)G=0;ee[ie]=z(D[ie],D[L],D[G])}let Y=[],j,me=ee.concat();for(let ie=0,ce=F;ie<ce;ie++){let L=C[ie];j=[];for(let G=0,H=L.length,re=H-1,le=G+1;G<H;G++,re++,le++){if(re===H)re=0;if(le===H)le=0;j[G]=z(L[G],L[re],L[le])}Y.push(j),me=me.concat(j)}let he;if(_===0)he=wi.triangulateShape(D,C);else{let ie=[],ce=[];for(let L=0;L<_;L++){let G=L/_,H=d*Math.cos(G*Math.PI/2),re=m*Math.sin(G*Math.PI/2)+g;for(let le=0,Fe=D.length;le<Fe;le++){let ze=B(D[le],ee[le],re);if(ve(ze.x,ze.y,-H),G===0)ie.push(ze)}for(let le=0,Fe=F;le<Fe;le++){let ze=C[le];j=Y[le];let it=[];for(let N=0,$e=ze.length;N<$e;N++){let Ve=B(ze[N],j[N],re);if(ve(Ve.x,Ve.y,-H),G===0)it.push(Ve)}if(G===0)ce.push(it)}}he=wi.triangulateShape(ie,ce)}let J=he.length,ne=m+g;for(let ie=0;ie<X;ie++){let ce=u?B(T[ie],me[ie],ne):T[ie];if(!b)ve(ce.x,ce.y,0);else w.copy(y.normals[0]).multiplyScalar(ce.x),S.copy(y.binormals[0]).multiplyScalar(ce.y),p.copy(v[0]).add(w).add(S),ve(p.x,p.y,p.z)}for(let ie=1;ie<=c;ie++)for(let ce=0;ce<X;ce++){let L=u?B(T[ce],me[ce],ne):T[ce];if(!b)ve(L.x,L.y,h/c*ie);else w.copy(y.normals[ie]).multiplyScalar(L.x),S.copy(y.binormals[ie]).multiplyScalar(L.y),p.copy(v[ie]).add(w).add(S),ve(p.x,p.y,p.z)}for(let ie=_-1;ie>=0;ie--){let ce=ie/_,L=d*Math.cos(ce*Math.PI/2),G=m*Math.sin(ce*Math.PI/2)+g;for(let H=0,re=D.length;H<re;H++){let le=B(D[H],ee[H],G);ve(le.x,le.y,h+L)}for(let H=0,re=C.length;H<re;H++){let le=C[H];j=Y[H];for(let Fe=0,ze=le.length;Fe<ze;Fe++){let it=B(le[Fe],j[Fe],G);if(!b)ve(it.x,it.y,h+L);else ve(it.x,it.y+v[c-1].y,v[c-1].x+L)}}}Me(),Ie();function Me(){let ie=i.length/3;if(u){let ce=0,L=X*ce;for(let G=0;G<J;G++){let H=he[G];et(H[2]+L,H[1]+L,H[0]+L)}ce=c+_*2,L=X*ce;for(let G=0;G<J;G++){let H=he[G];et(H[0]+L,H[1]+L,H[2]+L)}}else{for(let ce=0;ce<J;ce++){let L=he[ce];et(L[2],L[1],L[0])}for(let ce=0;ce<J;ce++){let L=he[ce];et(L[0]+X*c,L[1]+X*c,L[2]+X*c)}}n.addGroup(ie,i.length/3-ie,0)}function Ie(){let ie=i.length/3,ce=0;Ue(D,ce),ce+=D.length;for(let L=0,G=C.length;L<G;L++){let H=C[L];Ue(H,ce),ce+=H.length}n.addGroup(ie,i.length/3-ie,1)}function Ue(ie,ce){let L=ie.length;while(--L>=0){let G=L,H=L-1;if(H<0)H=ie.length-1;for(let re=0,le=c+_*2;re<le;re++){let Fe=X*re,ze=X*(re+1),it=ce+G+Fe,N=ce+H+Fe,$e=ce+H+ze,Ve=ce+G+ze;We(it,N,$e,Ve)}}}function ve(ie,ce,L){o.push(ie),o.push(ce),o.push(L)}function et(ie,ce,L){Pe(ie),Pe(ce),Pe(L);let G=i.length/3,H=f.generateTopUV(n,i,G-3,G-2,G-1);je(H[0]),je(H[1]),je(H[2])}function We(ie,ce,L,G){Pe(ie),Pe(ce),Pe(G),Pe(ce),Pe(L),Pe(G);let H=i.length/3,re=f.generateSideWallUV(n,i,H-6,H-3,H-2,H-1);je(re[0]),je(re[1]),je(re[3]),je(re[1]),je(re[2]),je(re[3])}function Pe(ie){i.push(o[ie*3+0]),i.push(o[ie*3+1]),i.push(o[ie*3+2])}function je(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new To[i.type]().fromJSON(i);return new er(n,e.options)}}var yp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],x=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new fe(a,1-l),new fe(c,1-u),new fe(d,1-g),new fe(_,1-f)];else return[new fe(o,1-l),new fe(h,1-u),new fe(m,1-g),new fe(x,1-f)]}};function vp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ni extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],m=[],g=[],_=[];for(let x=0;x<c;x++){let f=x*u-r;for(let v=0;v<l;v++){let b=v*h-s;m.push(b,-f,0),g.push(0,0,1),_.push(v/a),_.push(1-x/o)}}for(let x=0;x<o;x++)for(let f=0;f<a;f++){let v=f+l*x,b=f+l*(x+1),y=f+1+l*(x+1),S=f+1+l*x;d.push(v,b,S),d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class tr extends Tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],m=[],g=[],_=[];for(let x=0;x<=n;x++){let f=[],v=x/n,b=r+v*a,y=e*Math.cos(b),S=Math.sqrt(e*e-y*y),w=0;if(x===0&&r===0)w=.5/t;else if(x===n&&o===Math.PI)w=-.5/t;for(let p=0;p<=t;p++){let M=p/t,T=i+M*s;h.x=-S*Math.cos(T),h.y=y,h.z=S*Math.sin(T),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),_.push(M+w,1-v),f.push(l++)}c.push(f)}for(let x=0;x<n;x++)for(let f=0;f<t;f++){let v=c[x][f+1],b=c[x][f],y=c[x+1][f],S=c[x+1][f+1];if(x!==0||r>0)d.push(v,b,S);if(x!==n-1||o<Math.PI)d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ui(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Lh(s))if(s.isRenderTargetTexture)Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function $t(e){let t={};for(let n=0;n<e.length;n++){let i=Ui(e[n]);for(let s in i)t[s]=i[s]}return t}function Lh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Mp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function $l(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ht.workingColorSpace}var Wu={clone:Ui,merge:$t},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends ci{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new St().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Yl extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ya extends ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nr extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zl extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ts(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Wr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Fi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Jl extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,_=g*m,x=-u*_+2*u*g-u*m,f=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-d)*_+(1.5+d)*g+.5*m,b=d*_-d*g;for(let y=0;y!==a;++y)s[y]=x*r[c+y]+f*r[l+y]+v*r[o+y]+b*r[h+y];return s}}class Kl extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class jl extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ql extends Fi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-t)/(i-t),g=1-m;for(let _=0;_!==a;++_)s[_]=r[l+_]*g+r[o+_]*m;return s}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let g=r[l+m],_=r[o+m],x=d*u+m*2,f=h[x],v=h[x+1],b=e*u+m*2,y=c[b],S=c[b+1],w=Tp(n,t,f,y,i);s[m]=Vu(w,g,v,S,_)}return s}}function Vu(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Ep(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Tp(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Vu(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=Ep(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Wr(e.settings))n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Wr(this.settings))Dh(this.settings.inTangents,e),Dh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Wr(this.settings))Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)qe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){qe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){qe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Tf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Wr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Dh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Nh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class Oi extends dn{constructor(e,t,n){super(e,t,n)}}Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class ec extends dn{constructor(e,t,n,i){super(e,t,n,i)}}ec.prototype.ValueTypeName="color";class tc extends dn{constructor(e,t,n,i){super(e,t,n,i)}}tc.prototype.ValueTypeName="number";class nc extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)qt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class va extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}}va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;class ki extends dn{constructor(e,t,n){super(e,t,n)}}ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=2300;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;class ic extends dn{constructor(e,t,n,i){super(e,t,n,i)}}ic.prototype.ValueTypeName="vector";class sc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Xu=new sc;class rc{constructor(e){if(this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}rc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ma extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sa extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Eo=new dt,Uh=new O,Fh=new O;class ac{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Vr=new O,Xr=new qt,Rn=new O;class wa extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Vr,Xr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Vr,Xr,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Vr,Xr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Vr,Xr,Rn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ri=new O,Oh=new fe,kh=new fe;class Jt extends wa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,kh),t.subVectors(kh,Oh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ea extends wa{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class qu extends ac{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ta extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var ns=-90,is=1;class ir extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(ns,is,e,t);i.layers=this.layers,this.add(i);let s=new Jt(ns,is,e,t);s.layers=this.layers,this.add(s);let r=new Jt(ns,is,e,t);r.layers=this.layers,this.add(r);let a=new Jt(ns,is,e,t);a.layers=this.layers,this.add(a);let o=new Jt(ns,is,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class oc extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var lc="\\[\\]\\.:\\/",Ap=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",Rp="[^"+lc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",cc),Ip=/(WCOD+)?/.source.replace("WCOD",Rp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Dp=new RegExp("^"+Cp+Ip+Pp+Lp+"$"),Np=["material","materials","bones","map"],qr=["__proto__","constructor","prototype"];class $u{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Dp.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Np.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(qr.includes(n)||qr.includes(t.objectIndex)||qr.includes(i)||qr.includes(s)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=$u;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);class Yu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function hc(e,t,n,i){let s=Up(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Up(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ye("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Fp(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let g=1;g<d.length;g++){let _=d[m],x=d[g];if(x.start<=_.start+_.count+1)_.count=Math.max(_.count,x.start+x.count-_.start);else++m,d[m]=x}d.length=m+1;for(let g=0,_=d.length;g<_;g++){let x=d[g];e.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ANISOTROPY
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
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
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Op,alphahash_pars_fragment:kp,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:Hp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:Vp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:$p,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:b0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:v0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:V0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:K0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:vm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Im,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:km,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Hm,depth_vert:Gm,depth_frag:Wm,distance_vert:Vm,distance_frag:Xm,equirect_vert:qm,equirect_frag:$m,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg};class Pa extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ai});s.uniforms.tEquirect.value=t;let r=new Ht(i,s),a=t.minFilter;if(t.minFilter===hs)t.minFilter=cn;return new ir(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class pc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Ht(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Ri||e.mapping===oi){if(this._cubemapMaterial===null)this._cubemapMaterial=Ju(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Zu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ca(e,t,n){return new Pa(e,{minFilter:hs,generateMipmaps:t,type:Un,colorSpace:El,depthBuffer:n})}function ds(e,t,n){return new jn({name:e,uniforms:t,vertexShader:nt.cube_vert,fragmentShader:n,side:jt,blending:Ai,depthTest:!1,depthWrite:!1})}function Zu(e){return ds(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(e){return ds(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gg=256,Ku=256,xg=512;class xd{constructor(e){this._cubeMapGenerator=new pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(sa(6/s),16),gg),a=Math.min(2*r,Ku),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ca(r,!1,!1),n.texture.minFilter=cn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=bg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ri||e.mapping===oi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(sa(i),Ku),xg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ca(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function bg(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},On={basic:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:$t([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:$t([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:$t([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:$t([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:$t([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:$t([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:$t([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:$t([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};On.physical={uniforms:$t([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Aa={r:0,b:0,g:0},_g=new dt,bd=new Ke;bd.set(-1,0,0,0,1,0,0,0,1);function yg(e,t,n,i,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,g=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let p=w.mapping;if((p===Ri||p===oi||p===zs||p===Hs)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=x(S);else w=t.get(w)}return w}function x(S){let w=S.background,p=m.get(S);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(S,p);let M=S.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==M){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(g===null)g=new xd(e);if(p.renderTarget=g.fromTexture(w,M,p.renderTarget),p.texture!==w){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);w.addEventListener("dispose",p.onTextureDispose),p.texture=w}p.version=w.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function f(S){let w=!1,p=_(S);if(p===null)b(a,o);else if(p&&p.isColor)b(p,1),w=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(S,w){let p=_(w);if(p&&p.isCubeTexture){if(c===void 0)c=new Ht(new ui(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ui(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(bd);if(c.material.toneMapped=ht.getTransfer(p.colorSpace)!==_t,h!==p||u!==p.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=p,u=p.version,d=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new Ht(new Ni(2,2),new jn({name:"BackgroundMaterial",uniforms:Ui(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),h!==p||u!==p.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=p,u=p.version,d=e.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function b(S,w){S.getRGB(Aa,$l(e)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:f,addToRenderList:v,dispose:y}}function vg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,P,F,D,B){let X=!1,z=u(R,D,F,P);if(r!==z)r=z,c(r.object);if(X=m(R,D,F,B),X)g(R,D,F,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(X||a){if(a=!1,y(R,P,F,D),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function u(R,P,F,D){let B=D.wireframe===!0,X=i[P.id];if(X===void 0)X={},i[P.id]=X;let z=R.isInstancedMesh===!0?R.id:0,ee=X[z];if(ee===void 0)ee={},X[z]=ee;let Y=ee[F.id];if(Y===void 0)Y={},ee[F.id]=Y;let j=Y[B];if(j===void 0)j=d(l()),Y[B]=j;return j}function d(R){let P=[],F=[],D=[];for(let B=0;B<n;B++)P[B]=0,F[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:D,object:R,attributes:{},index:null}}function m(R,P,F,D){let B=r.attributes,X=P.attributes,z=0,ee=F.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let me=B[Y],he=X[Y];if(he===void 0){if(Y==="instanceMatrix"&&R.instanceMatrix)he=R.instanceMatrix;if(Y==="instanceColor"&&R.instanceColor)he=R.instanceColor}if(me===void 0)return!0;if(me.attribute!==he)return!0;if(he&&me.data!==he.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==D)return!0;return!1}function g(R,P,F,D){let B={},X=P.attributes,z=0,ee=F.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let me=X[Y];if(me===void 0){if(Y==="instanceMatrix"&&R.instanceMatrix)me=R.instanceMatrix;if(Y==="instanceColor"&&R.instanceColor)me=R.instanceColor}let he={};if(he.attribute=me,me&&me.data)he.data=me.data;B[Y]=he,z++}r.attributes=B,r.attributesNum=z,r.index=D}function _(){let R=r.newAttributes;for(let P=0,F=R.length;P<F;P++)R[P]=0}function x(R){f(R,0)}function f(R,P){let F=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;if(F[R]=1,D[R]===0)e.enableVertexAttribArray(R),D[R]=1;if(B[R]!==P)e.vertexAttribDivisor(R,P),B[R]=P}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let F=0,D=P.length;F<D;F++)if(P[F]!==R[F])e.disableVertexAttribArray(F),P[F]=0}function b(R,P,F,D,B,X,z){if(z===!0)e.vertexAttribIPointer(R,P,F,B,X);else e.vertexAttribPointer(R,P,F,D,B,X)}function y(R,P,F,D){_();let B=D.attributes,X=F.getAttributes(),z=P.defaultAttributeValues;for(let ee in X){let Y=X[ee];if(Y.location>=0){let j=B[ee];if(j===void 0){if(ee==="instanceMatrix"&&R.instanceMatrix)j=R.instanceMatrix;if(ee==="instanceColor"&&R.instanceColor)j=R.instanceColor}if(j!==void 0){let me=j.normalized,he=j.itemSize,J=t.get(j);if(J===void 0)continue;let{buffer:ne,type:Me,bytesPerElement:Ie}=J,Ue=Me===e.INT||Me===e.UNSIGNED_INT||j.gpuType===Ho;if(j.isInterleavedBufferAttribute){let ve=j.data,et=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,We=j.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Pe=0;Pe<Y.locationSize;Pe++)f(Y.location+Pe,ve.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=ve.meshPerAttribute*ve.count}else for(let Pe=0;Pe<Y.locationSize;Pe++)x(Y.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Pe=0;Pe<Y.locationSize;Pe++)b(Y.location+Pe,he/Y.locationSize,Me,me,et*Ie,(We+he/Y.locationSize*Pe)*Ie,Ue)}else{if(j.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)f(Y.location+ve,j.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=j.meshPerAttribute*j.count}else for(let ve=0;ve<Y.locationSize;ve++)x(Y.location+ve);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let ve=0;ve<Y.locationSize;ve++)b(Y.location+ve,he/Y.locationSize,Me,me,he*Ie,he/Y.locationSize*ve*Ie,Ue)}}else if(z!==void 0){let me=z[ee];if(me!==void 0)switch(me.length){case 2:e.vertexAttrib2fv(Y.location,me);break;case 3:e.vertexAttrib3fv(Y.location,me);break;case 4:e.vertexAttrib4fv(Y.location,me);break;default:e.vertexAttrib1fv(Y.location,me)}}}}v()}function S(){T();for(let R in i){let P=i[R];for(let F in P){let D=P[F];for(let B in D){let X=D[B];for(let z in X)h(X[z].object),delete X[z];delete D[B]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let F in P){let D=P[F];for(let B in D){let X=D[B];for(let z in X)h(X[z].object),delete X[z];delete D[B]}}delete i[R.id]}function p(R){for(let P in i){let F=i[P];for(let D in F){let B=F[D];if(B[R.id]===void 0)continue;let X=B[R.id];for(let z in X)h(X[z].object),delete X[z];delete B[R.id]}}}function M(R){for(let P in i){let F=i[P],D=R.isInstancedMesh===!0?R.id:0,B=F[D];if(B===void 0)continue;for(let X in B){let z=B[X];for(let ee in z)h(z[ee].object),delete z[ee];delete B[X]}if(delete F[D],Object.keys(F).length===0)delete i[P]}}function T(){if(C(),a=!0,r===s)return;r=s,c(r.object)}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function Mg(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==$n&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let M=p===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==yn&&p!==Nn&&!M&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:w}}function wg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Cn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:g,clipIntersection:_,clipShadows:x}=u,f=e.get(u);if(!s||g===null||g.length===0||r&&!x)if(r)h(null);else c();else{let v=r?0:i,b=v*4,y=f.clippingState||null;l.value=y,y=h(g,d,b,m);for(let S=0;S!==b;++S)y[S]=n[S];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let f=m+_*4,v=d.matrixWorldInverse;if(o.getNormalMatrix(v),x===null||x.length<f)x=new Float32Array(f);for(let b=0,y=m;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var ju=256,Eg=3,Tg=20,_d=256,yd=16,Ag=3,Rg=new O,Cg=new Le;class Ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=Rg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Cg);let _=new ir(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,sa(e))}_fromTexture(e,t){if(e.mapping===Ri||e.mapping===oi)this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ca(e,!1,!1),n=Math.log2(e)-Eg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ca(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Ig(),this._integrationMaterial=Pg();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yd);for(let r=0;r<=n;r++){let a=Ia.lodToRoughness(r,n);if(r>n-Ag)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Lg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Ig(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function Pg(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function Lg(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Dg(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===zs||m===Hs)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Pa(g.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===zs||m===Hs,_=m===Ri||m===oi;if(g||_){let x=n.get(d),f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Ia(e);return x=g?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture}else if(x!==void 0)return x.texture;else{let v=d.image;if(g&&v&&v.height>0||_&&v&&l(v)){if(i===null)i=new Ia(e);return x=g?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",h),x.texture}else return null}}}return d}function o(d,m){if(m===zs)d.mapping=Ri;else if(m===Hs)d.mapping=oi;return d}function l(d){let m=0,g=6;for(let _=0;_<g;_++)if(d[_]!==void 0)m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=t.get(m);if(g!==void 0)t.delete(m),g.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Ng(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)In("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ug(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);if(_)t.remove(_),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(g){let _=g.attributes;for(let x in _)t.update(_[x],e.ARRAY_BUFFER)}function u(g){let _=g.index,x=g.attributes.position,f=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,y=new(x.count>=65535?ca:la)(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let p=_.array;f=_.version;for(let M=0,T=0;M<v;M+=3){let C=p[M+0],R=p[M+1],P=p[M+2];S[T++]=C,S[T++]=R,S[T++]=R,S[T++]=P,S[T++]=P,S[T++]=C}}else{f=x.version;for(let p=0,M=0;p<v;p+=3){let T=p+0,C=p+1,R=p+2;S[M++]=T,S[M++]=C,S[M++]=C,S[M++]=R,S[M++]=R,S[M++]=T}}y.version=f;let w=r.get(g);if(w)t.remove(w);r.set(g,y)}function d(g){let _=r.get(g);if(_){let x=g.index;if(x!==null){if(_.version<x.version)u(g)}}else u(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Fg(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,m){if(m===0)return;e.drawElementsInstanced(i,d,r,u*a,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let x=0;x<m;x++)_+=d[x];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function kg(e,t,n){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",T)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(g===!0)b=2;if(_===!0)b=3;let y=o.attributes.position.count*b,S=1;if(y>t.maxTextureSize)S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let w=new Float32Array(y*S*4*u),p=new ra(w,y,S,u);p.type=Nn,p.needsUpdate=!0;let M=b*4;for(let C=0;C<u;C++){let R=x[C],P=f[C],F=v[C],D=y*S*4*C;for(let B=0;B<R.count;B++){let X=B*M;if(m===!0)s.fromBufferAttribute(R,B),w[D+X+0]=s.x,w[D+X+1]=s.y,w[D+X+2]=s.z,w[D+X+3]=0;if(g===!0)s.fromBufferAttribute(P,B),w[D+X+4]=s.x,w[D+X+5]=s.y,w[D+X+6]=s.z,w[D+X+7]=0;if(_===!0)s.fromBufferAttribute(F,B),w[D+X+8]=s.x,w[D+X+9]=s.y,w[D+X+10]=s.z,w[D+X+11]=F.itemSize===4?s.w:1}}d={count:u,texture:p,size:new fe(y,S)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Bg(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var zg={[No]:"LINEAR_TONE_MAPPING",[Uo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Bs]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[Bo]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function Hg(e,t,n,i,s,r){let a=new hn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,u),m=new Ea(-1,1,1,-1,0,1),g=null,_=null,x=!1,f,v=null,b=[],y=!1,S=performance.now();this.setSize=function(w,p){if(a.setSize(w,p),o!==null)o.setSize(w,p);if(l!==null)l.setSize(w,p);for(let M=0;M<b.length;M++){let T=b[M];if(T.setSize)T.setSize(w,p)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let{width:p,height:M}=a;if(b.length>0&&o===null)o=new hn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new hn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1});let T=s===!0&&b.some((C)=>C.needsDepthTexture===!0);if(T!==(a.depthTexture!==null)){if(T===!0&&c===null){if(c=new hi(p,M),r===!0)c.format=Yn,c.type=Ci}a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T}for(let C=0;C<b.length;C++){let R=b[C];if(R.setSize)R.setSize(p,M);if(T&&R.needsDepthTexture===!0&&R.setDepthTexture)R.setDepthTexture(c)}},this.begin=function(w,p){if(x)return!1;if(w.toneMapping===Dn&&b.length===0)return!1;if(v=p,p!==null){let{width:M,height:T}=p;if(a.width!==M||a.height!==T)this.setSize(M,T)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,x=!0;let p=performance.now(),M=(p-S)/1e3;S=p;let T=a,C=o;for(let R=0;R<b.length;R++){let P=b[R];if(P.enabled===!1)continue;if(P.render(w,C,T,M),P.needsSwap!==!1)T=C,C=C===o?l:o}if(g!==w.outputColorSpace||_!==w.toneMapping){if(g=w.outputColorSpace,_=w.toneMapping,u.defines={},ht.getTransfer(g)===_t)u.defines.SRGB_TRANSFER="";let R=zg[_];if(R)u.defines[R]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(v),w.render(d,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var vd=new Bt,Md=new hi(1,1),Sd=new fa(1),wd=new ra,Ed=new Ol,Td=new da,Qu=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function fs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Qu[s];if(r===void 0)r=new Float32Array(s),Qu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Ut(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function La(e,t){let n=ed[t];if(n===void 0)n=new Int32Array(t),ed[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Gg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Wg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2fv(this.addr,t),Ft(n,t)}}function Vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Ut(n,t))return;e.uniform3fv(this.addr,t),Ft(n,t)}}function Xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4fv(this.addr,t),Ft(n,t)}}function qg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;id.set(i),e.uniformMatrix2fv(this.addr,!1,id),Ft(n,i)}}function $g(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;nd.set(i),e.uniformMatrix3fv(this.addr,!1,nd),Ft(n,i)}}function Yg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;td.set(i),e.uniformMatrix4fv(this.addr,!1,td),Ft(n,i)}}function Zg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Jg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2iv(this.addr,t),Ft(n,t)}}function Kg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3iv(this.addr,t),Ft(n,t)}}function jg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4iv(this.addr,t),Ft(n,t)}}function Qg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function ex(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2uiv(this.addr,t),Ft(n,t)}}function tx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3uiv(this.addr,t),Ft(n,t)}}function nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4uiv(this.addr,t),Ft(n,t)}}function Da(e){if(e.version===0)e.compareFunction=Cl,e.needsUpdate=!0;return e}function ix(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Da(Md);else r=vd;n.setTexture2D(t||r,s)}function sx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ed,s)}function rx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Da(Sd);else r=Td;n.setTextureCube(t||r,s)}function ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||wd,s)}function ox(e){switch(e){case 5126:return Gg;case 35664:return Wg;case 35665:return Vg;case 35666:return Xg;case 35674:return qg;case 35675:return $g;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(e,t){e.uniform1fv(this.addr,t)}function cx(e,t){let n=fs(t,this.size,2);e.uniform2fv(this.addr,n)}function hx(e,t){let n=fs(t,this.size,3);e.uniform3fv(this.addr,n)}function ux(e,t){let n=fs(t,this.size,4);e.uniform4fv(this.addr,n)}function dx(e,t){let n=fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fx(e,t){let n=fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function px(e,t){let n=fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mx(e,t){e.uniform1iv(this.addr,t)}function gx(e,t){e.uniform2iv(this.addr,t)}function xx(e,t){e.uniform3iv(this.addr,t)}function bx(e,t){e.uniform4iv(this.addr,t)}function _x(e,t){e.uniform1uiv(this.addr,t)}function yx(e,t){e.uniform2uiv(this.addr,t)}function vx(e,t){e.uniform3uiv(this.addr,t)}function Mx(e,t){e.uniform4uiv(this.addr,t)}function Sx(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Da(Md);else a=vd;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function wx(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ed,r[a])}function Ex(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Da(Sd);else a=Td;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Tx(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||wd,r[a])}function Ax(e){switch(e){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return bx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}class Ad{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}}class Rd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}}class Cd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var uc=/(\w+)(\])?(\[|\.)?/g;function sd(e,t){e.seq.push(t),e.map[t.id]=t}function Rx(e,t,n){let i=e.name,s=i.length;uc.lastIndex=0;while(!0){let r=uc.exec(i),a=uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){sd(n,c===void 0?new Ad(o,e,t):new Rd(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new Cd(o),sd(n,u);n=u}}}class ar{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Rx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function rd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Cx=37297,Ix=0;function Px(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var ad=new Ke;function Lx(e){ht._getMatrix(ad,ht.workingColorSpace,e);let t=`mat3( ${ad.elements.map((n)=>n.toFixed(4))} )`;switch(ht.getTransfer(e)){case Tl:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function od(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Px(e.getShaderSource(t),o)}else return r}function Dx(e,t){let n=Lx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nx={[No]:"Linear",[Uo]:"Reinhard",[Fo]:"Cineon",[Bs]:"ACESFilmic",[ko]:"AgX",[Bo]:"Neutral",[Oo]:"Custom"};function Ux(e,t){let n=Nx[t];if(n===void 0)return Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ra=new O;function Fx(){ht.getLuminanceCoefficients(Ra);let e=Ra.x.toFixed(4),t=Ra.y.toFixed(4),n=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ox(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function kx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Bx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rr(e){return e!==""}function ld(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(e){return e.replace(zx,Hx)}function Hx(e,t){let n=nt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fc(n)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(e){return e.replace(Gx,Wx)}function Wx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Vx={[Os]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Xx(e){return Vx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qx={[oi]:"ENVMAP_MODE_REFRACTION"};function $x(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return qx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yx={[mu]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[xu]:"ENVMAP_BLENDING_ADD"};function Zx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Yx[e.combine]||"ENVMAP_BLENDING_NONE"}function Jx(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Xx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(n),u=Zx(n),d=Ox(n),m=kx(r),g=s.createProgram(),_,x,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(rr).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(rr).join(`
`),x.length>0)x+=`
`}else _=[ud(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),x=[ud(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Dn?"#define TONE_MAPPING":"",n.toneMapping!==Dn?nt.tonemapping_pars_fragment:"",n.toneMapping!==Dn?Ux("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Dx("linearToOutputTexel",n.outputColorSpace),Fx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rr).join(`
`);if(a=fc(a),a=ld(a,n),a=cd(a,n),o=fc(o),o=ld(o,n),o=cd(o,n),a=hd(a),o=hd(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let v=f+_+a,b=f+x+o,y=rd(s,s.VERTEX_SHADER,v),S=rd(s,s.FRAGMENT_SHADER,b);if(s.attachShader(g,y),s.attachShader(g,S),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function w(C){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(S)||"",D=R.trim(),B=P.trim(),X=F.trim(),z=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,y,S);else{let Y=od(s,y,"vertex"),j=od(s,S,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+j)}else if(D!=="")Ye("WebGLProgram: Program Info Log:",D);else if(B===""||X==="")ee=!1;if(ee)C.diagnostics={runnable:z,programLog:D,vertexShader:{log:B,prefix:_},fragmentShader:{log:X,prefix:x}}}s.deleteShader(y),s.deleteShader(S),p=new ar(s,g),M=Bx(s,g)}let p;this.getUniforms=function(){if(p===void 0)w(this);return p};let M;this.getAttributes=function(){if(M===void 0)w(this);return M};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(g,Cx);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ix++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}var Kx=0;class Id{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Pd(e),t.set(e,n);return n}}class Pd{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}}function jx(e){return e===Pi||e===na||e===ia}function Qx(e,t,n,i,s,r){let a=new aa,o=new Id,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function g(p,M,T,C,R,P){let F=C.fog,D=R.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||B,X),ee=d[p.type],Y=i.precision;if(p.precision!==null){if(Y=i.getMaxPrecision(p.precision),Y!==p.precision)Ye("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead.")}let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,me=j!==void 0?j.length:0,he=0;if(D.morphAttributes.position!==void 0)he=1;if(D.morphAttributes.normal!==void 0)he=2;if(D.morphAttributes.color!==void 0)he=3;let J,ne,Me,Ie;if(ee){let we=On[ee];J=we.vertexShader,ne=we.fragmentShader}else{J=p.vertexShader,ne=p.fragmentShader;let we=o.getVertexShaderStage(p),st=o.getFragmentShaderStage(p);o.update(p,we,st),Me=we.id,Ie=st.id}let Ue=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),et=R.isInstancedMesh===!0,We=R.isBatchedMesh===!0,Pe=!!p.map,je=!!p.matcap,ie=!!z,ce=ie&&z.isPMREMTexture===!0,L=!!p.aoMap,G=!!p.lightMap,H=!!p.bumpMap&&p.wireframe===!1,re=!!p.normalMap,le=!!p.displacementMap,Fe=!!p.emissiveMap,ze=!!p.metalnessMap,it=!!p.roughnessMap,N=p.anisotropy>0,$e=p.clearcoat>0,Ve=p.diffuseRoughness>0,ft=p.dispersion>0,de=p.retroreflectivity>0,ot=p.iridescence>0,Xe=p.sheen>0,Qe=p.transmission>0,Lt=N&&!!p.anisotropyMap,I=$e&&!!p.clearcoatMap,E=$e&&!!p.clearcoatNormalMap,W=$e&&!!p.clearcoatRoughnessMap,oe=Ve&&!!p.diffuseRoughnessMap,se=ot&&!!p.iridescenceMap,pe=ot&&!!p.iridescenceThicknessMap,be=Xe&&!!p.sheenColorMap,K=Xe&&!!p.sheenRoughnessMap,te=!!p.specularMap,xe=!!p.specularColorMap,He=!!p.specularIntensityMap,U=Qe&&!!p.transmissionMap,Q=Qe&&!!p.thicknessMap,ae=!!p.gradientMap,ue=!!p.alphaMap,Se=p.alphaTest>0,Te=!!p.alphaHash,Re=!!p.extensions,ge=Dn;if(p.toneMapped){if(Ue===null||Ue.isXRRenderTarget===!0)ge=e.toneMapping}let tt=ce?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:J,fragmentShader:ne,defines:p.defines,customVertexShaderID:Me,customFragmentShaderID:Ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:We,batchingColor:We&&R._colorsTexture!==null,instancing:et,instancingColor:et&&R.instanceColor!==null,instancingMorph:et&&R.morphTexture!==null,outputColorSpace:Ue===null?e.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pe,matcap:je,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:ce,envMapMaxLod:ce?tt.length-1:null,envMapSize:ce?tt[0].width:null,aoMap:L,lightMap:G,bumpMap:H,normalMap:re,displacementMap:le,emissiveMap:Fe,normalMapObjectSpace:re&&p.normalMapType===Au,normalMapTangentSpace:re&&p.normalMapType===wl,packedNormalMap:re&&p.normalMapType===wl&&jx(p.normalMap.format),metalnessMap:ze,roughnessMap:it,anisotropy:N,anisotropyMap:Lt,clearcoat:$e,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ve,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:de,iridescence:ot,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:Xe,sheenColorMap:be,sheenRoughnessMap:K,specularMap:te,specularColorMap:xe,specularIntensityMap:He,transmission:Qe,transmissionMap:U,thicknessMap:Q,gradientMap:ae,opaque:p.transparent===!1&&p.blending===ks&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:Se,alphaHash:Te,combine:p.combine,mapUv:Pe&&m(p.map.channel),aoMapUv:L&&m(p.aoMap.channel),lightMapUv:G&&m(p.lightMap.channel),bumpMapUv:H&&m(p.bumpMap.channel),normalMapUv:re&&m(p.normalMap.channel),displacementMapUv:le&&m(p.displacementMap.channel),emissiveMapUv:Fe&&m(p.emissiveMap.channel),metalnessMapUv:ze&&m(p.metalnessMap.channel),roughnessMapUv:it&&m(p.roughnessMap.channel),anisotropyMapUv:Lt&&m(p.anisotropyMap.channel),clearcoatMapUv:I&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(p.sheenRoughnessMap.channel),specularMapUv:te&&m(p.specularMap.channel),specularColorMapUv:xe&&m(p.specularColorMap.channel),specularIntensityMapUv:He&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:Q&&m(p.thicknessMap.channel),alphaMapUv:ue&&m(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(re||N),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Pe||ue),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&re===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((we)=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:Pe&&p.map.isVideoTexture===!0&&ht.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:Fe&&p.emissiveMap.isVideoTexture===!0&&ht.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ln,flipSided:p.side===jt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Re&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&p.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(p){let M=[];if(p.shaderID)M.push(p.shaderID);else M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let T in p.defines)M.push(T),M.push(p.defines[T]);if(p.isRawShaderMaterial===!1)x(M,p),f(M,p);return M.push(p.customProgramCacheKey),M.join()}function x(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function f(p,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);p.push(a.mask)}function v(p){let M=d[p.type],T;if(M){let C=On[M];T=Wu.clone(C.uniforms)}else T=p.uniforms;return T}function b(p,M){let T=h.get(M);if(T!==void 0)++T.usedTimes;else T=new Jx(e,M,p,s),c.push(T),h.set(M,T);return T}function y(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function S(p){o.remove(p)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function eb(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function tb(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function dd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function fd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function o(d,m,g,_,x,f){let v=e[t];if(v===void 0)v={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},e[t]=v;else v.id=d.id,v.object=d,v.geometry=m,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=f;return t++,v}function l(d,m,g,_,x,f,v){if(v.reversedDepth===!0)x=-x;let b=o(d,m,g,_,x,f);if(g.transmission>0)i.push(b);else if(g.transparent===!0)s.push(b);else n.push(b)}function c(d,m,g,_,x,f){let v=o(d,m,g,_,x,f);if(g.transmission>0)i.unshift(v);else if(g.transparent===!0)s.unshift(v);else n.unshift(v)}function h(d,m){if(n.length>1)n.sort(d||tb);if(i.length>1)i.sort(m||dd);if(s.length>1)s.sort(m||dd)}function u(){for(let d=t,m=e.length;d<m;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function nb(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new fd,e.set(i,[a]);else if(s>=r.length)a=new fd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function ib(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Le};break;case"SpotLight":n={position:new O,direction:new O,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var rb=0;function ab(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ob(e){let t=new ib,n=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new dt,a=new dt;function o(c){let h=0,u=0,d=0,m=0,g=0,_=0,x=0,f=0,v=0,b=0,y=0,S=0,w=0,p=0,M=0,T=0;c.sort(ab);for(let R=0,P=c.length;R<P;R++){let F=c[R],{color:D,intensity:B,distance:X}=F,z=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===Pi)z=F.shadow.map.texture;else z=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(F.isSunLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,j=n.get(F);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=z;let me=Y.getViewportCount();for(let he=0;he<me;he++)i.sunShadowMatrix[_+he]=Y.getMatrix(he),i.sunShadowCascade[_+he]=Y._cascadeData[he];_+=me,g++}i.sun[m]=ee,m++}else if(F.isDirectionalLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,j=n.get(F);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.directionalShadow[x]=j,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=F.shadow.matrix,S++}i.directional[x]=ee,x++}else if(F.isSpotLight){let ee=t.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(D).multiplyScalar(B),ee.distance=X,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,i.spot[v]=ee;let Y=F.shadow;if(F.map){if(i.spotLightMap[M]=F.map,M++,Y.updateMatrices(F),F.castShadow)T++}if(i.spotLightMatrix[v]=Y.matrix,F.castShadow){let j=n.get(F);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=z,p++}v++}else if(F.isRectAreaLight){let ee=t.get(F);ee.color.copy(D).multiplyScalar(B),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),i.rectArea[b]=ee,b++}else if(F.isPointLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){let Y=F.shadow,j=n.get(F);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=F.shadow.matrix,w++}i.point[f]=ee,f++}else if(F.isHemisphereLight){let ee=t.get(F);ee.skyColor.copy(F.color).multiplyScalar(B),ee.groundColor.copy(F.groundColor).multiplyScalar(B),i.hemi[y]=ee,y++}}if(b>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2;else i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;if(C.sunLength!==m||C.directionalLength!==x||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==p||C.numSpotMaps!==M)i.sun.length=m,i.directional.length=x,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,C.sunLength=m,C.directionalLength=x,C.pointLength=f,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=p,C.numSpotMaps=M,i.version=rb++}function l(c,h){let u=0,d=0,m=0,g=0,_=0,x=0,f=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:i}}function pd(e){let t=new ob(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lb(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new pd(e),t.set(s,[o]);else if(r>=a.length)o=new pd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`,ub=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],db=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],md=new dt,sr=new O,dc=new O;function fb(e,t,n){let i=new Ei,s=new fe,r=new fe,a=new St,o=new nr,l=new Zl,c={},h=n.maxTextureSize,u={[ls]:jt,[jt]:ls,[Ln]:Ln},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let f=this.type;this.render=function(w,p,M){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Zr)Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os;let T=e.getRenderTarget(),C=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),P=e.state;if(P.setBlending(Ai),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=f!==this.type;if(F)p.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((B)=>B.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,B=w.length;D<B;D++){let X=w[D],z=X.shadow;if(z===void 0){Ye("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();if(s.multiply(ee),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y}let Y=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||F===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===os){if(X.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hn(s.x,s.y,{format:Pi,type:Un,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new hi(s.x,s.y,Nn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else{if(X.isPointLight)z.map=new Pa(s.x),z.map.depthTexture=new fa(s.x,li);else z.map=new hn(s.x,s.y),z.map.depthTexture=new hi(s.x,s.y,li);if(z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Ii,this.type===Os)z.map.depthTexture.compareFunction=Y?Rl:Al,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(X.isPointLight!==!0)z.updateMatrices(X,M);let me=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let he=0;he<j;he++){let J=z.getCamera(he);if(X.isPointLight){let{camera:ne,matrix:Me}=z,Ie=X.distance||ne.far;if(Ie!==ne.far)ne.far=Ie,ne.updateProjectionMatrix();sr.setFromMatrixPosition(X.matrixWorld),ne.position.copy(sr),dc.copy(ne.position),dc.add(ub[he]),ne.up.copy(db[he]),ne.lookAt(dc),ne.updateMatrixWorld(),Me.makeTranslation(-sr.x,-sr.y,-sr.z),md.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),z._frustum.setFromProjectionMatrix(md,ne.coordinateSystem,ne.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,he),e.clear();else{if(he===0)e.setRenderTarget(z.map),e.clear();let ne=z.getViewport(he);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),P.viewport(a)}i=z.getFrustum(he),y(p,M,J,X,me,this.type)}if(z.isPointLightShadow!==!0&&this.type===os)v(z,M);z.needsUpdate=!1}f=this.type,x.needsUpdate=!1,e.setRenderTarget(T,C,R)};function v(w,p){let M=t.update(_);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new hn(s.x,s.y,{format:Pi,type:Un});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(p,null,M,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(p,null,M,m,_,null)}function b(w,p,M,T){let C=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)C=R;else if(C=M.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=C.uuid,F=p.uuid,D=c[P];if(D===void 0)D={},c[P]=D;let B=D[F];if(B===void 0)B=C.clone(),D[F]=B,p.addEventListener("dispose",S);C=B}if(C.visible=p.visible,C.wireframe=p.wireframe,T===os)C.side=p.shadowSide!==null?p.shadowSide:p.side;else C.side=p.shadowSide!==null?p.shadowSide:u[p.side];if(C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=e.properties.get(C);P.light=M}return C}function y(w,p,M,T,C,R){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&R===os)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=t.update(w),B=w.material;if(Array.isArray(B)){let X=D.groups;for(let z=0,ee=X.length;z<ee;z++){let Y=X[z],j=B[Y.materialIndex];if(j&&j.visible){let me=b(w,j,T,R);w.onBeforeShadow(e,w,p,M,D,me,Y),e.renderBufferDirect(M,null,D,me,w,Y),w.onAfterShadow(e,w,p,M,D,me,Y)}}}else if(B.visible){let X=b(w,B,T,R);w.onBeforeShadow(e,w,p,M,D,X,null),e.renderBufferDirect(M,null,D,X,w,null),w.onAfterShadow(e,w,p,M,D,X,null)}}}let F=w.children;for(let D=0,B=F.length;D<B;D++)y(F[D],p,M,T,C,R)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let T=c[M],C=w.target.uuid;if(C in T)T[C].dispose(),delete T[C]}}}function pb(e,t){function n(){let U=!1,Q=new St,ae=null,ue=new St(0,0,0,0);return{setMask:function(Se){if(ae!==Se&&!U)e.colorMask(Se,Se,Se,Se),ae=Se},setLocked:function(Se){U=Se},setClear:function(Se,Te,Re,ge,tt){if(tt===!0)Se*=ge,Te*=ge,Re*=ge;if(Q.set(Se,Te,Re,ge),ue.equals(Q)===!1)e.clearColor(Se,Te,Re,ge),ue.copy(Q)},reset:function(){U=!1,ae=null,ue.set(-1,0,0,0)}}}function i(){let U=!1,Q=!1,ae=null,ue=null,Se=null;return{setReversed:function(Te){if(Q!==Te){let Re=t.get("EXT_clip_control");if(Te)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);Q=Te;let ge=Se;Se=null,this.setClear(ge)}},getReversed:function(){return Q},setTest:function(Te){if(Te)ve(e.DEPTH_TEST);else et(e.DEPTH_TEST)},setMask:function(Te){if(ae!==Te&&!U)e.depthMask(Te),ae=Te},setFunc:function(Te){if(Q)Te=Fu[Te];if(ue!==Te){switch(Te){case lu:e.depthFunc(e.NEVER);break;case cu:e.depthFunc(e.ALWAYS);break;case hu:e.depthFunc(e.LESS);break;case Do:e.depthFunc(e.LEQUAL);break;case uu:e.depthFunc(e.EQUAL);break;case du:e.depthFunc(e.GEQUAL);break;case fu:e.depthFunc(e.GREATER);break;case pu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Te}},setLocked:function(Te){U=Te},setClear:function(Te){if(Se!==Te){if(Se=Te,Q)Te=1-Te;e.clearDepth(Te)}},reset:function(){U=!1,ae=null,ue=null,Se=null,Q=!1}}}function s(){let U=!1,Q=null,ae=null,ue=null,Se=null,Te=null,Re=null,ge=null,tt=null;return{setTest:function(Be){if(!U)if(Be)ve(e.STENCIL_TEST);else et(e.STENCIL_TEST)},setMask:function(Be){if(Q!==Be&&!U)e.stencilMask(Be),Q=Be},setFunc:function(Be,we,st){if(ae!==Be||ue!==we||Se!==st)e.stencilFunc(Be,we,st),ae=Be,ue=we,Se=st},setOp:function(Be,we,st){if(Te!==Be||Re!==we||ge!==st)e.stencilOp(Be,we,st),Te=Be,Re=we,ge=st},setLocked:function(Be){U=Be},setClear:function(Be){if(tt!==Be)e.clearStencil(Be),tt=Be},reset:function(){U=!1,Q=null,ae=null,ue=null,Se=null,Te=null,Re=null,ge=null,tt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],_=null,x=!1,f=null,v=null,b=null,y=null,S=null,w=null,p=null,M=new Le(0,0,0),T=0,C=!1,R=null,P=null,F=null,D=null,B=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,Y=e.getParameter(e.VERSION);if(Y.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=ee>=1;else if(Y.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=ee>=2;let j=null,me={},he=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),ne=new St().fromArray(he),Me=new St().fromArray(J);function Ie(U,Q,ae,ue){let Se=new Uint8Array(4),Te=e.createTexture();e.bindTexture(U,Te),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<ae;Re++)if(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Se);else e.texImage2D(Q+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return Te}let Ue={};Ue[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(e.DEPTH_TEST),a.setFunc(Do),re(!1),le(Co),ve(e.CULL_FACE),G(Ai);function ve(U){if(h[U]!==!0)e.enable(U),h[U]=!0}function et(U){if(h[U]!==!1)e.disable(U),h[U]=!1}function We(U,Q){if(U===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===Q&&d[e.READ_FRAMEBUFFER]===Q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Q),d[e.DRAW_FRAMEBUFFER]=Q,d[e.READ_FRAMEBUFFER]=Q,!0}if(d[U]===Q)return!1;return e.bindFramebuffer(U,Q),d[U]=Q,!0}function Pe(U){if(U===e.FRAMEBUFFER)U=e.DRAW_FRAMEBUFFER;return d[U]||null}function je(U,Q){let ae=g,ue=!1;if(U){if(ae=m.get(Q),ae===void 0)ae=[],m.set(Q,ae);let Se=U.textures;if(ae.length!==Se.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Re=Se.length;Te<Re;Te++)ae[Te]=e.COLOR_ATTACHMENT0+Te;ae.length=Se.length,ue=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(ae)}function ie(U){if(_!==U)return e.useProgram(U),_=U,!0;return!1}let ce={[cs]:e.FUNC_ADD,[Wh]:e.FUNC_SUBTRACT,[Vh]:e.FUNC_REVERSE_SUBTRACT};ce[Xh]=e.MIN,ce[qh]=e.MAX;let L={[$h]:e.ZERO,[Yh]:e.ONE,[Zh]:e.SRC_COLOR,[Kh]:e.SRC_ALPHA,[iu]:e.SRC_ALPHA_SATURATE,[tu]:e.DST_COLOR,[Qh]:e.DST_ALPHA,[Jh]:e.ONE_MINUS_SRC_COLOR,[jh]:e.ONE_MINUS_SRC_ALPHA,[nu]:e.ONE_MINUS_DST_COLOR,[eu]:e.ONE_MINUS_DST_ALPHA,[su]:e.CONSTANT_COLOR,[ru]:e.ONE_MINUS_CONSTANT_COLOR,[au]:e.CONSTANT_ALPHA,[ou]:e.ONE_MINUS_CONSTANT_ALPHA};function G(U,Q,ae,ue,Se,Te,Re,ge,tt,Be){if(U===Ai){if(x===!0)et(e.BLEND),x=!1;return}if(x===!1)ve(e.BLEND),x=!0;if(U!==Gh){if(U!==f||Be!==C){if(v!==cs||S!==cs)e.blendEquation(e.FUNC_ADD),v=cs,S=cs;if(Be)switch(U){case ks:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Io:e.blendFunc(e.ONE,e.ONE);break;case Po:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Lo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qe("WebGLState: Invalid blending: ",U);break}else switch(U){case ks:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Io:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Po:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lo:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",U);break}b=null,y=null,w=null,p=null,M.set(0,0,0),T=0,f=U,C=Be}return}if(Se=Se||Q,Te=Te||ae,Re=Re||ue,Q!==v||Se!==S)e.blendEquationSeparate(ce[Q],ce[Se]),v=Q,S=Se;if(ae!==b||ue!==y||Te!==w||Re!==p)e.blendFuncSeparate(L[ae],L[ue],L[Te],L[Re]),b=ae,y=ue,w=Te,p=Re;if(ge.equals(M)===!1||tt!==T)e.blendColor(ge.r,ge.g,ge.b,tt),M.copy(ge),T=tt;f=U,C=!1}function H(U,Q){U.side===Ln?et(e.CULL_FACE):ve(e.CULL_FACE);let ae=U.side===jt;if(Q)ae=!ae;re(ae),U.blending===ks&&U.transparent===!1?G(Ai):G(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;if(o.setTest(ue),ue)o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass);ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):et(e.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){if(R!==U){if(U)e.frontFace(e.CW);else e.frontFace(e.CCW);R=U}}function le(U){if(U!==zh){if(ve(e.CULL_FACE),U!==P)if(U===Co)e.cullFace(e.BACK);else if(U===Hh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else et(e.CULL_FACE);P=U}function Fe(U){if(U!==F){if(z)e.lineWidth(U);F=U}}function ze(U,Q,ae){if(U){if(ve(e.POLYGON_OFFSET_FILL),D!==Q||B!==ae){if(D=Q,B=ae,a.getReversed())Q=-Q,ae=-ae;e.polygonOffset(Q,ae)}}else et(e.POLYGON_OFFSET_FILL)}function it(U){if(U)ve(e.SCISSOR_TEST);else et(e.SCISSOR_TEST)}function N(U){if(U===void 0)U=e.TEXTURE0+X-1;if(j!==U)e.activeTexture(U),j=U}function $e(U,Q,ae){if(ae===void 0)if(j===null)ae=e.TEXTURE0+X-1;else ae=j;let ue=me[ae];if(ue===void 0)ue={type:void 0,texture:void 0},me[ae]=ue;if(ue.type!==U||ue.texture!==Q){if(j!==ae)e.activeTexture(ae),j=ae;e.bindTexture(U,Q||Ue[U]),ue.type=U,ue.texture=Q}}function Ve(){let U=me[j];if(U!==void 0&&U.type!==void 0)e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0}function ft(){try{e.compressedTexImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function de(){try{e.compressedTexImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function ot(){try{e.texSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function Qe(){try{e.compressedTexSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function I(){try{e.texStorage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function E(){try{e.texStorage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function W(){try{e.texImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function oe(){try{e.texImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function se(U){if(u[U]!==void 0)return u[U];else return e.getParameter(U)}function pe(U,Q){if(u[U]!==Q)e.pixelStorei(U,Q),u[U]=Q}function be(U){if(ne.equals(U)===!1)e.scissor(U.x,U.y,U.z,U.w),ne.copy(U)}function K(U){if(Me.equals(U)===!1)e.viewport(U.x,U.y,U.z,U.w),Me.copy(U)}function te(U,Q){let ae=c.get(Q);if(ae===void 0)ae=new WeakMap,c.set(Q,ae);let ue=ae.get(U);if(ue===void 0)ue=e.getUniformBlockIndex(Q,U.name),e.uniformBlockBinding(Q,ue,ue),ae.set(U,ue)}function xe(U,Q,ae){let Se=c.get(Q).get(U);if(l[Se]!==ae)e.bindBufferBase(e.UNIFORM_BUFFER,Se,ae),l[Se]=ae}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,me={},d={},l={},m=new WeakMap,g=[],_=null,x=!1,f=null,v=null,b=null,y=null,S=null,w=null,p=null,M=new Le(0,0,0),T=0,C=!1,R=null,P=null,F=null,D=null,B=null,ne.set(0,0,e.canvas.width,e.canvas.height),Me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:et,bindFramebuffer:We,getBoundFramebuffer:Pe,drawBuffers:je,useProgram:ie,setBlending:G,setMaterial:H,setFlipSided:re,setCullFace:le,setLineWidth:Fe,setPolygonOffset:ze,setScissorTest:it,activeTexture:N,bindTexture:$e,unbindTexture:Ve,compressedTexImage2D:ft,compressedTexImage3D:de,texImage2D:W,texImage3D:oe,pixelStorei:pe,getParameter:se,updateUBOMapping:te,uniformBlockBinding:xe,texStorage2D:I,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Xe,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Lt,scissor:be,viewport:K,reset:He}}function mb(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,_=new FinalizationRegistry((I)=>g.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function f(I,E){return x?new OffscreenCanvas(I,E):Ds("canvas")}function v(I,E,W){let oe=1,se=Lt(I);if(se.width>W||se.height>W)oe=W/Math.max(se.width,se.height);if(oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(oe*se.width),be=Math.floor(oe*se.height);if(d===void 0)d=f(pe,be);let K=E?f(pe,be):d;return K.width=pe,K.height=be,K.getContext("2d").drawImage(I,0,0,pe,be),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+be+")."),K}else{if("data"in I)Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return I}return I}function b(I){if(I.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function y(I){e.generateMipmap(I)}function S(I){if(I.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(I,E,W,oe,se,pe=!1){if(I!==null){if(e[I]!==void 0)return e[I];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;if(oe){if(be=t.get("EXT_texture_norm16"),!be)Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=E;if(E===e.RED){if(W===e.FLOAT)K=e.R32F;if(W===e.HALF_FLOAT)K=e.R16F;if(W===e.UNSIGNED_BYTE)K=e.R8;if(W===e.UNSIGNED_SHORT&&be)K=be.R16_EXT;if(W===e.SHORT&&be)K=be.R16_SNORM_EXT}if(E===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.R8UI;if(W===e.UNSIGNED_SHORT)K=e.R16UI;if(W===e.UNSIGNED_INT)K=e.R32UI;if(W===e.BYTE)K=e.R8I;if(W===e.SHORT)K=e.R16I;if(W===e.INT)K=e.R32I}if(E===e.RG){if(W===e.FLOAT)K=e.RG32F;if(W===e.HALF_FLOAT)K=e.RG16F;if(W===e.UNSIGNED_BYTE)K=e.RG8;if(W===e.UNSIGNED_SHORT&&be)K=be.RG16_EXT;if(W===e.SHORT&&be)K=be.RG16_SNORM_EXT}if(E===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RG8UI;if(W===e.UNSIGNED_SHORT)K=e.RG16UI;if(W===e.UNSIGNED_INT)K=e.RG32UI;if(W===e.BYTE)K=e.RG8I;if(W===e.SHORT)K=e.RG16I;if(W===e.INT)K=e.RG32I}if(E===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RGB8UI;if(W===e.UNSIGNED_SHORT)K=e.RGB16UI;if(W===e.UNSIGNED_INT)K=e.RGB32UI;if(W===e.BYTE)K=e.RGB8I;if(W===e.SHORT)K=e.RGB16I;if(W===e.INT)K=e.RGB32I}if(E===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(W===e.UNSIGNED_INT)K=e.RGBA32UI;if(W===e.BYTE)K=e.RGBA8I;if(W===e.SHORT)K=e.RGBA16I;if(W===e.INT)K=e.RGBA32I}if(E===e.RGB){if(W===e.UNSIGNED_SHORT&&be)K=be.RGB16_EXT;if(W===e.SHORT&&be)K=be.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(E===e.RGBA){let te=pe?Tl:ht.getTransfer(se);if(W===e.FLOAT)K=e.RGBA32F;if(W===e.HALF_FLOAT)K=e.RGBA16F;if(W===e.UNSIGNED_BYTE)K=te===_t?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&be)K=be.RGBA16_EXT;if(W===e.SHORT&&be)K=be.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function p(I,E){let W;if(I){if(E===null||E===li||E===Ci)W=e.DEPTH24_STENCIL8;else if(E===Nn)W=e.DEPTH32F_STENCIL8;else if(E===Ws)W=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===li||E===Ci)W=e.DEPTH_COMPONENT24;else if(E===Nn)W=e.DEPTH_COMPONENT32F;else if(E===Ws)W=e.DEPTH_COMPONENT16;return W}function M(I,E){if(b(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==cn)return Math.log2(Math.max(E.width,E.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return E.mipmaps.length;else return 1}function T(I){let E=new WeakRef(I);i.get(I).__ref=E,g.add(E),_.register(I,E,E)}function C(I){let E=i.get(I).__ref;if(E===void 0)return;g.delete(E),_.unregister(E)}function R(I){F(I.target)}function P(I){D(I.target)}function F(I){if(I.removeEventListener("dispose",R),C(I),X(I),I.isVideoTexture)h.delete(I);if(I.isHTMLTexture)u.delete(I)}function D(I){I.removeEventListener("dispose",P),C(I),ee(I)}function B(){for(let I of g){let E=I.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)D(E);else F(E)}g.clear(),u.clear()}function X(I){let E=i.get(I);if(E.__webglInit===void 0)return;let W=I.source,oe=m.get(W);if(oe){let se=oe[E.__cacheKey];if(se.usedTimes--,se.usedTimes===0)z(I);if(Object.keys(oe).length===0)m.delete(W)}i.remove(I)}function z(I){let E=i.get(I);e.deleteTexture(E.__webglTexture);let W=I.source,oe=m.get(W);delete oe[E.__cacheKey],a.memory.textures--}function ee(I){let E=i.get(I);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I)F(W);if(I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let pe=0;pe<E.__webglFramebuffer[se].length;pe++)e.deleteFramebuffer(E.__webglFramebuffer[se][pe]);else e.deleteFramebuffer(E.__webglFramebuffer[se]);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)e.deleteFramebuffer(E.__webglFramebuffer[se]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)e.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let se=0;se<E.__webglColorRenderbuffer.length;se++)if(E.__webglColorRenderbuffer[se])e.deleteRenderbuffer(E.__webglColorRenderbuffer[se])}if(E.__webglDepthRenderbuffer)e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=I.textures;for(let se=0,pe=oe.length;se<pe;se++){let be=i.get(oe[se]);if(be.__webglTexture)e.deleteTexture(be.__webglTexture),a.memory.textures--;i.remove(oe[se])}i.remove(I)}let Y=0;function j(){Y=0}function me(){return Y}function he(I){Y=I}function J(){let I=Y;if(I>=s.maxTextures)Ye("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,I}function ne(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Me(I,E){let W=i.get(I);if(I.isVideoTexture)Xe(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let oe=I.image;if(oe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,I,E);return}}else if(I.isExternalTexture)W.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+E)}function Ie(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){G(W,I,E);return}else if(I.isExternalTexture)W.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+E)}function Ue(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){G(W,I,E);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+E)}function ve(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){H(W,I,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+E)}let et={[Gs]:e.REPEAT,[Jr]:e.CLAMP_TO_EDGE,[bu]:e.MIRRORED_REPEAT},We={[rn]:e.NEAREST,[Kr]:e.NEAREST_MIPMAP_NEAREST,[zo]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[_u]:e.LINEAR_MIPMAP_NEAREST,[hs]:e.LINEAR_MIPMAP_LINEAR},Pe={[Ru]:e.NEVER,[Cl]:e.ALWAYS,[Cu]:e.LESS,[Al]:e.LEQUAL,[Iu]:e.EQUAL,[Rl]:e.GEQUAL,[Pu]:e.GREATER,[Lu]:e.NOTEQUAL};function je(I,E){let{magFilter:W,minFilter:oe}=E;if(E.type===Nn&&E.format!==Ii&&E.format!==Yn&&t.has("OES_texture_float_linear")===!1){if(W!==rn||oe!==rn&&oe!==Kr)In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=rn,oe=oe!==rn&&oe!==cn&&E.mipmaps.length>0?Kr:rn}if(e.texParameteri(I,e.TEXTURE_WRAP_S,et[E.wrapS]),e.texParameteri(I,e.TEXTURE_WRAP_T,et[E.wrapT]),I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texParameteri(I,e.TEXTURE_WRAP_R,et[E.wrapR]);if(e.texParameteri(I,e.TEXTURE_MAG_FILTER,We[W]),e.texParameteri(I,e.TEXTURE_MIN_FILTER,We[oe]),E.compareFunction)e.texParameteri(I,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(I,e.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn)return;if(E.minFilter!==zo&&E.minFilter!==hs)return;if(E.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(I,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ie(I,E){let W=!1;if(I.__webglInit===void 0)I.__webglInit=!0,E.addEventListener("dispose",R),T(E);let oe=E.source,se=m.get(oe);if(se===void 0)se={},m.set(oe,se);let pe=ne(E);if(pe!==I.__cacheKey){if(se[pe]===void 0)se[pe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;se[pe].usedTimes++;let be=se[I.__cacheKey];if(be!==void 0){if(se[I.__cacheKey].usedTimes--,be.usedTimes===0)z(E)}I.__cacheKey=pe,I.__webglTexture=se[pe].texture}return W}function ce(I,E,W){return Math.floor(Math.floor(I/W)/E)}function L(I,E,W,oe){let pe=I.updateRanges;if(pe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,W,oe,E.data);else{pe.sort((He,U)=>He.start-U.start);let be=0;for(let He=1;He<pe.length;He++){let U=pe[be],Q=pe[He],ae=U.start+U.count,ue=ce(Q.start,E.width,4),Se=ce(U.start,E.width,4);if(Q.start<=ae+1&&ue===Se&&ce(Q.start+Q.count-1,E.width,4)===ue)U.count=Math.max(U.count,Q.start+Q.count-U.start);else++be,pe[be]=Q}pe.length=be+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),xe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let He=0,U=pe.length;He<U;He++){let Q=pe[He],ae=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),Se=ae%E.width,Te=Math.floor(ae/E.width),Re=ue,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(e.UNPACK_SKIP_ROWS,Te),n.texSubImage2D(e.TEXTURE_2D,0,Se,Te,Re,1,W,oe,E.data)}I.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function G(I,E,W){let oe=e.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)oe=e.TEXTURE_2D_ARRAY;if(E.isData3DTexture)oe=e.TEXTURE_3D;let se=ie(I,E),pe=E.source;n.bindTexture(oe,I.__webglTexture,e.TEXTURE0+W);let be=i.get(pe);if(pe.version!==be.__version||se===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ge=ht.getPrimaries(ht.workingColorSpace),tt=E.colorSpace===Li?null:ht.getPrimaries(E.colorSpace),Be=E.colorSpace===Li||ge===tt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,s.maxTextureSize);te=Qe(E,te);let xe=r.convert(E.format,E.colorSpace),He=r.convert(E.type),U=w(E.internalFormat,xe,He,E.normalized,E.colorSpace,E.isVideoTexture);je(oe,E);let Q,ae=E.mipmaps,ue=E.isVideoTexture!==!0,Se=be.__version===void 0||se===!0,Te=pe.dataReady,Re=M(E,te);if(E.isDepthTexture){if(U=p(E.format===Yn,E.type),Se)if(ue)n.texStorage2D(e.TEXTURE_2D,1,U,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,xe,He,null)}else if(E.isDataTexture)if(ae.length>0){if(ue&&Se)n.texStorage2D(e.TEXTURE_2D,Re,U,ae[0].width,ae[0].height);for(let ge=0,tt=ae.length;ge<tt;ge++)if(Q=ae[ge],ue){if(Te)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,Q.width,Q.height,xe,He,Q.data)}else n.texImage2D(e.TEXTURE_2D,ge,U,Q.width,Q.height,0,xe,He,Q.data);E.generateMipmaps=!1}else if(ue){if(Se)n.texStorage2D(e.TEXTURE_2D,Re,U,te.width,te.height);if(Te)L(E,te,xe,He)}else n.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,xe,He,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(ue&&Se)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,U,ae[0].width,ae[0].height,te.depth);for(let ge=0,tt=ae.length;ge<tt;ge++)if(Q=ae[ge],E.format!==$n)if(xe!==null)if(ue){if(Te)if(E.layerUpdates.size>0){let Be=hc(Q.width,Q.height,E.format,E.type);for(let we of E.layerUpdates){let st=Q.data.subarray(we*Be/Q.data.BYTES_PER_ELEMENT,(we+1)*Be/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,we,Q.width,Q.height,1,xe,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,Q.width,Q.height,te.depth,xe,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,U,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Te)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,Q.width,Q.height,te.depth,xe,He,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,U,Q.width,Q.height,te.depth,0,xe,He,Q.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(ue&&Se)n.texStorage2D(e.TEXTURE_2D,Re,U,ae[0].width,ae[0].height);for(let ge=0,tt=ae.length;ge<tt;ge++)if(Q=ae[ge],E.format!==$n)if(xe!==null)if(ue){if(Te)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,Q.width,Q.height,xe,Q.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,U,Q.width,Q.height,0,Q.data);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Te)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,Q.width,Q.height,xe,He,Q.data)}else n.texImage2D(e.TEXTURE_2D,ge,U,Q.width,Q.height,0,xe,He,Q.data)}else if(E.isDataArrayTexture)if(ue){if(Se)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,U,te.width,te.height,te.depth);if(Te)if(E.layerUpdates.size>0){let ge=hc(te.width,te.height,E.format,E.type);for(let tt of E.layerUpdates){let Be=te.data.subarray(tt*ge/te.data.BYTES_PER_ELEMENT,(tt+1)*ge/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,tt,te.width,te.height,1,xe,He,Be)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,He,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,U,te.width,te.height,te.depth,0,xe,He,te.data);else if(E.isData3DTexture)if(ue){if(Se)n.texStorage3D(e.TEXTURE_3D,Re,U,te.width,te.height,te.depth);if(Te)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,He,te.data)}else n.texImage3D(e.TEXTURE_3D,0,U,te.width,te.height,te.depth,0,xe,He,te.data);else if(E.isFramebufferTexture){if(Se)if(ue)n.texStorage2D(e.TEXTURE_2D,Re,U,te.width,te.height);else{let ge=te.width,tt=te.height;for(let Be=0;Be<Re;Be++)n.texImage2D(e.TEXTURE_2D,Be,U,ge,tt,0,xe,He,null),ge>>=1,tt>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==ge){ge.appendChild(te),u.add(E),ge.onpaint=(st)=>{let It=st.changedElements;for(let an of u)if(It.includes(an.image))an.needsUpdate=!0},ge.requestPaint();return}let tt;try{tt=ge.getElementImageDefaultSize(te)}catch(st){if(st.name!=="InvalidStateError")throw st;ge.requestPaint();return}let Be=Math.ceil(tt.width),we=Math.ceil(tt.height);if(Be===0||we===0)return;if(Se||I.__width!==Be||I.__height!==we)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,we,0,e.RGBA,e.UNSIGNED_BYTE,null),I.__width=Be,I.__height=we;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Be,height:we}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Se){let ge=Lt(ae[0]);n.texStorage2D(e.TEXTURE_2D,Re,U,ge.width,ge.height)}for(let ge=0,tt=ae.length;ge<tt;ge++)if(Q=ae[ge],ue){if(Te)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,xe,He,Q)}else n.texImage2D(e.TEXTURE_2D,ge,U,xe,He,Q);E.generateMipmaps=!1}else if(ue){if(Se){let ge=Lt(te);n.texStorage2D(e.TEXTURE_2D,Re,U,ge.width,ge.height)}if(Te)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,He,te)}else n.texImage2D(e.TEXTURE_2D,0,U,xe,He,te);if(b(E)&&E.mipmapsAutoUpdate===!0)y(oe);if(be.__version=pe.version,E.onUpdate)E.onUpdate(E)}I.__version=E.version}function H(I,E,W){if(E.image.length!==6)return;let oe=ie(I,E),se=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+W);let pe=i.get(se);if(se.version!==pe.__version||oe===!0){n.activeTexture(e.TEXTURE0+W);let be=ht.getPrimaries(ht.workingColorSpace),K=E.colorSpace===Li?null:ht.getPrimaries(E.colorSpace),te=E.colorSpace===Li||be===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,He=E.image[0]&&E.image[0].isDataTexture,U=[];for(let we=0;we<6;we++){if(!xe&&!He)U[we]=v(E.image[we],!0,s.maxCubemapSize);else U[we]=He?E.image[we].image:E.image[we];U[we]=Qe(E,U[we])}let Q=U[0],ae=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),Se=w(E.internalFormat,ae,ue,E.normalized,E.colorSpace),Te=E.isVideoTexture!==!0,Re=pe.__version===void 0||oe===!0,ge=se.dataReady,tt=M(E,Q);je(e.TEXTURE_CUBE_MAP,E);let Be;if(E.isDepthTexture){if(Se=p(E.format===Yn,E.type),Re)if(Te)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let we=0;we<6;we++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,Q.width,Q.height,0,ae,ue,null)}else if(xe){if(Te&&Re)n.texStorage2D(e.TEXTURE_CUBE_MAP,tt,Se,Q.width,Q.height);for(let we=0;we<6;we++){Be=U[we].mipmaps;for(let st=0;st<Be.length;st++){let It=Be[st];if(E.format!==$n)if(ae!==null)if(Te){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,It.width,It.height,ae,It.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,Se,It.width,It.height,0,It.data);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Te){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,It.width,It.height,ae,ue,It.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,Se,It.width,It.height,0,ae,ue,It.data)}}}else{if(Be=E.mipmaps,Te&&Re){if(Be.length>0)tt++;let we=Lt(U[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,tt,Se,we.width,we.height)}for(let we=0;we<6;we++)if(He){if(Te){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,U[we].width,U[we].height,ae,ue,U[we].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,U[we].width,U[we].height,0,ae,ue,U[we].data);for(let st=0;st<Be.length;st++){let an=Be[st].image[we].image;if(Te){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,an.width,an.height,ae,ue,an.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,Se,an.width,an.height,0,ae,ue,an.data)}}else{if(Te){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,ue,U[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,ae,ue,U[we]);for(let st=0;st<Be.length;st++){let It=Be[st];if(Te){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,ae,ue,It.image[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,Se,ae,ue,It.image[we])}}}if(b(E)&&E.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(pe.__version=se.version,E.onUpdate)E.onUpdate(E)}I.__version=E.version}function re(I,E,W,oe,se,pe){let be=r.convert(W.format,W.colorSpace),K=r.convert(W.type),te=w(W.internalFormat,be,K,W.normalized,W.colorSpace),xe=i.get(E),He=i.get(W);if(He.__renderTarget=E,!xe.__hasExternalTextures){let U=Math.max(1,E.width>>pe),Q=Math.max(1,E.height>>pe);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,pe,te,U,Q,E.depth,0,be,K,null);else n.texImage2D(se,pe,te,U,Q,0,be,K,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,I),ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,se,He.__webglTexture,0,de(E));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,oe,se,He.__webglTexture,pe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(I,E,W){if(e.bindRenderbuffer(e.RENDERBUFFER,I),E.depthBuffer){let oe=E.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,pe=p(E.stencilBuffer,se),be=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ot(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(E),pe,E.width,E.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,de(E),pe,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,pe,E.width,E.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,I)}else{let oe=E.textures;for(let se=0;se<oe.length;se++){let pe=oe[se],be=r.convert(pe.format,pe.colorSpace),K=r.convert(pe.type),te=w(pe.internalFormat,be,K,pe.normalized,pe.colorSpace);if(ot(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(E),te,E.width,E.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,de(E),te,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,te,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Fe(I,E,W){let oe=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(E.depthTexture);se.__renderTarget=E;let pe=oe?E.depthTexture.image[0]:E.depthTexture.image;if(!se.__webglTexture||pe.width!==E.width||pe.height!==E.height)pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0;if(oe)ve(E.depthTexture,0);else Me(E.depthTexture,0);let be=se.__webglTexture,K=de(E),te=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,xe=E.depthTexture.format===Yn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ii)if(ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,te,be,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,te,be,0);else if(E.depthTexture.format===Yn)if(ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,te,be,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,te,be,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(I){let E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(oe){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=oe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Fe(E.__webglFramebuffer[oe],I,oe);else if(I.texture.mipmaps.length>0)Fe(E.__webglFramebuffer[0],I,0);else Fe(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=e.createRenderbuffer(),le(E.__webglDepthbuffer[oe],I,!1);else{let se=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,pe)}}else{if(I.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),le(E.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,pe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(I,E,W){let oe=i.get(I);if(E!==void 0)re(oe.__webglFramebuffer,I,I.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)ze(I)}function N(I){let E=I.texture,W=i.get(I),oe=i.get(E);I.addEventListener("dispose",P),T(I);let se=I.textures,pe=I.isWebGLCubeRenderTarget===!0,be=se.length>1;if(!be){if(oe.__webglTexture===void 0)oe.__webglTexture=e.createTexture();oe.__version=E.version,a.memory.textures++}if(pe){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[K][te]=e.createFramebuffer()}else W.__webglFramebuffer[K]=e.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)W.__webglFramebuffer[K]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(be)for(let K=0,te=se.length;K<te;K++){let xe=i.get(se[K]);if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture(),a.memory.textures++}if(I.samples>0&&ot(I)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<se.length;K++){let te=se[K];W.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let xe=r.convert(te.format,te.colorSpace),He=r.convert(te.type),U=w(te.internalFormat,xe,He,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Q=de(I);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,U,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,W.__webglColorRenderbuffer[K])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),I.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),le(W.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),je(e.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)re(W.__webglFramebuffer[K][te],I,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else re(W.__webglFramebuffer[K],I,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(b(E))y(e.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(be){for(let K=0,te=se.length;K<te;K++){let xe=se[K],He=i.get(xe),U=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)U=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(U,He.__webglTexture),je(U,xe),re(W.__webglFramebuffer,I,xe,e.COLOR_ATTACHMENT0+K,U,0),b(xe))y(U)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)K=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(K,oe.__webglTexture),je(K,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)re(W.__webglFramebuffer[te],I,E,e.COLOR_ATTACHMENT0,K,te);else re(W.__webglFramebuffer,I,E,e.COLOR_ATTACHMENT0,K,0);if(b(E))y(K);else if(E.mipmaps.length>0)e.texParameteri(K,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(I.depthBuffer)ze(I)}function $e(I){let E=I.textures;for(let W=0,oe=E.length;W<oe;W++){let se=E[W];if(b(se)&&se.mipmapsAutoUpdate===!0){let pe=S(I),be=i.get(se).__webglTexture;n.bindTexture(pe,be),y(pe),n.unbindTexture()}}}let Ve=[];function ft(I){if(I.samples>0){if(ot(I)===!1){let{textures:E,width:W,height:oe}=I,se=e.COLOR_BUFFER_BIT,pe=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=i.get(I),K=E.length>1;if(K)for(let xe=0;xe<E.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(I.resolveDepthBuffer){if(I.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let He=i.get(E[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,W,oe,0,0,W,oe,se,e.NEAREST),l===!0){if(Ve.length=0,Ve.push(e.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)Ve.push(pe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let xe=0;xe<E.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let He=i.get(E[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function de(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xe(I){let E=a.render.frame;if(h.get(I)!==E)h.set(I,E),I.update()}function Qe(I,E){let{colorSpace:W,format:oe,type:se}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return E;if(W!==El&&W!==Li)if(ht.getTransfer(W)===_t){if(oe!==$n||se!==yn)Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qe("WebGLTextures: Unsupported texture color space:",W);return E}function Lt(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)c.width=I.displayWidth,c.height=I.displayHeight;else c.width=I.width,c.height=I.height;return c}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.getTextureUnits=me,this.setTextureUnits=he,this.setTexture2D=Me,this.setTexture2DArray=Ie,this.setTexture3D=Ue,this.setTextureCube=ve,this.rebindTextures=it,this.setupRenderTarget=N,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ot,this.dispose=B}function gb(e,t){function n(i,s=Li){let r,a=ht.getTransfer(s);if(i===yn)return e.UNSIGNED_BYTE;if(i===Go)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Su)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===yu)return e.BYTE;if(i===vu)return e.SHORT;if(i===Ws)return e.UNSIGNED_SHORT;if(i===Ho)return e.INT;if(i===li)return e.UNSIGNED_INT;if(i===Nn)return e.FLOAT;if(i===Un)return e.HALF_FLOAT;if(i===wu)return e.ALPHA;if(i===Eu)return e.RGB;if(i===$n)return e.RGBA;if(i===Ii)return e.DEPTH_COMPONENT;if(i===Yn)return e.DEPTH_STENCIL;if(i===Tu)return e.RED;if(i===Vo)return e.RED_INTEGER;if(i===Pi)return e.RG;if(i===Xo)return e.RG_INTEGER;if(i===qo)return e.RGBA_INTEGER;if(i===jr||i===Qr||i===ea||i===ta)if(a===_t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Yo||i===Zo||i===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===jo||i===Qo||i===el||i===tl||i===na||i===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===jo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===na)return r.COMPRESSED_RG11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===bl||i===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===vl||i===ia||i===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ci)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`;class Ld{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:xb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Ni(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dd extends Zn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",_=new Ld,x={},f=t.getContextAttributes(),v=null,b=null,y=[],S=[],w=new fe,p=null,M=null,T=new Jt;T.viewport=new St;let C=new Jt;C.viewport=new St;let R=[T,C],P=new oc,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=y[J];if(ne===void 0)ne=new qs,y[J]=ne;return ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=y[J];if(ne===void 0)ne=new qs,y[J]=ne;return ne.getGripSpace()},this.getHand=function(J){let ne=y[J];if(ne===void 0)ne=new qs,y[J]=ne;return ne.getHandSpace()};function B(J){let ne=S.indexOf(J.inputSource);if(ne===-1)return;let Me=y[ne];if(Me!==void 0)Me.update(J.inputSource,J.frame,l||r),Me.dispatchEvent({type:J.type,data:J.inputSource})}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",z);for(let J=0;J<y.length;J++){let ne=S[J];if(ne===null)continue;S[J]=null,y[J].disconnect(ne)}F=null,D=null,_.reset();for(let J in x)delete x[J];if(e.setRenderTarget(v),d=null,u=null,h=null,i=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(w.width,w.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(w),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Me={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new hn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me=null,Ie=null,Ue=null;if(f.depth)Ue=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=f.stencil?Yn:Ii,Ie=f.stencil?Ci:li;let ve={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ve),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new hn(u.textureWidth,u.textureHeight,{format:$n,type:yn,depthTexture:new hi(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(J){for(let ne=0;ne<J.removed.length;ne++){let Me=J.removed[ne],Ie=S.indexOf(Me);if(Ie>=0)S[Ie]=null,y[Ie].disconnect(Me)}for(let ne=0;ne<J.added.length;ne++){let Me=J.added[ne],Ie=S.indexOf(Me);if(Ie===-1){for(let ve=0;ve<y.length;ve++)if(ve>=S.length){S.push(Me),Ie=ve;break}else if(S[ve]===null){S[ve]=Me,Ie=ve;break}if(Ie===-1)break}let Ue=y[Ie];if(Ue)Ue.connect(Me)}}function ee(J,ne){if(ne===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:ne,far:Me}=J;if(_.texture!==null){if(_.depthNear>0)ne=_.depthNear;if(_.depthFar>0)Me=_.depthFar}if(P.near=C.near=T.near=ne,P.far=C.far=T.far=Me,F!==P.near||D!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,D=P.far;P.layers.mask=J.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ie=J.parent,Ue=P.cameras;ee(P,Ie);for(let ve=0;ve<Ue.length;ve++)ee(Ue[ve],Ie);if(P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),M===null&&J.isPerspectiveCamera)M={camera:J,fov:J.fov,zoom:J.zoom};Y(J,P,Ie)};function Y(J,ne,Me){if(Me===null)J.matrix.copy(ne.matrixWorld);else J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=$r*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(J){if(o=J,u!==null)u.fixedFoveation=J;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=J},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(J){return x[J]};let j=null;function me(J,ne){if(c=ne.getViewerPose(l||r),m=ne,c!==null){let Me=c.views;if(d!==null)e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b);let Ie=!1;if(Me.length!==P.cameras.length)P.cameras.length=0,Ie=!0;for(let We=0;We<Me.length;We++){let Pe=Me[We],je=null;if(d!==null)je=d.getViewport(Pe);else{let ce=h.getViewSubImage(u,Pe);if(je=ce.viewport,We===0)e.setRenderTargetTextures(b,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(b)}let ie=R[We];if(ie===void 0)ie=new Jt,ie.layers.enable(We),ie.viewport=new St,R[We]=ie;if(ie.matrix.fromArray(Pe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Pe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(je.x,je.y,je.width,je.height),We===0)P.matrix.copy(ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Ie===!0)P.cameras.push(ie)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let We=h.getDepthInformation(Me[0]);if(We&&We.isValid&&We.texture)_.init(We,i.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let We=0;We<Me.length;We++){let Pe=Me[We].camera;if(Pe){let je=x[Pe];if(!je)je=new pa,x[Pe]=je;let ie=h.getCameraImage(Pe);je.sourceTexture=ie}}}}for(let Me=0;Me<y.length;Me++){let Ie=S[Me],Ue=y[Me];if(Ie!==null&&Ue!==void 0)Ue.update(Ie,ne,l||r)}if(j)j(J,ne);if(ne.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ne});m=null}let he=new gd;he.setAnimationLoop(me),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}}var _b=new dt,Nd=new Ke;Nd.set(-1,0,0,0,1,0,0,0,1);function yb(e,t){function n(x,f){if(x.matrixAutoUpdate===!0)x.updateMatrix();f.value.copy(x.matrix)}function i(x,f){if(f.color.getRGB(x.fogColor.value,$l(e)),f.isFog)x.fogNear.value=f.near,x.fogFar.value=f.far;else if(f.isFogExp2)x.fogDensity.value=f.density}function s(x,f,v,b,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(x,f);else if(f.isMeshLambertMaterial){if(r(x,f),f.envMap)x.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(x,f),u(x,f);else if(f.isMeshPhongMaterial){if(r(x,f),h(x,f),f.envMap)x.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(x,f),d(x,f),f.isMeshPhysicalMaterial)m(x,f,y)}else if(f.isMeshMatcapMaterial)r(x,f),g(x,f);else if(f.isMeshDepthMaterial)r(x,f);else if(f.isMeshDistanceMaterial)r(x,f),_(x,f);else if(f.isMeshNormalMaterial)r(x,f);else if(f.isLineBasicMaterial){if(a(x,f),f.isLineDashedMaterial)o(x,f)}else if(f.isPointsMaterial)l(x,f,v,b);else if(f.isSpriteMaterial)c(x,f);else if(f.isShadowMaterial)x.color.value.copy(f.color),x.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(x,f){if(x.opacity.value=f.opacity,f.color)x.diffuse.value.copy(f.color);if(f.emissive)x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)x.map.value=f.map,n(f.map,x.mapTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.bumpMap){if(x.bumpMap.value=f.bumpMap,n(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===jt)x.bumpScale.value*=-1}if(f.normalMap){if(x.normalMap.value=f.normalMap,n(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===jt)x.normalScale.value.negate()}if(f.displacementMap)x.displacementMap.value=f.displacementMap,n(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias;if(f.emissiveMap)x.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,x.emissiveMapTransform);if(f.specularMap)x.specularMap.value=f.specularMap,n(f.specularMap,x.specularMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest;let v=t.get(f),{envMap:b,envMapRotation:y}=v;if(b){if(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)x.envMapRotation.value.premultiply(Nd);x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio}if(f.lightMap)x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,x.lightMapTransform);if(f.aoMap)x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,x.aoMapTransform)}function a(x,f){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map)x.map.value=f.map,n(f.map,x.mapTransform)}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,v,b){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*v,x.scale.value=b*.5,f.map)x.map.value=f.map,n(f.map,x.uvTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest}function c(x,f){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map)x.map.value=f.map,n(f.map,x.mapTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){if(f.gradientMap)x.gradientMap.value=f.gradientMap}function d(x,f){if(x.metalness.value=f.metalness,f.metalnessMap)x.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=f.roughness,f.roughnessMap)x.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,x.roughnessMapTransform);if(f.envMap)x.envMapIntensity.value=f.envMapIntensity}function m(x,f,v){if(x.ior.value=f.ior,f.diffuseRoughness>0){if(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform)}if(f.sheen>0){if(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)x.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,x.sheenColorMapTransform);if(f.sheenRoughnessMap)x.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)x.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,x.clearcoatMapTransform);if(f.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(x.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jt)x.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)x.dispersion.value=f.dispersion;if(f.retroreflectivity>0)x.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)x.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,x.iridescenceMapTransform);if(f.iridescenceThicknessMap)x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(f.transmission>0){if(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap)x.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=f.thickness,f.thicknessMap)x.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)x.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap)x.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,x.specularColorMapTransform);if(f.specularIntensityMap)x.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,x.specularIntensityMapTransform)}function g(x,f){if(f.matcap)x.matcap.value=f.matcap}function _(x,f){let v=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vb(e,t,n,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];if(y===void 0)g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",x);let S=b.program;i.updateUBOMapping(v,S);let w=t.render.frame;if(r[v.id]!==w)c(v),r[v.id]=w}function l(v){let b=e.createBuffer(),{__size:y,usage:S}=v;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,S),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],{uniforms:y,__cache:S}=v;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,p=y.length;w<p;w++){let M=y[w];if(Array.isArray(M))for(let T=0,C=M.length;T<C;T++)h(M[T],w,T,S);else h(M,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,b,y,S){if(d(v,b,y,S)===!0){let{__offset:w,value:p}=v;if(Array.isArray(p)){let M=0;for(let T=0;T<p.length;T++){let C=p[T],R=_(C,!0);u(C,v.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,y){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(v.isMatrix3)b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0;else if(ArrayBuffer.isView(v))b.set(v.subarray(0,b.length-y),y);else v.toArray(b,y)}function d(v,b,y,S){let w=v.value,p=b+"_"+y;if(Array.isArray(w)){if(S[p]===void 0)S[p]=[];let M=S[p],T=!1;for(let C=0;C<w.length;C++)if(m(w[C],M,C)===!0)T=!0;return T}return m(w,S,p)}function m(v,b,y){if(b[y]===void 0){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(ArrayBuffer.isView(v))b[y]=v.slice();else b[y]=v.clone();return!0}else{let S=b[y];if(typeof v==="number"||typeof v==="boolean"){if(S!==v)return b[y]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function g(v){let b=v.uniforms,y=0,S=16;for(let p=0,M=b.length;p<M;p++){let T=Array.isArray(b[p])?b[p]:[b[p]];for(let C=0,R=T.length;C<R;C++){let P=T[C],F=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(b[p])||Array.isArray(P.value),B=y;for(let z=0,ee=F.length;z<ee;z++){let Y=F[z],j=_(Y,D),me=y%S,he=me%j.boundary,J=me+he;if(y+=he,J!==0&&S-J<j.storage)y+=S-J;if(z===0)B=y;y+=j.storage}let X=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new X((y-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let w=y%S;if(w>0)y+=S-w;return v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")y.boundary=4,y.storage=4;else if(v.isVector2)y.boundary=8,y.storage=8;else if(v.isVector3||v.isColor)y.boundary=16,y.storage=12;else if(v.isVector4)y.boundary=16,y.storage=16;else if(v.isMatrix3)y.boundary=16,y.storage=48;else if(v.isMatrix4)y.boundary=16,y.storage=64;else if(v.isTexture)Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))y.boundary=16,y.storage=v.byteLength;else Ye("WebGLRenderer: Unsupported uniform value type.",v);if(b===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function x(v){let b=v.target;b.removeEventListener("dispose",x),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function Sb(){if(Fn===null)Fn=new ha(Mb,16,16,Pi,Un),Fn.name="DFG_LUT",Fn.minFilter=cn,Fn.magFilter=cn,Fn.wrapS=Jr,Fn.wrapT=Jr,Fn.generateMipmaps=!1,Fn.needsUpdate=!0;return Fn}class mc{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=d,_=new Set([qo,Xo,Vo]),x=new Set([yn,li,Ws,Ci,Go,Wo]),f=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,w=[],p=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,R=null,P=null,F=null,D=null;this._outputColorSpace=Vs;let B=0,X=0,z=null,ee=-1,Y=null,j=new St,me=new St,he=null,J=new Le(0),ne=0,{width:Me,height:Ie}=t,Ue=1,ve=null,et=null,We=new St(0,0,Me,Ie),Pe=new St(0,0,Me,Ie),je=!1,ie=new Ei,ce=new ua,L=!1,G=!1,H=new dt,re=new O,le=new St,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function it(){return z===null?Ue:1}let N=n;function $e(A,k){return t.getContext(A,k)}let Ve,ft,de,ot,Xe,Qe,Lt,I,E,W,oe,se,pe,be,K,te,xe,He,U,Q,ae,ue,Se;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Bh}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),N===null){if(N=$e("webgl2",A),N===null)if($e("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(A){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),qe("WebGLRenderer: "+A.message),A}function Te(){if(Ve=new Ng(N),Ve.init(),ae=new gb(N,Ve),ft=new Sg(N,Ve,e,ae),de=new pb(N,Ve),ft.reversedDepthBuffer&&u)de.buffers.depth.setReversed(!0);P=N.createFramebuffer(),F=N.createFramebuffer(),D=N.createFramebuffer(),ot=new Og(N),Xe=new eb,Qe=new mb(N,Ve,de,Xe,ft,ae,ot),Lt=new Dg(T),I=new Fp(N),ue=new vg(N,I),E=new Ug(N,I,ot,ue),W=new Bg(N,E,I,ue,ot),He=new kg(N,ft,Qe),K=new wg(Xe),oe=new Qx(T,Lt,Ve,ft,ue,K),se=new yb(T,Xe),pe=new nb,be=new lb(Ve),xe=new yg(T,Lt,de,W,m,o),te=new fb(T,W,ft),Se=new vb(N,ot,ft,de),U=new Mg(N,Ve,ot),Q=new Fg(N,Ve,ot),ot.programs=oe.programs,T.capabilities=ft,T.extensions=Ve,T.properties=Xe,T.renderLists=pe,T.shadowMap=te,T.state=de,T.info=ot}if(g!==yn)M=new Hg(g,t.width,t.height,a,i,s);let Re=new Dd(T,N);this.xr=Re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(A){if(A===void 0||A===Ue)return;Ue=A,this.setSize(Me,Ie,!1)},this.getSize=function(A){return A.set(Me,Ie)},this.setSize=function(A,k,Z=!0){if(Re.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Me=A,Ie=k,t.width=Math.floor(A*Ue),t.height=Math.floor(k*Ue),Z===!0)t.style.width=A+"px",t.style.height=k+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Me*Ue,Ie*Ue).floor()},this.setDrawingBufferSize=function(A,k,Z){if(Me=A,Ie=k,Ue=Z,t.width=Math.floor(A*Z),t.height=Math.floor(k*Z),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,A,k)},this.setEffects=function(A){if(g===yn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,k,Z,V){if(A.isVector4)We.set(A.x,A.y,A.z,A.w);else We.set(A,k,Z,V);de.viewport(j.copy(We).multiplyScalar(it()).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,k,Z,V){if(A.isVector4)Pe.set(A.x,A.y,A.z,A.w);else Pe.set(A,k,Z,V);de.scissor(me.copy(Pe).multiplyScalar(it()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){de.setScissorTest(je=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Z=!0){let V=0;if(A){let q=!1;if(z!==null){let _e=z.texture.format;q=_.has(_e)}if(q){let _e=z.texture.type,De=x.has(_e),ye=xe.getClearColor(),Ae=xe.getClearAlpha(),{r:Ge,g:Ze,b:ct}=ye;if(De)f[0]=Ge,f[1]=Ze,f[2]=ct,f[3]=Ae,N.clearBufferuiv(N.COLOR,0,f);else v[0]=Ge,v[1]=Ze,v[2]=ct,v[3]=Ae,N.clearBufferiv(N.COLOR,0,v)}else V|=N.COLOR_BUFFER_BIT}if(k)V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),M!==null)M.dispose();xe.dispose(),pe.dispose(),be.dispose(),Qe.dispose(),Xe.dispose(),Lt.dispose(),W.dispose(),E.dispose(),ue.dispose(),Se.dispose(),oe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Wc),Re.removeEventListener("sessionend",Vc),mi.stop()};function ge(A){A.preventDefault(),Dl("WebGLRenderer: Context Lost."),C=!0}function tt(){Dl("WebGLRenderer: Context Restored."),C=!1;let A=ot.autoReset,k=te.enabled,Z=te.autoUpdate,V=te.needsUpdate,q=te.type;Te(),ot.autoReset=A,te.enabled=k,te.autoUpdate=Z,te.needsUpdate=V,te.type=q}function Be(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function we(A){let k=A.target;k.removeEventListener("dispose",we),st(k)}function st(A){It(A),Xe.remove(A)}function It(A){let k=Xe.get(A).programs;if(k!==void 0){if(k.forEach(function(Z){oe.releaseProgram(Z)}),A.isShaderMaterial||A.isNodeMaterial)oe.releaseShaderCache(A)}}this.renderBufferDirect=function(A,k,Z,V,q,_e){if(k===null)k=Fe;let De=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=yf(A,k,Z,V,q);de.setMaterial(V,De);let Ae=Z.index,Ge=1;if(V.wireframe===!0){if(Ae=E.getWireframeAttribute(Z),Ae===void 0)return;Ge=2}let Ze=Z.drawRange,ct=Z.attributes.position,Oe=Ze.start*Ge,rt=(Ze.start+Ze.count)*Ge;if(_e!==null)Oe=Math.max(Oe,_e.start*Ge),rt=Math.min(rt,(_e.start+_e.count)*Ge);if(Ae!==null)Oe=Math.max(Oe,0),rt=Math.min(rt,Ae.count);else if(ct!==void 0&&ct!==null)Oe=Math.max(Oe,0),rt=Math.min(rt,ct.count);let Et=rt-Oe;if(Et<0||Et===1/0)return;ue.setup(q,V,ye,Z,Ae);let yt,xt=U;if(Ae!==null)yt=I.get(Ae),xt=Q,xt.setIndex(yt);if(q.isMesh)if(V.wireframe===!0)de.setLineWidth(V.wireframeLinewidth*it()),xt.setMode(N.LINES);else xt.setMode(N.TRIANGLES);else if(q.isLine){let Gt=V.linewidth;if(Gt===void 0)Gt=1;if(de.setLineWidth(Gt*it()),q.isLineSegments)xt.setMode(N.LINES);else if(q.isLineLoop)xt.setMode(N.LINE_LOOP);else xt.setMode(N.LINE_STRIP)}else if(q.isPoints)xt.setMode(N.POINTS);else if(q.isSprite)xt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(!Ve.get("WEBGL_multi_draw")){let{_multiDrawStarts:Gt,_multiDrawCounts:Ne,_multiDrawCount:Yt}=q,pt=Ae?I.get(Ae).bytesPerElement:1,gi=Xe.get(V).currentProgram.getUniforms();for(let Wt=0;Wt<Yt;Wt++)gi.setValue(N,"_gl_DrawID",Wt),xt.render(Gt[Wt]/pt,Ne[Wt])}else xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)xt.renderInstances(Oe,Et,q.count);else if(Z.isInstancedBufferGeometry){let Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,Gt);xt.renderInstances(Oe,Et,Ne)}else xt.render(Oe,Et)};function an(A,k,Z,V){if(R!==null&&A.isNodeMaterial)R.setObject(V,A);if(L===!0)K.setState(A,Z,!1);if(A.transparent===!0&&A.side===Ln&&A.forceSinglePass===!1)A.side=jt,A.needsUpdate=!0,Ms(A,k,V),A.side=ls,A.needsUpdate=!0,Ms(A,k,V),A.side=Ln;else Ms(A,k,V)}this.compile=function(A,k,Z=null){if(Z===null)Z=A;if(R!==null)R.renderStart(A,k,Z);if(S=be.get(Z),S.init(k),p.push(S),Z.traverseVisible(function(q){if(q.isLight&&q.layers.test(k.layers)){if(S.pushLight(q),q.castShadow)S.pushShadow(q)}}),A!==Z)A.traverseVisible(function(q){if(q.isLight&&q.layers.test(k.layers)){if(S.pushLight(q),q.castShadow)S.pushShadow(q)}});if(S.setupLights(),R!==null)R.updateLights(S.state.lightsArray);if(G=this.localClippingEnabled,L=K.init(this.clippingPlanes,G),L===!0)K.setGlobalState(this.clippingPlanes,k);if(R!==null)te.render(S.state.shadowsArray,Z,k);let V=new Set;if(A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let ye=_e[De];an(ye,Z,k,q),V.add(ye)}else an(_e,Z,k,q),V.add(_e)}),S=p.pop(),R!==null)R.renderEnd();return V},this.compileAsync=function(A,k,Z=null){let V=this.compile(A,k,Z);return new Promise((q)=>{function _e(){if(V.forEach(function(De){let Ae=Xe.get(De).currentProgram;if(Ae===void 0||Ae.isReady())V.delete(De)}),V.size===0){q(A);return}setTimeout(_e,10)}if(Ve.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let Va=null;function bf(A){if(Va)Va(A)}function Wc(){mi.stop()}function Vc(){mi.start()}let mi=new gd;if(mi.setAnimationLoop(bf),typeof self<"u")mi.setContext(self);this.setAnimationLoop=function(A){Va=A,Re.setAnimationLoop(A),A===null?mi.stop():mi.start()},Re.addEventListener("sessionstart",Wc),Re.addEventListener("sessionend",Vc),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R!==null)R.renderStart(A,k);let Z=Re.enabled===!0&&Re.isPresenting===!0,V=M!==null&&(z===null||Z)&&M.begin(T,z);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(Re.enabled===!0&&Re.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Re.cameraAutoUpdate===!0)Re.updateCamera(k);k=Re.getCamera()}if(A.isScene===!0)A.onBeforeRender(T,A,k,z);if(S=be.get(A,p.length),S.init(k),S.state.textureUnits=Qe.getTextureUnits(),p.push(S),H.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)ce.setFromArrayCamera(k);else ie.setFromProjectionMatrix(H,Ll,k.reversedDepth);if(G=this.localClippingEnabled,L=K.init(this.clippingPlanes,G),y=pe.get(A,w.length),y.init(),w.push(y),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let De=T.xr.getDepthSensingMesh();if(De!==null)Xa(De,k,-1/0,T.sortObjects)}if(Xa(A,k,0,T.sortObjects),y.finish(),R!==null)R.updateLights(S.state.lightsArray);if(T.sortObjects===!0)y.sort(ve,et);if(ze=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ze)xe.addToRenderList(y,A);if(this.info.autoReset===!0)this.info.reset();if(L===!0)K.beginShadows();let q=S.state.shadowsArray;if(te.render(q,A,k),L===!0)K.endShadows();if((V&&M.hasRenderPass())===!1){let De=y.opaque,ye=y.transmissive;if(S.setupLights(),k.isArrayCamera){let Ae=k.cameras;if(ye.length>0)for(let Ge=0,Ze=Ae.length;Ge<Ze;Ge++){let ct=Ae[Ge];qc(De,ye,A,ct)}if(ze)xe.render(A);for(let Ge=0,Ze=Ae.length;Ge<Ze;Ge++){let ct=Ae[Ge];Xc(y,A,ct,ct.viewport)}}else{if(ye.length>0)qc(De,ye,A,k);if(ze)xe.render(A);Xc(y,A,k)}}if(z!==null&&X===0)Qe.updateMultisampleRenderTarget(z),Qe.updateRenderTargetMipmap(z);if(V)M.end(T);if(A.isScene===!0)A.onAfterRender(T,A,k);if(ue.resetDefaultState(),ee=-1,Y=null,p.pop(),p.length>0){if(S=p[p.length-1],Qe.setTextureUnits(S.state.textureUnits),L===!0)K.setGlobalState(T.clippingPlanes,S.state.camera)}else S=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(R!==null)R.renderEnd()};function Xa(A,k,Z,V){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(k)}else if(A.isLight){if(S.pushLight(A),A.castShadow)S.pushShadow(A)}else if(A.isSprite){let De=k.isArrayCamera?ce:ie;if(!A.frustumCulled||A.intersectsFrustum(De)){if(V)le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);let ye=W.update(A),Ae=A.material;if(Ae.visible)y.push(A,ye,Ae,Z,le.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let De=k.isArrayCamera?ce:ie;if(!A.frustumCulled||A.intersectsFrustum(De)){let ye=W.update(A),Ae=A.material;if(V){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();le.copy(A.boundingSphere.center)}else{if(ye.boundingSphere===null)ye.computeBoundingSphere();le.copy(ye.boundingSphere.center)}le.applyMatrix4(A.matrixWorld).applyMatrix4(H)}if(Array.isArray(Ae)){let Ge=ye.groups;for(let Ze=0,ct=Ge.length;Ze<ct;Ze++){let Oe=Ge[Ze],rt=Ae[Oe.materialIndex];if(rt&&rt.visible)y.push(A,ye,rt,Z,le.z,Oe,k)}}else if(Ae.visible)y.push(A,ye,Ae,Z,le.z,null,k)}}}let _e=A.children;for(let De=0,ye=_e.length;De<ye;De++)Xa(_e[De],k,Z,V)}function Xc(A,k,Z,V){let{opaque:q,transmissive:_e,transparent:De}=A;if(S.setupLightsView(Z),L===!0)K.setGlobalState(T.clippingPlanes,Z);if(V)de.viewport(j.copy(V));if(q.length>0)mr(q,k,Z);if(_e.length>0)mr(_e,k,Z);if(De.length>0)mr(De,k,Z);de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function qc(A,k,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Oe=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Oe?Un:yn,minFilter:hs,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let _e=S.state.transmissionRenderTarget[V.id],De=V.viewport||j;_e.setSize(De.z*T.transmissionResolutionScale,De.w*T.transmissionResolutionScale);let ye=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();if(T.setRenderTarget(_e),T.getClearColor(J),ne=T.getClearAlpha(),ne<1)T.setClearColor(16777215,.5);if(T.clear(),ze)xe.render(Z);let Ze=T.toneMapping;T.toneMapping=Dn;let ct=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(S.setupLightsView(V),L===!0)K.setGlobalState(T.clippingPlanes,V);if(mr(A,Z,V),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let rt=0,Et=k.length;rt<Et;rt++){let yt=k[rt],{object:xt,geometry:Gt,material:Ne,group:Yt}=yt;if(Ne.side===Ln&&xt.layers.test(V.layers)){let pt=Ne.side;Ne.side=jt,Ne.needsUpdate=!0,$c(xt,Z,V,Gt,Ne,Yt),Ne.side=pt,Ne.needsUpdate=!0,Oe=!0}}if(Oe===!0)Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e)}if(T.setRenderTarget(ye,Ae,Ge),T.setClearColor(J,ne),ct!==void 0)V.viewport=ct;T.toneMapping=Ze}function mr(A,k,Z){let V=k.isScene===!0?k.overrideMaterial:null;for(let q=0,_e=A.length;q<_e;q++){let De=A[q],{object:ye,geometry:Ae,group:Ge}=De,Ze=De.material;if(Ze.allowOverride===!0&&V!==null)Ze=V;if(ye.layers.test(Z.layers))$c(ye,k,Z,Ae,Ze,Ge)}}function $c(A,k,Z,V,q,_e){if(R!==null&&q.isNodeMaterial)R.setObject(A,q);if(A.onBeforeRender(T,k,Z,V,q,_e),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(T,k,Z,V,A,_e),q.transparent===!0&&q.side===Ln&&q.forceSinglePass===!1)q.side=jt,q.needsUpdate=!0,T.renderBufferDirect(Z,k,V,q,A,_e),q.side=ls,q.needsUpdate=!0,T.renderBufferDirect(Z,k,V,q,A,_e),q.side=Ln;else T.renderBufferDirect(Z,k,V,q,A,_e);A.onAfterRender(T,k,Z,V,q,_e)}function Yc(A){let k=0;for(let Z of A)if(Z.texture!==null)k++;return k}function Ms(A,k,Z){if(k.isScene!==!0)k=Fe;let V=Xe.get(A),q=S.state.lights,_e=S.state.shadowsArray,De=q.state.version,ye=oe.getParameters(A,q.state,_e,k,Z,S.state.lightProbeGridArray),Ae=oe.getProgramCacheKey(ye),Ge=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(V.envMap=Lt.get(A.envMap||V.environment,Ze),V.envMapRotation=V.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ge===void 0)A.addEventListener("dispose",we),Ge=new Map,V.programs=Ge,V.programVariants=new Map;let ct=Ge.get(Ae);if(ct!==void 0){if(V.currentProgram===ct&&V.lightsStateVersion===De)return Jc(A,ye),ct}else{if(ye.uniforms=oe.getUniforms(A),R!==null&&A.isNodeMaterial)R.build(A,Z,ye);A.onBeforeCompile(ye,T),ct=oe.acquireProgram(ye,Ae),Ge.set(Ae,ct),V.uniforms=ye.uniforms}let Oe=V.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Oe.clippingPlanes=K.uniform;if(Jc(A,ye),V.needsLights=Mf(A),V.lightsStateVersion=De,V.needsLights)Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix;return V.numLightProbeGrids=Yc(S.state.lightProbeGridArray),V.currentProgram=ct,V.uniformsList=null,ct}function _f(A,k,Z,V,q){let _e=Xe.get(A),De=_e.currentProgram.id+","+V+","+q,ye=_e.programVariants.get(De);if(ye===void 0)ye=Ms(A,k,Z),_e.programVariants.set(De,ye);else _e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=V,_e.toneMapping=q;return ye}function Zc(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ar.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Jc(A,k){let Z=Xe.get(A);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function yf(A,k,Z,V,q){if(k.isScene!==!0)k=Fe;Qe.resetTextureUnits();let _e=k.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,ye=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ht.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=Lt.get(V.envMap||De,Ae),Ze=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ct=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Et=!!Z.morphAttributes.color,yt=Dn;if(V.toneMapped){if(z===null||z.isXRRenderTarget===!0)yt=T.toneMapping}let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Gt=xt!==void 0?xt.length:0,Ne=Xe.get(V),Yt=S.state.lights;if(L===!0){if(G===!0||A!==Y){let Mt=A===Y&&V.id===ee;K.setState(V,A,Mt)}}let pt=!1,gi=!1;if(V.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==Yt.state.version)pt=!0;else if(q.isBatchedMesh&&Ne.batching===!1)pt=!0;else if(!q.isBatchedMesh&&Ne.batching===!0)pt=!0;else if(q.isBatchedMesh&&Ne.batchingColor===!0&&q._colorsTexture===null)pt=!0;else if(q.isBatchedMesh&&Ne.batchingColor===!1&&q._colorsTexture!==null)pt=!0;else if(q.isInstancedMesh&&Ne.instancing===!1)pt=!0;else if(!q.isInstancedMesh&&Ne.instancing===!0)pt=!0;else if(q.isSkinnedMesh&&Ne.skinning===!1)pt=!0;else if(!q.isSkinnedMesh&&Ne.skinning===!0)pt=!0;else if(q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null)pt=!0;else if(q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null)pt=!0;else if(q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null)pt=!0;else if(q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null)pt=!0;else if(Ne.envMap!==Ge)pt=!0;else if(V.fog===!0&&Ne.fog!==_e)pt=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection))pt=!0;else if(Ne.vertexAlphas!==Ze)pt=!0;else if(Ne.vertexTangents!==ct)pt=!0;else if(Ne.morphTargets!==Oe)pt=!0;else if(Ne.morphNormals!==rt)pt=!0;else if(Ne.morphColors!==Et)pt=!0;else if(Ne.morphTargetsCount!==Gt)pt=!0;else if(Ne.numLightProbeGrids!==Yc(S.state.lightProbeGridArray))pt=!0;else if(Ne.outputColorSpace!==ye||Ne.toneMapping!==yt)gi=!0}else pt=!0,Ne.__version=V.version;let Wt=Ne.currentProgram;if(pt===!0||gi===!0){if(Wt=gi===!0?_f(V,k,q,ye,yt):Ms(V,k,q),R&&V.isNodeMaterial)R.onUpdateProgram(V,Wt,Ne)}let gr=!1,ei=!1,xi=!1,ut=Wt.getUniforms(),Ot=Ne.uniforms;if(de.useProgram(Wt.program))gr=!0,ei=!0,xi=!0;if(V.id!==ee)ee=V.id,ei=!0;if(gr||Y!==A){if(de.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();ut.setValue(N,"projectionMatrix",A.projectionMatrix),ut.setValue(N,"viewMatrix",A.matrixWorldInverse);let Dt=ut.map.cameraPosition;if(Dt!==void 0)Dt.setValue(N,re.setFromMatrixPosition(A.matrixWorld));if(ft.logarithmicDepthBuffer)ut.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)ut.setValue(N,"isOrthographic",A.isOrthographicCamera===!0);if(Y!==A)Y=A,ei=!0,xi=!0}if(Ne.needsLights){if(Yt.state.sunShadowMap.length>0)ut.setValue(N,"sunShadowMap",Yt.state.sunShadowMap,Qe);if(Yt.state.directionalShadowMap.length>0)ut.setValue(N,"directionalShadowMap",Yt.state.directionalShadowMap,Qe);if(Yt.state.spotShadowMap.length>0)ut.setValue(N,"spotShadowMap",Yt.state.spotShadowMap,Qe);if(Yt.state.pointShadowMap.length>0)ut.setValue(N,"pointShadowMap",Yt.state.pointShadowMap,Qe)}if(q.isSkinnedMesh){ut.setOptional(N,q,"bindMatrix"),ut.setOptional(N,q,"bindMatrixInverse");let Mt=q.skeleton;if(Mt){if(Mt.boneTexture===null)Mt.computeBoneTexture();ut.setValue(N,"boneTexture",Mt.boneTexture,Qe)}}if(q.isBatchedMesh){if(ut.setOptional(N,q,"batchingTexture"),ut.setValue(N,"batchingTexture",q._matricesTexture,Qe),ut.setOptional(N,q,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",q._indirectTexture,Qe),ut.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null)ut.setValue(N,"batchingColorTexture",q._colorsTexture,Qe)}let pn=Z.morphAttributes;if(pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)He.update(q,Z,Wt);if(ei||Ne.receiveShadow!==q.receiveShadow)Ne.receiveShadow=q.receiveShadow,ut.setValue(N,"receiveShadow",q.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null)Ot.envMapIntensity.value=k.environmentIntensity;if(Ot.dfgLUT!==void 0)Ot.dfgLUT.value=Sb();if(ei){if(ut.setValue(N,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights)vf(Ot,xi);if(_e&&V.fog===!0)se.refreshFogUniforms(Ot,_e);if(se.refreshMaterialUniforms(Ot,V,Ue,Ie,S.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Mt=b,Dt=0;for(let Tn of S.state.lightProbeGridArray){if(Tn.texture===null)continue;Mt.textures[Dt]=Tn.texture,Mt.min[Dt]=Tn.boundingBox.min,Mt.max[Dt]=Tn.boundingBox.max,Mt.resolution[Dt]=Tn.resolution,Mt.intensity[Dt]=Tn.intensity,Dt++}for(let Tn in Mt)Mt[Tn].length=Dt;Ot.probesSH.value=Mt.textures,Ot.probesMin.value=Mt.min,Ot.probesMax.value=Mt.max,Ot.probesResolution.value=Mt.resolution,Ot.probesIntensity.value=Mt.intensity}ar.upload(N,Zc(Ne),Ot,Qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)ar.upload(N,Zc(Ne),Ot,Qe),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)ut.setValue(N,"center",q.center);if(ut.setValue(N,"modelViewMatrix",q.modelViewMatrix),ut.setValue(N,"normalMatrix",q.normalMatrix),ut.setValue(N,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Dt=0,Tn=Mt.length;Dt<Tn;Dt++){let jc=Mt[Dt];Se.update(jc,Wt),Se.bind(jc,Wt)}}return Wt}function vf(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Mf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,k,Z){let V=Xe.get(A);if(V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;Xe.get(A.texture).__webglTexture=k,Xe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let Z=Xe.get(A);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Z=0){z=A,B=k,X=Z;let V=null,q=!1,_e=!1;if(A){let ye=Xe.get(A);if(ye.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(N.FRAMEBUFFER,ye.__webglFramebuffer),j.copy(A.viewport),me.copy(A.scissor),he=A.scissorTest,de.viewport(j),de.scissor(me),de.setScissorTest(he),ee=-1;return}else if(ye.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(ye.__hasExternalTextures)Qe.rebindTextures(A,Xe.get(A.texture).__webglTexture,Xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&Xe.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let Ae=A.texture;if(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)_e=!0;let Ge=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Ge[k]))V=Ge[k][Z];else V=Ge[k];q=!0}else if(A.samples>0&&Qe.useMultisampledRTT(A)===!1)V=Xe.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))V=Ge[Z];else V=Ge;j.copy(A.viewport),me.copy(A.scissor),he=A.scissorTest}else j.copy(We).multiplyScalar(Ue).round(),me.copy(Pe).multiplyScalar(Ue).round(),he=je;if(Z!==0)V=P;if(de.bindFramebuffer(N.FRAMEBUFFER,V))de.drawBuffers(A,V);if(de.viewport(j),de.scissor(me),de.setScissorTest(he),q){let ye=Xe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,Z)}else if(_e){let ye=k;for(let Ae=0;Ae<A.textures.length;Ae++){let Ge=Xe.get(A.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,Ge.__webglTexture,Z,ye)}}else if(A!==null&&Z!==0){let ye=Xe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,Z)}ee=-1};function Kc(A){let k=Xe.get(A);if(k.__readFormat!==A.format||k.__readType!==A.type)k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=ft.textureFormatReadable(A.format),k.__typeReadable=ft.textureTypeReadable(A.type);return k}if(this.readRenderTargetPixels=function(A,k,Z,V,q,_e,De,ye=0){if(!(A&&A.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0)Ae=Ae[De];if(Array.isArray(Ae))Ae=Ae[0];if(Ae){let Ge=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);try{let Ze=A.textures[ye],{format:ct,type:Oe}=Ze;if(A.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ye);let rt=Kc(Ze);if(rt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=A.width-V&&(Z>=0&&Z<=A.height-q))N.readPixels(k,Z,V,q,ae.convert(ct),ae.convert(Oe),_e)}finally{de.bindFramebuffer(N.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,k,Z,V,q,_e,De,ye=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0)Ae=Ae[De];if(Array.isArray(Ae))Ae=Ae[0];if(Ae)if(k>=0&&k<=A.width-V&&(Z>=0&&Z<=A.height-q)){let Ge=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let Ze=A.textures[ye],{format:ct,type:Oe}=Ze;if(A.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ye);let rt=Kc(Ze);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(k,Z,V,q,ae.convert(ct),ae.convert(Oe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(N.READ_FRAMEBUFFER,Ge);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Uu(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(yt),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(A.image.width*V),_e=Math.floor(A.image.height*V),De=k!==null?k.x:0,ye=k!==null?k.y:0;Qe.setTexture2D(A,0),de.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,De,ye,q,_e),de.unbindTexture()},this.copyTextureToTexture=function(A,k,Z=null,V=null,q=0,_e=0){let De,ye,Ae,Ge,Ze,ct,Oe,rt,Et,yt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Z!==null)De=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,Ze=Z.min.y,ct=Z.isBox3?Z.min.z:0;else{let ut=Math.pow(2,-q);if(De=Math.floor(A.width*ut),ye=Math.floor(A.height*ut),A.isDataArrayTexture)Ae=yt.depth;else if(A.isData3DTexture)Ae=Math.floor(yt.depth*ut);else Ae=1;Ge=0,Ze=0,ct=0}if(V!==null)Oe=V.x,rt=V.y,Et=V.z;else Oe=0,rt=0,Et=0;let xt=ae.convert(k.format),Gt=ae.convert(k.type),Ne;if(k.isData3DTexture)Qe.setTexture3D(k,0),Ne=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Qe.setTexture2DArray(k,0),Ne=N.TEXTURE_2D_ARRAY;else Qe.setTexture2D(k,0),Ne=N.TEXTURE_2D;de.activeTexture(N.TEXTURE0),de.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Yt=de.getParameter(N.UNPACK_ROW_LENGTH),pt=de.getParameter(N.UNPACK_IMAGE_HEIGHT),gi=de.getParameter(N.UNPACK_SKIP_PIXELS),Wt=de.getParameter(N.UNPACK_SKIP_ROWS),gr=de.getParameter(N.UNPACK_SKIP_IMAGES);de.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),de.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),de.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),de.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let ei=A.isDataArrayTexture||A.isData3DTexture,xi=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ut=Xe.get(A),Ot=Xe.get(k),pn=Xe.get(ut.__renderTarget),Mt=Xe.get(Ot.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Dt=0;Dt<Ae;Dt++){if(ei)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(A).__webglTexture,q,ct+Dt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(k).__webglTexture,_e,Et+Dt);N.blitFramebuffer(Ge,Ze,Ge+De,Ze+ye,Oe,rt,Oe+De,rt+ye,N.DEPTH_BUFFER_BIT,N.NEAREST)}de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Xe.has(A)){let ut=Xe.get(A),Ot=Xe.get(k);de.bindFramebuffer(N.READ_FRAMEBUFFER,F),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,D);for(let pn=0;pn<Ae;pn++){if(ei)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,q,ct+pn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,q);if(xi)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,_e,Et+pn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,_e);if(q!==0)N.blitFramebuffer(Ge,Ze,Ge+De,Ze+ye,Oe,rt,Oe+De,rt+ye,N.COLOR_BUFFER_BIT,N.NEAREST);else if(xi)N.copyTexSubImage3D(Ne,_e,Oe,rt,Et+pn,Ge,Ze,De,ye);else N.copyTexSubImage2D(Ne,_e,Oe,rt,Ge,Ze,De,ye)}de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(xi)if(A.isDataTexture||A.isData3DTexture)N.texSubImage3D(Ne,_e,Oe,rt,Et,De,ye,Ae,xt,Gt,yt.data);else if(k.isCompressedArrayTexture)N.compressedTexSubImage3D(Ne,_e,Oe,rt,Et,yt.width,yt.height,Ae,xt,yt.data);else N.texSubImage3D(Ne,_e,Oe,rt,Et,De,ye,Ae,xt,Gt,yt);else if(A.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,_e,Oe,rt,De,ye,xt,Gt,yt.data);else if(A.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Oe,rt,yt.width,yt.height,xt,yt.data);else N.texSubImage2D(N.TEXTURE_2D,_e,Oe,rt,De,ye,xt,Gt,yt);if(de.pixelStorei(N.UNPACK_ROW_LENGTH,Yt),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),de.pixelStorei(N.UNPACK_SKIP_PIXELS,gi),de.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),de.pixelStorei(N.UNPACK_SKIP_IMAGES,gr),_e===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)N.generateMipmap(Ne);de.unbindTexture()},this.initRenderTarget=function(A){if(Xe.get(A).__webglFramebuffer===void 0)Qe.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Qe.setTextureCube(A,0);else if(A.isData3DTexture)Qe.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Qe.setTexture2DArray(A,0);else Qe.setTexture2D(A,0);de.unbindTexture()},this.resetState=function(){B=0,X=0,z=null,de.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ll}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var Qn=new Le,or=new Le,gc=new dt,wb=new qt,Eb=new sn;class ke{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(e,t,n=0,i=0,s=0,r={}){let a={...this.base,...r},o=e.index?e.toNonIndexed():e,l=o.getAttribute("position"),c=o.getAttribute("normal"),h=new Ke;if(gc.compose(new O(n,i,s),wb.setFromEuler(Eb.set(...a.rot??[0,0,0])),new O(...a.s??[1,1,1])),h.getNormalMatrix(gc),Qn.set(t),a.top)or.set(a.top);let u=new O,d=this.pos.length/3,m=a.pivot??[0,0,0],g=0,_=1,x=1;if(a.top){g=1/0,_=-1/0;for(let f=0;f<l.count;f++){let v=l.getY(f);g=Math.min(g,v),_=Math.max(_,v)}}for(let f=0;f<l.count;f++){let v=a.top?(l.getY(f)-g)/(_-g||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(gc),a.jitter&&f%3===0)x=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*a.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Qn.r+(or.r-Qn.r)*v)*x,(Qn.g+(or.g-Qn.g)*v)*x,(Qn.b+(or.b-Qn.b)*v)*x),this.mat.push(a.team??0,a.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(m[0],m[1],m[2],a.part?a.part+.98:0)}return this}skin(e){let t=this.pos.length/3,n=e.pos.length/3;for(let i of e.idx)this.idx.push(t+i);for(let[i,s]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(e,t,n,i,s,r,a,o){return this.add(new ui(e,t,n),i,s,r,a,o)}brick(e,t,n,i,s,r,a,o,l=.05){let c=Math.min(l,e/3,t/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let m of[-1,1])for(let g=0;g<3;g++)h.push(new O(u*e/2-(g===0?0:u*c),d*t/2-(g===1?0:d*c),m*n/2-(g===2?0:m*c)));return this.add(Tb(h),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Kn(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Js(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new tr(e,e<.09?7:11,e<.09?5:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Ks(e,0),t,n,i,s,r)}rod(e,t,n,i,s,r={},a=6){let o=new O(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=o.length(),c=new sn().setFromQuaternion(new qt().setFromUnitVectors(new O(0,1,0),o.divideScalar(l)));return this.add(new Kn(i,n,l,a),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(e,t,n,i,s,r,a,o={}){let c=[...e],h=[...t];for(let u=0;u<5;u++){let d=Math.hypot(...h),m=c.map((_,x)=>_+h[x]/d*(i/5)),g=u/4;Qn.set(r).lerp(or.set(a),g),this.rod(c,m,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Qn.getHexString(),o,7),c=m,h=h.map((_,x)=>_/d+n[x]/5)}return this}roof(e,t,n,i,s,r,a,o={},l=!1){let c=new er(new Qs([new fe(-t/2,0),new fe(t/2,0),new fe(0,n)]),{depth:e,bevelEnabled:!1});if(c.translate(0,0,-e/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,a,{...o});let h=4,u=Math.atan2(n,t/2),d=Math.hypot(n,t/2),m=new Le;for(let g of[-1,1])for(let _=0;_<h;_++){let x=(_+.5)/h,f=g*(t/2)*(1-x),v=n*x+.03,b="#"+m.set(i).multiplyScalar(_%2?.8:.64).getHexString();this.box(l?d/h+.03:e+.06,.05,l?e+.06:d/h+.03,b,s+(l?f:0),r+v,a+(l?0:f),{...o,jitter:0,rot:l?[0,0,-g*(u-.07)]:[g*(u-.07),0,0]})}return this.box(l?.1:e+.1,.08,l?e+.1:.1,"#"+m.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,a,{...o,jitter:0})}flag(e,t,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",e,t+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",e+.21*s,t+i-.14*s,n,{team:1})}build(){let e=new Tt,t=(n,i,s)=>e.setAttribute(n,new bt(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return t("position",this.pos,3),t("color",this.col,3),t("aMat",this.mat,2),t("aPart",this.part,4),t("normal",this.nrm,3),e.setIndex(this.idx),e.computeBoundingSphere(),e}}function Tb(e){let t=[],n=e.length,i=e.reduce((c,h)=>c.add(h),new O).divideScalar(n),s=new Set,r=new O,a=new O,o=new O;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(o.crossVectors(r.subVectors(e[h],e[c]),a.subVectors(e[u],e[c])),o.lengthSq()<1e-12)continue;o.normalize();let d=o.dot(e[c]);if(o.dot(i)>d)o.negate();let m=o.dot(e[c]);if(e.some((b)=>o.dot(b)>m+1e-6))continue;let g=[o.x,o.y,o.z,m].map((b)=>Math.round(b*1e3)).join();if(s.has(g))continue;s.add(g);let _=e.filter((b)=>Math.abs(o.dot(b)-m)<1e-6),x=_.reduce((b,y)=>b.add(y),new O).divideScalar(_.length),f=_[0].clone().sub(x).normalize(),v=new O().crossVectors(o,f);_.sort((b,y)=>Math.atan2(b.clone().sub(x).dot(v),b.clone().sub(x).dot(f))-Math.atan2(y.clone().sub(x).dot(v),y.clone().sub(x).dot(f)));for(let b=1;b<_.length-1;b++)for(let y of[_[0],_[b],_[b+1]])t.push(y.x,y.y,y.z)}let l=new Tt;return l.setAttribute("position",new bt(t,3)),l.computeVertexNormals(),l}var Ud=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function Fd(e,t,n,i){let s=[e,t,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(e&&n)return[2,0];if(t&&i)return[2,1];return[3,e&&t?0:t&&n?1:n&&i?2:3]}function fi(e,t,n,i,s,r,a,o,l,c={}){let h=new Kn(t,n,i,s).toNonIndexed();return h.computeVertexNormals(),e.add(h,r,a,o,l,c)}var Na=(e)=>{let t=Math.sin(e*127.1+3.7)*43758.5;return t-Math.floor(t)},Ab=(e,t)=>Math.PI/2-(e+.5)/t*Math.PI*2,Qt=(e,t,n,i,s,r,a,o,l={},c=.02)=>c>.02?e.brick(s,r,a,o,Math.cos(t)*n,i,Math.sin(t)*n,{...l,rot:[0,-t,0]},c):e.box(s,r,a,o,Math.cos(t)*n,i,Math.sin(t)*n,{...l,rot:[0,-t,0]}),Rb=.76,Cb=(e)=>.8+e*.1;function Od(e,t){let n=new ke,i=Ud[t],s=(r,a,o,l,c)=>{let h=Na(c)>.5?e.wood:e.woodDark;fi(n,o,o*1.05,l,7,h,r,l/2,a,{rot:[0,c,0]}),n.cone(o,o*1.5,7,e.woodLight,r,l+o*.75,a,{rot:[0,c,0]})};if(i.forEach(([r,a],o)=>{for(let l of[.13,.38])s(r*l,a*l,.135,.86+Na(o*7+l*40)*.1,o*3+l*20);for(let l of[-1,1])for(let c of[.28,.66])n.box(r?.5:.06,.09,r?.06:.5,e.woodLight,r*.25+(r?0:l*.16),c,a*.25+(r?l*.16:0))}),t!==2&&t!==4)s(0,0,.2,1.02,2),n.cyl(.215,.215,.09,8,e.woodLight,0,.68,0);return n}function xc(e,t,n){let i=new ke,[s,r,a]=e.stone[t],o=Cb(t),l=Ud[n],c=Rb,h=n!==2&&n!==4,u=(d,m,g,_,x)=>{let f=_-g,v=(g+_)/2,b=d!==0,y=(S,w,p,M,T,C,R,P,F)=>{let D=b?d*T:R,B=b?R:m*T;return F?i.brick(b?S:p,w,b?p:S,M,D,C,B,P,F):i.box(b?S:p,w,b?p:S,M,D,C,B,P)};if(y(f,o,c-.1,s,v,o/2,0),y(f,.16,c,a,v,.08,0),y(f,.07,c,r,v,o+.005,0),y(f,.02,c-.36,t<2?e.woodLight:a,v,o+.05,0),t>3)y(f,.045,c-.07,e.gold,v,o-.07,0,{glow:.12});for(let S of[-1,1]){let w=Math.round(f/.5);for(let p=0;p<w;p++){let M=g+(p+.5)*(f/w);y(.27,.22,.17,r,M,o+.14,S*(c/2-.085),{},.03);let T=Na(x+p*5+S);y(.17,.11,.03,T>.5?r:a,M-.1+T*.2,.26+T*(o-.5),S*(c/2-.045),{},.012)}if(t>2)y(.18,o*.86,.08,a,v,o*.43,S*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([g,_],x)=>u(g,_,.3,.5,20+x));let d=.5,m=o+.14;if(fi(i,d*.94,d,m,8,s,0,m/2,0,{rot:[0,.3927,0]}),fi(i,d+.02,d+.05,.16,8,a,0,.08,0,{rot:[0,.3927,0]}),fi(i,d+.03,d*.96,.1,8,r,0,m+.02,0,{rot:[0,.3927,0]}),fi(i,d*.72,d*.72,.03,8,t<2?e.woodLight:a,0,m+.075,0,{rot:[0,.3927,0]}),t>1)fi(i,.16,.16,.03,8,"#ffffff",0,m+.095,0,{team:1,rot:[0,.3927,0]});for(let g=0;g<8;g++)Qt(i,g/8*6.283,d-.06,m+.17,.15,.22,.2,r,{},.03);if(t>3)fi(i,d*.97,d*.97,.045,8,e.gold,0,m-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function vn(e,t,n,i,s=.37){let[r,a,o]=t.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(f,v,b,y,S,w={})=>fi(e,f,v,b,8,y,0,S,0,{...h,...w}),d=(f)=>Ab(f,8)-Math.PI/8,m=n>=2,g=m?l:n===1?l*.52:0;if(g){let f=m?s*.9:s*.97;u(f,s,g,r,g/2),u(s+.05,s+.09,.13,o,.065);let v=m?9:4;for(let S=0;S<v;S++){let w=Na(S*3+n+i*7),p=(S*3+1)%8,M=.24+(S+.5)/v*(g-.4),T=(s+(f-s)*(M/g))*Math.cos(Math.PI/8);Qt(e,d(p)+(w-.5)*.2,T,M,.05,.1,.17,S%2?a:o,{},.015)}let b=s*Math.cos(Math.PI/8),y=d(7);if(Qt(e,y,b+.01,.2,.05,.32,.2,t.woodDark,{},.012),Qt(e,y,b+.015,.385,.08,.06,.28,a,{},.015),Qt(e,y,b+.09,.03,.14,.06,.26,a,{},.015),m)for(let S of l>.95?[0,2,4,6,7]:[0,2,4,6]){let w=l*(S===7?.64:S%4?.58:.46),p=(s+(f-s)*(w/l))*Math.cos(Math.PI/8);Qt(e,d(S),p,w,.03,.2,.08,"#25222a",{},.01),Qt(e,d(S),p+.012,w-.125,.05,.035,.15,a,{},.01),Qt(e,d(S),p+.012,w+.12,.045,.035,.13,a,{},.01)}if(m&&n>2)for(let S of[1,3,5,7]){let w=d(S)+Math.PI/8;e.rod([Math.cos(w)*(s+.13),0,Math.sin(w)*(s+.13)],[Math.cos(w)*s*.9,l*.7,Math.sin(w)*s*.9],.085,.055,o,{},4)}if(m&&n>1)u(f+.035,f+.035,.05,n>3?t.gold:a,l*.76,{glow:n>3?.12:0})}if(!m){let f=g;if(g)u(s+.02,s+.02,.05,a,g);for(let S of[-1,1])for(let w of[-1,1])e.rod([S*(g?.27:.36),f,w*(g?.27:.36)],[S*.27,l,w*.27],.06,.055,t.woodDark,{},6);if(!g)for(let S of[-1,1]){e.rod([-.32,.1,S*.33],[.27,l*.58,S*.29000000000000004],.032,.032,t.woodLight,{},5).rod([S*.33,.1,.32],[S*.29000000000000004,l*.58,-.27],.032,.032,t.woodLight,{},5);for(let w=0;w<4;w++)e.box(.2,.03,.04,t.woodLight,0,.14+w*(l/5),.33-w*.012)}let b=g||l*.55,y=l-b;for(let S=0;S<3;S++)e.box(.5,y/3-.012,.5,S%2?t.wood:t.woodLight,0,b+(S+.5)*(y/3),0);e.box(.14,.13,.52,"#2b2018",0,b+y*.55,0).box(.52,.13,.14,"#2b2018",0,b+y*.55,0)}let _=Math.max(.45,s+.08),x=l+.1;for(let f=0;f<8;f++)Qt(e,d(f),_-.1,l-.02,.16,.11,.1,m?o:t.woodDark,{},.025);if(u(_+.03,_-.02,.1,m?a:t.wood,l+.07),u(_-.02,_-.02,.02,"#ffffff",l+.125,{team:1}),u(_-.1,_-.1,.02,m&&n>2?o:t.woodLight,l+.14),m)for(let f=0;f<8;f++)Qt(e,d(f),_-.045,x+.13,.12,.21,.21,a,{},.03);if(n>3)for(let f=0;f<8;f++)Qt(e,d(f),_-.045,x+.255,.14,.045,.23,t.gold,{glow:.12},.012);if(!m)for(let f=0;f<8;f++)Qt(e,d(f),_-.02,x+.11,.05,.17,.33,f%2?t.woodLight:t.wood,{},.012);for(let f of[1,3,5,7]){let v=d(f),b=_+.035;if(f===7&&m&&l>.95)continue;Qt(e,v,b,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),Qt(e,v,b,l+.07,.04,.035,.25,n>2?t.gold:t.woodDark,{},.008)}return l+.15}var Bd=(e)=>e>=4;function lr(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function kt(e,t,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=(c)=>c*c*(3-2*c),o=a(e-s),l=a(t-r);return(i(s,r)*(1-o)+i(s+1,r)*o)*(1-l)+(i(s,r+1)*(1-o)+i(s+1,r+1)*o)*l}var kd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var Ua=(e)=>Uint8Array.from(e,(t)=>t.charCodeAt(0)-48);var Ib=2048,F1=Array.from({length:Ib},()=>[]);function zd(e,t,n,i,s=!1){for(let r of i){let a=new Float64Array(t*t).fill(1/0),o=new Int32Array(t*t).fill(-1),l=[n];a[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%t,m=Math.floor(u/t);for(let g=0;g<4;g++){let _=d+kd[g][0],x=m+kd[g][1];if(_<2||x<2||_>=t-2||x>=t-2)continue;let f=x*t+_,v=e[f];if(v===7||v===8||v===10)continue;let b=a[u]+(v===3?.5:v<4?1:9);if(b<a[f]-1e-9)a[f]=b,o[f]=u,l.push(f)}}let c=(h)=>h%t>1&&h%t<t-2&&h>t*2&&h<t*(t-2)&&(e[h]===4||e[h]===5||e[h]===6);for(let h=o[r];h>=0&&h!==n;h=o[h]){let u=e[h];if(u>=4){for(let d of[h+1,h+t])if(c(d))e[d]=0}if(u>=4||s&&u!==2)e[h]=s?3:0}}}function Hd(e,t,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((o)=>e[o]<4)),a=()=>{let o=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=o.get(u))h.push(u);return h}for(let h of[1,t,-1,-t]){let u=c+h;if(!o.has(u)&&e[u]<4&&!r.has(u))o.set(u,c),l.push(u)}}return null};for(let o=a(),l=0;o&&l<40;o=a(),l++)r.add(o.find((c)=>!s.has(c))??o[0]);for(let o of[...r])if(r.delete(o),a())r.add(o);i.gates=[...r]}var cr=3;var Oa=[60,40],bc=50;function Gd(e,t,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=e.w||s+n.size>=e.h)return!1;if(n.vein&&!e.veins.some(([a,o])=>a===i&&o===s))return!1;let r=e.sockets.some(([a,o])=>i<a+2&&i+n.size>a&&s<o+2&&s+n.size>o);if(n.socket?!e.sockets.some(([a,o])=>a===i&&o===s):r)return!1;for(let a=0;a<n.size*n.size;a++){let o=(s+Math.floor(a/n.size))*e.w+i+a%n.size,l=e.tiles[o];if(t(o)||(n.vein?l!==7:Bd(l)||l===1))return!1}return!0}function Wd(e,t,n,i){if(t.vein||t.socket){let s=(t.vein?e.veins:e.sockets).find(([r,a])=>n>=r-1&&n<=r+2&&i>=a-1&&i<=a+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(t.size-1)/2),Math.floor(i-(t.size-1)/2)]}var ms=(e,t,n=1)=>e.cost[t]?.map((i)=>Math.round(i*n))??null,kn=(e,t)=>t.every((n,i)=>(e[i]??0)>=n);var Vd=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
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
.b-build, .b-sheet { position: fixed; z-index: 3; left: 50%; bottom: 0; translate: -50% 0; width: min(100vw, 600px); max-height: 76vh; overflow: auto; overscroll-behavior: contain; padding: 12px 12px max(14px, env(safe-area-inset-bottom)); border-radius: 20px 20px 0 0; background: color-mix(in srgb, var(--card) 97%, transparent); box-shadow: 0 -6px 30px #0008; touch-action: pan-y; }
.b-build header, .b-sheet header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.b-build h2, .b-sheet h2 { font-size: 21px; color: var(--accent); }
.b-build header button, .b-sheet header button { min-width: 44px; min-height: 40px; padding: 0 12px; font-size: 20px; line-height: 1; }
.b-tabs { display: flex; gap: 6px; }
.b-build .b-tabs button { min-height: 44px; padding: 0 12px; white-space: nowrap; font: 400 15.5px/1 var(--title); background: var(--row); color: var(--soft); display: flex; align-items: center; gap: 7px; }
.b-build .b-tabs button[aria-pressed=true] { background: var(--accent); color: var(--on-accent); }
.b-tabs em, .b-acts em { font: 750 13px/20px system-ui, sans-serif; min-width: 20px; padding: 0 5px; border-radius: 10px; background: var(--ink); color: var(--back); text-align: center; }
.b-acts .main { position: relative; } .b-acts .main.up { font-size: 12.5px; } .b-acts em { position: absolute; right: 2px; top: 2px; min-width: 24px; line-height: 24px; border-radius: 12px; font-size: 14px; box-shadow: 0 0 0 2.5px var(--back); } .b-acts em[hidden] { display: none; }
.b-hint { display: flex; align-items: center; gap: 7px; margin: 0 2px 8px; font-size: 13px; line-height: 1.3; color: var(--soft); }
.b-hint i { flex: none; width: 16px; height: 12px; border-radius: 4px; box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); }
.b-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 7px; }
.b-grid > button { display: flex; align-items: center; gap: 5px; padding: 4px 6px 4px 3px; border-radius: 13px; background: var(--row); min-height: 66px; position: relative; text-align: left; opacity: 1; }
.b-grid > button > span { flex: 1; min-width: 0; display: grid; gap: 2px; }
.b-grid b { font-size: 14px; line-height: 1.1; } .b-grid small { font-size: 12px; line-height: 1.15; font-weight: 500; color: var(--soft); }
.b-grid canvas { flex: none; width: 48px; height: 48px; }
.b-grid .price { display: flex; flex-wrap: wrap; gap: 1px 8px; font-size: 13.5px; font-weight: 750; } .b-grid .price small { display: flex; gap: 4px; align-items: center; font-weight: 650; }
.b-grid .can { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); }
.b-grid .no { background: color-mix(in srgb, var(--row) 55%, transparent); } .b-grid .no b { color: var(--soft); }
.b-grid .no canvas { filter: grayscale(.85) brightness(.72); }
.b-grow { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
.b-grow li { display: flex; align-items: center; gap: 8px; min-height: 66px; padding: 4px 6px 4px 4px; border-radius: 13px; background: var(--row); }
.b-grow li.can { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); } .b-grow li.off { opacity: .75; }
.b-grow li > span:not(.do) { flex: 1; min-width: 0; display: grid; gap: 1px; }
.b-grow b { font-size: 15px; line-height: 1.15; } .b-grow small { font-size: 12.5px; line-height: 1.2; font-weight: 500; color: var(--soft); } .b-grow .gain { color: var(--ink); font-weight: 650; }
.b-grow .look { flex: none; display: flex; padding: 0; min-height: 0; background: none; } .b-grow .look canvas { width: 46px; height: 46px; } .b-grow .look canvas + canvas { margin-left: -9px; }
.b-grow .do { flex: none; display: grid; gap: 4px; } .b-grow .do button { min-height: 44px; padding: 0 10px; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 2px 6px; font-size: 13.5px; font-weight: 750; width: 138px; } .b-grow .do button span:first-child:not(.good) { width: 100%; }
.b-grow .do .yes { background: var(--btn); color: var(--ink); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 75%, transparent); } .b-grow .do .yes:disabled { box-shadow: none; opacity: 1; color: var(--soft); } .b-grow .do button:disabled:not(.yes) { opacity: .5; }
.b-grid kbd { position: absolute; right: 7px; top: 5px; font: 600 11px/1 system-ui; color: var(--soft); display: none; }
@media (pointer: fine) and (hover: hover) { .b-grid kbd { display: block; } }
.b-sheet p { font-size: 14.5px; line-height: 1.35; }
.steps { display: flex; gap: 6px; margin: 10px 0; }
.steps figure { position: relative; flex: 1 1 0; max-width: 96px; margin: 0; border-radius: 12px; background: var(--row); opacity: 0.72; }
.steps figure.on { opacity: 1; outline: 2.5px solid var(--accent); outline-offset: -1px; } .steps figure.done { opacity: 0.45; }
.steps canvas { display: block; width: 100%; height: auto; } .steps figcaption { position: absolute; left: 7px; top: 4px; font-size: 12.5px; font-weight: 750; }
.b-sheet .stats { display: flex; flex-wrap: wrap; gap: 5px; margin: 8px 0; }
.b-sheet .stats span { padding: 4px 9px; border-radius: 9px; background: var(--row); font-size: 13.5px; font-weight: 650; }
.b-sheet .stats i { font-style: normal; color: var(--accent); }
.b-sheet .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; }
.b-sheet .row button { flex: 1 1 auto; min-height: 50px; display: flex; align-items: center; justify-content: center; gap: 9px; flex-wrap: wrap; }
.b-sheet .row .yes { background: var(--accent); color: var(--on-accent); }
.b-sheet button:disabled { opacity: .5; cursor: default; }
.b-sheet .row .yes .miss { color: #a3200c; }
.b-fork { margin: 10px 0 8px; color: var(--soft); } .b-fork b { color: var(--ink); }
.b-ways { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.b-ways article { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 13px; background: var(--row); } .b-ways article > canvas { width: 92px; height: 92px; margin: -4px auto -6px; }
.b-ways article > div { min-width: 0; } .b-ways b { font: 400 clamp(13px, 3.9vw, 17px)/1.1 var(--title); } .b-ways p { font-size: 13px; margin: 3px 0 0; } .b-ways .stats { margin: 0; gap: 2px 8px; flex: 1; align-content: start; } .b-ways .stats span { padding: 0; background: none; font-size: 12.5px; color: var(--soft); }
.b-ways button { min-height: 48px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px 7px; font-size: 14px; } .b-ways .yes { background: var(--accent); color: var(--on-accent); }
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
  .b-grid > button { min-height: 58px; } .b-grid canvas { width: 46px; height: 46px; }
  .b-grow { grid-template-columns: repeat(2, minmax(0, 1fr)); } .b-grow .look canvas { width: 40px; height: 40px; } .b-grow .do button { width: 116px; }
}
body:has(.card.result) .b-toast { display: none; }
`;var _c="#e8b48a",Lb="#8a5a33",Db="#4b3020",Nb="#8d99a6";function qd(e){let t=new ke,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])t.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),t.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,_c,.07,.41,s*.29,i(s));t.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,Db,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),t.ball(.165,_c,.015,.87,0,{s:[1,1.05,1]}).ball(.035,_c,.18,.86,0);for(let s of[-1,1])t.ball(.024,"#1c1512",.155,.905,s*.062);if(e==="stroh")t.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else t.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return t.rod([.05,.4,.29],[.3,.56,.3],.018,.018,Lb,i(1)).brick(.1,.18,.1,Nb,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function $d(){return{chip:()=>new ke().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new ke().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new ke().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new ke().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new ke().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new ke().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new ke().add(new ke().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new ke().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function ka(e){let t=new ke;t.rock(.55,e,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,e,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,e,.35,.1,-.5,{jitter:.25}).rock(.3,e,-.45,.08,.5,{jitter:.25});for(let[i,s,r,a]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])t.add(new ke().rock(a,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return t}var Ub="#6b4c33";function yc(e,t,n,i,s=Ub,r=.78){let a=new ke().rod([0,0,0],[.04,e*.65,.02],.1,.06,s);for(let[o,l,c,h]of t){if(Math.hypot(o,c)>.2)a.rod([.03,e*.45,0],[o*.8,l*e-h*.3,c*.8],.045,.025,s);a.add(new ke().rock(h,n,0,0,0).build(),n,o,l*e,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,o*9,0]}).ball(h*.82,n,o,l*e+h*.16,c,{top:i,s:[1,r,1]})}return a}function en(e,t,n=5,i=.22){let s=new ke;for(let r=0;r<n;r++){let a=r/n*6.3,o=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,e,Math.cos(a)*o,i*.4,Math.sin(a)*o,{top:t,rot:[Math.sin(a)*.35,0,-Math.cos(a)*.35]})}return s}function hr(e,t,n){let i=new ke,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,a,o,l,c]of s)i.add(new ke().rock(l,e,0,0,0).build(),e,r,a,o,{top:t,s:c,jitter:.2,rot:[r*3,n+o*4,0]});return i}var Bi={uTime:{value:0}},Fb=`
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
}`;function zi(e){let t=e.depth?new nr({depthPacking:Sl}):new di({vertexColors:!0,transparent:!!e.clear,opacity:e.clear??1,depthWrite:!e.clear});return t.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Bi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Fb).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${e.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${e.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!e.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"burg"+JSON.stringify(e),t}var Ob=new Le("#ffffff");class vc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(e,t,n,i){this.geo=e;this.scene=t;if(this.mesh=new Ys(e,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),t.add(this.mesh)}grow(e){let t=(i,s)=>{let r=new Float32Array(e*s);if(i)r.set(i.array);let a=new ai(r,s);return a.setUsage(Il),a};this.cap=e,this.mats=t(this.mats,16),this.team=t(this.team,3),this.anim=t(this.anim,4);let n=new Tt;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(e,t,n,i,s,r=Ob,a=0,o=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,m=this.n*16,g=Math.cos(i),_=Math.sin(i),x=Math.cos(u),f=Math.sin(u);d[m]=g*x*s,d[m+1]=f*s,d[m+2]=-_*x*s,d[m+3]=0,d[m+4]=-g*f*h,d[m+5]=x*h,d[m+6]=_*f*h,d[m+7]=0,d[m+8]=_*s,d[m+9]=0,d[m+10]=g*s,d[m+11]=0,d[m+12]=e,d[m+13]=t,d[m+14]=n,d[m+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let e of[this.mats,this.team,this.anim])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}class gs{size;list=[];where=new Map;falling=[];group=new Pn;constructor(e=12){this.size=e}kind(e,t,n){return this.list.push({geo:e,mat:t,depth:n,chunks:new Map})-1}put(e,t,n,i,s,r,a,o=a){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[e].chunks,h=new dt().compose(new O(n,i,s),new qt().setFromAxisAngle(new O(0,1,0),r),new O(a,o,a)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:t,m:h})}finish(){for(let e of this.list)for(let t of e.chunks.values()){let n=new Tt;for(let s in e.geo.attributes)n.setAttribute(s,e.geo.attributes[s]);n.setIndex(e.geo.index),n.setAttribute("iTeam",new ai(new Float32Array(t.length*3).fill(1),3)),n.setAttribute("iAnim",new ai(new Float32Array(t.length*4),4));let i=new Ys(n,e.mat,t.length);if(t.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,e.depth)i.castShadow=!0,i.customDepthMaterial=e.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(e,t=!1){let n=this.where.get(e);if(!n)return;this.where.delete(e),this.falling.push({...n,t:t?1:0,dir:e*2.4})}tick(e){for(let t of this.falling){t.t+=e*1.1;let n=new O,i=new qt,s=new O;if(t.m.decompose(n,i,s),t.t>=1)s.setScalar(0);else{let r=t.t*t.t*1.5;if(i.premultiply(new qt().setFromAxisAngle(new O(Math.cos(t.dir),0,Math.sin(t.dir)),r)),t.t>.8)s.multiplyScalar((1-t.t)*5)}t.mesh.setMatrixAt(t.i,new dt().compose(n,i,s)),t.mesh.instanceMatrix.needsUpdate=!0}for(let t=this.falling.length-1;t>=0;t--)if(this.falling[t].t>=1)this.falling.splice(t,1)}}var kb=.42;class Mc{theme;big;canvas=document.createElement("canvas");gl;scene=new oa;cam=new Jt(36,1,1,260);sun=new Ta;air=new Sa;batches=new Map;world=new Pn;scenery=new gs;blocks=new gs;ground;chips=[];flights=[];mats={solid:zi({}),rise:zi({rise:!0}),sway:zi({sway:!0}),clear:zi({clear:.45}),depth:zi({depth:!0}),depthRise:zi({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(e,t){this.theme=e;this.big=t;this.gl=new mc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Bs,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Zr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Le(e.sky),this.scene.fog=new $s(e.sky,...e.haze),this.sun.color.set(e.sun),this.sun.intensity=e.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(t?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(e.air),this.air.groundColor.set(e.earth),this.air.intensity=e.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(e,t,n="solid"){if(!this.batches.has(e))this.batches.set(e,new vc(t().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(e){return this.batches.has(e)}at(e){return this.batches.get(e)}begin(){for(let e of this.batches.values())e.begin()}tile(e,t){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(e),a=Math.floor(t);return r<0||a<0||r>=n||a>=i?5:s[a*n+r]}height(e,t){let n=e-.5,i=t-.5,s=Math.floor(n),r=Math.floor(i),a=(h)=>h*h*(3-2*h),o=a(n-s),l=a(i-r),c=(h,u)=>this.tile(h,u)===2?kb:0;return(c(s,r)*(1-o)+c(s+1,r)*o)*(1-l)+(c(s,r+1)*(1-o)+c(s+1,r+1)*o)*l}build(e){this.ground=e,this.world.traverse((P)=>{if(P instanceof Ht)P.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:t,h:n,tiles:i,zone:s}=e,r=this.theme,a=11,o=2,l=t*o+1,c=n*o+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),m=[],g=(P)=>new Le(P),_=r.soil.map((P)=>P.map(g)),x=r.hill.map((P)=>P.map(g)),f=r.rock.map(g),v=g(r.mud),b=g(r.road),y=g(r.bed),S=new Le,w=new Le;for(let P=0;P<c;P++)for(let F=0;F<l;F++){let D=F/o,B=P/o,X=P*l+F,z=kt(D/2.2,B/2.2,a),ee=kt(D/6,B/6,a+1),Y=kt(D*1.7,B*1.7,a+2),j=!0,me=!0,he=0;S.setRGB(0,0,0);for(let[Ue,ve]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let et=Math.max(0,Math.min(t-1,Math.floor(D+Ue))),We=Math.max(0,Math.min(n-1,Math.floor(B+ve))),Pe=i[We*t+et],je=s[We*t+et]%_.length;if(Pe!==5)j=!1;if(Pe!==4)me=!1;if(w.copy(_[je][0]).lerp(_[je][1],Math.max(0,Math.min(1,z*.75+ee*.7-.25))),Pe===2)w.copy(x[je][0]).lerp(x[je][1],z);else if(Pe===3)w.lerp(b,.55+Y*.45);else if(Pe===1)w.lerp(v,.8+Y*.2);else if(Pe===4)w.copy(y);else if(Pe===5)w.lerp(f[je],.8);S.add(w),he++}S.multiplyScalar(1/he*(.9+Y*.2));let J=this.height(D,B)+(z-.5)*.07,ne=!j&&!me&&this.touches(D,B,4),Me=ne?(kt(D*1.1,B*1.1,a+3)-.5)*.8:0,Ie=ne?(kt(D*1.1+30,B*1.1,a+4)-.5)*.8:0;if(h[X*3]=D+Me,h[X*3+2]=B+Ie,h[X*3+1]=j?J+.45+ee*.5+Y*.3:me?-.5:ne?-.06:J,u.set([S.r,S.g,S.b],X*3),d[X*2]=D/5,d[X*2+1]=B/5,F<l-1&&P<c-1)m.push(X,X+l,X+1,X+1,X+l,X+l+1)}let p=new Tt;p.setAttribute("position",new zt(h,3)),p.setAttribute("color",new zt(u,3)),p.setAttribute("uv",new zt(d,2)),p.setIndex(m),p.computeVertexNormals();let M=new Ht(p,new di({vertexColors:!0,map:Bb(this.gl)}));if(M.receiveShadow=!0,this.world.add(M),r.paving&&e.deco)this.pave(h,m,l,o);let T=new Ht(new Ni(t*5,n*5).rotateX(-Math.PI/2),new di({color:f[0]}));T.position.set(t/2,-.3,n/2),this.world.add(T);let C=[],R=[];for(let P=0;P<n;P++)for(let F=0;F<t;F++){let D=!1;for(let X=-1;X<=1&&!D;X++)for(let z=-1;z<=1;z++)if(i[(P+X)*t+F+z]===4&&F+z>=0&&F+z<t)D=!0;if(!D)continue;let B=C.length/3;C.push(F,0,P,F,0,P+1,F+1,0,P,F+1,0,P+1),R.push(B,B+1,B+2,B+2,B+1,B+3)}if(R.length){let P=new Tt;P.setAttribute("position",new bt(C,3)),P.setIndex(R),P.computeVertexNormals();let F=new Ht(P,zb(r.water));F.position.y=-.15,F.receiveShadow=!0,this.world.add(F)}this.dress()}pave(e,t,n,i){let{w:s,h:r,tiles:a,zone:o}=this.ground,l=this.ground.deco,c=this.theme.paving,h=c.worn.map(([,m])=>new Le(m)),u=e.length/3,d=this.world.children[0].geometry.getAttribute("normal");for(let m of c.types){let g=new Float32Array(u*4),_=new Float32Array(u*2),x=(S,w)=>S>=0&&w>=0&&S<s&&w<r&&l[w*s+S]===m&&a[w*s+S]<8&&a[w*s+S]!==4,f=[];for(let S=0;S<u;S++){let w=S%n/i,p=Math.floor(S/n)/i,M=Math.min(s-1,Math.floor(w)),T=Math.min(r-1,Math.floor(p)),C=o[T*s+M]%c.worn.length,R=[[0,0],[-1,0],[0,-1],[-1,-1]].filter(([F,D])=>{let B=Math.floor(w+(F?-.01:.01)),X=Math.floor(p+(D?-.01:.01));return!x(B,X)&&a[X*s+B]!==8&&a[X*s+B]!==10}).length,P=kt(w/1.8,p/1.8,33)*.75+kt(w/.7,p/.7,34)*.25;_[S*2]=w/4,_[S*2+1]=-p/4,g.set([h[C].r,h[C].g,h[C].b,Math.max(0,Math.min(1,(c.worn[C][0]-P)*5+.5))*(R?.45:1)],S*4)}for(let S=0;S<t.length;S+=6){let w=t[S];if(x(Math.floor(w%n/i+.01),Math.floor(Math.floor(w/n)/i+.01)))for(let p=0;p<6;p++)f.push(t[S+p])}if(!f.length)continue;let v=new Tt;v.setAttribute("position",new zt(e,3)),v.setAttribute("normal",d),v.setAttribute("color",new zt(g,4)),v.setAttribute("uv",new zt(_,2)),v.setIndex(f);let b=this.floors.get(m);if(!b)b=new Zs(c.draw(m)),b.wrapS=b.wrapT=Gs,b.colorSpace=Vs,b.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.floors.set(m,b);let y=new Ht(v,new di({vertexColors:!0,map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));y.receiveShadow=!0,y.renderOrder=-1,this.world.add(y)}}floors=new Map;touches(e,t,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(e+i,t+s)===n)}dress(){let{w:e,h:t,tiles:n,zone:i}=this.ground,s=this.theme,r=lr(77),a=this.scenery=new gs,{solid:o,sway:l,depth:c}=this.mats,h=(b,y=o,S=c)=>b.map((w)=>a.kind(w().build(),y,S)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),m=h(s.wall),[g,_,x]=h([s.prop,s.rubble,s.vein]),f=s.decor.map((b)=>h(b,l,null));for(let b=0;b<t;b++)for(let y=0;y<e;y++){let S=b*e+y,w=n[S],p=i[S],M=y+.5,T=b+.5,C=()=>(r()-.5)*.35,R=this.height(M,T);if(w===6){let P=u[p%u.length];a.put(P[Math.floor(r()*P.length)],S,M+C(),R,T+C(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(w===5){let P=3;for(let D=1;D<3&&P===3;D++)for(let[B,X]of[[D,0],[-D,0],[0,D],[0,-D]])if(this.tile(M+B,T+X)!==5){P=D;break}if(P>2&&r()<.45)continue;let F=.85+r()*.3+P*.1;a.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,M+C()*.5,P>1?.3:-.05,T+C()*.5,r()*6.3,F,F*(.8+P*.28+kt(y/3,b/3,5)*.7))}else if(s.dress&&(w===8||w===10))continue;else if(w===8){let P=kt(y/2.3,b/2.3,9);a.put(m[Math.min(m.length-1,Math.floor(P*1.15*m.length))],-1,M,R,T,Math.floor(r()*4)*Math.PI/2,1,.8+kt(y/1.7,b/1.7,4)*.65)}else if(w===10)a.put(g,-1,M,R,T,r()*6.3,1,.6+r()*.7);else if(w===9)a.put(_,S,M,R,T,r()*6.3,.9+r()*.25);else if(w<4&&w!==3&&w!==1&&r()<s.decorChance[p%s.decorChance.length]*(this.ground.deco?.[S]?.3:1)){let P=f[p%f.length];if(P.length)a.put(P[Math.floor(r()*P.length)],-1,M+C()*2,R,T+C()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<t+7;b+=2)for(let y=-7;y<e+7;y+=2){if(y>-1&&b>-1&&y<e&&b<t)continue;let S=1.5+r()*.9;a.put(d[Math.floor(r()*d.length)],-1,y+r(),.1,b+r(),r()*6.3,S,S*(.9+r()*.7))}for(let[b,y]of this.ground.veins)a.put(x,y*e+b+1e6,b+1,this.height(b+1,y+1),y+1,r()*6.3,1);let v=this.blocks=new gs(18);s.dress?.({ground:this.ground,kind:(b,y)=>v.kind(b().build(),o,y?null:c),put:(b,y,S,w,p)=>v.put(b,-1,y,S,w,p,1),find:(b,y,S,w,p,M)=>v.put(b,y,S,w,p,M,1),height:(b,y)=>this.height(b,y)}),this.world.add(a.finish(),v.finish())}cover(e){this.blocks.drop(e,!0)}clear(e,t=!1){this.ground.tiles[e]=0,this.scenery.drop(e,t)}burst(e,t,n,i,s,r,a=.12,o=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=o*(.6+Math.random()*.6);this.chips.push({x:e,y:t,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:a*(.6+Math.random()*.7),color:new Le(r[c%r.length]),g:l})}}effects(e){let t=this.at("chip");for(let n of this.chips){if(n.left-=e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vy-=n.g*e,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)t.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=e*1e3;let s=Math.min(1,i.t/i.time),[r,a,o]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(a-i.y0)*s+l,u=i.z0+(o-i.z0)*s;if(s>=1){i.end?.(r,a,o),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,o-i.z0)||1,m=(a-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(o-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(m))}}render(e,t,n,i=0){if(Bi.uTime.value=(Bi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(e*this.ratio)||this.canvas.height!==Math.round(t*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1);let s=this.eye,r=t-i,a=Math.tan(this.cam.fov*Math.PI/360),o=e/r,l=(o<1?s.span/o:s.span)/(2*a)*(t/r)*(o<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Bi.uTime.value*61)*c,u=Math.cos(Bi.uTime.value*53)*c;this.cam.aspect=e/t,this.cam.setViewOffset(e,t,0,i/2,e,t),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let m=Math.min(60,s.span*(o<1?.75/o:.75*o)+5),g=m*2/this.sun.shadow.mapSize.x,_=Math.round(s.x/g)*g,x=Math.round(s.y/g)*g,f=this.sun.shadow.camera;if(this.sun.position.set(_-22,40,x+13),this.sun.target.position.set(_,0,x),f.right!==m)f.left=f.bottom=-m,f.right=f.top=m,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.blocks.tick(n),this.effects(n);for(let v of this.batches.values())v.end();this.gl.render(this.scene,this.cam)}adapt(e){if(this.frames++,this.spent+=e,this.spent<2)return;let t=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=t<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new O;screen(e,t,n,i,s){return this.v.set(e,n,t).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(e,t,n,i){let s=0,r=0,a=0;for(let o=0;o<3;o++){this.v.set(e/n*2-1,-(t/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(a-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,a=this.height(s,r)}return[s,r]}portrait(e,t,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),a=this.at(e);r.width=r.height=t,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();a.begin(),a.add(0,0,0,-.5,1,new Le(i),1,.6),a.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let o=a.mesh.geometry.boundingSphere??(a.mesh.geometry.computeBoundingSphere(),a.mesh.geometry.boundingSphere),l=new Jt(24,1,.1,60),c=o.radius*2.35/n+.4;return l.position.set(o.center.x+c*1.1,o.center.y+c*1.15,o.center.z+c*1.9),l.lookAt(o.center),this.gl.setPixelRatio(1),this.gl.setSize(t,t,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,a.begin(),a.end(),r}}function Bb(e){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=lr(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(o,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(o+u>-c&&o+u<512+c&&l+d>-c&&l+d<512+c)h(o+u,l+d)};for(let o=0;o<120;o++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let m=i.createRadialGradient(u,d,0,u,d,l);m.addColorStop(0,`rgba(${c},${c},${c},${h})`),m.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=m,i.fillRect(u-l,d-l,l*2,l*2)})}for(let o=0;o<5200;o++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let a=new Zs(n);return a.wrapS=a.wrapT=Gs,a.colorSpace=Vs,a.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),a}function zb(e){let t=new ya({color:e,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return t.onBeforeCompile=(n)=>{n.uniforms.uTime=Bi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},t}var wc=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],Hb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',Gb='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',xs=(e,t)=>e.map((n,i)=>n?`<span class="good${t&&t[i]<n?" miss":""}">${wc[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',Wb='<svg viewBox="0 0 24 24" width="13" fill="currentColor" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',ur=(e)=>e.toLocaleString("de",{maximumFractionDigits:1});class Ec{v;inset=0;ups=[];tab="new";held=!1;groups=[];root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(e){return this.root.querySelector(e)}constructor(e){this.v=e;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${Gb}<span>Sprint</span></button><button class="main" data-b="menu">${Hb}<span>Bauen</span><em hidden></em></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let t of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(t).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(t)=>{let n=t.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(t.preventDefault(),n.dataset.b==="run")e.send({c:"run"}),mn(12);else if(n.dataset.c)e.send({c:n.dataset.c}),mn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("pointerdown",()=>{this.held=!0},!0);for(let t of["pointerup","pointercancel"])window.addEventListener(t,()=>setTimeout(()=>{this.held=!1},80));this.root.addEventListener("click",(t)=>{this.held=!1;let n=t.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Nt("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="tab")this.tab=i.t==="up"?"up":"new",this.el(".b-build").scrollTop=0,this.show("build");else if(i.b==="look")e.picked=s,this.show("pick");else if(i.b==="grow")e.send({c:"up",id:s,...i.all?{all:1}:{}});else if(i.b==="path")e.send({c:"path",id:e.picked,k:s,...i.all?{all:1}:{}});else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")e.send({c:"up",id:e.picked});else if(i.b==="all")e.send({c:"up",id:e.picked,all:1});else if(i.b==="sell")e.send({c:"sell",id:e.picked}),this.cancel();else if(i.b==="tech")e.send({c:"tech",n:s});else if(i.b==="trade")e.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")e.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${e.name(Number(i.a))}`)})}set(e,t){let n=this.el(e);if(this.html.get(n)===t)return!1;return this.html.set(n,t),n.innerHTML=t,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let e of this.root.children)e.hidden=!e.classList.contains("b-toast");this.open=""}toast(e,t=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${Je(e)}</p>${t?`<small>${Je(t)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.tab="new",this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(e){let t=this.list()[e];if(t===void 0||!this.open_(t))return;this.v.choose(t),this.show("")}placed(){let e=this.v.game.defs.builds[this.v.placing];if(!e.shot||e.most)this.cancel()}show(e){if(this.open=e,e!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((e,t)=>e.hidden||e.from?[]:[t])}get gone_(){return this.s?.h[this.v.you]?.[5]===2}mine(e){let{builds:t}=this.v.game.defs;return Object.values(this.s.b).filter((n)=>(t[n[0]].id===e||t[n[0]].from===e)&&n[5]===this.v.you&&n[7]).length}open_(e){let t=this.v.game.defs.builds[e];return(!t.need||this.mine(t.need)>0)&&(!t.most||Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you).length<t.most)&&!this.gone_}update(e){this.s=e,this.group(e);let t=this.v,{you:n,game:i}=t,s=i.defs,r=n>=0&&!e.over,a=i.info(e,t),o=e.r[n],l=r?i.grab?.(e,t)??null:null;if(this.el(".b-top").hidden=e.over,e.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(o?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${o.map((g,_)=>`<span class="good">${wc[_]}${g}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${Je(a.title)}</b><small>${Je(a.text)}</small></span></div>`+(o?`<div class="chip" aria-label="Herzen">${Vb(e.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||t.placing>=0||!!this.open,this.el(".b-acts .run").hidden=this.gone_,this.el(".b-acts .main").classList.toggle("up",this.gone_),this.el(".b-acts .main span").textContent=this.gone_?"Ausbauen":"Bauen";let c=n>=0?e.h[n][8]:0;this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0);let h=this.el(".b-acts .main em");if(h.hidden=!this.ups.length,h.textContent=String(this.ups.length),this.el(".b-grab").hidden=!l,l){let g=this.el(".b-grab button");if(g.dataset.c=l.c,this.set(".b-grab button",`${Je(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||t.placing>=0)t.placing=-1,this.open=""}let u=r&&!l?i.tip(e,t):"";if(u!==this.tipText)this.tipText=u,this.tipUntil=performance.now()+14e3,this.set(".b-tip",u?`<p>${Je(u)}</p>`:"");this.el(".b-tip").hidden=!u||performance.now()>this.tipUntil||!!this.open||t.placing>=0;let d=this.el(".b-list");if(d.hidden=n>=0,n<0)this.set(".b-list",e.h.map((g,_)=>`<div class="${g[5]?"out":""}"><span class="dot" style="background:${on[t.lobby.seats[_]?.color??7]}"></span><span>${Je(t.name(_))}</span><small>${e.k[_][0]} erlegt</small></div>`).join(""));let m=this.el(".b-mode");if(m.hidden=!(r&&t.placing>=0&&!this.open),!m.hidden){let g=s.builds[t.placing],_=g.size===1&&!g.shot&&!g.lure;this.set(".b-mode",`<div><b>${Je(g.name)}</b>${xs(ms(g,0,this.factor(t.placing,0)),o)} ${_?"Felder antippen oder Linie ziehen":g.vein?"Goldader antippen":g.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(e,t,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,e,t,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}group(e){let t=this.v,n=e.h[t.you],i=e.r[t.you],s=new Map;if(this.groups=[],this.ups=[],!n||t.you<0)return;let r=(a)=>Math.hypot(e.b[a][1]-n[0],e.b[a][2]-n[1]);for(let a in e.b){let o=Number(a),l=e.b[o],c=t.game.defs.builds[l[0]];if(l[5]!==t.you||!l[7])continue;let h=s.get(l[0])??{k:l[0],n:0,id:0,lv:0,same:0,busy:0,any:o,cost:null,path:0};if(s.set(l[0],h),h.n++,l[3]>e.b[h.any][3])h.any=o;if(l[6]<100){h.busy++;continue}if(!c.cost[l[3]+1]){if(c.into&&(!h.path||r(o)<r(h.path)))h.path=o;continue}if(!h.id||l[3]<h.lv)h.id=o,h.lv=l[3],h.same=1;else if(l[3]===h.lv){if(h.same++,r(o)<r(h.id))h.id=o}}for(let a of s.values()){if(a.id){let o=e.b[a.id];if(a.path=0,a.cost=ms(t.game.defs.builds[a.k],a.lv+1,this.factor(a.k,a.lv+1,o[1],o[2])),a.cost&&kn(i,a.cost))this.ups.push(a.id)}else if(a.path&&this.ways(a.k,a.path).some(([,o])=>kn(i,o)))this.ups.push(a.path);this.groups.push(a)}this.groups.sort((a,o)=>a.k-o.k)}ways(e,t){let{builds:n}=this.v.game.defs,i=this.s.b[t];return(n[e].into??[]).map((s)=>{let r=n.findIndex((a)=>a.id===s);return[r,ms(n[r],0,this.factor(r,0,i[1],i[2]))]})}build(e){let t=this.el(".b-build");if(t.hidden=!e||this.open!=="build",t.hidden||this.held)return;let n=this.v,i=n.game.defs,s=this.s.r[n.you],r=this.gone_?"up":this.tab,a=(h,u,d)=>`<button data-b="tab" data-t="${h}" aria-pressed="${r===h}">${u}${d?`<em>${d}</em>`:""}</button>`,o=t.scrollTop,l=`<header><div class="b-tabs">${this.gone_?"":a("new","Neu bauen",0)}${a("up","Ausbauen",this.ups.length)}</div><button data-b="close" aria-label="Schließen">×</button></header>`,c="";if(r==="new"){let h=0,u=this.list().map((d,m)=>{let g=i.builds[d],_=ms(g,0,this.factor(d,0)),x=this.open_(d),f=kn(s,_),v=g.need&&!this.mine(g.need)?i.builds.find((y)=>y.id===g.need):null;if(x&&f)h++;let b=v?`<small>${Wb}erst ${Je(v.name)} bauen</small>`:x?xs(_,s):`<small>${(g.most??1)>1?`alle ${g.most} gebaut`:"hast du schon"}</small>`;return`<button data-b="pick" data-n="${m}" data-i="${d}-0" class="${x&&f?"can":"no"}"${x?"":" disabled"} title="${Je(g.text)}"><kbd>${m<10?(m+1)%10:""}</kbd><span><b>${Je(g.name)}</b>${g.short?`<small>${Je(g.short)}</small>`:""}<span class="price">${b}</span></span></button>`}).join("");c=`${l}<p class="b-hint">${h?"<i></i>Umrandet: kannst du jetzt bauen":"Dafür reicht es gerade nicht. Was fehlt, ist rot."}</p><div class="b-grid">${u}</div>`}else{let h=this.groups.map((u)=>{let d=i.builds[u.k],m=`${Je(d.name)}${u.n>1?` <small>×${u.n}</small>`:""}`;if(u.path){let y=this.s.b[u.path],S=this.ways(u.k,u.path);return`<li class="${S.some(([,p])=>kn(s,p))?"can":""}"><button class="look" data-b="look" data-n="${u.path}" data-i="${u.k}-${y[3]}" aria-label="${Je(d.name)} ansehen"></button><span><b>${m}</b><small>Wird zu ${S.map(([p])=>Je(i.builds[p].name)).join(" oder ")}</small></span><span class="do"><button class="yes" data-b="look" data-n="${u.path}">Weg wählen</button></span></li>`}if(!u.id||!u.cost){let y=this.s.b[u.any];return`<li class="off"><button class="look" data-b="look" data-n="${u.any}" data-i="${u.k}-${y[3]}" aria-label="${Je(d.name)} ansehen"></button><span><b>${m}</b><small>${u.busy?"wird gerade ausgebaut":d.hp.length>1?`Stufe ${y[3]+1}, höchste Stufe`:"hat nur eine Stufe"}</small></span></li>`}let g=kn(s,u.cost),_=this.stats(u.k,u.lv).filter((y)=>y[2]!==void 0&&y[2]!==y[1]),[x,f,v,b]=_.find((y)=>y[0]!=="Haltbarkeit"&&y[0]!=="Reichweite")??_[0]??["",0,0,""];return`<li class="${g?"can":""}"><button class="look" data-b="look" data-n="${u.id}" data-i="${u.k}-${u.lv},${u.k}-${u.lv+1}" aria-label="${Je(d.name)} ansehen"></button><span><b>${m}</b><small>Stufe ${u.lv+1} → ${u.lv+2}${u.same<u.n?` (${u.same} davon)`:""}</small><small class="gain">${x} ${ur(f)} → ${ur(v)}${b}</small></span><span class="do"><button class="yes" data-b="grow" data-n="${u.id}"${g?"":" disabled"} aria-label="${Je(d.name)} ausbauen"><span>Ausbauen</span>${xs(u.cost,s)}</button>${u.same>1?`<button data-b="grow" data-all="1" data-n="${u.id}"${g?"":" disabled"}>Alle ${u.same} ausbauen</button>`:""}</span></li>`}).join("");c=`${l}<p class="b-hint">${h?"Mit dem Preis baust du eins aus, und zwar das nächste bei dir. Auch Antippen in der Burg geht.":"Hier steht alles, was du gebaut hast. Bau zuerst etwas."}</p><ul class="b-grow">${h}</ul>`}if(this.set(".b-build",c)){for(let h of t.querySelectorAll("[data-i]"))h.prepend(...h.dataset.i.split(",").map((u)=>{let[d,m]=u.split("-").map(Number);return Sc(n.icon(d,m))}));t.scrollTop=o}}stats(e,t){let n=this.v.game.defs.builds[e],i=!!n.cost[t+1],s=(r,a,o="")=>[r,a(t),i?a(t+1):void 0,o];return[s("Haltbarkeit",(r)=>n.hp[r]),s("Schaden",(r)=>n.shot?.[r].dmg),s("Reichweite",(r)=>n.shot?.[r].range),s(this.v.game.burn??"Gift je Sekunde",(r)=>{let a=n.shot?.[r].burn?.[0];return a&&Math.round(a)}),s("Schüsse je Sekunde",(r)=>n.shot&&Math.round(10/n.shot[r].every)/10),s("Ziele zugleich",(r)=>n.shot?.[r].multi),s("Springt weiter auf",(r)=>n.shot?.[r].chain),s("Umkreis",(r)=>n.shot?.[r].splash&&Math.round(n.shot[r].splash*10)/10),s("Betäubt",(r)=>n.shot?.[r].stun&&Math.round(n.shot[r].stun*10)/10," s"),s("Bremst um",(r)=>{let a=n.shot?.[r].slow?.[0];return a===void 0?void 0:Math.round((1-a)*100)}," %"),...this.v.game.defs.goods.map((r,a)=>s(`${r} je Sekunde`,(o)=>n.make?.[o][a]||void 0)),s(`${this.v.game.defs.goods[n.take?.good??1]} je Sekunde`,(r)=>n.take?.rate[r]),s("Flickt je Sekunde",(r)=>n.mend?n.mend.share[r]*100:void 0," %"),s("Türme: Schaden +",(r)=>n.aura?.dmg&&Math.round(n.aura.dmg[r]*100)," %"),s("Türme: Tempo +",(r)=>n.aura?.rate&&Math.round(n.aura.rate[r]*100)," %"),s("Türme: Reichweite +",(r)=>n.aura?.range&&Math.round(n.aura.range[r]*100)," %"),s("Stacheln",(r)=>n.thorns?.[r]),s("Türme schneller um",(r)=>n.drill?Math.round((n.drill[r]-1)*100):void 0," %")]}sheet(e){let t=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(t.hidden=!e||this.open!=="goods"&&!(this.open==="pick"&&n.picked),t.hidden||this.held)return;let r=i.r[n.you],a=n.game.lab(i,n),o=(p)=>`<header><h2>${p}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=t.scrollTop,c=()=>`<ul>${s.goods.flatMap((p,M)=>s.goods.map((T,C)=>M===C?"":`<li><span>${Oa[0]} ${p} gegen ${Oa[1]} ${T}</span><button data-b="trade" data-a="${M}" data-n="${C}"${a&&r[M]>=Oa[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let p=n.lobby.seats.map((M,T)=>T===n.you?"":`<li><span><b>${Je(M.name)}</b>${i.r[T].map((C,R)=>`${C} ${s.goods[R]}`).join(", ")}</span>${s.goods.map((C,R)=>`<button data-b="gift" data-a="${T}" data-n="${R}" aria-label="${bc} ${s.goods[R]} schenken"${r[R]>0?"":" disabled"}>${wc[R].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${o("Vorräte")}<p>${bc} verschenken: auf den Rohstoff tippen.</p><ul>${p}</ul><p style="margin-top:12px">${a?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${a?c():""}`))t.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],m=h[5]===n.you,g=u.cost[d+1]?ms(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,_=m?Object.values(i.b).filter((p)=>p[0]===h[0]&&p[5]===n.you&&p[3]<=d).length:0,x=this.stats(h[0],d).map(([p,M,T,C])=>M===void 0?"":`<span>${p} ${ur(M)}${C}${T!==void 0&&T!==M?` <i>→ ${ur(T)}${C}</i>`:""}</span>`).join(""),f=m&&a&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${Je(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((p,M)=>{let T=i.tech[n.you][M],C=p.cost[T];return`<li><span><b>${Je(p.name)} ${T}/${p.cost.length}</b>${Je(p.text)}</span>${C?`<button data-b="tech" data-n="${M}"${kn(r,C)?"":" disabled"}>${xs(C,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",v=n.game.note?.(i,n,n.picked)??"",b=m&&!g,y=(p)=>this.stats(p,0).filter((M)=>M[1]!==void 0).map(([M,T,,C])=>`<span>${M} ${ur(T)}${C}</span>`).join(""),S=!u.into||!m?"":b?`<p class="b-fork">${h[6]<100?`Im Bau, ${h[6]} %`:"Wähl einen Weg. Danach gibt es kein Zurück, aber fünf weitere Stufen."}</p><div class="b-ways">${this.ways(h[0],n.picked).map(([p,M])=>{let T=s.builds[p],C=kn(r,M)&&h[6]>=100,R=Object.values(i.b).filter((P)=>P[0]===h[0]&&P[5]===n.you&&!u.cost[P[3]+1]&&P[6]>=100).length;return`<article data-w="${p}-0"><div><b>${Je(T.name)}</b><p>${Je(T.text)}</p></div><div class="stats">${y(p)}</div><button class="yes" data-b="path" data-n="${p}"${C?"":" disabled"}>Wählen ${xs(M,r)}</button>${R>1?`<button data-b="path" data-all="1" data-n="${p}"${C?"":" disabled"}>Für alle ${R}</button>`:""}</article>`}).join("")}</div>`:`<p class="b-fork">Nach Stufe ${u.hp.length} wählst du: <b>${u.into.map((p)=>Je(s.builds.find((M)=>M.id===p).name)).join("</b> oder <b>")}</b>.</p>`,w=`${o(`${Je(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${Je(u.text)}${v&&v!=="lab"?` ${Je(v)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${m?"":` Gehört ${Je(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((p,M)=>`<figure data-l="${M}"${M===d?' class="on"':M<d?' class="done"':""}><figcaption>${M+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${x}</div>${S}${m?`<div class="row">${g?`<button class="yes" data-b="up"${h[6]<100||!kn(r,g)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${xs(g,r)}`}</button>${_>1?`<button data-b="all"${kn(r,g)?"":" disabled"}>Alle ${_} ausbauen</button>`:""}`:u.hp.length>1&&!u.into?`<button disabled>${h[6]<100?`Im Bau, ${h[6]} %`:"Höchste Stufe"}</button>`:""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${f}`;if(this.set(".b-sheet",w)){for(let p of t.querySelectorAll(".steps [data-l]"))p.prepend(Sc(n.icon(h[0],Number(p.dataset.l))));for(let p of t.querySelectorAll(".b-ways [data-w]"))p.prepend(Sc(n.icon(Number(p.dataset.w.split("-")[0]),4)));t.scrollTop=l}}}var Sc=(e)=>{let t=document.createElement("canvas");return t.width=e.width,t.height=e.height,t.getContext("2d").drawImage(e,0,0),t},Vb=(e)=>Array.from({length:cr},(t,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${e>=n+.95?"#ff5470":e>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var Tc=new Le("#ffffff");class Rc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];waves=[];me=null;constructor(e){this.game=e;let t=document.createElement("style");t.textContent=Vd,document.head.append(t),window.burg=this}get you(){return this.lobby.you}send(e){window.kit.send({t:"in",...e})}name(e){return this.lobby.seats[e]?.name??"?"}start(e,t){this.lobby=t,this.seen=0,this.land={...e,tiles:Ua(e.tiles),zone:Ua(e.zone),deco:e.deco?Ua(e.deco):void 0},this.taken=new Int32Array(e.w*e.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=this.waves.length=0,this.placing=-1,this.picked=0,this.me=null;let n=t.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new Mc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[a,o]of Object.entries({...$d(),...this.game.more}))i.model(a,o);i.model("hero",()=>qd(this.game.hat)),r.forEach((a,o)=>i.model("m"+o,this.game.mobs[a.id])),s.forEach((a,o)=>{if(!a.from)i.model("g"+o,()=>this.game.build(a.id,0),"clear")}),this.panel??=new Ec(this),this.icons.clear(),s.forEach((a,o)=>{if(!a.from)this.icon(o,0)})}if(this.stage.build(this.land),this.drawMini(),this.colors=t.seats.map((i)=>new Le(on[i.color])),this.stage.eye.x=e.w/2,this.stage.eye.y=e.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}icon(e,t){let n=`b${e}-${t}`,i=this.icons.get(n);if(!i)this.stage.model(n,()=>this.game.build(this.game.defs.builds[e].id,t),"rise"),this.icons.set(n,i=this.stage.portrait(n,128,1.3,"#ffb52e"));return i}icons=new Map;snap(e,t){if(this.lobby=t,this.s=e,t.seats.length!==this.colors.length||this.seen===0)this.colors=t.seats.map((n)=>new Le(on[n.color]));for(let n in e.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in e.b){let i=e.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++){let a=(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size;this.taken[a]=Number(n),this.stage.cover(a)}}if(this.picked&&!e.b[this.picked])this.picked=0;for(let n of e.ev)this.happen(n,e);this.panel.update(e)}near(e,t){let n=Math.hypot(e-this.stage.eye.x,t-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(e,t,...n){let i=this.near(e,t);if(i>.06)Nt(n[0],n[1],n[2],n[3],n[4]*i)}float(e,t,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:e,y:t,z:s,text:n,color:i,t:0})}happen(e,t){let[n,i,s,r,a,o]=e,l=this.stage,c=this.game.defs;if(n==="shot"){let h=t.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,m=h[2]+u.size/2,g=this.tower(String(i)),_=this.game.fly[u.id],x=l.height(d,m)+(u.size>1?1.3:1.25+h[3]*.1);if(g.aim=Math.atan2(r-m,s-d),g.kick=1,!_){this.bolts.push({a:[d,x+.15,m],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,m,"sawtooth",1900,240,.16,.06);return}let[f,v,b]=_,y=(u.shot?.[h[3]].splash??0)>0,S=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:x,z0:m,arc:v*Math.min(1,Math.hypot(s-d,r-m)/5),t:0,time:Math.max(60,a),size:b,to:()=>{let w=this.bodies.get("m"+o);if(w)S[0]=w.x,S[2]=w.y,S[1]=l.height(w.x,w.y)+.45;return S},end:(w,p,M)=>{let T=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:f==="fire"?["#ff8a2a","#ffd24a","#5a3a2a"]:f==="bees"?["#ffd24a","#2b2118"]:y?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(w,p,M,y?12:3,y?3.2:1.6,T,y?.14:.07,.5),y)this.play(w,M,"noise",700,90,.28,.16)}}),u.size>1||v>1)this.play(d,m,"noise",420,120,.16,.1);else this.play(d,m,"triangle",520,210,.07,.05)}else if(n==="pulse"){let h=t.b[i];if(!h)return;let u=h[1]+.5,d=h[2]+.5;this.tower(String(i)).kick=1,this.waves.push({x:u,y:d,r:s,t:0}),l.burst(u,.15,d,10,3,["#e0cfa8","#c9ad7a"],.1,.45,1),this.play(u,d,"triangle",130,92,.7,.16),this.play(u,d,"sine",262,250,.5,.06)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,a)+.5,a],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),a===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),a===this.you)mn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Nt("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${a} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Nt("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Nt("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(e,t,this)}tower(e){let t=this.towers.get(e);if(!t)this.towers.set(e,t={aim:.6,kick:0,hit:0,hp:100});return t}draw(e,t,n,i,s,r){if(!this.stage)return;let a=this.stage,o=innerWidth,l=innerHeight,c=l>o&&this.you>=0,h=c?l-t.h:0,u=this.game.defs;this.size={w:o,h:l,lift:h*.62},a.begin(),i.h.forEach((g,_)=>{let x=n.h[_]??g,f=Math.hypot(g[0]-x[0],g[1]-x[1])>3,v=f?g[0]:bi(x[0],g[0],s),b=f?g[1]:bi(x[1],g[1],s),y=this.body("h"+_,v,b,g[4],r,7.5),S=g[3];if(_===this.you)this.me=g[5]===2?this.castle(i)??{x:v,y:b}:{x:v,y:b};let w=this.standing(v,b),p=S>1?1-Hi()*(S===4?2.4:1.8)%1:0;if(S>1&&p<.12&&y.act<=0){y.act=.3;let T=v+Math.cos(g[2])*.7,C=b+Math.sin(g[2])*.7;a.burst(T,w+.5,C,2,1.3,S===2?["#c99a5c","#7da044"]:S===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(v,b,S===2?"noise":"triangle",S===2?800:900,S===2?200:500,.06,.07)}if(y.act-=r,!(g[6]&&!g[5]&&Math.sin(Hi()*22)>.2))a.at("hero").add(v,w,b,-Ja(x[2],g[2],s),1,this.colors[_]??Tc,y.phase,y.walk,p,y.hit,1,g[5]&&this.game.lies?1.35:0);if(g[7]&&Math.random()<r*30)a.burst(v,.1,b,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let g in i.m){let _=i.m[g],x=n.m[g]??_,f=bi(x[1],_[1],s),v=bi(x[2],_[2],s),b=u.mobs[_[0]],y=this.body("m"+g,f,v,_[4],r,4.6/Math.sqrt(b.size+.2));if(d.add("m"+g),_[5]&16&&y.act<=0)y.act=1;if(y.act>0)y.act=Math.max(0,y.act-r*2.6);let S=_[5]&1?this.game.muddy?3:1.2:_[5]&2?2.2:Math.min(1,y.hit),w=a.height(f,v)+(b.fly?1.25+Math.sin(Hi()*2.5+Number(g))*.12:0);if(a.at("m"+_[0]).add(f,w,v,-Ja(x[3],_[3],s),1,Tc,y.phase,y.walk,y.act,S,1,_[5]&4?Math.sin(Hi()*30)*.05:0),_[5]&8){if(Math.random()<.6)a.burst(f-Math.cos(_[3]),.15,v-Math.sin(_[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(b.size>.8&&y.walk>.5&&Math.sin(y.phase)>.97){let p=this.near(f,v);if(b.size>1)a.shake=Math.max(a.shake,.3*p);this.play(f,v,"sine",62,34,.14,.2)}}for(let g of this.bodies.keys())if(g[0]==="m"&&!d.has(g))this.bodies.delete(g);for(let g in i.b){let _=i.b[g],x=u.builds[_[0]],[f,v]=Ac(x)?this.joint(_[1],_[2]):[void 0,0],b=`b${_[0]}-${_[3]}${f===void 0?"":"-"+f}`,y=_[1]+x.size/2,S=_[2]+x.size/2,w=this.tower(g);if(!a.has(b))a.model(b,()=>this.game.build(x.id,_[3],f),"rise");w.kick=Math.max(0,w.kick-r*5),w.hit=Math.max(0,w.hit-r*5);let p=x.size>1&&!x.shot?-1.5708:v*-1.5708;a.at(b).add(y,a.height(y,S),S,p,1,this.colors[_[5]]??Tc,_[7]?1:_[6]/100,w.aim,w.kick,w.hit*.7)}for(let g of this.towers.keys())if(!i.b[g])this.towers.delete(g);let m=i.q[this.you];if(m)for(let g=1;g<m.length;g+=3)this.phantom(m[g],m[g+1],m[g+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),a.render(o,l,r,this.size.lift),this.overlay(e,i,r)}castle(e){let t=0,n=0,i=0;for(let s in e.b){let r=e.b[s];if(r[5]===this.you)t++,n+=r[1],i+=r[2]}return t?{x:n/t+.5,y:i/t+.5}:null}joint(e,t){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],m=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return m?Ac(m)?2:m.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},a=r(e+1,t),o=r(e,t+1),l=r(e-1,t),c=r(e,t-1);return Fd(a+Math.min(l,1)>1&&a>0,o+Math.min(c,1)>1&&o>0,l+Math.min(a,1)>1&&l>0,c+Math.min(o,1)>1&&c>0)}phantom(e,t,n,i){let s=this.game.defs.builds[e].size/2,r=Ac(this.game.defs.builds[e]);this.stage.at("g"+e).add(t+s,this.stage.height(t+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[e].shot?-1.5708:r?this.joint(t,n)[1]*-1.5708:0,1,new Le(i),1,.6,0,0)}standing(e,t){let n=this.taken[Math.floor(t)*this.land.w+Math.floor(e)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(e%1,1-e%1,t%1,1-t%1)*4);return this.stage.height(e,t)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(e,t,n,i,s,r){let a=this.bodies.get(e);if(!a)this.bodies.set(e,a={x:t,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let o=Math.min(.5,Math.hypot(t-a.x,n-a.y)),l=o/Math.max(s,.001);return a.phase+=o*r,a.walk+=(Math.min(1,l/1.2)-a.walk)*Math.min(1,s*10),a.x=t,a.y=n,a.hit=i<a.hp?1:Math.max(0,a.hit-s*7),a.hp=i,a}keep(e,t,n){let i=Math.min(t/2,Math.max(0,n));return Math.max(i,Math.min(t-i,e))}camera(e,t){let n=this.stage.eye,i=(d)=>1-Math.exp(-t*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[m,g]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],_=Math.hypot(m-n.x,g-n.y)>14,x=_?1:i(this.fingers.size?30:9);n.x+=(m-n.x)*x,n.y+=(g-n.y)*x,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=t,s.until<=0||s.mob&&!e.m[s.mob]&&s.until>1.5){let d=1.5,m=s.mob;s.mob="";for(let g in e.m){let _=e.m[g],x=_[5]&16?1.5:0;for(let f in e.m){let v=e.m[f];if(Math.abs(v[1]-_[1])<6&&Math.abs(v[2]-_[2])<6)x+=r[v[0]].size}if(x<1)continue;for(let f in e.b){let v=e.b[f];if(Math.abs(v[1]-_[1])<4&&Math.abs(v[2]-_[2])<4){x+=2;break}}for(let f of e.h)if(!f[5]&&Math.hypot(f[0]-_[1],f[1]-_[2])<6)x+=2;if(g===m)x+=1;if(x>d)d=x,s.mob=g}if(!s.mob){s.i=(s.i+1)%e.h.length;for(let g=0;g<e.h.length&&e.h[s.i][5];g++)s.i=(s.i+1)%e.h.length}s.until=s.mob?6:9}let a=e.m[s.mob],o=[...e.h[s.i]??[]];if(!a&&!o.length)return;if(!a){let d=0,m=0,g=0;for(let _ in e.b){let x=e.b[_];if(x[5]===s.i)d++,m+=x[1],g+=x[2]}if(d>2)o[0]=m/d+.5,o[1]=g/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(a?a[1]:o[0],this.land.w,l-5),h=this.keep(a?a[2]:o[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(e,t,n){return this.stage.screen(e,t,n+this.stage.height(e,t),this.size.w,this.size.h)}ring(e,t,n,i,s,r="",a=2,o=[]){e.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(t+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?e.lineTo(h.x,h.y):e.moveTo(h.x,h.y)}if(e.setLineDash(o),r)e.fillStyle=r,e.fill();e.lineWidth=a,e.strokeStyle=s,e.stroke(),e.setLineDash([])}guide(e,t,n,i,s,r=1.4){let a=this.at(t,n,r),{w:o,h:l,lift:c}=this.size,u=l-c-20,m=Math.max(13,Math.min(18,o/30));if(a.on&&a.x>26&&a.x<o-26&&a.y>96&&a.y<u){Wi(e,i,a.x,a.y-8+Math.sin(Hi()*4)*3,m,s),e.fillStyle=s,e.beginPath(),e.moveTo(a.x-6,a.y+5),e.lineTo(a.x+6,a.y+5),e.lineTo(a.x,a.y+13),e.fill();return}if(!this.me)return;let g=Math.atan2(n-this.me.y,t-this.me.x),_=o/2,x=(96+u)/2,f=Math.min((o/2-26-14)/Math.max(.01,Math.abs(Math.cos(g))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(g)))),v=_+Math.cos(g)*f,b=x+Math.sin(g)*f;e.save(),e.translate(v,b),e.rotate(g),e.fillStyle=s,e.strokeStyle="rgba(0,0,0,.6)",e.lineWidth=3,e.beginPath(),e.moveTo(15,0),e.lineTo(-7,-11),e.lineTo(-2,0),e.lineTo(-7,11),e.closePath(),e.stroke(),e.fill(),e.restore();let y=e.measureText(i).width/2+8;Wi(e,i,Math.max(y,Math.min(o-y,v-Math.cos(g)*30)),b-Math.sin(g)*26+(Math.abs(Math.sin(g))<.5?20:0),m*.85,s)}arrow(e,t,n,i){e.save(),e.globalAlpha=.75,e.lineCap=e.lineJoin="round";for(let[s,r]of[[i*1.1,"rgba(20,12,4,.5)"],[i*.5,"#ffeec2"]])e.lineWidth=s,e.strokeStyle=r,e.beginPath(),e.moveTo(t-i,n+i*.45),e.lineTo(t,n-i*.45),e.lineTo(t+i,n+i*.45),e.stroke();e.restore()}bar(e,t,n,i,s,r,a=5){e.fillStyle="rgba(10,8,6,.72)",e.beginPath(),e.roundRect(t-i/2-1,n-1,i+2,a+2,3),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(t-i/2,n,Math.max(2,i*s),a,2),e.fill()}overlay(e,t,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&t.b[this.picked]){let r=t.b[this.picked],a=i.builds[r[0]],o=r[1]+a.size/2,l=r[2]+a.size/2,c=a.shot?.[r[3]],h=c?.range??a.take?.reach??a.mend?.reach??a.aura?.reach??a.lure;if(this.ring(e,o,l,a.size*.72,"#ffffff","",3),h)this.ring(e,o,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],a=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.aura?.reach??r.lure;if(this.grid(e,r.size),this.ghost&&a)this.ring(e,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,a,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[o,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+o])this.ring(e,o+1,l+1,1.25+Math.sin(Hi()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(t,this,e);for(let r=this.marks.length-1;r>=0;r--){let a=this.marks[r];if(a.t+=n*2.4,a.t>1){this.marks.splice(r,1);continue}this.ring(e,a.x,a.y,.5*(1-a.t)+.08,`rgba(160,255,140,${1-a.t})`,"",3)}for(let r in t.b){let a=t.b[r],o=i.builds[a[0]];if(a[4]>=99&&a[6]>=100)continue;let l=this.at(a[1]+o.size/2,a[2]+o.size/2,o.size>1?1.9:1.5);if(!l.on)continue;let c=(o.size>1?44:28)*s;if(a[4]<99)this.bar(e,l.x,l.y,c,a[4]/100,a[4]>55?"#8fd65c":a[4]>25?"#ffc640":"#ff5a3c");if(a[6]<100)this.bar(e,l.x,l.y-8,c,a[6]/100,"#7fc8ff",4)}if(!t.over&&this.placing<0&&!this.picked&&this.me)for(let r of this.panel.ups){let a=t.b[r];if(!a)continue;let o=i.builds[a[0]],l=a[1]+o.size/2,c=a[2]+o.size/2;if(Math.hypot(l-this.me.x,c-this.me.y)>4.5)continue;let h=this.at(l,c,o.size>1?1.5:1.2);if(h.on)this.arrow(e,h.x,h.y-(a[4]<99?13:0),4.5*s)}for(let r=this.waves.length-1;r>=0;r--){let a=this.waves[r];if(a.t+=n*2.2,a.t>=1){this.waves.splice(r,1);continue}this.ring(e,a.x,a.y,a.r*(.25+.75*a.t),`rgba(255,214,110,${.8*(1-a.t)})`,`rgba(255,214,110,${.12*(1-a.t)})`,4*(1-a.t)+1)}for(let r in t.m){let a=t.m[r],o=this.bodies.get("m"+r),l=i.mobs[a[0]];if(!o||a[4]>=100&&!l.boss)continue;let c=this.at(o.x,o.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(e,c.x,c.y,(20+l.size*42)*s,a[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)Wi(e,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}t.h.forEach((r,a)=>{let o=this.bodies.get("h"+a);if(!o)return;let l=this.at(o.x,o.y,1.45+this.standing(o.x,o.y)-this.stage.height(o.x,o.y));if(!l.on)return;if(Wi(e,this.name(a),l.x,l.y,Math.max(11,13.5*s),Gi(on[this.lobby.seats[a]?.color??7],.25)),!r[5]&&r[4]<cr)this.bar(e,l.x,l.y+10,34*s,r[4]/cr,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let a=this.bolts[r];if(a.t+=n*5,a.t>=1){this.bolts.splice(r,1);continue}let o=this.stage.screen(a.a[0],a.a[2],a.a[1],this.size.w,this.size.h),l=this.stage.screen(a.b[0],a.b[2],a.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-o.x,l.y-o.y)*.1;for(let[u,d]of[[7*s,`rgba(${this.game.spark?.[0]??"120,170,255"},${.35*(1-a.t)})`],[2.4*s,`rgba(${this.game.spark?.[1]??"235,245,255"},${1-a.t})`]]){e.beginPath(),e.moveTo(o.x,o.y);for(let m=1;m<c;m++)e.lineTo(bi(o.x,l.x,m/c)+Math.sin(a.seed*7+m*12.9+Math.floor(a.t*4)*3)*h,bi(o.y,l.y,m/c)+Math.cos(a.seed*5+m*7.7+Math.floor(a.t*4)*5)*h);e.lineTo(l.x,l.y),e.lineWidth=u,e.strokeStyle=d,e.lineJoin="round",e.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let a=this.floats[r];if(a.t+=n*.9,a.t>=1){this.floats.splice(r,1);continue}let o=this.at(a.x,a.y,a.z+a.t*.9);e.globalAlpha=Math.min(1,(1-a.t)*2),Wi(e,a.text,o.x,o.y,Math.max(13,16*s),a.color),e.globalAlpha=1}if(!t.over)this.minimap(e,t)}grid(e,t){let n=this.ghost?{x:this.ghost[0]+t/2,y:this.ghost[1]+t/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);e.lineWidth=1;for(let a=r-i;a<=r+i;a++)for(let o=s-i;o<=s+i;o++){let l=a*this.land.w+o,c=Math.hypot(o+.5-n.x,a+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[o,a],[o+1,a],[o+1,a+1],[o,a+1]].map(([u,d])=>this.at(u,d,.03));e.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,e.beginPath(),h.forEach((u,d)=>d?e.lineTo(u.x,u.y):e.moveTo(u.x,u.y)),e.closePath(),e.stroke()}}drawMini(){this.mini=Cc(this.land,this.game.map)}minimap(e,t){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,a=i/this.land.w;this.miniAt={x:s,y:r,s:i},e.save(),e.beginPath(),e.roundRect(s,r,i,i,10),e.globalAlpha=.93,e.fillStyle="#000",e.fill(),e.clip(),e.imageSmoothingEnabled=!1,e.drawImage(this.mini,s,r,i,i),e.globalAlpha=1;for(let o in t.b){let l=t.b[o],c=this.game.defs.builds[l[0]].size;e.fillStyle=on[this.lobby.seats[l[5]]?.color??7],e.fillRect(s+l[1]*a,r+l[2]*a,Math.max(1.6,c*a),Math.max(1.6,c*a))}if(Math.sin(Hi()*7)>-.3)for(let o of this.game.marks?.(t,this)??[])e.strokeStyle=o.c,e.lineWidth=n?4:2.5,e.beginPath(),e.arc(s+o.x*a,r+o.y*a,n?11:6,0,7),e.stroke();for(let o in t.m){let l=t.m[o],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);e.fillStyle="#ff2a1e",e.beginPath(),e.arc(s+l[1]*a,r+l[2]*a,c,0,7),e.fill()}t.h.forEach((o,l)=>{e.fillStyle=on[this.lobby.seats[l]?.color??7],e.strokeStyle=l===this.you?"#fff":"#000",e.lineWidth=1.5,e.beginPath(),e.arc(s+o[0]*a,r+o[1]*a,l===this.you?4:n?5:3,0,7),e.fill(),e.stroke()}),e.restore(),e.strokeStyle="rgba(255,255,255,.35)",e.lineWidth=1.5,e.beginPath(),e.roundRect(s,r,i,i,10),e.stroke()}allowed(e,t,n){let i=this.game.defs.builds[e];return Gd(this.land,(s)=>this.taken[s]>0,i,t,n)&&(this.game.may?.(this.s,this,e,t,n)??!0)}spot(e,t){return this.stage.pick(e,t,this.size.w,this.size.h)}aim(e,t){let[n,i]=this.spot(e,t),s=this.game.defs.builds[this.placing],r=Wd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[e,t]=this.ghost,n=t*this.land.w+e;if(this.painted.has(n))return;if(!this.allowed(this.placing,e,t)){if(!this.painted.size)this.float(e+.5,t+.5,"geht hier nicht","#ff8f7a",.6),Nt("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:e,y:t}),mn(10)}choose(e){this.placing=e,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let e=this.game.defs.builds[this.placing];return e.size===1&&!e.shot&&!e.lure}listen(){let e=document.querySelector("#view"),t=this.fingers;e.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{e.setPointerCapture(i.pointerId)}catch{}if(t.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,t.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),e.addEventListener("pointermove",(i)=>{let s=t.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(t.size===2){let[o,l]=[...t.values()],c=Math.hypot(o.x-l.x,o.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let o=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*o)),this.look.y=Math.max(-16,Math.min(16,this.look.y-a*o*1.2))}});let n=(i,s)=>{let r=t.get(i.pointerId);t.delete(i.pointerId);let a=this.pinch>0;if(!r||a){if(!t.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let o=this.painted.size;if(this.place(),this.painted.size>o)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};e.addEventListener("pointerup",(i)=>n(i,!0)),e.addEventListener("pointercancel",(i)=>n(i,!1)),e.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(e,t){let n=this.miniAt;if(e>n.x&&e<n.x+n.s&&t>n.y&&t<n.y+n.s){let a=this.land.w/n.s;this.go((e-n.x)*a,(t-n.y)*a);return}let[i,s]=this.spot(e,t),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,a]=this.spot(e,t+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(a)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Nt("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(e,t){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:e,y:t}),this.marks.push({x:Math.floor(e)+.5,y:Math.floor(t)+.5,t:0}),this.look.x=this.look.y=0}input(e){if(e.aEdge)this.panel.menu();if(e.bEdge)this.send({c:"run"});if(Math.hypot(e.x,e.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(e.x*20)/20,y:Math.round(e.y*20)/20}}result(e,t){return this.lobby=t,this.s=e,this.panel.hide(),this.game.result(e,this)}zone(e,t){return this.land.zone[Math.floor(t)*this.land.w+Math.floor(e)]??0}}var Ac=(e)=>e.id==="wall"||e.from==="wall",Hi=()=>performance.now()/1e3;function Cc(e,t,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:a,veins:o}=e,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=t[a[h]%t.length];c.fillStyle=u===4?n:u===5?Gi(d,-.5):u===6?Gi(d,-.3):u===8||u===10?"#3b3a3d":u===1?Gi(d,-.4):u===3?Gi(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of o)c.fillRect(h*2,u*2,4,4);return l}var Yd=(e)=>[0,1,2,3,4].map(e),lt=(e,t)=>Yd((n)=>Math.round(e*t**n)),At=(e,t)=>Yd((n)=>[Math.round(e*2.05**n/10)*10,Math.round(t*1.6**n/5)*5]),Mn=(e,...t)=>[{...e,into:t.map((n)=>n.id)},...t.map((n)=>({size:e.size,secs:e.secs,vein:e.vein,...n,from:e.id}))];function Ic(e,t){let n=e.map((i)=>[...i]);while(n.length<t){let[i,s]=n[n.length-1];n.push([Math.round(i*1.24/10)*10,Math.round(s*1.13/10)*10])}return n}var dr={goods:["Gold","Holz"],start:[70,90],store:{6:110,7:4500},builds:[...Mn({id:"wall",name:"Mauer",short:"Hält Nashörner auf",text:"Hält Nashörner auf. Ihr selbst klettert drüber.",size:1,secs:1.1,hp:[170,430,1e3,2300],cost:[[0,8],[10,8],[26,14],[65,26]]},{id:"fort",name:"Bollwerk",short:"Hält am meisten aus",text:"Dick, schwer und kaum kleinzukriegen.",hp:lt(5600,1.9),cost:At(140,50)},{id:"barb",name:"Stachelwehr",short:"Hält und sticht",text:"Hält weniger aus als ein Bollwerk, aber wer dagegen rennt, tut sich richtig weh.",hp:lt(3900,1.8),cost:At(160,60),thorns:lt(220,2)}),...Mn({id:"sling",name:"Steinschleuder",short:"Günstiger Turm",text:"Günstiger Turm gegen alles Kleine.",size:1,secs:2.5,hp:[150,260,420],cost:[[35,25],[40,20],[85,35]],shot:[9,18,35].map((e,t)=>({way:"pfeil",dmg:e,range:5.6+t*.25,every:.85,speed:13}))},{id:"rapid",name:"Schnellschleuder",short:"Schießt pausenlos",text:"Ein Hagel kleiner Steine auf ein einzelnes Ziel.",hp:lt(620,1.5),cost:At(180,60),shot:lt(31,2).map((e,t)=>({way:"pfeil",dmg:e,range:6.3+t*.2,every:.34,speed:15}))},{id:"shard",name:"Scherbenschleuder",short:"Trifft auch daneben",text:"Die Steine zersplittern und treffen alle, die dicht beisammen stehen.",hp:lt(620,1.5),cost:At(190,65),shot:lt(48,2).map((e,t)=>({way:"pfeil",dmg:e,range:6.1+t*.2,every:.9,speed:12,splash:1.25+t*.08}))}),...Mn({id:"mine",name:"Goldmine",short:"Bringt Gold",text:"Muss auf eine Goldader. Die Ader ist irgendwann fast leer.",size:2,secs:4,vein:!0,hp:[260,420,700],cost:[[0,35],[60,30],[150,60]],make:[[2.4,0],[4.4,0],[7.5,0]]},{id:"deep",name:"Tiefstollen",short:"Wird nie leer",text:"Gräbt so tief, dass die Ader nie versiegt.",deep:!0,hp:lt(1100,1.5),cost:At(300,110),make:[11,16,23,32,45].map((e)=>[e,0])},{id:"rush",name:"Goldrausch",short:"Viel Gold, bald leer",text:"Findet eine neue Ader und plündert sie schnell. Danach kommt nur noch ein Drittel.",hp:lt(1e3,1.5),cost:At(280,100),make:[17,27,42,64,96].map((e)=>[e,0])}),...Mn({id:"saw",name:"Sägewerk",short:"Bringt Holz",text:"Fällt Bäume im Umkreis. Wer alles fällt, steht im Freien.",size:2,secs:4,hp:[260,420,700],cost:[[35,15],[55,30],[130,60]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:6.5}},{id:"mill",name:"Großsägewerk",short:"Viel Holz, großer Umkreis",text:"Holt Bäume von weit her, solange es welche gibt.",hp:lt(1e3,1.5),cost:At(220,60),take:{tile:6,good:1,rate:[8,12,17,24,34],reach:11}},{id:"grove",name:"Baumschule",short:"Holz ohne zu fällen",text:"Zieht eigene Bäume. Der Wald bleibt stehen, das Holz geht nie aus.",hp:lt(900,1.5),cost:At(240,70),make:[5.5,8,11.5,16,23].map((e)=>[0,e])}),{id:"thorn",name:"Dornenwall",short:"Mauer, die sticht",text:"Schwächer als Mauer, aber wer dagegen rennt, tut sich weh.",size:1,secs:1.4,hp:[120,300,700,1600,3600],cost:[[12,14],[25,18],[60,30],[140,60],[330,110]],thorns:[14,34,80,180,400]},...Mn({id:"mud",name:"Schlammwerfer",short:"Turm, der bremst",text:"Bremst alle im Umkreis des Treffers.",size:1,secs:3,hp:[160,280,460],cost:[[70,40],[90,45],[200,80]],shot:[[6,.6],[14,.5],[32,.4]].map(([e,t],n)=>({way:"wucht",dmg:e,range:5.5+n*.4,every:1.6,speed:9,splash:1.3+n*.2,slow:[t,2.2]}))},{id:"glue",name:"Zähschlamm",short:"Bremst am stärksten",text:"Wer hier hineintritt, kommt kaum noch vom Fleck.",hp:lt(680,1.5),cost:At(270,110),shot:lt(50,1.9).map((e,t)=>({way:"wucht",dmg:e,range:6.5+t*.25,every:1.5,speed:9,splash:1.8+t*.12,slow:[.3-t*.03,3]}))},{id:"slide",name:"Schlammlawine",short:"Große Fläche, harter Schlag",text:"Bremst etwas weniger, begräbt dafür ganze Gruppen.",hp:lt(680,1.5),cost:At(300,120),shot:lt(105,2).map((e,t)=>({way:"wucht",dmg:e,range:6.5+t*.25,every:1.8,speed:8,splash:2.3+t*.15,slow:[.45,2.2]}))}),...Mn({id:"bees",name:"Bienenkorb",short:"Springt von Ziel zu Ziel",text:"Die Bienen stechen und fliegen gleich zum nächsten Nashorn weiter.",size:1,secs:2.8,hp:[140,250,420],cost:[[55,45],[75,45],[170,80]],shot:[13,26,52].map((e,t)=>({way:"magie",dmg:e,range:5.2+t*.25,every:1.15,speed:7,chain:2}))},{id:"hornet",name:"Hornissennest",short:"Sticht richtig zu",text:"Weniger Sprünge, aber jeder Stich brennt lange nach.",hp:lt(620,1.5),cost:At(260,110),shot:lt(110,2).map((e,t)=>({way:"magie",dmg:e,range:6+t*.2,every:1.1,speed:9,chain:1,burn:[e*.25,3]}))},{id:"swarm",name:"Riesenschwarm",short:"Erwischt alle",text:"Springt auf bis zu acht weitere Nashörner über.",hp:lt(620,1.5),cost:At(260,110),shot:lt(76,2).map((e,t)=>({way:"magie",dmg:e,range:6+t*.2,every:1.15,speed:8,chain:4+t}))}),...Mn({id:"pitch",name:"Pechkessel",short:"Setzt in Brand",text:"Kurze Reichweite, aber was getroffen ist, brennt weiter. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[180,320,520],cost:[[60,50],[80,50],[180,90]],shot:[[5,12],[10,25],[20,52]].map(([e,t],n)=>({way:"magie",dmg:e,range:4.3+n*.25,every:1.5,speed:9,splash:1.1,burn:[t,4]}))},{id:"blaze",name:"Feuersturm",short:"Brennt ganze Flächen ab",text:"Eine Feuerwand vor der Mauer.",hp:lt(760,1.5),cost:At(290,120),shot:lt(88,2).map((e,t)=>({way:"magie",dmg:e*.5,range:5.2+t*.2,every:1.5,speed:9,splash:2.1+t*.12,burn:[e,4]}))},{id:"ember",name:"Ewige Glut",short:"Brennt heiß und lange",text:"Trifft nur wenige, die aber brennen lichterloh. Gut gegen Kolosse und das Urhorn.",hp:lt(760,1.5),cost:At(290,120),shot:lt(185,2).map((e,t)=>({way:"magie",dmg:e*.3,range:5.2+t*.2,every:1.3,speed:10,splash:.8,burn:[e,8]}))}),{id:"shop",name:"Werkstatt",short:"Bessere Türme",text:"Schaltet Katapult, Speerturm, Donnergong, Trommel und Forschung frei. Jede Stufe lässt deine Türme schneller schießen.",size:2,secs:5,most:1,hp:[320,650,1300,2600,5200],cost:[[90,80],[190,110],[480,240],[1300,480],[3200,900]],drill:[1,1.1,1.2,1.32,1.45]},...Mn({id:"cata",name:"Katapult",short:"Trifft ganze Gruppen",text:"Große Brocken treffen ganze Gruppen. Gut gegen Panzer.",size:2,secs:4.5,need:"shop",hp:[300,480,760],cost:[[130,80],[150,70],[320,120]],shot:[34,72,150].map((e,t)=>({way:"wucht",dmg:e,range:7.2+t*.3,every:2.3,speed:8,splash:1.7+t*.1}))},{id:"fire",name:"Brandkatapult",short:"Große Fläche, brennt nach",text:"Brennende Brocken, nach denen alles ringsum weiterbrennt.",hp:lt(1200,1.5),cost:At(620,210),shot:lt(215,2).map((e,t)=>({way:"wucht",dmg:e,range:8+t*.25,every:2.3,speed:8,splash:2.1+t*.1,burn:[e*.3,4]}))},{id:"crush",name:"Felsbrecher",short:"Ein riesiger Brocken",text:"Zerschmettert Panzer und betäubt, was danebensteht.",hp:lt(1300,1.5),cost:At(660,220),shot:lt(470,2).map((e,t)=>({way:"wucht",dmg:e,range:8+t*.25,every:2.7,speed:7,splash:1.3,stun:.5+t*.1}))}),...Mn({id:"spear",name:"Speerturm",short:"Schießt weit und hart",text:"Sehr weit, sehr hart, aber langsam.",size:1,secs:4,need:"shop",hp:[200,340,560],cost:[[150,70],[180,70],[380,130]],shot:[80,170,350].map((e,t)=>({way:"pfeil",dmg:e,range:9+t*.5,every:2.8,speed:20}))},{id:"harpoon",name:"Harpune",short:"Hält die Großen fest",text:"Ein gewaltiger Treffer, der das Ziel ausbremst.",hp:lt(900,1.5),cost:At(730,230),shot:lt(780,2).map((e,t)=>({way:"pfeil",dmg:e,range:10.5+t*.3,every:2.7,speed:20,slow:[.5,2.5]}))},{id:"volley",name:"Speersalve",short:"Drei Ziele auf einmal",text:"Wirft mehrere Speere zugleich, jeden auf ein anderes Ziel.",hp:lt(900,1.5),cost:At(730,230),shot:lt(330,2).map((e,t)=>({way:"pfeil",dmg:e,range:10+t*.3,every:2.5,speed:20,multi:3+Math.floor(t/2)}))}),...Mn({id:"gong",name:"Donnergong",short:"Betäubt alles ringsum",text:"Jeder Schlag trifft und betäubt alle Nashörner in der Nähe. Gehört direkt hinter die Mauer.",size:1,secs:3.5,need:"shop",hp:[240,420,680],cost:[[120,60],[150,70],[320,120]],shot:[18,38,80].map((e,t)=>({way:"wucht",dmg:e,range:3.1+t*.2,every:3.2,speed:0,pulse:!0,stun:.5+t*.15}))},{id:"quake",name:"Bebengong",short:"Schlägt hart zu",text:"Der Boden bebt: viel Schaden auf alle ringsum.",hp:lt(1e3,1.5),cost:At(520,190),shot:lt(190,2).map((e,t)=>({way:"wucht",dmg:e,range:3.8+t*.2,every:2.8,speed:0,pulse:!0,stun:.7}))},{id:"hush",name:"Starrgong",short:"Betäubt am längsten",text:"Danach steht erst einmal alles still.",hp:lt(1e3,1.5),cost:At(500,180),shot:lt(75,2).map((e,t)=>({way:"wucht",dmg:e,range:4.2+t*.25,every:3,speed:0,pulse:!0,stun:1.3+t*.2}))}),...Mn({id:"drum",name:"Trommel",short:"Stärkt Türme daneben",text:"Feuert alle Türme in der Nähe an, auch die der anderen. Von mehreren Trommeln zählt nur die beste.",size:1,secs:3,need:"shop",hp:[200,360,600],cost:[[110,70],[170,80],[360,140]],aura:{reach:4,dmg:[.1,.15,.2]}},{id:"war",name:"Kriegstrommel",short:"Mehr Schaden",text:"Die Türme schlagen viel härter zu.",hp:lt(900,1.5),cost:At(560,200),aura:{reach:4.6,dmg:[.3,.38,.46,.55,.65]}},{id:"hunt",name:"Jagdtrommel",short:"Schneller und weiter",text:"Die Türme schießen schneller und weiter.",hp:lt(900,1.5),cost:At(560,200),aura:{reach:4.6,rate:[.18,.23,.28,.34,.4],range:[.08,.1,.12,.15,.18]}}),{id:"hut",name:"Flickhütte",short:"Repariert von selbst",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[260,420,680,1100,1800],cost:[[70,60],[120,70],[260,120],[700,230],[1700,420]],mend:{share:[.008,.014,.021,.028,.036],reach:5}},{id:"salt",name:"Salzstein",short:"Lockt Nashörner an",text:"Nashörner in der Nähe lecken lieber daran, als euch zu jagen.",size:1,secs:2,most:2,hp:[700,1700,4e3,9500,22e3],cost:[[45,30],[110,50],[260,110],[650,220],[1600,420]],lure:8}],mobs:[{id:"calf",name:"Kalb",hp:42,speed:3.75,size:.36,dmg:9,every:1,gold:5,bite:.5},{id:"rhino",name:"Nashorn",hp:120,speed:3.15,size:.55,dmg:24,every:1.3,gold:11,bite:1},{id:"ram",name:"Rammbock",hp:170,speed:2.9,size:.6,dmg:30,every:1.4,gold:18,bite:1.5},{id:"tank",name:"Panzerbulle",hp:430,speed:2.1,size:.85,dmg:62,every:1.7,gold:38,bite:2,big:!0,soft:{pfeil:.55,wucht:1.35}},{id:"giant",name:"Koloss",hp:1500,speed:1.75,size:1.15,dmg:150,every:2,gold:120,bite:3,big:!0,soft:{pfeil:.8,wucht:1.1}},{id:"boss",name:"Urhorn",hp:5200,speed:2,size:1.6,dmg:300,every:1.9,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.85}}],techs:[{id:"dmg",name:"Scharfe Steine",text:"Türme +18 % Schaden",cost:Ic([[100,40],[240,90],[520,180],[1e3,320]],20)},{id:"wall",name:"Dicke Balken",text:"Gebäude +22 % Haltbarkeit",cost:Ic([[80,80],[200,160],[440,300],[900,520]],20)},{id:"yield",name:"Gute Werkzeuge",text:"Minen und Holz +20 %",cost:Ic([[90,50],[220,110],[460,220]],8)},{id:"boots",name:"Flinke Stiefel",text:"Ihr lauft 9 % schneller",cost:[[60,30],[150,60],[320,120],[700,220]]}]};var Zd=5;var bM=Array.from({length:20},(e,t)=>(t+1)*10);var Jd=[{id:"savanne",name:"Savanne",rock:.1,wood:.24,water:.03},{id:"schlucht",name:"Schlucht",rock:.26,wood:.15,water:0},{id:"oase",name:"Oase",rock:.07,wood:.3,water:.15}],pi=4.5,Xb=(e,t="gross")=>Math.round((e<=4?84:e<=6?94:104)*(t==="riesig"?1.35:1)/2)*2;function Kd(e,t,n,i="gross"){let s=Jd.find((f)=>f.id===e)??Jd[0],r=lr(n),a=Xb(t,i),o=a/2,l=new Uint8Array(a*a),c=new Uint8Array(a*a),h=(f,v)=>v*a+f,u=(f,v)=>f>0&&v>0&&f<a-1&&v<a-1,d=(f,v)=>Math.hypot(f+.5-o,v+.5-o);for(let f=0;f<a;f++)for(let v=0;v<a;v++){let b=h(v,f),y=d(v,f),S=kt(v/7,f/7,n),w=kt(v/5+40,f/5,n+1),p=kt(v/9,f/9+40,n+2);if(c[b]=kt(v/12,f/12,n+3)>.55?1:0,!u(v,f)||Math.min(v,f,a-1-v,a-1-f)<2+kt(v/4,f/4,n+5)*2){l[b]=5;continue}if(y<pi+6){l[b]=y<pi?1:0;continue}if(S>1-s.rock-.16)l[b]=5;else if(p>1-s.water-.12)l[b]=4;else if(w>1-s.wood-.14&&r()<.86)l[b]=6}let m=t+(i==="riesig"?8:5),g=[],_=[];for(let f=a*.26;g.length<m&&f>7;f-=.5)for(let v=0;v<60&&g.length<m;v++){let b=Math.floor(7+r()*(a-14)),y=Math.floor(7+r()*(a-14));if(d(b,y)<pi+11||g.some((S)=>Math.hypot(S.x-b,S.y-y)<Math.max(f,12)))continue;g.push({x:b,y,r:3.4+r()*1.5,kind:g.length%3,gates:[],inner:[]})}for(let f of g){let v=Math.atan2(o-f.y,o-f.x)+(r()-.5)*2.2,b=(.95+r()*.75)/f.r,y=f.kind===1?v+Math.PI*(.7+r()*.5):null;for(let T=Math.floor(f.y-f.r-4);T<=f.y+f.r+4;T++)for(let C=Math.floor(f.x-f.r-4);C<=f.x+f.r+4;C++){if(!u(C,T))continue;let R=h(C,T),P=C-f.x,F=T-f.y,D=Math.hypot(P,F),B=Math.atan2(F,P),X=f.r+(kt(Math.cos(B)*2+9,Math.sin(B)*2+9,n+f.x)-.5)*1.3,z=(Y,j)=>Y!==null&&Math.abs(Math.atan2(Math.sin(B-Y),Math.cos(B-Y)))<j*(f.r/Math.max(D,1)),ee=z(v,b)||z(y,b*.72);if(D<X)l[R]=0,c[R]=2,f.inner.push(R);else if(D<X+1.7)if(ee){if(l[R]=0,D<X+1)f.gates.push(R)}else l[R]=f.kind===2&&Math.sin(B*3+f.x)>.1?6:5;else if(ee&&D<X+4)l[R]=0;else if(D<X+3.6&&l[R]===0&&r()<.5)l[R]=6}let S=f.inner.filter((T)=>{let C=T%a,R=Math.floor(T/a);return[T+1,T+a,T+a+1].every((P)=>f.inner.includes(P))&&(C-f.x)*Math.cos(v)+(R-f.y)*Math.sin(v)<.5}).sort((T,C)=>(T%a-f.x)*Math.cos(v)+(Math.floor(T/a)-f.y)*Math.sin(v)-(C%a-f.x)*Math.cos(v)-(Math.floor(C/a)-f.y)*Math.sin(v)),w=S[Math.min(S.length-1,1)]??h(f.x,f.y),p=w%a,M=Math.floor(w/a);_.push([p,M]);for(let T of[w,w+1,w+a,w+a+1])l[T]=7;f.inner=f.inner.filter((T)=>l[T]===0)}for(let f=0,v=0;f<(i==="riesig"?9:6)&&v<600;v++){let b=Math.floor(6+r()*(a-12)),y=Math.floor(6+r()*(a-12)),S=[h(b,y),h(b+1,y),h(b,y+1),h(b+1,y+1)];if(d(b,y)<pi+7||S.some((w)=>l[w]!==0||c[w]===2)||_.some(([w,p])=>Math.hypot(w-b,p-y)<9))continue;_.push([b,y]),f++;for(let w of S)l[w]=7}zd(l,a,h(Math.floor(o),Math.floor(o)),g.map((f)=>f.inner[0]??h(f.x,f.y)));for(let f of g)Hd(l,a,h(Math.floor(o),Math.floor(o)),f);let x=Array.from({length:Math.max(8,t)},(f,v)=>{let b=v/Math.max(8,t)*Math.PI*2;return[o+Math.cos(b)*(pi+3.4),o+Math.sin(b)*(pi+3.4)]});return{w:a,h:a,tiles:l,zone:c,veins:_,sockets:[],spots:g,starts:x,doors:[[o,o]]}}var Ba="#1d1612",qb="#dfe6ec",Bn=(e)=>{e(1),e(-1)},Lc=(e,t,n)=>e.stone[t>=n?4:t+1];function jd(e,t,n,i,s,r,a){let o=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;Bn((c)=>{e.box(t,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*o,0,0]});for(let h of[-1,1])e.rod([s+h*t/2,0,r+c*(n/2+.03)],[s+h*t/2,i+.12,r-c*.05],.03,.025,a.woodDark)}),e.rod([s-t/2-.08,i+.03,r],[s+t/2+.08,i+.03,r],.03,.03,a.woodLight)}function Qd(e,t,[n,i,s],r,a=22,o=r.woodDark){let l={part:a,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;e.box(.09,6.4*t/10,.09,o,n+Math.cos(h)*t,i+Math.sin(h)*t,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)e.box(t*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});e.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var Pc=(e,t,n,i,s)=>{e.brick(.36,.2,.28,s.iron,t,.21,n,{},.03);for(let r of[-.11,.11])Bn((a)=>e.cyl(.065,.065,.04,8,"#39424c",t+r,.07,n+a*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)e.rock(.08,"#ffcf3f",t-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function za(e,t,n){let i=ka(n),[s,r,a]=Lc(e,t-1,2);if(t===0)return Bn((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,e.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,e.woodLight)),i.cyl(.1,.1,.8,8,e.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,e.woodLight).cyl(.13,.1,.18,9,e.woodLight,0,.45,0),Pc(i,.74,.1,2,e),i;let o=t>1,l=.72+t*.06;if(i.box(.1,l-.12,.5,Ba,.5,(l-.12)/2,0),o)Bn((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,a,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else Bn((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,e.woodDark)),i.brick(.14,.12,.84,e.wood,.5,l+.02,0).roof(.5,.96,.24,e.woodLight,.36,l+.08,0);let c=1.16+t*.18,h=.2+t*.03,u=t>2?e.gold:e.woodDark;for(let d of[-.72,-.22])Bn((m)=>i.rod([d,.1,m*.34],[-.47,c,m*.15],.055,.045,o?e.wood:e.woodDark));i.box(.5,.05,.05,e.woodLight,-.47,c*.55,.26).box(.5,.05,.05,e.woodLight,-.47,c*.55,-.26);for(let d of t>2?[-.1,.1]:[0])Qd(i,h,[-.47,c+.05,d],e,22,u);if(t>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,e.gold,-.47,.32,0,{glow:.1},.02);if(Bn((d)=>i.box(.5,.03,.03,e.iron,.78,.02,d*.1)),Pc(i,.78,0,2+t*2,e),t>1)Pc(i,.66,.66,t*2,e);return i}function Dc(e,t){let n=new ke,[i,s,r]=Lc(e,t,9),a=[t?.52:.1,.5+t*.06,t?-.3:-.2],o=.3+t*.07,l={part:22,pivot:a},c=t>1?.14:.07;if(t>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(t)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?e.wood:e.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(o,o,.03,20,qb,...a,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,t>1?e.gold:e.iron,...a,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",a[0]+Math.cos(d)*o,a[1]+Math.sin(d)*o,a[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,e.wood,a[0],a[1]-.06,a[2]+.15).brick(.8,.12,.17,e.wood,a[0],a[1]-.06,a[2]-.15);for(let u of[-.3,.3])Bn((d)=>n.rod([a[0]+u,0,a[2]+d*.24],[a[0]+u,a[1]-.08,a[2]+d*.14],.04,.04,e.woodDark));if(n.cyl(.1,.1,.7,9,e.woodLight,a[0]-.16,a[1]+.08,a[2]+.15,{rot:[0,0,1.571]}),t===0)jd(n,.8,.8,.62,-.45,-.3,e);if(t===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,e.woodDark);n.roof(1.16,1.26,.42,e.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(t===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,Ba,.145,.43,-.3).brick(.06,.08,.76,e.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),Qd(n,.34,[-.36,.52,.4],e,22,e.gold);let h=[[3,0],[2,1],[1,2]].slice(0,t+1);for(let[u,d]of h)for(let m=0;m<u;m++)n.cyl(.105,.105,.8,8,(m+d)%2?e.woodLight:e.wood,.3,c+.1+d*.18,.66+(m-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function ef(e,t){let n=new ke,[i,s,r]=Lc(e,t,9);if(t===0)jd(n,1.3,1.3,.98,-.15,0,e),n.box(.02,.6,.4,Ba,.3,.32,0).brick(.34,.26,.5,e.wood,.68,.13,.55).cyl(.13,.13,.3,9,e.woodLight,.7,.15,-.55);if(t===1){n.cyl(.7,.76,.66,12,e.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let a=0;a<8;a++){let o=a/8*6.283+.39;n.rod([-.1+Math.cos(o)*.77,0,Math.sin(o)*.77],[-.1+Math.cos(o)*.72,.68,Math.sin(o)*.72],.05,.045,e.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,Ba,.66,.26,0).brick(.06,.06,.46,e.woodDark,.68,.52,0)}if(t===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,e.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),Bn((a)=>n.box(.04,.24,.2,"#ffd985",.505,.55,a*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,e.iron,.74,.36,-.5).brick(.2,.24,.2,e.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,e.woodDark).brick(.05,.3,.36,e.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,e.woodDark,.895,.79,.72).box(.03,.08,.2,t>1?e.gold:e.iron,.9,.9,.72),n}function tf(e,t){let n=new ke,[i,s,r]=e.stone[t>2?4:t+1];if(t<2){let l=3+t*2;n.rod([-.48,.34,0],[.48,.34,0],.07,.07,e.woodDark,{},7);for(let c=0;c<l;c++){let h=((c+.5)/l-.5)*.92;Bn((u)=>n.rod([h,0,u*.42],[h+.02,.62,-u*.3],.05,.045,c%2?e.wood:e.woodLight).rod([h+.02,.61,-u*.29],[h+.03,.82,-u*.52],.045,.004,"#efd2a0"))}if(t)n.brick(.98,.16,.5,"#8b6a42",0,.06,0,{},.05);return n}if(n.brick(.98,.14,.98,r,0,.07,0,{},.03).brick(.86,.3,.86,i,0,.26,0,{},.04).brick(.92,.07,.92,s,0,.42,0,{},.02),t>2)n.brick(.9,.05,.9,e.gold,0,.35,0,{glow:.1},.02);let a=t>2?"#f3f7fb":"#cfd9e2",o=t>2?.6:.44;for(let[l,c]of[[0,0],[.28,.28],[-.28,.28],[.28,-.28],[-.28,-.28]])n.cyl(.085,.1,.06,6,e.iron,l,.47,c).cone(.07,o,5,e.iron,l,.49+o/2,c,{top:a});for(let l=0;l<8;l++){let c=l/8*6.283+.2;n.rod([Math.cos(c)*.38,.26,Math.sin(c)*.38],[Math.cos(c)*(.66+t*.02),.44,Math.sin(c)*(.66+t*.02)],.05,.004,a)}return n}var Nc=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function nf(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let T of e)for(let C of[T.a,T.b])for(let R=0;R<3;R++){let P=Math.max(...T.r)*(R===2?Math.max(1,T.wide??1):1)+s+i*2;o[R]=Math.min(o[R],C[R]-P),l[R]=Math.max(l[R],C[R]+P)}o[1]=Math.max(o[1],-i*2);let c=10,h=new Float64Array(n*c);e.forEach((T,C)=>{let R=T.wide??1,P=T.b[0]-T.a[0],F=T.b[1]-T.a[1],D=(T.b[2]-T.a[2])/R;h.set([...T.a,P,F,D,1/(P*P+F*F+D*D||1),T.r[0],T.r[1]-T.r[0],1/R],C*c)});let u=(T,C,R)=>{let P=1e9;for(let D=0;D<n;D++){let B=D*c,X=T-h[B],z=C-h[B+1],ee=(R-h[B+2])*h[B+9],Y=h[B+3],j=h[B+4],me=h[B+5],he=(X*Y+z*j+ee*me)*h[B+6];he=he<0?0:he>1?1:he;let J=X-Y*he,ne=z-j*he,Me=ee-me*he,Ie=Math.sqrt(J*J+ne*ne+Me*Me)-h[B+7]-h[B+8]*he;if(a[D]=Ie,Ie<P)P=Ie}let F=0;for(let D=0;D<n;D++)if(a[D]-P<s*6)F+=Math.exp((P-a[D])/s);return P-s*(Math.log(F)-.2)+(r?r*Nc(T*1.4,C*2.6,R*2.6):0)},d=[0,1,2].map((T)=>Math.ceil((l[T]-o[T])/i/4)*4+1),[m,g,_]=d,x=new Float32Array(m*g*_),f=(T,C,R)=>(R*g+C)*m+T;for(let T=0;T<_;T+=4)for(let C=0;C<g;C+=4)for(let R=0;R<m;R+=4){let P=u(o[0]+(R+1.5)*i,o[1]+(C+1.5)*i,o[2]+(T+1.5)*i),F=Math.abs(P)<i*4.2+r;for(let D=T;D<Math.min(_,T+4);D++)for(let B=C;B<Math.min(g,C+4);B++)for(let X=R;X<Math.min(m,R+4);X++)x[f(X,B,D)]=F?u(o[0]+X*i,o[1]+B*i,o[2]+D*i):P}let v={pos:[],nrm:[],col:[],part:[],idx:[]},b=new Int32Array(m*g*_).fill(-1),y=e.map((T)=>new Le(T.c)),S=new Le(t.belly??"#888"),w=new Le(t.back??"#888"),p=new Le;for(let T=0;T<_-1;T++)for(let C=0;C<g-1;C++)for(let R=0;R<m-1;R++){let P=0,F=0,D=0,B=0,X=(G)=>x[f(R+(G&1),C+(G>>1&1),T+(G>>2))];for(let G=0;G<8;G++)for(let H of[1,2,4]){if(G&H)continue;let re=X(G),le=X(G|H);if(re<0===le<0)continue;let Fe=re/(re-le);P+=(G&1)+(H===1?Fe:0),F+=(G>>1&1)+(H===2?Fe:0),D+=(G>>2)+(H===4?Fe:0),B++}if(!B)continue;let z=o[0]+(R+P/B)*i,ee=o[1]+(C+F/B)*i,Y=o[2]+(T+D/B)*i;b[f(R,C,T)]=v.pos.length/3,v.pos.push(z,Math.max(0,ee),Y);let j=0,me=0,he=0;for(let G=0;G<8;G++){let H=X(G);j+=G&1?H:-H,me+=G&2?H:-H,he+=G&4?H:-H}let J=Math.hypot(j,me,he)||1;j/=J,me/=J,he/=J,v.nrm.push(j,me,he),u(z,ee,Y);let ne=0,Me=0,Ie=0,Ue=0,ve=0,et=-1,We=0,Pe=Math.min(...a),je=new Map;for(let G=0;G<n;G++){let H=Math.exp((Pe-a[G])/(s*.8));if(H<.01)continue;ne+=H,Me+=y[G].r*H,Ie+=y[G].g*H,Ue+=y[G].b*H;let re=e[G];if(!re.part){ve+=H;continue}let le=re.part+"|"+re.pivot.join(),Fe=(je.get(le)??0)+H;if(je.set(le,Fe),Fe>We)We=Fe,et=G}p.setRGB(Me/ne,Ie/ne,Ue/ne);let ie=Math.min(1,ve/ne+.35);p.lerp(w,Math.max(0,me-.35)*.85*ie).lerp(S,Math.max(0,-me-.1)*.8*ie);let ce=1+Nc(z*3.1+2,ee*3.7,Y*3.3)*.16+Nc(z*.9,ee*1.3+1,Y)*.14,L=1-Math.max(0,-me)*.22;if(v.col.push(p.r*ce*L,p.g*ce*L,p.b*ce*L),et<0)v.part.push(0,0,0,0);else{let G=e[et];v.part.push(...G.pivot,G.part+.98*(We/(We+ve)))}}let M=(T,C,R,P,F)=>{if(T<0||C<0||R<0||P<0)return;if(F)v.idx.push(T,R,C,C,R,P);else v.idx.push(T,C,R,C,P,R)};for(let T=1;T<_-1;T++)for(let C=1;C<g-1;C++)for(let R=1;R<m-1;R++){let P=x[f(R,C,T)]<0;if(P!==x[f(R+1,C,T)]<0)M(b[f(R,C-1,T-1)],b[f(R,C,T-1)],b[f(R,C-1,T)],b[f(R,C,T)],!P);if(P!==x[f(R,C+1,T)]<0)M(b[f(R-1,C,T-1)],b[f(R,C,T-1)],b[f(R-1,C,T)],b[f(R,C,T)],P);if(P!==x[f(R,C,T+1)]<0)M(b[f(R-1,C-1,T)],b[f(R,C-1,T)],b[f(R-1,C,T)],b[f(R,C,T)],!P)}return v}function bs(e){let{bulk:t,head:n}=e,i=[.42,.66,0],s={part:3,pivot:i},r=[],a=.42*e.leg,o=(u,d,m,g,_={})=>r.push({a:[u[0],u[1]+a-.42,u[2]],b:[d[0],d[1]+a-.42,d[2]],r:[m,g],c:e.hide,..._});o([.3,.7,0],[-.1,.66,0],.32*t,.33*t,{wide:1.02}),o([-.1,.66,0],[-.52,.7,0],.33*t,.29*t,{wide:1.02}),o([.38,.95,0],[.16,.97,0],.18*t,.13*t),o([-.5,.86,0],[-.62,.84,0],.16*t,.13*t),o([.42,.74,0],[.76,.68,0],.25*n,.185*n,s),o([.76,.66,0],[1.14,.5,0],.18*n,.118*n,{...s,wide:1.06}),o([1.12,.49,0],[1.26,.4,0],.13*n,.1*n,{...s,wide:1.25}),o([.8,.54,0],[1.14,.37,0],.14*n,.085*n,{...s,c:e.belly});for(let u of[-1,1]){let d={part:u>0?1:2,pivot:[.3,.6*e.leg,0]},m={part:u>0?2:1,pivot:[-.48,.6*e.leg,0]},g=(_,x,f)=>{r.push({a:[_,.62*e.leg,u*.2*t],b:[_+.02,.3*e.leg,u*.21*t],r:[f*1.45,f],c:e.hide,...x},{a:[_+.02,.3*e.leg,u*.21*t],b:[_+.03,.09,u*.21*t],r:[f,f*.95],c:e.hide,...x})};g(.3,d,.112*Math.sqrt(t)),g(-.48,m,.12*Math.sqrt(t))}let l=new ke().skin(nf(r,{cell:e.cell??.058,blend:.045,belly:e.belly,back:e.back})),c=a-.42,h=s;for(let u of[-1,1]){l.cone(.085,.3,7,e.hide,.68,.94+c+(n-1)*.15,u*.16*n,{...h,rot:[u*.42,0,.2],s:[.55,1,1]}).cone(.055,.2,6,"#b98a7a",.712,.925+c+(n-1)*.15,u*.165*n,{...h,rot:[u*.42,0,.2],s:[.5,1,1]}),l.ball(.036*n,e.eye??"#16100c",.95,.655+c,u*.15*n,{...h,glow:e.eye?1:0}).ball(.05*n,e.back,.94,.69+c,u*.14*n,{...h,s:[1.3,.55,.8]}),l.ball(.02,"#2a201b",1.32,.44+c,u*.06*n,h);for(let[d,m]of[[.33,u>0?1:2],[-.45,u>0?2:1]])for(let g of[-1,0,1])l.ball(.04,"#cfc4b2",d+.095-Math.abs(g)*.02,.045,u*.21*t+g*.065,{part:m,pivot:[d-.03,.6*e.leg,0],s:[.9,.9,.9]})}if(l.rod([-.8,.84+c,0],[-.94,.5+c,0],.03,.018,e.hide,{part:4,pivot:[-.8,.84+c,0]}).cone(.045,.15,5,"#2b211b",-.95,.45+c,0,{part:4,pivot:[-.8,.84+c,0],rot:[0,0,3]}),l.horn([1.2,.54+c,0],[.5,1,0],[-.8,.35,0],e.h1*1.35,.105*n*Math.min(1.3,.6+e.h1),e.horn,e.tip,h),e.h2)l.horn([1.02,.66+c,0],[.3,1,0],[-.5,.2,0],e.h2*1.3,.08*n*Math.min(1.3,.7+e.h2),e.horn,e.tip,h);return e.extra?.(l,h),of(l,e.scale)}var of=(e,t)=>{let n=e.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*t,i.getY(r)*t,i.getZ(r)*t),s.setXYZW(r,s.getX(r)*t,s.getY(r)*t,s.getZ(r)*t,s.getW(r));return Object.assign(new ke,{build:()=>n})},lf={calf:()=>bs({hide:"#b39d8c",back:"#c8b29e",belly:"#dcc8b4",horn:"#8a7a66",tip:"#d8ccb4",h1:.14,h2:0,bulk:.9,head:1.22,leg:.95,scale:.55,cell:.07}),rhino:()=>bs({hide:"#7f7a78",back:"#9a9592",belly:"#b3a79d",horn:"#6a5c4b",tip:"#e2d6bd",h1:.42,h2:.2,bulk:1,head:1,leg:1,scale:.82}),ram:()=>bs({hide:"#9a5a3c",back:"#b4714c",belly:"#cf9f7c",horn:"#3b2a22",tip:"#ffd9a0",h1:.7,h2:.26,bulk:.94,head:1.05,leg:1.08,scale:.9,extra:(e,t)=>{for(let n of[-1,1]){e.box(.3,.035,.02,"#ffe9c9",.9,.58,n*.172,{...t,rot:[0,0,-.45]}).box(.24,.035,.02,"#d33a26",.86,.52,n*.178,{...t,rot:[0,0,-.45]});for(let i of[-.1,-.3,-.5])e.box(.05,.3,.02,"#d33a26",i,.79,n*.275,{rot:[n*.45,0,.25]})}}}),tank:()=>bs({hide:"#5b646e",back:"#6e7985",belly:"#8b8f93",horn:"#2e3338",tip:"#c9d3dc",h1:.46,h2:.3,bulk:1.16,head:1.1,leg:.84,scale:1.18,cell:.066,extra:(e,t)=>{for(let[n,i]of[[.3,.43],[-.06,.465],[-.42,.43]]){e.add($b(i,.33),"#8fa0ae",n,.58,0,{jitter:.1});for(let s of[-1.1,-.55,0,.55,1.1])e.ball(.026,"#d9e4ec",n+.11,.58+Math.cos(s)*(i+.015),Math.sin(s)*(i+.015))}e.brick(.3,.05,.3,"#8fa0ae",.84,.86,0,{...t,rot:[0,0,-.42]});for(let n of[.3,-.06,-.42])e.cone(.05,.17,5,"#dfe8ee",n,1.1,0)}}),giant:()=>bs({hide:"#6f6a5c",back:"#7d8a4e",belly:"#8d8470",horn:"#584a38",tip:"#efe2c4",h1:.66,h2:.4,bulk:1.2,head:1.05,leg:.95,scale:1.58,cell:.06,extra:(e)=>{for(let[t,n,i]of[[.25,.12,.13],[-.1,-.14,.16],[-.4,.08,.14],[.05,.18,.1]])e.ball(i,"#6d8a35",t,1-Math.abs(n)*.25,n,{top:"#a9c254",s:[1.2,.55,1.1]});e.rod([-.12,1.05,-.05],[-.16,1.36,-.06],.03,.02,"#6b4c33").ball(.16,"#5f7d2e",-.16,1.42,-.06,{top:"#a9c254",s:[1,.75,1]});for(let t of[-1,1])e.rock(.12,"#8f8a7c",-.3,.72,t*.4).rock(.1,"#8f8a7c",.12,.85,t*.35)}}),boss:()=>bs({hide:"#3a2b2e",back:"#4d3538",belly:"#5c4040",horn:"#1b1416",tip:"#ff7a2a",h1:.95,h2:.55,bulk:1.18,head:1.14,leg:.98,scale:2.15,cell:.055,eye:"#ffb43a",extra:(e,t)=>{for(let n of[-1,1]){e.horn([.78,.84,n*.16],[.1,.8,n*.8],[.7,.3,0],.5,.07,"#1b1416","#ff7a2a",t);for(let[i,s,r,a]of[[.1,.78,.385,.5],[-.2,.6,.415,-.6],[-.45,.8,.345,.3],[.32,.55,.375,-.3]])e.box(.2,.028,.02,"#ff6a1e",i,s,n*r*.93,{glow:1.1,rot:[n*-.2,0,a]})}for(let n=0;n<6;n++)e.cone(.07,.24-Math.abs(n-2)*.025,5,"#1b1416",.4-n*.2,1.12-Math.abs(n-1.5)*.02,0,{rot:[0,0,.35]})}})};function $b(e,t){let n=new ke;for(let s=0;s<9;s++){let r=-1.35+s/8*2.7;n.box(t,.045,e*.36,"#ffffff",0,Math.cos(r)*e,Math.sin(r)*e,{rot:[r,0,0]})}return n.build()}var pr="#9a6a3c",Rt="#7d5230",wn="#b98a55",Yb="#a39a8c",Uc="#8a8276",Ct="#77838f",gt="#ffc640",Ha="#d8c08a",Oc="#8d7863",vt={stone:[["#c7ad84","#dcc7a1","#a48a66"],["#c7ad84","#dcc7a1","#a48a66"],["#aaa79c","#c8c5ba","#85827a"],["#8b97a6","#afbac7","#66717f"],["#596375","#788498","#3f4756"]],wood:"#a06d3f",woodLight:"#c6945c",woodDark:"#754c2c",iron:"#5f6b78",gold:"#f2b93c"},Zb=(e,t)=>e?xc(vt,e,t):Od(vt,t),Ce={part:20,pivot:[0,0,0]},vs={sling(e){let t=new ke,n=vn(t,vt,e,.8),i=1+e*.07,s=e>3?gt:Ct;t.cyl(.11,.14,.1,8,e>1?s:Rt,0,n+.05,0,Ce).rod([0,n,0],[0,n+.34*i,0],.065,.055,Rt,Ce,8);for(let r of[-1,1])if(t.rod([0,n+.3*i,0],[.05,n+.66*i,r*.26*i],.058,.042,wn,Ce,8).rod([.05,n+.62*i,r*.25*i],[-.28,n+.45*i,0],.018,.018,"#5b2c2c",Ce),e>1)t.cyl(.056,.056,.07,8,s,.045,n+.6*i,r*.235*i,Ce);return t.rock(.1*i,"#8b8379",-.28,n+.45*i,0,Ce)},mud(e){let t=new ke,n=vn(t,vt,e,.58,.4),i=e>1?gt:Ct;t.cyl(.33,.25,.38+e*.05,12,Rt,0,n+.2,0,Ce);for(let s of[.12,.32+e*.04])t.cyl(.29+s*.14,.28+s*.14,.05,12,i,0,n+s,0,Ce);return t.cyl(.28,.28,.04,12,"#4e3019",0,n+.39+e*.05,0,Ce).rock(.07,"#6b4324",.08,n+.42+e*.05,.08,Ce).rod([.1,n+.26,0],[.58,n+.5,0],.1,.15,i,Ce,10).cyl(.11,.11,.02,10,"#2a1a0e",.59,n+.505,0,{...Ce,rot:[0,0,-1.11]})},spear(e){let t=new ke,n=vn(t,vt,Math.min(4,e+1),1.02,.35),i=1+e*.08,s=e>2?gt:Ct;t.cyl(.13,.18,.2,8,Ct,0,n+.1,0,Ce).brick(.98*i,.11,.16,pr,.03,n+.26,0,Ce).brick(.14,.17,.3,s,.34*i,n+.28,0,Ce);for(let r of[-1,1]){let a=[.36*i,n+.3,r*.08];for(let o=1;o<=3;o++){let l=o/3,c=[(.36-.24*l*l)*i,n+.3+l*.05,r*(.08+.48*l)*i];t.rod(a,c,.055-o*.008,.048-o*.008,e>1?s:Rt,Ce,7),a=c}t.rod(a,[-.34,n+.34,0],.012,.012,Ha,Ce)}t.rod([-.36,n+.36,0],[.62*i,n+.36,0],.027,.027,wn,Ce).cone(.07,.22,6,e>2?gt:"#dfe8f0",.72*i,n+.36,0,{...Ce,rot:[0,0,-1.57]});for(let r of[-1,1])t.box(.15,.012,.08,"#ffffff",-.28,n+.36,r*.045,{...Ce,team:1,rot:[r*.5,0,0]});return t},cata(e,t){let n=new ke,i=1+e*.05,s=e>0,[r,a,o]=vt.stone[Math.min(4,e+1)];if(!s)for(let l=0;l<7;l++)n.brick(1.78,.14,.235,l%2?pr:wn,0,.1,(l-3)*.245,{},.025);else{n.brick(1.84,.16,1.84,o,0,.08,0,{},.04).brick(1.72,.08,1.72,r,0,.18,0,{},.03);for(let l of[-1,1])for(let c of[-.3,.3])n.brick(.36,.2,.14,a,c,.3,l*.82,{},.03).brick(.14,.2,.36,a,l*.82,.3,c,{},.03)}for(let[l,c]of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]]){let h=.42+e*.1;if(n.brick(.26,h,.26,s?r:Rt,l,h/2,c,{},.03).brick(.3,.07,.3,"#ffffff",l,h+.03,c,{team:1},.025),e>2)n.cone(.1,.16,4,gt,l,h+.14,c,{rot:[0,.785,0]})}for(let l of[-1,1]){n.brick(1.3,.15,.13,pr,0,.42,l*.34,Ce).rod([.28,.45,l*.34],[.05,1.06*i,l*.3],.07,.055,Rt,Ce).rod([-.42,.45,l*.34],[.02,1.04*i,l*.3],.055,.045,Rt,Ce);for(let c of[-.46,.46])n.cyl(.24,.24,.09,12,wn,c,.34,l*.46,{...Ce,rot:[1.571,0,0]}).cyl(.07,.07,.12,8,Ct,c,.34,l*.46,{...Ce,rot:[1.571,0,0]})}return n.rod([.03,1.02*i,-.36],[.03,1.02*i,.36],.05,.05,Ct,Ce).rod([.32,.62,0],[-.72,1.34*i,0],.06,.05,wn,Ce).cyl(.2,.13,.13,9,e>2?gt:Ct,-.76,1.4*i,0,Ce).rock(t==="crush"?.3:.17,t==="fire"?"#ff7a22":"#7d756c",-.77,(t==="crush"?1.6:1.52)*i,0,t==="fire"?{...Ce,glow:.8}:Ce).brick(.34,.34,.42,e>2?"#4b545e":Uc,.38,.6,0,Ce),n},thorn:(e)=>Sn(tf(vt,Math.min(3,e)),e-3,.47,.42),mine:(e)=>za(vt,e,Oc),saw:(e)=>Dc(vt,e),shop(e){let t=new ke,[n,i,s]=vt.stone[e?Math.min(4,e+1):1],r=e?n:Rt,a=.8+e*.14,o=.12+a,l=e>1?gt:Ct,c=o+.24;if(t.brick(1.8,.14,1.7,e?s:Uc,0,.07,0).brick(1.5,a,1.35,e>1?i:"#d9c29a",-.05,.1+a/2,0),e)t.brick(1.56,.36,1.41,n,-.05,.3,0,{},.03);for(let[u,d]of[[-.8,-.68],[.7,-.68],[-.8,.68],[.7,.68]]){let m=e?.2:.14;if(t.brick(m,a+.1,m,r,u,.12+a/2,d),e>1)t.cone(.1,.2,4,gt,u*1.06,o+.14,d*1.1,{rot:[0,.785,0]})}t.roof(1.8,1.75,.72,"#efe6d6",-.05,o,0,{team:.9}),t.box(.05,.56,.4,Rt,.74,.42,.28).box(.05,.28,.3,"#ffd985",.74,.62,-.3,{glow:.5});for(let[u,d]of e?[[-.5,-.35],[-.5,.35]]:[[-.5,-.35]]){let m=o+.33+e*.08;if(t.brick(.3,1.1,.3,e?n:Yb,u,m,d),e)t.brick(.38,.1,.38,l,u,m+.52,d);t.ball(.1,"#ff8a3a",u,m+.59,d,{glow:.9,part:24,pivot:[u,m+.53,d]})}if(e>1)t.brick(.44,.5,.44,n,.2,o+.72,0).box(.02,.2,.18,"#ffd985",.43,o+.78,0,{glow:.6}).cone(.42,.42,4,"#efe6d6",.2,o+1.17,0,{rot:[0,.785,0],team:.9}).ball(.07,gt,.2,o+1.42,0);let h=.26+e*.03;t.cyl(h,h,.09,8,l,.82,c,0,{rot:[0,0,1.571],part:0});for(let u=0;u<8;u++){let d=u/8*6.283;t.box(.09,.1,.09,l,.82,c+Math.cos(d)*(h+.02),Math.sin(d)*(h+.02),{rot:[d,0,0]})}return t.cyl(.09,.09,.11,8,e>1?Ct:gt,.82,c,0,{rot:[0,0,1.571]})},hut:(e)=>Sn(ef(vt,Math.min(2,e)),e-2,.8,.14),salt(e){let t=new ke;t.cyl(.42,.48,.16,8,e>1?gt:Uc,0,.08,0,{jitter:.1});for(let[n,i,s,r]of[[0,0,.85,.24],[.22,.14,.52,.16],[-.2,.18,.44,.15],[-.1,-.24,.58,.16],[.2,-.16,.4,.13]])t.cyl(r*.45,r,s*(1+e*.15),6,"#f3d9e0",n,.14+s*(1+e*.15)/2,i,{top:"#ffffff",rot:[i*.6,n*9,-n*.6],glow:.14});return t}};function Sn(e,t,n,i){for(let s=0;s<Math.min(4,t);s++){let r=Math.PI/4+s*Math.PI/2,a=Math.cos(r)*n*1.3,o=Math.sin(r)*n*1.3;e.cyl(.035,.06,.24,6,gt,a,i+.1,o,{glow:.15}).ball(.085,t>3?"#8fe6ff":gt,a,i+.27,o,{glow:t>3?1:.3})}return e}function fn(e,t,n,i=.37){let s=vn(e,vt,t<2?3:4,n+t*.05-(t<2?0:.12),i);return Sn(e,t,.36,s+.2),s}var fr=(e,t,n,i,s,r={})=>{for(let[a,o,l]of[[0,0,1],[.5,.25,.7],[-.45,.3,.75],[.05,-.5,.65]])e.cone(.11*s,.42*s*l,6,"#ff7a22",t+a*.22*s,n+.2*s*l,i+o*.22*s,{...r,glow:.9,top:"#ffd94a",part:24,pivot:[t,n,i]});return e},kc=(e,t,n,i,s,r="#dba63c",a="#f2cd6a")=>([[.26,0],[.3,.12],[.29,.24],[.23,.36],[.14,.47]].forEach(([o,l],c)=>e.cyl(o*s*.86,o*s,.13*s,12,c%2?a:r,t,n+(l+.07)*s,i)),e.cyl(.075*s,.075*s,.03,9,"#2b1a0c",t+.285*s,n+.16*s,i,{rot:[0,0,-1.571]}),e),cf=(e,t,n,i)=>e.ball(.045,"#ffcf3a",t,n,i,{s:[1.4,1,1]}).ball(.032,"#2b2118",t-.05,n,i).box(.03,.01,.13,"#ffffff",t,n+.045,i),Bc=(e,t,n,i)=>{for(let s=0;s<t;s++){let r=s*2.4;cf(e,Math.cos(r)*n,i+s%3*.13,Math.sin(r)*n)}return e};function hf(e,t,n,i,s="#1c1512"){e.cyl(.3*n,.2*n,.3*n,12,"#39342f",0,t+.3*n,0,Ce).cyl(.33*n,.33*n,.06,12,i,0,t+.46*n,0,Ce).cyl(.27*n,.27*n,.03,12,s,0,t+.48*n,0,Ce);for(let r of[-1,1])e.rod([0,t,r*.36*n],[0,t+.5*n,r*.36*n],.045,.04,Rt,Ce)}function zc(e,t,n,i,s,r=0){for(let a of[-1,1])e.rod([0,t,a*.4],[0,t+.92*s,a*.36],.055,.045,Rt,{},7);e.brick(.12,.1,1,wn,0,t+.94*s,0),e.cyl(.31*s,.31*s,.06,18,n,0,t+.5*s,0,{rot:[0,0,1.571],glow:r}).cyl(.34*s,.34*s,.035,18,i,0,t+.5*s,0,{rot:[0,0,1.571]}).cyl(.12*s,.12*s,.1,12,i,0,t+.5*s,0,{rot:[0,0,1.571],glow:r})}function Hc(e,t,n,i,s="#f0e0c0"){e.cyl(.36*n,.3*n,.44*n,14,"#ffffff",0,t+.24*n,0,{team:.85}).cyl(.37*n,.37*n,.05,14,i,0,t+.44*n,0).cyl(.33*n,.33*n,.05,14,i,0,t+.05,0).cyl(.33*n,.33*n,.02,14,s,0,t+.475*n,0);for(let r=0;r<7;r++){let a=r/7*6.283;e.rod([Math.cos(a)*.37*n,t+.43*n,Math.sin(a)*.37*n],[Math.cos(a+.45)*.32*n,t+.07,Math.sin(a+.45)*.32*n],.014,.014,Ha)}for(let r of[-1,1])e.rod([-.1,t+.5*n,r*.1],[-.42,t+.78*n,r*.26],.022,.022,wn).ball(.055,Rt,-.08,t+.5*n,r*.09)}var sf=(e,t,n,i,s)=>{e.rod([0,t,n],[0,t+.3*i,n],.055,.05,Rt,Ce,7);for(let r of[-1,1])e.rod([0,t+.28*i,n],[.05,t+.6*i,n+r*.16*i],.048,.036,wn,Ce,7).rod([.05,t+.57*i,n+r*.155*i],[-.26,t+.42*i,n],.016,.016,"#5b2c2c",Ce).cyl(.048,.048,.06,7,s,.045,t+.54*i,n+r*.145*i,Ce)};Object.assign(vs,{bees(e){let t=new ke,n=vn(t,vt,e,.5,.36);return kc(t,0,n,0,1.12+e*.1),Bc(t,2+e*2,.45,n+.35)},pitch(e){let t=new ke,n=vn(t,vt,e,.52,.38);return fr(t,0,n,0,.55),hf(t,n+.06,1+e*.08,e>1?gt:Ct),t},gong(e){let t=new ke,n=vn(t,vt,e,.34,.4);return zc(t,n,"#d9a441","#9a6a28",1+e*.07),t},drum(e){let t=new ke,n=vn(t,vt,e,.3,.4);return Hc(t,n,1.1+e*.07,e>1?gt:Rt),t}});var rf={rapid(e){let t=new ke,n=fn(t,e,.78),i=1.05+e*.05;t.cyl(.3,.3,.08,10,Ct,0,n+.04,0,Ce);for(let s of e<2?[-.19,.19]:[-.27,0,.27])sf(t,n+.05,s,i,e>2?gt:Ct),t.rock(.07,"#8b8379",-.27,n+.46*i,s,Ce);return t.cyl(.13,.11,.18,8,Rt,-.3,n+.1,0,Ce).rock(.08,"#a59c90",-.3,n+.21,.03,Ce)},shard(e){let t=new ke,n=fn(t,e,.78),i=1.45+e*.08;sf(t,n,0,i,e>2?gt:Ct);for(let s=0;s<6;s++){let r=s*1.05;t.cone(.07,.22,4,s%2?"#dfe8f0":"#8fa0ae",-.3+Math.cos(r)*.1,n+.43*i+Math.sin(r)*.1,(s%3-1)*.07,{...Ce,rot:[0,0,r-1.57]})}return t.rock(.13,"#7d8894",-.3,n+.43*i,0,Ce)},glue(e){let t=new ke,n=fn(t,e,.56,.4);t.cyl(.4,.28,.42,12,"#6d4a2a",0,n+.22,0,Ce);for(let i of[.1,.38])t.cyl(.33+i*.18,.32+i*.18,.05,12,e>2?gt:Ct,0,n+i,0,Ce);t.cyl(.36,.36,.04,12,"#d08a2a",0,n+.43,0,{...Ce,glow:.25});for(let i=0;i<5;i++){let s=i*1.257+.3;t.rod([Math.cos(s)*.39,n+.42,Math.sin(s)*.39],[Math.cos(s)*.38,n+.42-.14-i%3*.08,Math.sin(s)*.38],.05,.035,"#e09a36",{...Ce,glow:.25})}return t.rod([.15,n+.3,0],[.62,n+.52,0],.1,.15,Ct,Ce,10).cyl(.12,.12,.02,10,"#e09a36",.63,n+.525,0,{...Ce,rot:[0,0,-1.11],glow:.3})},slide(e){let t=new ke,n=fn(t,e,.56,.4),i=1.15+e*.06;for(let s of[-1,1])t.brick(.5,.34,.1,Rt,0,n+.17,s*.36,Ce);t.cyl(.33*i,.28*i,.72,12,pr,.04,n+.44,0,{...Ce,rot:[0,0,-1.05]});for(let s of[-.2,.06,.3])t.cyl((.315+s*.06)*i+.02,(.31+s*.06)*i+.02,.06,12,e>2?gt:Ct,.04+s*.87,n+.44+s*.5,0,{...Ce,rot:[0,0,-1.05]});return t.ball(.29*i,"#5a3b20",.34,n+.62,0,Ce).ball(.12,"#7d5936",.55,n+.8,.1,Ce)},hornet(e){let t=new ke,n=fn(t,e,.5,.36),i=1.1+e*.07;return t.rod([-.3,n,0],[-.3,n+1*i,0],.05,.045,Rt).rod([-.34,n+.98*i,0],[.14,n+.98*i,0],.045,.04,Rt),[[.1,0],[.2,.12],[.27,.27],[.27,.42],[.2,.56],[.1,.67]].forEach(([s,r],a)=>t.cyl(s*i,s*i*.9,.15*i,11,a%2?"#a69a86":"#8d8271",.06,n+(.16+r)*i,0)),t.cyl(.07,.07,.03,8,"#1d1410",.33*i,n+.42*i,0,{rot:[0,0,-1.571]}),Bc(t,4+e,.48,n+.3)},swarm(e){let t=new ke,n=fn(t,e,.5,.38),i=.78+e*.04;for(let[s,r]of[[.18,.16],[-.2,.14],[0,-.22]])kc(t,s,n,r,i);return kc(t,0,n+.42*i,0,i*.9,"#e6b84a","#ffe08a"),Bc(t,8+e*2,.52,n+.25)},blaze(e){let t=new ke,n=fn(t,e,.5,.4),i=1.1+e*.06;return fr(t,0,n,0,.6),hf(t,n+.06,i,e>2?gt:Ct,"#ff7a22"),fr(t,0,n+.5*i,0,1.25+e*.12)},ember(e){let t=new ke,n=fn(t,e,.62,.38),i=.24+e*.018;t.cyl(.34,.16,.24,8,"#39342f",0,n+.14,0,Ce);for(let s=0;s<6;s++){let r=s/6*6.283;t.horn([Math.cos(r)*.32,n+.22,Math.sin(r)*.32],[Math.cos(r)*.5,1,Math.sin(r)*.5],[-Math.cos(r)*1.1,0,-Math.sin(r)*1.1],.5,.05,e>2?gt:Ct,"#ffd24a",Ce)}return t.ball(i,"#ff5a1a",0,n+.46,0,{...Ce,glow:1,top:"#ffd24a"}).ball(i*.5,"#fff0b0",0,n+.5,0,{...Ce,glow:1})},fire:(e)=>{let t=vs.cata(Math.min(3,e<2?2:3),"fire");return fr(t,.62,.16,.62,.8),t.cyl(.2,.15,.14,8,Ct,.62,.2,.62),Sn(t,e,.66,.85)},crush:(e)=>Sn(vs.cata(Math.min(3,e<2?2:3),"crush").rock(.24,"#7d756c",.62,.3,.62).rock(.2,"#8b8379",.7,.28,.2),e,.66,.85),harpoon(e){let t=vs.spear(Math.min(3,e<2?2:3)),n=vn(new ke,vt,4,1.02,.35)-(e<2?.12:0);t.cyl(.19,.19,.2,10,"#5b4630",-.3,n+.34,.27,{...Ce,rot:[1.571,0,0]});for(let i=0;i<4;i++)t.cyl(.2,.2,.03,10,Ha,-.3,n+.34,.2+i*.05,{...Ce,rot:[1.571,0,0]});for(let i of[-1,1])t.horn([.86,n+.36,0],[.1,.1,i],[-1.4,0,0],.34,.05,Ct,e>2?gt:"#e8f0f6",Ce);return Sn(t,e,.36,n+.2)},volley(e){let t=vs.spear(Math.min(3,e<2?2:3)),n=vn(new ke,vt,4,1.02,.35)-(e<2?.12:0);for(let i of e<2?[-1,1]:[-2,-1,1,2])t.rod([-.34,n+.42,i*.11],[.56,n+.42,i*.19],.025,.025,wn,Ce).cone(.06,.2,6,e>2?gt:"#dfe8f0",.65,n+.42,i*.2,{...Ce,rot:[0,0,-1.57]});return t.brick(.2,.08,.66,Rt,-.1,n+.46,0,Ce),Sn(t,e,.36,n+.2)},quake(e){let t=new ke,n=fn(t,e,.34,.42);zc(t,n,"#c9652e","#7a3418",1.22+e*.05);for(let i=0;i<5;i++){let s=i*1.257;t.rock(.13+i%2*.04,"#8b8379",Math.cos(s)*.46,.08,Math.sin(s)*.46)}return t},hush(e){let t=new ke,n=fn(t,e,.34,.42),i=1.22+e*.05;return zc(t,n,"#7fd0e8","#3d7f9c",i,.35),t.ball(.09,"#c9f2ff",0,n+1.06*i,0,{glow:.8})},war(e){let t=new ke,n=fn(t,e,.3,.42),i=1.25+e*.05;Hc(t,n,i,"#b3321f");for(let s of[-1,1])t.horn([0,n+.3*i,s*.36*i],[0,.3,s],[0,1.5,0],.5,.075,"#efe2c4","#fff8e6");return fr(t,-.36,n+.06,.34,.5),t},hunt(e){let t=new ke,n=fn(t,e,.3,.42),i=1.15+e*.05;Hc(t,n,i,"#4f7a34","#e9d6a8");for(let s=0;s<5;s++){let r=(s-2)*.15;t.rod([-.38,n+.1,r*.6],[-.5,n+.95-Math.abs(s-2)*.09,r*1.5],.035,.012,s%2?"#4f9a5c":"#e8703a",{s:[1,1,1]})}return t.rod([.36,n,.3],[.36,n+1,.3],.025,.025,wn).cone(.06,.2,5,"#dfe8f0",.36,n+1.1,.3)},deep(e){let t=za(vt,3,Oc),[n,,i]=vt.stone[4];t.brick(.5,.5+e*.08,.5,n,.1,.25,-.74,{},.04).brick(.56,.08,.56,i,.1,.5+e*.08,-.74).cyl(.13,.17,.9+e*.1,8,vt.stone[3][0],.1,.9+e*.1,-.74).cyl(.17,.17,.07,8,gt,.1,1.36+e*.15,-.74);for(let s of[-.34,.34])t.ball(.08,"#ffd24a",.66,.62,s,{glow:1});return Sn(t,e,.68,.06)},rush(e){let t=za(vt,e<2?2:3,Oc);for(let n=0;n<10+e*6;n++){let i=n*2.4,s=.34*Math.sqrt((n+1)/(10+e*6));t.rock(.09+n%3*.02,n%4?"#ffcf3f":"#ffe48a",.56+Math.cos(i)*s,.1+(1-s/.36)*(.24+e*.06),-.64+Math.sin(i)*s,{glow:.3})}return Sn(t,e,.68,.06)},mill(e){let t=Dc(vt,2);for(let n=0;n<4+e*2;n++)t.cyl(.1,.1,.72,8,n%2?wn:pr,-.5+n%3*.02,.24+Math.floor(n/3)*.17,.52+n%3*.2,{rot:[0,0,1.571]});return t.rod([.82,0,-.82],[.82,1.3,-.82],.06,.05,Rt).rod([.82,1.24,-.82],[.2,1.42,-.5],.05,.04,Rt).rod([.24,1.4,-.52],[.24,.96,-.52],.014,.014,Ha),Sn(t,e,.68,.16)},grove(e){let t=new ke,[n,i]=vt.stone[e<2?3:4];t.brick(1.86,.16,1.86,n,0,.08,0,{},.04).brick(1.66,.1,1.66,"#5b3d22",0,.16,0,{},.03);for(let r of[-1,1])t.brick(1.9,.14,.12,i,0,.22,r*.88).brick(.12,.14,1.9,i,r*.88,.22,0);let s=3;for(let r=0;r<s*s;r++){let a=(r%s-1)*.54,o=(Math.floor(r/s)-1)*.54,l=.34+e*.12+r*7%4*.07;if(r===2)continue;t.rod([a,.2,o],[a,.2+l,o],.035,.03,"#7a5a3e").ball(.15+e*.022,r%2?"#6a8a34":"#7f9f3e",a,.26+l,o,{top:"#b9d060",s:[1,1.15,1]})}return t.cyl(.15,.13,.22,9,Rt,.54,.32,-.54).cyl(.13,.13,.02,9,"#58b7d8",.54,.43,-.54),Sn(t,e,.68,.3)}},Jb=1.12;function Kb(e,t,n){let i=xc(vt,t<2?3:4,n),s=e==="barb",r=s?2:1+Math.floor(t/2),a=vt.stone[t<2?3:4],o=Jb+(t<2?0:.04);if(!s){i.brick(.56,.3,.56,a[0],0,o+.1,0,{},.05).brick(.66,.1,.66,t>2?gt:a[1],0,o+.28,0,{},.03);for(let h of[-.24,.24])for(let u of[-.24,.24])i.brick(.16,.16,.16,a[1],h,o+.4,u,{},.03);for(let h=0;h<r;h++)i.cyl(.035,.06,.2,6,gt,(h-(r-1)/2)*.2,o+.42,0).ball(.085,t>3?"#8fe6ff":gt,(h-(r-1)/2)*.2,o+.58,0,{glow:t>3?1:.35});return i}let l=t>2?gt:"#eef4f9",c=8+t*2;for(let h=0;h<c;h++){let u=h/c*6.283+.2,d=.34+h%3*.3;i.rod([Math.cos(u)*.3,d,Math.sin(u)*.3],[Math.cos(u)*(.74+t*.03),d+.16,Math.sin(u)*(.74+t*.03)],.085,.006,l)}for(let h of[-.26,0,.26])i.cone(.085,.42+t*.05,5,Ct,h,o+.2,0,{top:l});return i}var uf={"fly-fire":()=>new ke().rock(.13,"#ff7a22",0,0,0,{glow:.9}).cone(.1,.34,6,"#ffb02e",-.2,0,0,{glow:.9,rot:[0,0,1.57]}),"fly-bees":()=>{let e=new ke;for(let[t,n,i]of[[0,0,0],[-.16,.08,.1],[-.14,-.06,-.11],[-.3,.02,.02]])cf(e,t,n,i);return e}},df=(e,t,n=2)=>e==="wall"?Zb(t,n):e==="fort"||e==="barb"?Kb(e,t,n):rf[e]?of(rf[e](t),.94+t*.045):vs[e](t),_s=(e)=>yc(1.5+e*.16,[[0,1,0,.5],[.42,.94,.12,.38],[-.34,.92,.28,.38],[-.12,.97,-.4,.36]],e%2?"#6a7f2c":"#59752f",e%2?"#b6bd55":"#9fb54c","#7a5a3e",.5),ys=()=>yc(.95,[[0,.72,0,.42],[.25,.52,.2,.3],[-.26,.55,-.1,.32]],"#4d6f2f","#93b04c"),Fc=()=>{let e=new ke().rod([0,0,0],[.12,.7,.03],.1,.08,"#8a6a44").rod([.12,.7,.03],[.34,1.55,.06],.08,.06,"#8a6a44");for(let t=0;t<8;t++){let n=t/8*6.283,i=Math.cos(n),s=Math.sin(n);e.rod([.34,1.55,.06],[.34+i*.45,1.68,.06+s*.45],.05,.09,"#4f8a35",{},3).rod([.34+i*.45,1.68,.06+s*.45],[.34+i*.85,1.38,.06+s*.85],.09,.008,"#7cb046",{},3)}for(let t of[0,2,4])e.ball(.08,"#6b4526",.34+Math.cos(t)*.1,1.48,.06+Math.sin(t)*.1);return e},af=()=>new ke().cone(.3,.8,7,"#b06a3c",0,.38,0,{jitter:.2}).cone(.18,.5,6,"#a8623a",.2,.22,.1,{jitter:.2}),jb=()=>{let e=new ke;for(let t=0;t<4;t++)for(let n of[-1,1])e.horn([t*.14-.2,.02,n*.04],[0,.6,n],[0,.2,-n*1.6],.34,.022,"#e9dfc8","#fff8e6");return e.ball(.09,"#efe6d0",.42,.08,0,{s:[1.4,1,1]})},ff=(e)=>{let t=e==="schlucht",n=e==="oase";return{sky:t?"#e9b98a":n?"#bfe0dc":"#f0d3a0",haze:[16,60],sun:"#ffe3b4",sunPower:3.1,air:"#cfe0ff",earth:"#a8764a",airPower:1.5,water:"#2f8f9d",soil:t?[["#c07a45","#d6995c"],["#b56c3c","#cc8a50"],["#dcae74","#e6c08a"]]:n?[["#a8a94e","#c4b964"],["#8da447","#aeb559"],["#d9c084","#e6d29c"]]:[["#c6a458","#d8ba6c"],["#aea14c","#c2b25c"],["#d9b577","#e7ca90"]],rock:t?["#a35a34","#9a5230","#a35a34"]:["#a27c58","#94755a","#a27c58"],mud:"#6a4a30",road:"#b08a58",hill:[["#cdb06a","#dcc47e"]],bed:"#c9b57e",trees:n?[[Fc,()=>_s(0),ys],[Fc,ys],[ys,Fc]]:[[()=>_s(0),()=>_s(1),ys],[()=>_s(1),()=>_s(2),ys],[ys,()=>_s(0)]],rocks:[0,1,2].map((i)=>()=>t?hr("#a4552f","#dd9a63",i):hr("#96704f","#d3ab7c",i)),wall:[()=>hr("#96704f","#d3ab7c",0)],prop:af,rubble:()=>hr("#96704f","#d3ab7c",2),vein:()=>ka("#8d7863"),decor:[[()=>en("#8f8a3a","#e6d47c"),()=>en("#a2943f","#f0dd8c",7,.3),()=>en("#8f8a3a","#e6d47c",4,.16),()=>en("#a2943f","#f0dd8c",8,.34),()=>en("#8f8a3a","#e6d47c",6,.26),()=>en("#9a8f40","#ead884",5,.2),af],[()=>en("#6d8436","#c6cf6a"),()=>en("#7d8c3a","#d6d677",7,.3),()=>en("#8f9a40","#e0de86",9,.36),()=>en("#6d8436","#c6cf6a",5,.2),()=>en("#7d8c3a","#d6d677",6,.26),()=>en("#5d7a30","#b6c85a"),jb],[()=>en("#a2943f","#f0dd8c",4,.18)]],decorChance:[.3,.34,.1]}};var Ga={savanne:["#c9ab5e","#b0a450","#e6cc92"],schlucht:["#c98350","#bb7442","#e4c08c"],oase:["#b3b356","#96ab4d","#e2ce98"]},Qb=(e)=>dr.builds.findIndex((t)=>t.id===e),En=(e,t,n)=>{let i=Qb(n);return Object.values(e.b).filter((s)=>(s[0]===i||dr.builds[s[0]].from===n)&&s[5]===t.you)},pf=(e)=>e.dead?`${e.h.filter((t)=>!t[5]).length} von ${e.h.length} dabei`:`${e.lives} Leben`,mf=(e)=>e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:`${e} s`;function Gc(e,t){let n=e.h[t.you];if(!n)return[];return t.land.spots.filter((i)=>!Object.values(e.b).some((s)=>s[5]!==t.you&&Math.hypot(s[1]-i.x,s[2]-i.y)<6)).map((i)=>({...i,d:Math.hypot(i.x-n[0],i.y-n[1])})).sort((i,s)=>i.d-s.d)}var xf={defs:dr,hat:"stroh",muddy:!0,theme:ff,build:df,mobs:lf,map:Ga.savanne,fly:{sling:["stone",.5,1],mud:["mud",1.1,1],cata:["boulder",2.2,1.1],spear:["spear",.25,1],rapid:["stone",.35,.8],shard:["stone",.6,1.5],glue:["mud",1.1,1.2],slide:["mud",1.6,1.9],fire:["fire",2.2,1.7],crush:["boulder",2,1.7],harpoon:["spear",.2,1.4],volley:["spear",.3,.8],bees:["bees",.5,1],hornet:["bees",.4,1.3],swarm:["bees",.6,1.6],pitch:["fire",.8,.8],blaze:["fire",1,1.3],ember:["fire",.5,1]},more:uf,spark:["255,190,40","255,240,170"],burn:"Brand je Sekunde",info:(e)=>({title:e.final?"Das Urhorn ist da":e.herd?`Herde ${e.herd} von ${e.herds}`:"Die Suhle ist ruhig",text:e.herd>=e.herds?`noch ${mf(e.next)} durchhalten, ${pf(e)}`:`${e.herd?"nächste":"erste Herde"} in ${mf(e.next)}, ${pf(e)}`}),lab:(e,t)=>En(e,t,"shop").some((n)=>n[7]),tip(e,t){if(e.h[t.you][5]===2)return"Du bist raus, deine Burg kämpft weiter. Du kannst sie ausbauen und Vorräte verschenken.";let n=e.dead?-1:e.h.findIndex((i,s)=>i[5]&&s!==t.you);if(n>=0)return`${t.name(n)} sitzt in der Suhle. Stell dich 2 Sekunden in den hellen Kreis daneben.`;if(!En(e,t,"wall").length)return En(e,t,"mine").length||Gc(e,t)[0]?.d<5?"Gute Stelle. Mauer jetzt den Eingang zu: Bauen, dann Mauer.":"Lauf zu einer Nische mit Goldader, dort kannst du dich einmauern.";if(!En(e,t,"mine").length)return"Setz eine Goldmine auf die Ader. Ohne Gold keine Burg.";if(!En(e,t,"sling").length)return"Jetzt eine Steinschleuder hinter die Mauer, in die Nähe des Eingangs.";if(!En(e,t,"saw").length)return e.r[t.you][1]<40?"Holz wird knapp. Tipp auf einen Baum oder bau ein Sägewerk.":"Ein Sägewerk bringt laufend Holz.";if(t.panel.ups.length&&Object.values(e.b).every((i)=>i[5]!==t.you||!i[3]))return"Du kannst etwas ausbauen: Tipp das Gebäude an, oder Bauen und dann Ausbauen.";if(e.herd>=2&&En(e,t,"wall").some((i)=>i[3]===0))return"Tipp auf deine Mauer und bau sie aus. Die Nashörner werden stärker.";if(e.herd>=4&&!En(e,t,"shop").length)return"Die Werkstatt schaltet Katapult, Speerturm, Gong, Trommel und Forschung frei.";if(En(e,t,"sling").some((i)=>dr.builds[i[0]].into&&i[3]===2))return"Deine Schleuder ist ausgewachsen. Tipp sie an und wähl einen Ausbaupfad.";return""},may:(e,t,n,i,s)=>{let r=t.land.w/2;return Math.hypot(i+.5-r,s+.5-r)>pi+1&&Math.hypot(i+.5-e.ring[0],s+.5-e.ring[1])>2.2},grab:(e,t)=>e.h[t.you][5]===1?{text:"Tippen zum Ausbrechen",done:e.taps[t.you]/100,c:"tap"}:null,marks:(e,t)=>t.you>=0&&!En(e,t,"wall").length?Gc(e,t).slice(0,2).map((n)=>({x:n.x,y:n.y,c:"#a8f0ff"})):!e.dead&&e.h.some((n)=>n[5])?[{x:e.ring[0],y:e.ring[1],c:"#fff2a8"}]:[],overlay(e,t,n){let i=!e.dead&&e.h.some((o)=>o[5]),[s,r]=e.ring,a=performance.now()/1e3;if(i){if(t.ring(n,s,r,1.5,"#fff2a8",`rgba(255,236,140,${.2+Math.sin(a*4)*.08})`,4),e.help>0)t.ring(n,s,r,1.5*e.help,"#8dff8a","rgba(120,255,120,.35)",3);if(t.you>=0&&!e.h[t.you][5])t.guide(n,s,r,"Befreien","#fff2a8",.3)}if(t.you>=0&&!e.h[t.you][5]&&!En(e,t,"wall").length&&e.herd<3){for(let o of Gc(e,t).slice(0,2))if(o.d>4)t.guide(n,o.x,o.y,"Nische","#a8f0ff",.4);else for(let l of o.gates)if(!t.taken[l])t.ring(n,l%t.land.w+.5,Math.floor(l/t.land.w)+.5,.42,"#a8f0ff","rgba(150,230,255,.25)",2)}for(let o in e.m)if(e.m[o][0]===Zd&&t.you>=0)t.guide(n,e.m[o][1],e.m[o][2],"","#ff7a2a",3)},event(e,t,n){let[i,s,r]=e,a=n.you;if(i==="herd"){if(s===t.herds||s<4||(t.herds<=30?!0:s%10===0)||[4,6,9].includes(s))n.panel.toast(s===t.herds?"Das Urhorn kommt":`Herde ${s}`,s===t.herds?"Erlegt es oder haltet durch":s===1?"Ab hinter die Mauer!":s===4?"Rammböcke nehmen Anlauf auf Mauern":s===6?"Panzerbullen: Katapulte helfen":s===9?"Kolosse sind unterwegs":"");Nt("sawtooth",s===t.herds?70:105,s===t.herds?38:62,1.3,.22),Nt("sawtooth",158,90,1.1,.12,.08),n.stage.shake=Math.max(n.stage.shake,.7)}else if(i==="dash"){let o=t.m[s];if(o)n.float(o[1],o[2],"!","#ff5a3c",1.6),n.play(o[1],o[2],"sawtooth",130,260,.3,.16)}else if(i==="crash")n.stage.burst(s,.4,r,16,3.4,["#d8c29a","#a98a5c","#8a8276"],.18,.9),n.stage.shake=Math.min(1,n.stage.shake+.7*n.near(s,r)),n.play(s,r,"noise",500,50,.4,.3);else if(i==="bite"){let o=t.h[s];if(n.stage.burst(o[0],.7,o[1],10,2.6,["#ff5470","#ffd0d8"],.09,.6),s===a)mn(90),n.stage.shake=1,Nt("square",210,70,.25,.14)}else if(i==="boss")n.panel.toast("Ein Urhorn kommt","Es ist noch jung. Türme und Gong bremsen es");else if(i==="life")n.panel.toast(`Herde ${t.herd}`,`${s} Leben zurück, ihr habt ${t.lives}`);else if(i==="all")n.panel.toast("Alle gefangen",`Ihr kommt frei, aber das kostet ${s} Leben extra`),Nt("triangle",300,90,.8,.18);else if(i==="caught"&&t.dead){if(n.panel.toast(s===a?"Du bist raus":`${n.name(s)} ist raus`,s===a?"Deine Burg kämpft weiter, du kannst sie noch ausbauen":`${t.h.filter((o)=>!o[5]).length} sind noch dabei`),Nt("triangle",420,80,.9,.18),s===a)mn(400)}else if(i==="caught"){if(n.panel.toast(s===a?"Gefangen":`${n.name(s)} ist gefangen`,s===a?"Die anderen können dich befreien":"Der helle Kreis neben der Suhle befreit"),Nt("triangle",420,110,.6,.16),s===a)mn(250)}else if(i==="rescue")n.panel.toast("Befreit",`von ${n.name(s)}`),[523,659,784].forEach((o,l)=>Nt("triangle",o,o,.16,.12,l*.09));else if(i==="escape")n.panel.toast(s===a?"Ausgebrochen":`${n.name(s)} ist ausgebrochen`,s===a?"Lauf!":""),Nt("triangle",400,900,.3,.12);else if(i==="run"){let o=t.h[s];n.stage.burst(o[0],.1,o[1],8,1.8,["#e8d6ae"],.16,.5,2),n.play(o[0],o[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,523,659,784]:[330,277,220,165]).forEach((o,l)=>Nt("triangle",o,o,.3,.16,l*.16))},result(e,t){let n=e.h.map((s,r)=>r).sort((s,r)=>e.k[r][0]+e.k[r][2]*5-e.k[s][0]-e.k[s][2]*5),i=Math.floor(e.time/60);return{title:e.win?"Die Burg steht":"Überrannt",text:e.win?`${e.herds} Herden überstanden. Das Urhorn sucht sich eine andere Suhle.`:`Nach ${i} Minuten in Herde ${e.herd} war keiner mehr übrig.`,rows:n.map((s)=>({name:t.name(s),color:on[t.lobby.seats[s]?.color??7],value:`${e.k[s][0]} erlegt${e.k[s][2]?`, ${e.k[s][2]} befreit`:""}`}))}}},gf=new Map;function e_(e,t){if(e!=="map")return null;let n=gf.get(t);if(!n){let i=Kd(t,4,7),s=Cc(i,Ga[t]);gf.set(t,n=Ka(120,72,(r)=>r.drawImage(s,(s.width-120)/2,(s.height-72)/2,120,72,0,0,120,72)))}return Ka(120,72,(i)=>i.drawImage(n,0,0))}var Wa=new Rc(xf),t_=Wa.start.bind(Wa);Wa.start=(e,t)=>{xf.map=Ga[t.settings.map]??Ga.savanne,t_(e,t)};sh({id:"nashornalarm",title:"Nashornalarm",right:"buttons",view:Wa,preview:e_,how:["<b>Gemeinsam:</b> In der Mitte liegt eine Suhle, aus der immer größere Nashörner kommen. Haltet alle Herden durch oder erlegt am Ende das Urhorn.","<b>Einmauern:</b> Such dir eine Nische mit Goldader und mauere den Eingang zu. Ihr Siedler klettert über Mauern, Nashörner nicht.","<b>Laufen:</b> Links den Daumen auflegen und ziehen, oder auf den Boden tippen. Ein Tipp auf einen Baum fällt ihn.","<b>Bauen:</b> Baumenü öffnen, Gebäude wählen, Felder antippen. Mauern lassen sich als Linie ziehen.","<b>Ausbauen:</b> Auf ein eigenes Gebäude tippen, oder „Bauen“ und dann „Ausbauen“. Nach der letzten Grundstufe wählst du einen von zwei Wegen mit fünf weiteren Stufen. Wer in der Nähe steht, repariert von selbst.","<b>Gold und Holz</b> kommen aus Minen, Sägewerken und erlegten Nashörnern. Oben auf die Vorräte tippen, um etwas zu verschenken.","<b>Gefangen:</b> Wer keine Herzen mehr hat, landet in der Suhle. Ein Mitspieler befreit dich im hellen Kreis daneben, oder du brichst mit viel Tippen selbst aus. Ist „endgültig raus“ eingestellt, kommt niemand mehr frei, die Burg lässt sich aber weiter ausbauen.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
