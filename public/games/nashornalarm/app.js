function th(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);return{n:new DataView(t.buffer,t.byteOffset).getUint32(0),d:t.subarray(4)}}var eh=(e)=>typeof e==="object"&&e!==null;function qa(e,t){if(t===void 0)return e;if(!eh(t)||Array.isArray(t)||!eh(e))return t;let n=Array.isArray(e)?[...e]:{...e};for(let[i,s]of Object.entries(t))if(s===null)delete n[i];else n[i]=qa(n[i],s);return n}class xr{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(e){this.tickMs=e}push(e,t,n){if(this.queue.push({n:e,s:t}),this.late.push(n-e*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(e,t){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,t(this.b.s,this.b.n)},i=e-this.base-this.delay,s=Math.max(0,e-this.before);if(this.before=e,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}var nh=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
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
`;var $a=()=>window.live,Ya=()=>window.howFull,on=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Za=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],ih=["","leicht","mittel","schwer"],Qe=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),ti={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},sh=(e,t)=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),mn=(e)=>{try{navigator.vibrate?.(e)}catch{}},Zt=null,br=null,Ss=ti.get("kit-mute")==="1";function Ja(){if(!Zt)try{Zt=new AudioContext}catch{return}if(Zt.state!=="running")Zt.resume()}function Nt(e,t,n,i,s=.2,r=0){if(!Zt||Ss||Zt.state!=="running")return;let a=Zt.currentTime+r,o=Zt.createGain();if(o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(Zt.destination),e==="noise"){if(!br){br=Zt.createBuffer(1,Zt.sampleRate,Zt.sampleRate);let h=br.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=Zt.createBufferSource(),c=Zt.createBiquadFilter();l.buffer=br,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i)}else{let l=Zt.createOscillator();l.type=e,l.frequency.setValueAtTime(t,a),l.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(o),l.start(a),l.stop(a+i)}}function rh(e){let t=document.createElement("style");t.textContent=nh,document.head.prepend(t),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(D)=>document.querySelector(D),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),a=n("#pads"),o=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??ti.get("kit-pid")??sh(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))ti.set("kit-pid",d);let m=u?"tv"+sh(10,"abcdefghijkmnpqrstuvwxyz"):d,g=(h.get("name")??ti.get("kit-name")??"").slice(0,14),_=null,x=null,f=null,v=null,b=new xr(50),y="",S=!1,w=0,p=0,M=(D)=>{if(_?.readyState===1)_.send(JSON.stringify(D))};function T(){v=null,p=performance.now(),M({t:"sync"})}setInterval(()=>{if(document.hidden||!x?.running||_?.readyState!==1)p=performance.now();else if(performance.now()-p>3e3)T()},1e3);function I(){_=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${e.id}?${new URLSearchParams({pid:m,name:g,...u?{watch:"1"}:{}})}`),_.binaryType="arraybuffer",_.onopen=()=>{n("#net").hidden=!0},_.onmessage=(j)=>{try{D(j)}catch(q){if($a()?.fail(q," (Stand)"),v)T()}};let D=(j)=>{let q=typeof j.data==="string",le=q?JSON.parse(j.data):{t:"d",...th(j.data)};if(le.t==="lobby"){let we=x?.running;if(x=le,!x.running){if(f=v=null,we)c.close()}ce()}else if(le.t==="start")f=v=null,w=0,b=new xr(le.ms),S=!1,e.view.start(le,x),ce();else if(le.t==="s"||le.t==="d"&&v){let we=performance.now(),Ze=v=le.t==="s"?le.s:q?qa(v,le.d):e.patch(v,le.d);if(w=le.n,p=we,x&&x.you<0&&w%3===0)M({t:"got",got:w});if(b.push(le.n,Ze,we),P.got(we,q?j.data.length:j.data.byteLength),e.view.fresh?.(le.n,Ze,we),b.waiting>40)b.advance(we,R)}else if(le.t==="pong")P.pong(performance.now()-le.at)};_.onclose=()=>{n("#net").hidden=!1,setTimeout(I,1e3)}}function R(D,j){f=D;try{e.view.snap(D,x,j)}catch(q){$a()?.fail(q," (Ereignis)")}if(D.over!==S)S=D.over,setTimeout(ce,1200);if(e.view.buttons&&e.right==="buttons")Se(e.view.buttons(D))}let P={on:ti.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(D,j,q){if(D.push(j),D.length>q)D.shift()},got(D,j){if(this.last)this.keep(this.gaps,D-this.last,200),this.keep(this.sizes,j,200);this.last=D},pong(D){this.keep(this.pings,D,10)},frame(D,j){if(!this.on)return;if(this.keep(this.frames,j,120),D-this.asked>1e3)this.asked=D,M({t:"ping",at:performance.now()});if(D-this.shown<500||!this.frames.length)return;this.shown=D;let q=(we)=>we.reduce((Ze,F)=>Ze+F,0),le=(we)=>Math.round([...we].sort((Ze,F)=>Ze-F)[we.length>>1]??0);n("#meter").textContent=`Ping ${le(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(b.delay)} ms · ${Math.round(q(this.sizes)/Math.max(1,q(this.gaps)))} KB/s · ${Math.round(1e3/(q(this.frames)/this.frames.length))} Bilder/s`}};function U(){let D=new URL(location.href);if(g)D.searchParams.set("name",g),ti.set("kit-name",g);history.replaceState(null,"",D),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((j)=>j.json()).then((j)=>{let q=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(y=`${location.protocol}//${q&&j.advertisedHost?j.advertisedHost:location.host}/join`,x)ce()}).catch(()=>{}),I()}let L=(D)=>`<span class="dot" style="background:${D}"></span>`;function B(){r.innerHTML=`<section class="card door"><h1>${Qe(e.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${Qe(g)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let W=()=>{g=(n("#name")?.value??g).trim().slice(0,14)};function z(D,j){let q=D.seats[j],le=j===D.you,we=(q.team+1)%D.sides;return`<li class="${le?"me":""} ${q.on?"":"off"}">${le?`<button class="dot" style="background:${on[q.color]}" data-do="color" aria-label="Andere Farbe"></button>`:L(on[q.color])}
      <span class="who">${Qe(q.name)}</span>
      ${q.bot?D.boss?`<button data-do="bot" data-i="${j}" aria-label="Stärke ändern">${ih[q.bot]}</button>`:`<small>${ih[q.bot]}</small>`:""}
      ${D.teams&&!le&&D.boss?`<button data-do="move" data-i="${j}" aria-label="In ${Za[we].name} verschieben">⇄</button>`:""}
      ${D.boss&&!le?`<button data-do="kick" data-i="${j}" aria-label="${Qe(q.name)} entfernen">×</button>`:""}</li>`}let Q="",X=(D,j)=>{let q=Math.max(0,D.values.findIndex((le)=>le.v===j));return`<label class="slide"><output>${Qe(D.values[q].label)}</output><input type="range" data-slide="${D.key}" min="0" max="${D.values.length-1}" value="${q}" aria-label="${Qe(D.label)}" aria-valuetext="${Qe(D.values[q].label)}"></label>`},J=!1;r.addEventListener("input",(D)=>{let j=D.target,q=x?.options.find((we)=>we.key===j.dataset.slide);if(!q)return;J=!0;let le=q.values[Number(j.value)].label;j.previousElementSibling.textContent=le,j.setAttribute("aria-valuetext",le)}),r.addEventListener("change",(D)=>{let j=D.target,q=x?.options.find((le)=>le.key===j.dataset.slide);if(!q)return;J=!1,M({t:"set",key:q.key,v:q.values[Number(j.value)].v})});function be(D){if(J&&r.querySelector("[data-slide]"))return;let j=D.seats[D.you],q=D.seats.length>=D.max,le=D.seats.find((Ee)=>!Ee.bot&&Ee.on),we=(Ee)=>D.boss&&!q?`<button class="add" data-do="bot+" data-team="${Ee}">+ Computer</button>`:"",Ze=(Ee)=>D.seats.map((qe,de)=>!D.teams||qe.team===Ee?z(D,de):"").join("");if(!Q&&y&&"qrcode"in window){let Ee=window.qrcode(0,"M");Ee.addData(y),Ee.make(),Q=Ee.createSvgTag({cellSize:4,margin:2,scalable:!0})}let F=r.scrollTop,pt=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${Qe(e.title)}</h1></header>
      <div class="cols">
        <div class="seats">${D.teams?`<div class="teams">${Array.from({length:D.sides},(Ee,qe)=>`<div class="team" style="--team:${Za[qe].color}"><h2>${Za[qe].name}</h2><ul>${Ze(qe)}</ul>${j&&j.team!==qe?`<button class="add mine" data-do="team" data-team="${qe}">Hierher wechseln</button>`:""}${we(qe)}</div>`).join("")}</div>`:`<h2>Mit dabei (${D.seats.length} von ${D.max})</h2><ul>${Ze(0)}</ul>${we(0)}`}
          ${j?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${D.options.map((Ee)=>`<fieldset${D.boss?"":" disabled"}><legend>${Qe(Ee.label)}</legend><div class="pick${e.preview?.(Ee.key,Ee.values[0].v)?" maps":""}">${Ee.slider?X(Ee,D.settings[Ee.key]):Ee.values.map((qe)=>`<button data-do="set" data-key="${Ee.key}" data-v="${qe.v}" aria-pressed="${D.settings[Ee.key]===qe.v}"><span class="pre"></span>${Qe(qe.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${Q&&(u||D.boss)?`<div class="qr">${Q}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${D.error?`<p class="err">${Qe(D.error)}</p>`:""}${D.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${le?`${Qe(le.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${pt?" open":""}><summary>So wird gespielt</summary><ul>${e.how.map((Ee)=>`<li>${Ee}</li>`).join("")}</ul></details></section>`;for(let Ee of r.querySelectorAll("[data-do=set]")){let qe=e.preview?.(Ee.dataset.key,Ee.dataset.v);if(qe)Ee.querySelector(".pre").append(qe)}r.scrollTop=F}function ce(){let D=x;if(!D)return;let j=D.running&&!(f?.over&&S);if(a.hidden=!j||u||D.you<0,n("#menuBtn").hidden=!D.running,document.body.classList.toggle("playing",D.running),!D.running)return be(D);if(j||!f){r.innerHTML=D.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let q=e.view.result(f,D);if(!q)return;r.innerHTML=`<section class="card result"><h1>${Qe(q.title)}</h1><p>${Qe(q.text)}</p><ol>${q.rows.map((le)=>`<li>${L(le.color)}<span class="who">${Qe(le.name)}</span><b>${Qe(le.value)}</b></li>`).join("")}</ol>
      ${D.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function ee(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${Ss?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${P.on?"ausblenden":"einblenden"}</button>
      ${e.option?`<button data-do="option">${Qe(e.option.label())}</button>`:""}
      ${document.fullscreenEnabled||Ya()?'<button data-do="full">Vollbild</button>':""}
      ${x?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(D)=>{Ja();let j=D.target.closest("[data-do],#menuBtn");if(!j)return;let q=j.dataset,le=Number(q.i),we=Number(q.team);if(j.id==="menuBtn")return ee();if(q.do==="join")return W(),U();if(q.do==="mute")return Ss=!Ss,ti.set("kit-mute",Ss?"1":"0"),re();if(q.do==="option")return e.option?.next(),re();if(q.do==="meter")return P.on=!P.on,ti.set("kit-meter",P.on?"1":"0"),n("#meter").hidden=!P.on,c.close();if(q.do==="full"){if(Ya())return c.close(),Ya()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(q.do==="close")return c.close();if(q.do==="lobby")c.close();if(q.do==="set")return M({t:"set",key:q.key,v:q.v});M({t:q.do,i:le,team:we})});let re=()=>{c.close(),ee()},fe={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},Te=new Set;function Fe(D,j){let q=-1,le=0,we=0,Ze=D.querySelector("i"),F=D.querySelector("b"),pt=(qe,de)=>{let st=D.getBoundingClientRect();Ze.style.translate=`${le-st.left}px ${we-st.top}px`,F.style.translate=`${qe-st.left}px ${de-st.top}px`};D.addEventListener("pointerdown",(qe)=>{if(Ja(),q>=0)return;q=qe.pointerId;try{D.setPointerCapture(q)}catch{}le=qe.clientX,we=qe.clientY,D.classList.add("on"),pt(le,we),j(0,0,!0)}),D.addEventListener("pointermove",(qe)=>{if(qe.pointerId!==q)return;let de=qe.clientX-le,st=qe.clientY-we,Ge=Math.hypot(de,st),We=46;if(Ge>We)le+=de*(1-We/Ge),we+=st*(1-We/Ge),de*=We/Ge,st*=We/Ge;pt(qe.clientX,qe.clientY),j(de/We,st/We,!0)});let Ee=(qe)=>{if(qe.pointerId!==q)return;q=-1,D.classList.remove("on"),Ze.style.translate=F.style.translate="",j(0,0,!1)};D.addEventListener("pointerup",Ee),D.addEventListener("pointercancel",Ee),document.addEventListener("visibilitychange",()=>{if(document.hidden&&q>=0)Ee({pointerId:q})})}if(Fe(o,(D,j)=>{fe.x=D,fe.y=j}),e.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",Fe(l,(D,j,q)=>{fe.ax=D,fe.ay=j,fe.aiming=q});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[D,j]of[["#ba","aEdge"],["#bb","bEdge"]])n(D).addEventListener("pointerdown",(q)=>{q.preventDefault(),Ja(),fe[j]=!0,mn(12)})}let Se=(D)=>{let j=n("#ba"),q=n("#bb");if(j.textContent!==D.a)j.textContent=D.a;if(q.textContent!==D.b)q.textContent=D.b;q.classList.toggle("dim",!D.bOn)},tt=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(D)=>{if(tt()||!x?.running||c.open)return;if(D.code==="Space"||D.code.startsWith("Arrow"))D.preventDefault();if(D.repeat)return;if(Te.add(D.code),D.code==="Space")fe.aEdge=!0;if(D.code==="KeyE"||D.code==="ShiftLeft"||D.code==="ShiftRight"||D.code==="Enter")fe.bEdge=!0}),window.addEventListener("keyup",(D)=>Te.delete(D.code)),window.addEventListener("blur",()=>Te.clear()),window.addEventListener("pointermove",(D)=>{if(D.pointerType==="mouse")fe.mouse={x:D.clientX,y:D.clientY,down:!!(D.buttons&1)}}),window.addEventListener("pointerdown",(D)=>{if(D.pointerType==="mouse")fe.mouse={x:D.clientX,y:D.clientY,down:!0}}),window.addEventListener("pointerup",(D)=>{if(D.pointerType==="mouse"&&fe.mouse)fe.mouse.down=!1}),window.addEventListener("contextmenu",(D)=>{if(x?.running)D.preventDefault()}),document.addEventListener("touchmove",(D)=>{if(x?.running&&!c.open&&!D.target.closest?.(".card"))D.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(D)=>D.preventDefault());let $e=40,Ne="",Ke=0,ne=0;function he(D){if(!x?.running||x.you<0||!f)return;let j=Number(Te.has("KeyD")||Te.has("ArrowRight"))-Number(Te.has("KeyA")||Te.has("ArrowLeft")),q=Number(Te.has("KeyS")||Te.has("ArrowDown"))-Number(Te.has("KeyW")||Te.has("ArrowUp")),le={...fe,a:Te.has("Space")};if(j||q){let Ee=Math.hypot(j,q);le.x=j/Ee,le.y=q/Ee}let we=le.aEdge||le.bEdge,Ze=performance.now(),F={t:"in",...e.view.input(le)},pt=JSON.stringify(F);if(!we&&(pt===Ne||D-Ke<$e)&&D-Ke<150)return;if(Ne=pt,Ke=D,fe.aEdge=fe.bEdge=!1,_?.readyState===1)_.send(JSON.stringify({...F,q:++ne,got:w})),e.view.sent?.(ne,F,Ze)}let ue=performance.now();function ae(D){requestAnimationFrame(ae);let j=Math.min(.1,(D-ue)/1e3),q=Math.min(2,devicePixelRatio||1),le=innerWidth,we=innerHeight;if(P.frame(D,D-ue),ue=D,i.width!==Math.round(le*q)||i.height!==Math.round(we*q))i.width=Math.round(le*q),i.height=Math.round(we*q);s.setTransform(q,0,0,q,0,0),s.clearRect(0,0,le,we),he(D);let Ze=x?.running?b.advance(performance.now(),R):null;if(Ze===null||!b.a||!b.b)return;let F=we>le&&!a.hidden;try{e.view.draw(s,{x:0,y:0,w:le,h:F?we-Math.min(we*.4,300):we},b.a.s,b.b.s,Ze,j)}catch(pt){i.width=0,$a()?.fail(pt," (Zeichnen)")}}if(n("#meter").hidden=!P.on,requestAnimationFrame(ae),window.kit={ctl:fe,send:M,get lobby(){return x},get snap(){return f}},u||g)U();else B()}var bi=(e,t,n)=>e+(t-e)*n,Ka=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function Gi(e,t){let n=parseInt(e.slice(1),16),i=(s)=>Math.round(t<0?s*(1+t):s+(255-s)*t);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function ja(e,t,n){let i=document.createElement("canvas");return i.width=e,i.height=t,n(i.getContext("2d")),i}function Wi(e,t,n,i,s,r,a="system-ui, sans-serif"){e.font=`700 ${s}px ${a}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=s*.3,e.strokeStyle="rgba(10,10,14,.75)",e.strokeText(t,n,i),e.fillStyle=r,e.fillText(t,n,i)}var zh="188";var Hh=0,Io=1,Gh=2;var Os=1,Zr=2,os=3,ls=0,jt=1,Ln=2,Ai=0,ks=1,Po=2,Lo=3,Do=4,Wh=5;var cs=100,Vh=101,Xh=102,qh=103,$h=104,Yh=200,Zh=201,Jh=202,Kh=203,jh=204,Qh=205,eu=206,tu=207,nu=208,iu=209,su=210,ru=211,au=212,ou=213,lu=214,cu=0,hu=1,uu=2,No=3,du=4,fu=5,pu=6,mu=7,gu=0,xu=1,bu=2,Dn=0,Uo=1,Fo=2,Oo=3,Bs=4,ko=5,Bo=6,zo=7;var Ri=301,oi=302,zs=303,Hs=304,Gs=1e3,Jr=1001,_u=1002,rn=1003,Kr=1004;var Ho=1005;var cn=1006,yu=1007;var hs=1008;var yn=1009,vu=1010,Mu=1011,Ws=1012,Go=1013,li=1014,Nn=1015,Un=1016,Wo=1017,Vo=1018,Ci=1020,Su=35902,wu=35899,Eu=1021,Tu=1022,$n=1023,Ii=1026,Yn=1027,Au=1028,Xo=1029,Pi=1030,qo=1031;var $o=1033,jr=33776,Qr=33777,ea=33778,ta=33779,Yo=35840,Zo=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,el=37496,tl=37488,nl=37489,na=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,bl=36492,_l=36494,yl=36495,vl=36283,Ml=36284,ia=36285,Sl=36286;var wl=3201;var El=0,Ru=1,Li="",Vs="srgb",Tl="srgb-linear",Al="linear",_t="srgb";var Cu=512,Iu=513,Pu=514,Rl=515,Lu=516,Du=517,Cl=518,Il=519;var Pl=35048;var Ll="300 es",Dl=2e3;function Ef(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Tf.Float16Array=Float16Array;function Af(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ds(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Nu(){let e=Ds("canvas");return e.style.display="block",e}var ah={},rs=null;function Nl(...e){let t="THREE."+e.shift();if(rs)rs("log",t,...e);else console.log(t,...e)}function Uu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Je(...e){e=Uu(e);let t="THREE."+e.shift();if(rs)rs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ye(...e){e=Uu(e);let t="THREE."+e.shift();if(rs)rs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function In(...e){let t=e.join(" ");if(t in ah)return;ah[t]=!0,Je(...e)}function Fu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ou={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Zn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,$r=180/Math.PI;function us(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+"-"+Vt[t&255]+Vt[t>>8&255]+"-"+Vt[t>>16&15|64]+Vt[t>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function Rf(e,t){return(e%t+t)%t}function eo(e,t,n){return(1-n)*e+n*t}function sa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Ul(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Ul(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function If(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Ul(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],g=s[r+3];if(h!==g||o!==u||l!==d||c!==m){let _=o*u+l*d+c*m+h*g;if(_<0)u=-u,d=-d,m=-m,g=-g,_=-_;let x=1-a;if(_<.9995){let f=Math.acos(_),v=Math.sin(f);x=Math.sin(x*f)/v,a=Math.sin(a*f)/v,o=o*x+u*a,l=l*x+d*a,c=c*x+m*a,h=h*x+g*a}else{o=o*x+u*a,l=l*x+d*a,c=c*x+m*a,h=h*x+g*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*d-l*u,e[t+1]=o*m+c*u+l*h-a*d,e[t+2]=l*m+c*d+a*u-o*h,e[t+3]=c*m-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var to=new O,oh=new qt;class et{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],g=i[0],_=i[3],x=i[6],f=i[1],v=i[4],b=i[7],y=i[2],S=i[5],w=i[8];return s[0]=r*g+a*f+o*y,s[3]=r*_+a*v+o*S,s[6]=r*x+a*b+o*w,s[1]=l*g+c*f+h*y,s[4]=l*_+c*v+h*S,s[7]=l*x+c*b+h*w,s[2]=u*g+d*f+m*y,s[5]=u*_+d*v+m*S,s[8]=u*x+d*b+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var no=new et,lh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:lh,fromXYZ:ch,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:lh,fromXYZ:ch,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=Pf();function qn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ss(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vi;class Fl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Vi===void 0)Vi=Ds("canvas");Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=qn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(qn(t[n]/255)*255);else t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Lf=0;class Xs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(io(i[r].image));else s.push(io(i[r]))}else s=io(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function io(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Fl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Je("Texture: Unable to serialize Texture."),{}}var Df=0,so=new O;class Bt extends Zn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Bt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=us(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class St{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],m=o[9],g=o[2],_=o[6],x=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+_)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,y=(x+1)/2,S=(c+u)/4,w=(h+g)/4,p=(m+_)/4;if(v>b&&v>y)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=S/n,s=w/n;else if(b>y)if(b<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(b),n=S/i,s=p/i;else if(y<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=p/s;return this.set(n,i,s,t),this}let f=Math.sqrt((_-m)*(_-m)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(_-m)/f,this.y=(h-g)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ol extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ra extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kl extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class dt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,g,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=o,x[2]=l,x[6]=c,x[10]=h,x[14]=u,x[3]=d,x[7]=m,x[11]=g,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),r=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-a*o,t[2]=g-u*l,t[6]=m+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,m=l*c,g=l*h;t[0]=u+g*a,t[4]=m*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-m,t[6]=g+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,m=l*c,g=l*h;t[0]=u-g*a,t[4]=-r*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*c,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,m=a*c,g=a*h;t[0]=o*c,t[4]=m*l-d,t[8]=u*l+g,t[1]=o*h,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=g-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-g*h}else if(e.order==="XZY"){let u=r*o,d=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nf,e,Uf)}lookAt(e,t,n){let i=this.elements;if(tn.subVectors(e,t),tn.lengthSq()===0)tn.z=1;if(tn.normalize(),ni.crossVectors(n,tn),ni.lengthSq()===0){if(Math.abs(n.z)===1)tn.x+=1e-4;else tn.z+=1e-4;tn.normalize(),ni.crossVectors(n,tn)}return ni.normalize(),_r.crossVectors(tn,ni),i[0]=ni.x,i[4]=_r.x,i[8]=tn.x,i[1]=ni.y,i[5]=_r.y,i[9]=tn.y,i[2]=ni.z,i[6]=_r.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],g=n[6],_=n[10],x=n[14],f=n[3],v=n[7],b=n[11],y=n[15],S=i[0],w=i[4],p=i[8],M=i[12],T=i[1],I=i[5],R=i[9],P=i[13],U=i[2],L=i[6],B=i[10],W=i[14],z=i[3],Q=i[7],X=i[11],J=i[15];return s[0]=r*S+a*T+o*U+l*z,s[4]=r*w+a*I+o*L+l*Q,s[8]=r*p+a*R+o*B+l*X,s[12]=r*M+a*P+o*W+l*J,s[1]=c*S+h*T+u*U+d*z,s[5]=c*w+h*I+u*L+d*Q,s[9]=c*p+h*R+u*B+d*X,s[13]=c*M+h*P+u*W+d*J,s[2]=m*S+g*T+_*U+x*z,s[6]=m*w+g*I+_*L+x*Q,s[10]=m*p+g*R+_*B+x*X,s[14]=m*M+g*P+_*W+x*J,s[3]=f*S+v*T+b*U+y*z,s[7]=f*w+v*I+b*L+y*Q,s[11]=f*p+v*R+b*B+y*X,s[15]=f*M+v*P+b*W+y*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],g=e[7],_=e[11],x=e[15],f=o*d-l*u,v=a*d-l*h,b=a*u-o*h,y=r*d-l*c,S=r*u-o*c,w=r*h-a*c;return t*(g*f-_*v+x*b)-n*(m*f-_*y+x*S)+i*(m*v-g*y+x*w)-s*(m*b-g*S+_*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],g=e[13],_=e[14],x=e[15],f=t*a-n*r,v=t*o-i*r,b=t*l-s*r,y=n*o-i*a,S=n*l-s*a,w=i*l-s*o,p=c*g-h*m,M=c*_-u*m,T=c*x-d*m,I=h*_-u*g,R=h*x-d*g,P=u*x-d*_,U=f*P-v*R+b*I+y*T-S*M+w*p;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/U;return e[0]=(a*P-o*R+l*I)*L,e[1]=(i*R-n*P-s*I)*L,e[2]=(g*w-_*S+x*y)*L,e[3]=(u*S-h*w-d*y)*L,e[4]=(o*T-r*P-l*M)*L,e[5]=(t*P-i*T+s*M)*L,e[6]=(_*b-m*w-x*v)*L,e[7]=(c*w-u*b+d*v)*L,e[8]=(r*R-a*T+l*p)*L,e[9]=(n*T-t*R-s*p)*L,e[10]=(m*S-g*b+x*f)*L,e[11]=(h*b-c*S-d*f)*L,e[12]=(a*M-r*I-o*p)*L,e[13]=(t*I-n*M+i*p)*L,e[14]=(g*v-m*y-_*f)*L,e[15]=(c*y-h*v+u*f)*L,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,m=s*h,g=r*c,_=r*h,x=a*h,f=o*l,v=o*c,b=o*h,{x:y,y:S,z:w}=n;return i[0]=(1-(g+x))*y,i[1]=(d+b)*y,i[2]=(m-v)*y,i[3]=0,i[4]=(d-b)*S,i[5]=(1-(u+x))*S,i[6]=(_+f)*S,i[7]=0,i[8]=(m+v)*w,i[9]=(_-f)*w,i[10]=(1-(u+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;gn.copy(this);let l=1/r,c=1/a,h=1/o;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=c,gn.elements[5]*=c,gn.elements[6]*=c,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2e3)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2e3)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Xi=new O,gn=new dt,Nf=new O(0,0,0),Uf=new O(1,1,1),ni=new O,_r=new O,tn=new O,hh=new dt,uh=new qt;class sn{constructor(e=0,t=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class aa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Ff=0,dh=new O,qi=new qt,zn=new dt,yr=new O,ws=new O,Of=new O,kf=new qt,fh=new O(1,0,0),ph=new O(0,1,0),mh=new O(0,0,1),gh={type:"added"},Bf={type:"removed"},$i={type:"childadded",child:null},ro={type:"childremoved",child:null},ao=!0,oo=!0;class Kt extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();let e=new O,t=new sn,n=new qt,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new et}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)yr.copy(e);else yr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)zn.lookAt(ws,yr,this.up);else zn.lookAt(yr,ws,this.up);if(this.quaternion.setFromRotationMatrix(zn),i)zn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(zn),this.quaternion.premultiply(qi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ye("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),$i.child=e,this.dispatchEvent($i),$i.child=null;else Ye("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),ro.child=e,this.dispatchEvent(ro),ro.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld);return e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo=e}}Kt.DEFAULT_UP=new O(0,1,0);class Pn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var zf={type:"move"};class qs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),x=this._getHandJoint(l,g);if(_!==null)x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius;x.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(zf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function lo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Rf(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=lo(r,s,e+.3333333333333333),this.g=lo(r,s,e),this.b=lo(r,s,e-.3333333333333333)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ku[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Je("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(Xt.copy(this),e),Math.round(ot(Xt.r*255,0,255))*65536+Math.round(ot(Xt.g*255,0,255))*256+Math.round(ot(Xt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Xt.copy(this),t);let{r:n,g:i,b:s}=Xt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e="srgb"){ht.workingToColorSpace(Xt.copy(this),e);let{r:t,g:n,b:i}=Xt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(xn),e.getHSL(_i),xn.s===0)xn.h=_i.h;if(_i.s===0)_i.h=xn.h;let n=eo(xn.h,_i.h,t),i=eo(xn.s,_i.s,t),s=eo(xn.l,_i.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Xt=new Ue;Ue.NAMES=ku;class $s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new $s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oa extends Kt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var bn=new O,Hn=new O,co=new O,Gn=new O,Yi=new O,Zi=new O,xh=new O,ho=new O,uo=new O,fo=new O,po=new St,mo=new St,go=new St;class Xn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){bn.subVectors(i,t),Hn.subVectors(n,t),co.subVectors(e,t);let r=bn.dot(bn),a=bn.dot(Hn),o=bn.dot(co),l=Hn.dot(Hn),c=Hn.dot(co),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,m=(r*c-a*o)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Gn)===null)return!1;return Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Gn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Gn.x),o.addScaledVector(r,Gn.y),o.addScaledVector(a,Gn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(po,s.x),r.addScaledVector(mo,s.y),r.addScaledVector(go,s.z),r}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Hn.subVectors(e,t),bn.cross(Hn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Yi.subVectors(i,n),Zi.subVectors(s,n),ho.subVectors(e,n);let o=Yi.dot(ho),l=Zi.dot(ho);if(o<=0&&l<=0)return t.copy(n);uo.subVectors(e,i);let c=Yi.dot(uo),h=Zi.dot(uo);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Yi,r);fo.subVectors(e,s);let d=Yi.dot(fo),m=Zi.dot(fo);if(m>=0&&d<=m)return t.copy(s);let g=d*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Zi,a);let _=c*m-d*h;if(_<=0&&h-c>=0&&d-m>=0)return xh.subVectors(s,i),a=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(xh,a);let x=1/(_+g+u);return r=g*x,a=u*x,t.copy(n).addScaledVector(Yi,r).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,_n);else _n.fromBufferAttribute(s,r);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();vr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();vr.copy(n.boundingBox)}vr.applyMatrix4(e.matrixWorld),this.union(vr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Es),Mr.subVectors(this.max,Es),Ji.subVectors(e.a,Es),Ki.subVectors(e.b,Es),ji.subVectors(e.c,Es),!xo(Hf,Ji,Ki,ji,Mr))return!1;ii.subVectors(Ki,Ji),si.subVectors(ji,Ki),yi.subVectors(Ji,ji);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-yi.z,yi.y,ii.z,0,-ii.x,si.z,0,-si.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-si.y,si.x,0,-yi.y,yi.x,0];if(!xo(t,Ji,Ki,ji,Mr))return!1;return Sr.crossVectors(ii,si),t=[Sr.x,Sr.y,Sr.z],xo(t,Ji,Ki,ji,Mr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Wn=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,vr=new Jn,Ji=new O,Ki=new O,ji=new O,ii=new O,si=new O,yi=new O,Es=new O,Mr=new O,Sr=new O,vi=new O,Hf=[1,0,0,0,1,0,0,0,1];function xo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){vi.fromArray(e,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=n.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pt=new O,wr=new me,Gf=0;class zt extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.array)}}class la extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ca extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Wf=new Jn,Ts=new O,bo=new O;class Di{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Wf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(bo)),this.expandByPoint(Ts.copy(e.center).sub(bo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Vf=0,ln=new dt,_o=new Kt,Qi=new O,nn=new Jn,As=new Jn,An=new O,Er=new O,Tr=new O;class Tt extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Ef(e)?ca:la)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Jn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(nn.setFromBufferAttribute(s),this.morphTargetsRelative)Er.addVectors(this.boundingBox.min,nn.min),Tr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Tr);else this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(As.setFromBufferAttribute(a),this.morphTargetsRelative)Er.addVectors(nn.min,As.min),Tr.addVectors(nn.max,As.max),nn.expandByPoint(Er),nn.expandByPoint(Tr);else nn.expandByPoint(As.min),nn.expandByPoint(As.max)}nn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)An.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(An));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(An.fromBufferAttribute(a,l),o)Qi.fromBufferAttribute(e,l),An.add(Qi);i=Math.max(i,n.distanceToSquared(An))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new O,o[M]=new O;let c=new O,h=new O,u=new O,d=new me,m=new me,g=new me,_=new O,x=new O;function f(M,T,I){l[M]=l[T]=l[I]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,T),g.fromBufferAttribute(s,I),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);if(!isFinite(R))return;_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),x.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[M].add(_),a[T].add(_),a[I].add(_),o[M].add(x),o[T].add(x),o[I].add(x)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let M=0,T=v.length;M<T;++M){let I=v[M],{start:R,count:P}=I;for(let U=R,L=Math.min(e.count,R+P);U<L;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new O,y=new O,S=new O,w=new O;function p(M){S.fromBufferAttribute(i,M),w.copy(S);let T=a[M];if(b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),b.lengthSq()===0){if(Math.abs(w.x)<.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(w,b).normalize()}y.crossVectors(w,T);let R=y.dot(o[M])<0?-1:1;r.setXYZW(M,b.x,b.y,b.z,R)}for(let M=0,T=n.count;M<T;++M)if(l[M])p(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),g=e.getX(u+1),_=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,m=0;for(let g=0,_=o.length;g<_;g++){if(a.isInterleavedBufferAttribute)d=o[g]*a.data.stride+a.offset;else d=o[g]*c;for(let x=0;x<c;x++)u[m++]=l[d++]}return new zt(u,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Tt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var yo=new O,Xf=new O,qf=new et;class Cn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yo.subVectors(n,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(yo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qf.getNormalMatrix(e),i=this.coplanarPoint(yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var $f=0;class ci extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=us(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ue().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Cn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new me().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Vn=new O,vo=new O,Ar=new O,Rr=new O;class Bl{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){vo.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(vo);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ar),a=Rr.dot(this.direction),o=-Rr.dot(Ar),l=Rr.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*o-a,u=r*a-o,m=s*c,h>=0)if(u>=-m)if(u<=m){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-m)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(vo).addScaledVector(Ar,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,m=t.x-r.x,g=t.y-r.y,_=t.z-r.z,x=n.x-r.x,f=n.y-r.y,v=n.z-r.z,b=Math.abs(o),y=Math.abs(l),S=Math.abs(c),w,p,M,T,I,R,P,U,L,B,W,z;if(b>=y&&b>=S)if(M=o,R=h,L=m,z=x,o>=0)w=l,p=c,T=u,I=d,P=g,U=_,B=f,W=v;else w=c,p=l,T=d,I=u,P=_,U=g,B=v,W=f;else if(y>=S)if(M=l,R=u,L=g,z=f,l>=0)w=c,p=o,T=d,I=h,P=_,U=m,B=v,W=x;else w=o,p=c,T=h,I=d,P=m,U=_,B=x,W=v;else if(M=c,R=d,L=_,z=v,c>=0)w=o,p=l,T=h,I=u,P=m,U=g,B=x,W=f;else w=l,p=o,T=u,I=h,P=g,U=m,B=f,W=x;if(M===0)return null;let Q=w/M,X=p/M,J=1/M,be=T-Q*R,ce=I-X*R,ee=P-Q*L,re=U-X*L,fe=B-Q*z,Te=W-X*z,Fe=fe*re-Te*ee,Se=be*Te-ce*fe,tt=ee*ce-re*be;if(i){if(Fe<0||Se<0||tt<0)return null}else if((Fe<0||Se<0||tt<0)&&(Fe>0||Se>0||tt>0))return null;let $e=Fe+Se+tt;if($e===0)return null;let Ne=J*(Fe*R+Se*L+tt*z);if($e>0?Ne<0:Ne>0)return null;return this.at(Ne/$e,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zl extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var bh=new dt,Mi=new Bl,Cr=new Di,_h=new O,Ir=new O,Pr=new O,Lr=new O,yh=new O,vh=new O,Mh=new O,Dr=new me,Nr=new me,Ur=new me,Mo=new St,Fr=new St,Sh=new O,Or=new O;class Ht extends Kt{constructor(e=new Tt,t=new zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Fr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Mo.fromBufferAttribute(r[l],t),a)Fr.addScaledVector(Mo,h);else Fr.addScaledVector(Mo.sub(n),h)}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Mi.copy(e.ray).recast(e.near),Cr.containsPoint(Mi.origin)===!1){if(Mi.intersectSphere(Cr,_h)===null)return;if(Mi.origin.distanceToSquared(_h)>(e.far-e.near)**2)return}if(bh.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(bh),n.boundingBox!==null){if(Mi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Mi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let _=u[m],x=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=a.getX(b),w=a.getX(b+1),p=a.getX(b+2);if(i=kr(this,x,e,n,l,c,h,S,w,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let _=m,x=g;_<x;_+=3){let f=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);if(i=kr(this,r,e,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let _=u[m],x=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=b,w=b+1,p=b+2;if(i=kr(this,x,e,n,l,c,h,S,w,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=m,x=g;_<x;_+=3){let f=_,v=_+1,b=_+2;if(i=kr(this,r,e,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Yf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Or.copy(o),Or.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Or);if(c<n.near||c>n.far)return null;return{distance:c,point:Or.clone(),object:e}}function kr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ir),e.getVertexAttribute("position",l,Pr),e.getVertexAttribute("position",c,Lr);let h=Yf(e,t,n,i,Ir,Pr,Lr,Sh);if(h){let u=new O;if(Xn.getBarycoord(Sh,Ir,Pr,Lr,u),s)e.getVertexAttribute("uv",o,Dr),e.getVertexAttribute("uv",l,Nr),e.getVertexAttribute("uv",c,Ur),h.uv=new me().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z);if(r)e.getVertexAttribute("uv1",o,Dr),e.getVertexAttribute("uv1",l,Nr),e.getVertexAttribute("uv1",c,Ur),h.uv1=new me().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z);if(a){if(e.getVertexAttribute("normal",o,yh),e.getVertexAttribute("normal",l,vh),e.getVertexAttribute("normal",c,Mh),h.normal=new O().addScaledVector(yh,u.x).addScaledVector(vh,u.y).addScaledVector(Mh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Xn.getNormal(Ir,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}class ha extends Bt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var es=new dt,wh=new dt,Br=[],Eh=new Jn,Zf=new dt,Rs=new Ht,Cs=new Di;class Ys extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zf)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Jn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Eh.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Di;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Cs.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,es),wh.multiplyMatrices(n,es),Rs.matrixWorld=wh,Rs.raycast(e,Br);for(let r=0,a=Br.length;r<a;r++){let o=Br[r];o.instanceId=s,o.object=this,t.push(o)}Br.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Si=new Di,Jf=new me(.5,.5),zr=new O;class Ei{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,s=new Cn,r=new Cn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],_=s[10],x=s[11],f=s[12],v=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,x-m,y-f).normalize(),i[1].setComponents(l+r,d+c,x+m,y+f).normalize(),i[2].setComponents(l+a,d+h,x+g,y+v).normalize(),i[3].setComponents(l-a,d-h,x-g,y-v).normalize(),n)i[4].setComponents(o,u,_,b).normalize(),i[5].setComponents(l-o,d-u,x-_,y-b).normalize();else if(i[4].setComponents(l-o,d-u,x-_,y-b).normalize(),t===2e3)i[5].setComponents(l+o,d+u,x+_,y+b).normalize();else if(t===2001)i[5].setComponents(o,u,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){Si.center.set(0,0,0);let t=Jf.distanceTo(e.center);return Si.radius=.7071067811865476+t,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Th=new dt;class ua{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Th.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ei;n[i].setFromProjectionMatrix(Th,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ei;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ua().copy(this)}}class da extends Bt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Bt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi extends Bt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fa extends hi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pa extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends Tt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2));function m(g,_,x,f,v,b,y,S,w,p,M){let T=b/w,I=y/p,R=b/2,P=y/2,U=S/2,L=w+1,B=p+1,W=0,z=0,Q=new O;for(let X=0;X<B;X++){let J=X*I-P;for(let be=0;be<L;be++){let ce=be*T-R;Q[g]=ce*f,Q[_]=J*v,Q[x]=U,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[_]=0,Q[x]=S>0?1:-1,c.push(Q.x,Q.y,Q.z),h.push(be/w),h.push(1-X/p),W+=1}}for(let X=0;X<p;X++)for(let J=0;J<w;J++){let be=u+J+L*X,ce=u+J+L*(X+1),ee=u+(J+1)+L*(X+1),re=u+(J+1)+L*X;o.push(be,ce,re),o.push(ce,ee,re),z+=6}a.addGroup(d,z,M),d+=z,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kn extends Tt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],m=0,g=[],_=n/2,x=0;if(f(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function f(){let b=new O,y=new O,S=0,w=(t-e)/n;for(let p=0;p<=s;p++){let M=[],T=p/s,I=T*(t-e)+e;for(let R=0;R<=i;R++){let P=R/i,U=P*o+a,L=Math.sin(U),B=Math.cos(U);y.x=I*L,y.y=-T*n+_,y.z=I*B,h.push(y.x,y.y,y.z),b.set(L,w,B).normalize(),u.push(b.x,b.y,b.z),d.push(P,1-T),M.push(m++)}g.push(M)}for(let p=0;p<i;p++)for(let M=0;M<s;M++){let T=g[M][p],I=g[M+1][p],R=g[M+1][p+1],P=g[M][p+1];if(e>0||M!==0)c.push(T,I,P),S+=3;if(t>0||M!==s-1)c.push(I,R,P),S+=3}l.addGroup(x,S,0),x+=S}function v(b){let y=m,S=new me,w=new O,p=0,M=b===!0?e:t,T=b===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,_*T,0),u.push(0,T,0),d.push(.5,.5),m++;let I=m;for(let R=0;R<=i;R++){let U=R/i*o+a,L=Math.cos(U),B=Math.sin(U);w.x=M*B,w.y=_*T,w.z=M*L,h.push(w.x,w.y,w.z),u.push(0,T,0),S.x=L*.5+.5,S.y=B*.5*T+.5,d.push(S.x,S.y),m++}for(let R=0;R<i;R++){let P=y+R,U=I+R;if(b===!0)c.push(U,U+1,P);else c.push(U+1,U,P);p+=3}l.addGroup(x,p,b===!0?1:2),x+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends Kn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Js(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ma extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(s.slice(),3)),this.setAttribute("uv",new bt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let v=new O,b=new O,y=new O;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],b),d(t[S+2],y),o(v,b,y,f)}function o(f,v,b,y){let S=y+1,w=[];for(let p=0;p<=S;p++){w[p]=[];let M=f.clone().lerp(b,p/S),T=v.clone().lerp(b,p/S),I=S-p;for(let R=0;R<=I;R++)if(R===0&&p===S)w[p][R]=M;else w[p][R]=M.clone().lerp(T,R/I)}for(let p=0;p<S;p++)for(let M=0;M<2*(S-p)-1;M++){let T=Math.floor(M/2);if(M%2===0)u(w[p][T+1]),u(w[p+1][T]),u(w[p][T]);else u(w[p][T+1]),u(w[p+1][T+1]),u(w[p+1][T])}}function l(f){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(f),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function c(){let f=new O;for(let v=0;v<s.length;v+=3){f.x=s[v+0],f.y=s[v+1],f.z=s[v+2];let b=_(f)/2/Math.PI+.5,y=x(f)/Math.PI+.5;r.push(b,1-y)}m(),h()}function h(){for(let f=0;f<r.length;f+=6){let v=r[f+0],b=r[f+2],y=r[f+4],S=Math.max(v,b,y),w=Math.min(v,b,y);if(S>.9&&w<.1){if(v<.2)r[f+0]+=1;if(b<.2)r[f+2]+=1;if(y<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,v){let b=f*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let f=new O,v=new O,b=new O,y=new O,S=new me,w=new me,p=new me;for(let M=0,T=0;M<s.length;M+=9,T+=6){f.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),S.set(r[T+0],r[T+1]),w.set(r[T+2],r[T+3]),p.set(r[T+4],r[T+5]),y.copy(f).add(v).add(b).divideScalar(3);let I=_(y);g(S,T+0,f,I),g(w,T+2,v,I),g(p,T+4,b,I)}}function g(f,v,b,y){if(y<0&&f.x===1)r[v]=f.x-1;if(b.x===0&&b.z===0)r[v]=y/2/Math.PI+.5}function _(f){return Math.atan2(f.z,-f.x)}function x(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.vertices,e.indices,e.radius,e.detail)}}class Ks extends ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new me:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new dt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ot(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,m))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ot(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class js extends un{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new me){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hl extends js{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Ah=new O,Rh=new O,So=new Gl,wo=new Gl,Eo=new Gl;class Wl extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Rh.subVectors(i[0],i[1]).add(i[0]),l=Rh;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Ah.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ah;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(g<1e-4)g=1;if(m<1e-4)m=g;if(_<1e-4)_=g;So.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,g,_),wo.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,g,_),Eo.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,g,_)}else if(this.curveType==="catmullrom")So.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),wo.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Eo.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(So.calc(o),wo.calc(o),Eo.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ch(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Kf(e,t){let n=1-e;return n*n*t}function jf(e,t){return 2*(1-e)*e*t}function Qf(e,t){return e*e*t}function Ps(e,t,n,i){return Kf(e,t)+jf(e,n)+Qf(e,i)}function ep(e,t){let n=1-e;return n*n*n*t}function tp(e,t){let n=1-e;return 3*n*n*e*t}function np(e,t){return 3*(1-e)*e*e*t}function ip(e,t){return e*e*e*t}function Ls(e,t,n,i,s){return ep(e,t)+tp(e,n)+np(e,i)+ip(e,s)}class ga extends un{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ls(e,i.x,s.x,r.x,a.x),Ls(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vl extends un{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ls(e,i.x,s.x,r.x,a.x),Ls(e,i.y,s.y,r.y,a.y),Ls(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xa extends un{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xl extends un{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ba extends un{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ps(e,i.x,s.x,r.x),Ps(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ql extends un{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ps(e,i.x,s.x,r.x),Ps(e,i.y,s.y,r.y),Ps(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _a extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ch(a,o.x,l.x,c.x,h.x),Ch(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new me().fromArray(i))}return this}}var Ao=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Wl,CubicBezierCurve:ga,CubicBezierCurve3:Vl,EllipseCurve:js,LineCurve:xa,LineCurve3:Xl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:ql,SplineCurve:_a});class $l extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ao[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Yr extends $l{constructor(e){if(super(),this.type="Path",this.currentPoint=new me,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ba(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new ga(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new js(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qs extends Yr{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yr().fromJSON(i))}return this}}function sp(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Bu(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=cp(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let m=e[d],g=e[d+1];if(m<o)o=m;if(g<l)l=g;if(m>h)h=m;if(g>u)u=g}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ns(r,a,n,o,l,c,0),a}function Bu(e,t,n,i,s){let r;if(s===yp(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Ih(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Ih(a/i|0,e[a],e[a+1],r);if(r&&as(r,r.next))Fs(r),r=r.next;return r}function Ti(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(as(n,n.next)||wt(n.prev,n,n.next)===0)){if(Fs(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ns(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)pp(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?ap(e,i,s,r):rp(e)){t.push(l.i,e.i,c.i),Fs(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Ns(Ti(e),t,n,i,s,r,1);else if(a===1)e=op(Ti(e),t),Ns(e,t,n,i,s,r,2);else if(a===2)lp(e,t,n,i,s,r);break}}}function rp(e){let t=e.prev,n=e,i=e.next;if(wt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Is(s,o,r,l,a,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ap(e,t,n,i){let s=e.prev,r=e,a=e.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),x=Math.max(h,u,d),f=Ro(m,g,t,n,i),v=Ro(_,x,t,n,i),{prevZ:b,nextZ:y}=e;while(b&&b.z>=f&&y&&y.z<=v){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Is(o,h,l,u,c,d,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,y.x>=m&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Is(o,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(b&&b.z>=f){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Is(o,h,l,u,c,d,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(y&&y.z<=v){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Is(o,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function op(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!as(i,s)&&Hu(i,n,n.next,s)&&Us(i,s)&&Us(s,i))t.push(i.i,n.i,s.i),Fs(n),Fs(n.next),n=e=s;n=n.next}while(n!==e);return Ti(n)}function lp(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&xp(a,o)){let l=Gu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Ns(a,t,n,i,s,r,0),Ns(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function cp(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Bu(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(gp(c))}s.sort(hp);for(let r=0;r<s.length;r++)n=up(s[r],n);return n}function hp(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function up(e,t){let n=dp(e,t);if(!n)return t;let i=Gu(n,e);return Ti(i,i.next),Ti(n,n.next)}function dp(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(as(e,n))return n;do{if(as(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&zu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Us(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&fp(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function fp(e,t){return wt(e.prev,e,t.prev)<0&&wt(t.next,e,e.next)<0}function pp(e,t,n,i){let s=e;do{if(s.z===0)s.z=Ro(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Ro(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function gp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function zu(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Is(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&zu(e,t,n,i,s,r,a,o)}function xp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bp(e,t)&&(Us(e,t)&&Us(t,e)&&_p(e,t)&&(wt(e.prev,e,t.prev)||wt(e,t.prev,t))||as(e,t)&&wt(e.prev,e,e.next)>0&&wt(t.prev,t,t.next)>0)}function wt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function as(e,t){return e.x===t.x&&e.y===t.y}function Hu(e,t,n,i){let s=Gr(wt(e,t,n)),r=Gr(wt(e,t,i)),a=Gr(wt(n,i,e)),o=Gr(wt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Hr(e,n,t))return!0;if(r===0&&Hr(e,i,t))return!0;if(a===0&&Hr(n,e,i))return!0;if(o===0&&Hr(n,t,i))return!0;return!1}function Hr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Gr(e){return e>0?1:e<0?-1:0}function bp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Hu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Us(e,t){return wt(e.prev,e,e.next)<0?wt(e,t,e.next)>=0&&wt(e,e.prev,t)>=0:wt(e,t,e.prev)<0||wt(e,e.next,t)<0}function _p(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Gu(e,t){let n=Co(e.i,e.x,e.y),i=Co(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ih(e,t,n,i){let s=Co(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Fs(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Co(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Wu{static triangulate(e,t,n=2){return sp(e,t,n)}}class wi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return wi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ph(e),Lh(n,e);let r=e.length;t.forEach(Ph);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Lh(n,t[o]);let a=Wu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ph(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Lh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class er extends Tt{constructor(e=new Qs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new bt(i,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:vp,v,b=!1,y,S,w,p;if(x){v=x.getSpacedPoints(c),b=!0,u=!1;let ne=x.isCatmullRomCurve3?x.closed:!1;y=x.computeFrenetFrames(c,ne),S=new O,w=new O,p=new O}if(!u)_=0,d=0,m=0,g=0;let M=a.extractPoints(l),{shape:T,holes:I}=M;if(!wi.isClockWise(T))T=T.reverse();for(let ne=0,he=I.length;ne<he;ne++){let ue=I[ne];if(wi.isClockWise(ue))I[ne]=ue.reverse()}function P(ne){let ae=ne[0];for(let D=1;D<=ne.length;D++){let j=D%ne.length,q=ne[j],le=q.x-ae.x,we=q.y-ae.y,Ze=le*le+we*we,F=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(ae.x),Math.abs(ae.y)),pt=10000000000000001e-36*F*F;if(Ze<=pt){ne.splice(j,1),D--;continue}ae=q}}P(T),I.forEach(P);let U=I.length,L=T;for(let ne=0;ne<U;ne++){let he=I[ne];T=T.concat(he)}function B(ne,he,ue){if(!he)Ye("ExtrudeGeometry: vec does not exist");return ne.clone().addScaledVector(he,ue)}let W=T.length;function z(ne,he,ue){let ae,D,j,q=ne.x-he.x,le=ne.y-he.y,we=ue.x-ne.x,Ze=ue.y-ne.y,F=q*q+le*le,pt=q*Ze-le*we;if(Math.abs(pt)>Number.EPSILON){let Ee=Math.sqrt(F),qe=Math.sqrt(we*we+Ze*Ze),de=he.x-le/Ee,st=he.y+q/Ee,Ge=ue.x-Ze/qe,We=ue.y+we/qe,Lt=((Ge-de)*Ze-(We-st)*we)/(q*Ze-le*we);ae=de+q*Lt-ne.x,D=st+le*Lt-ne.y;let C=ae*ae+D*D;if(C<=2)return new me(ae,D);else j=Math.sqrt(C/2)}else{let Ee=!1;if(q>Number.EPSILON){if(we>Number.EPSILON)Ee=!0}else if(q<-Number.EPSILON){if(we<-Number.EPSILON)Ee=!0}else if(Math.sign(le)===Math.sign(Ze))Ee=!0;if(Ee)ae=-le,D=q,j=Math.sqrt(F);else ae=q,D=le,j=Math.sqrt(F/2)}return new me(ae/j,D/j)}let Q=[];for(let ne=0,he=L.length,ue=he-1,ae=ne+1;ne<he;ne++,ue++,ae++){if(ue===he)ue=0;if(ae===he)ae=0;Q[ne]=z(L[ne],L[ue],L[ae])}let X=[],J,be=Q.concat();for(let ne=0,he=U;ne<he;ne++){let ue=I[ne];J=[];for(let ae=0,D=ue.length,j=D-1,q=ae+1;ae<D;ae++,j++,q++){if(j===D)j=0;if(q===D)q=0;J[ae]=z(ue[ae],ue[j],ue[q])}X.push(J),be=be.concat(J)}let ce;if(_===0)ce=wi.triangulateShape(L,I);else{let ne=[],he=[];for(let ue=0;ue<_;ue++){let ae=ue/_,D=d*Math.cos(ae*Math.PI/2),j=m*Math.sin(ae*Math.PI/2)+g;for(let q=0,le=L.length;q<le;q++){let we=B(L[q],Q[q],j);if(Se(we.x,we.y,-D),ae===0)ne.push(we)}for(let q=0,le=U;q<le;q++){let we=I[q];J=X[q];let Ze=[];for(let F=0,pt=we.length;F<pt;F++){let Ee=B(we[F],J[F],j);if(Se(Ee.x,Ee.y,-D),ae===0)Ze.push(Ee)}if(ae===0)he.push(Ze)}}ce=wi.triangulateShape(ne,he)}let ee=ce.length,re=m+g;for(let ne=0;ne<W;ne++){let he=u?B(T[ne],be[ne],re):T[ne];if(!b)Se(he.x,he.y,0);else w.copy(y.normals[0]).multiplyScalar(he.x),S.copy(y.binormals[0]).multiplyScalar(he.y),p.copy(v[0]).add(w).add(S),Se(p.x,p.y,p.z)}for(let ne=1;ne<=c;ne++)for(let he=0;he<W;he++){let ue=u?B(T[he],be[he],re):T[he];if(!b)Se(ue.x,ue.y,h/c*ne);else w.copy(y.normals[ne]).multiplyScalar(ue.x),S.copy(y.binormals[ne]).multiplyScalar(ue.y),p.copy(v[ne]).add(w).add(S),Se(p.x,p.y,p.z)}for(let ne=_-1;ne>=0;ne--){let he=ne/_,ue=d*Math.cos(he*Math.PI/2),ae=m*Math.sin(he*Math.PI/2)+g;for(let D=0,j=L.length;D<j;D++){let q=B(L[D],Q[D],ae);Se(q.x,q.y,h+ue)}for(let D=0,j=I.length;D<j;D++){let q=I[D];J=X[D];for(let le=0,we=q.length;le<we;le++){let Ze=B(q[le],J[le],ae);if(!b)Se(Ze.x,Ze.y,h+ue);else Se(Ze.x,Ze.y+v[c-1].y,v[c-1].x+ue)}}}fe(),Te();function fe(){let ne=i.length/3;if(u){let he=0,ue=W*he;for(let ae=0;ae<ee;ae++){let D=ce[ae];tt(D[2]+ue,D[1]+ue,D[0]+ue)}he=c+_*2,ue=W*he;for(let ae=0;ae<ee;ae++){let D=ce[ae];tt(D[0]+ue,D[1]+ue,D[2]+ue)}}else{for(let he=0;he<ee;he++){let ue=ce[he];tt(ue[2],ue[1],ue[0])}for(let he=0;he<ee;he++){let ue=ce[he];tt(ue[0]+W*c,ue[1]+W*c,ue[2]+W*c)}}n.addGroup(ne,i.length/3-ne,0)}function Te(){let ne=i.length/3,he=0;Fe(L,he),he+=L.length;for(let ue=0,ae=I.length;ue<ae;ue++){let D=I[ue];Fe(D,he),he+=D.length}n.addGroup(ne,i.length/3-ne,1)}function Fe(ne,he){let ue=ne.length;while(--ue>=0){let ae=ue,D=ue-1;if(D<0)D=ne.length-1;for(let j=0,q=c+_*2;j<q;j++){let le=W*j,we=W*(j+1),Ze=he+ae+le,F=he+D+le,pt=he+D+we,Ee=he+ae+we;$e(Ze,F,pt,Ee)}}}function Se(ne,he,ue){o.push(ne),o.push(he),o.push(ue)}function tt(ne,he,ue){Ne(ne),Ne(he),Ne(ue);let ae=i.length/3,D=f.generateTopUV(n,i,ae-3,ae-2,ae-1);Ke(D[0]),Ke(D[1]),Ke(D[2])}function $e(ne,he,ue,ae){Ne(ne),Ne(he),Ne(ae),Ne(he),Ne(ue),Ne(ae);let D=i.length/3,j=f.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);Ke(j[0]),Ke(j[1]),Ke(j[3]),Ke(j[1]),Ke(j[2]),Ke(j[3])}function Ne(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function Ke(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Ao[i.type]().fromJSON(i);return new er(n,e.options)}}var vp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],x=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new me(a,1-l),new me(c,1-u),new me(d,1-g),new me(_,1-f)];else return[new me(o,1-l),new me(h,1-u),new me(m,1-g),new me(x,1-f)]}};function Mp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ni extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],m=[],g=[],_=[];for(let x=0;x<c;x++){let f=x*u-r;for(let v=0;v<l;v++){let b=v*h-s;m.push(b,-f,0),g.push(0,0,1),_.push(v/a),_.push(1-x/o)}}for(let x=0;x<o;x++)for(let f=0;f<a;f++){let v=f+l*x,b=f+l*(x+1),y=f+1+l*(x+1),S=f+1+l*x;d.push(v,b,S),d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class tr extends Tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],m=[],g=[],_=[];for(let x=0;x<=n;x++){let f=[],v=x/n,b=r+v*a,y=e*Math.cos(b),S=Math.sqrt(e*e-y*y),w=0;if(x===0&&r===0)w=.5/t;else if(x===n&&o===Math.PI)w=-.5/t;for(let p=0;p<=t;p++){let M=p/t,T=i+M*s;h.x=-S*Math.cos(T),h.y=y,h.z=S*Math.sin(T),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),_.push(M+w,1-v),f.push(l++)}c.push(f)}for(let x=0;x<n;x++)for(let f=0;f<t;f++){let v=c[x][f+1],b=c[x][f],y=c[x+1][f],S=c[x+1][f+1];if(x!==0||r>0)d.push(v,b,S);if(x!==n-1||o<Math.PI)d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ui(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Dh(s))if(s.isRenderTargetTexture)Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function $t(e){let t={};for(let n=0;n<e.length;n++){let i=Ui(e[n]);for(let s in i)t[s]=i[s]}return t}function Dh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ht.workingColorSpace}var Vu={clone:Ui,merge:$t},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends ci{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new me().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new St().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Zl extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ya extends ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nr extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jl extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ts(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Wr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Fi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Kl extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,_=g*m,x=-u*_+2*u*g-u*m,f=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-d)*_+(1.5+d)*g+.5*m,b=d*_-d*g;for(let y=0;y!==a;++y)s[y]=x*r[c+y]+f*r[l+y]+v*r[o+y]+b*r[h+y];return s}}class jl extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Ql extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ec extends Fi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-t)/(i-t),g=1-m;for(let _=0;_!==a;++_)s[_]=r[l+_]*g+r[o+_]*m;return s}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let g=r[l+m],_=r[o+m],x=d*u+m*2,f=h[x],v=h[x+1],b=e*u+m*2,y=c[b],S=c[b+1],w=Ap(n,t,f,y,i);s[m]=Xu(w,g,v,S,_)}return s}}function Xu(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Tp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Ap(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Xu(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=Tp(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Wr(e.settings))n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Wr(this.settings))Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Wr(this.settings))Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ye("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ye("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ye("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ye("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Af(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Wr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Nh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Uh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class Oi extends dn{constructor(e,t,n){super(e,t,n)}}Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class tc extends dn{constructor(e,t,n,i){super(e,t,n,i)}}tc.prototype.ValueTypeName="color";class nc extends dn{constructor(e,t,n,i){super(e,t,n,i)}}nc.prototype.ValueTypeName="number";class ic extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)qt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class va extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}}va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;class ki extends dn{constructor(e,t,n){super(e,t,n)}}ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=2300;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;class sc extends dn{constructor(e,t,n,i){super(e,t,n,i)}}sc.prototype.ValueTypeName="vector";class rc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var qu=new rc;class ac{constructor(e){if(this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ac.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ma extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sa extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var To=new dt,Fh=new O,Oh=new O;class oc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(To,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Vr=new O,Xr=new qt,Rn=new O;class wa extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Vr,Xr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Vr,Xr,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Vr,Xr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Vr,Xr,Rn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ri=new O,kh=new me,Bh=new me;class Jt extends wa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Bh),t.subVectors(Bh,kh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ea extends wa{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class $u extends oc{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ta extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var ns=-90,is=1;class ir extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(ns,is,e,t);i.layers=this.layers,this.add(i);let s=new Jt(ns,is,e,t);s.layers=this.layers,this.add(s);let r=new Jt(ns,is,e,t);r.layers=this.layers,this.add(r);let a=new Jt(ns,is,e,t);a.layers=this.layers,this.add(a);let o=new Jt(ns,is,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class lc extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var cc="\\[\\]\\.:\\/",Rp=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Cp="[^"+cc.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",hc),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Np=new RegExp("^"+Ip+Pp+Lp+Dp+"$"),Up=["material","materials","bones","map"],qr=["__proto__","constructor","prototype"];class Yu{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Up.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(qr.includes(n)||qr.includes(t.objectIndex)||qr.includes(i)||qr.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Yu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);class Zu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function uc(e,t,n,i){let s=Fp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Je("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function xd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Op(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let g=1;g<d.length;g++){let _=d[m],x=d[g];if(x.start<=_.start+_.count+1)_.count=Math.max(_.count,x.start+x.count-_.start);else++m,d[m]=x}d.length=m+1;for(let g=0,_=d.length;g<_;g++){let x=d[g];e.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ANISOTROPY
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:kp,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:Vp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:y0,fog_pars_vertex:v0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:k0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:V0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:$0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:wm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Im,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Fm,background_vert:Om,background_frag:km,backgroundCube_vert:Bm,backgroundCube_frag:zm,cube_vert:Hm,cube_frag:Gm,depth_vert:Wm,depth_frag:Vm,distance_vert:Xm,distance_frag:qm,equirect_vert:$m,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg};class Pa extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ai});s.uniforms.tEquirect.value=t;let r=new Ht(i,s),a=t.minFilter;if(t.minFilter===hs)t.minFilter=cn;return new ir(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class mc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Ht(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Ri||e.mapping===oi){if(this._cubemapMaterial===null)this._cubemapMaterial=Ku(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Ju(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ju(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ca(e,t,n){return new Pa(e,{minFilter:hs,generateMipmaps:t,type:Un,colorSpace:Tl,depthBuffer:n})}function ds(e,t,n){return new jn({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:n,side:jt,blending:Ai,depthTest:!1,depthWrite:!1})}function Ju(e){return ds(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(e){return ds(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xg=256,ju=256,bg=512;class bd{constructor(e){this._cubeMapGenerator=new mc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(sa(6/s),16),xg),a=Math.min(2*r,ju),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ca(r,!1,!1),n.texture.minFilter=cn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=_g();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ri||e.mapping===oi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(sa(i),ju),bg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ca(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function _g(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},On={basic:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:$t([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:$t([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:$t([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:$t([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:$t([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:$t([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:$t([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:$t([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:$t([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:$t([Ce.lights,Ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};On.physical={uniforms:$t([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Aa={r:0,b:0,g:0},yg=new dt,_d=new et;_d.set(-1,0,0,0,1,0,0,0,1);function vg(e,t,n,i,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,g=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let p=w.mapping;if((p===Ri||p===oi||p===zs||p===Hs)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=x(S);else w=t.get(w)}return w}function x(S){let w=S.background,p=m.get(S);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(S,p);let M=S.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==M){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(g===null)g=new bd(e);if(p.renderTarget=g.fromTexture(w,M,p.renderTarget),p.texture!==w){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);w.addEventListener("dispose",p.onTextureDispose),p.texture=w}p.version=w.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function f(S){let w=!1,p=_(S);if(p===null)b(a,o);else if(p&&p.isColor)b(p,1),w=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(S,w){let p=_(w);if(p&&p.isCubeTexture){if(c===void 0)c=new Ht(new ui(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ui(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(_d);if(c.material.toneMapped=ht.getTransfer(p.colorSpace)!==_t,h!==p||u!==p.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=p,u=p.version,d=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new Ht(new Ni(2,2),new jn({name:"BackgroundMaterial",uniforms:Ui(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),h!==p||u!==p.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=p,u=p.version,d=e.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function b(S,w){S.getRGB(Aa,Yl(e)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:f,addToRenderList:v,dispose:y}}function Mg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,P,U,L,B){let W=!1,z=u(R,L,U,P);if(r!==z)r=z,c(r.object);if(W=m(R,L,U,B),W)g(R,L,U,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(W||a){if(a=!1,y(R,P,U,L),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function u(R,P,U,L){let B=L.wireframe===!0,W=i[P.id];if(W===void 0)W={},i[P.id]=W;let z=R.isInstancedMesh===!0?R.id:0,Q=W[z];if(Q===void 0)Q={},W[z]=Q;let X=Q[U.id];if(X===void 0)X={},Q[U.id]=X;let J=X[B];if(J===void 0)J=d(l()),X[B]=J;return J}function d(R){let P=[],U=[],L=[];for(let B=0;B<n;B++)P[B]=0,U[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:L,object:R,attributes:{},index:null}}function m(R,P,U,L){let B=r.attributes,W=P.attributes,z=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let be=B[X],ce=W[X];if(ce===void 0){if(X==="instanceMatrix"&&R.instanceMatrix)ce=R.instanceMatrix;if(X==="instanceColor"&&R.instanceColor)ce=R.instanceColor}if(be===void 0)return!0;if(be.attribute!==ce)return!0;if(ce&&be.data!==ce.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==L)return!0;return!1}function g(R,P,U,L){let B={},W=P.attributes,z=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let be=W[X];if(be===void 0){if(X==="instanceMatrix"&&R.instanceMatrix)be=R.instanceMatrix;if(X==="instanceColor"&&R.instanceColor)be=R.instanceColor}let ce={};if(ce.attribute=be,be&&be.data)ce.data=be.data;B[X]=ce,z++}r.attributes=B,r.attributesNum=z,r.index=L}function _(){let R=r.newAttributes;for(let P=0,U=R.length;P<U;P++)R[P]=0}function x(R){f(R,0)}function f(R,P){let U=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;if(U[R]=1,L[R]===0)e.enableVertexAttribArray(R),L[R]=1;if(B[R]!==P)e.vertexAttribDivisor(R,P),B[R]=P}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let U=0,L=P.length;U<L;U++)if(P[U]!==R[U])e.disableVertexAttribArray(U),P[U]=0}function b(R,P,U,L,B,W,z){if(z===!0)e.vertexAttribIPointer(R,P,U,B,W);else e.vertexAttribPointer(R,P,U,L,B,W)}function y(R,P,U,L){_();let B=L.attributes,W=U.getAttributes(),z=P.defaultAttributeValues;for(let Q in W){let X=W[Q];if(X.location>=0){let J=B[Q];if(J===void 0){if(Q==="instanceMatrix"&&R.instanceMatrix)J=R.instanceMatrix;if(Q==="instanceColor"&&R.instanceColor)J=R.instanceColor}if(J!==void 0){let be=J.normalized,ce=J.itemSize,ee=t.get(J);if(ee===void 0)continue;let{buffer:re,type:fe,bytesPerElement:Te}=ee,Fe=fe===e.INT||fe===e.UNSIGNED_INT||J.gpuType===Go;if(J.isInterleavedBufferAttribute){let Se=J.data,tt=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,$e=J.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)f(X.location+Ne,Se.meshPerAttribute);if(R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=Se.meshPerAttribute*Se.count}else for(let Ne=0;Ne<X.locationSize;Ne++)x(X.location+Ne);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ne=0;Ne<X.locationSize;Ne++)b(X.location+Ne,ce/X.locationSize,fe,be,tt*Te,($e+ce/X.locationSize*Ne)*Te,Fe)}else{if(J.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)f(X.location+Se,J.meshPerAttribute);if(R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Se=0;Se<X.locationSize;Se++)x(X.location+Se);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Se=0;Se<X.locationSize;Se++)b(X.location+Se,ce/X.locationSize,fe,be,ce*Te,ce/X.locationSize*Se*Te,Fe)}}else if(z!==void 0){let be=z[Q];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(X.location,be);break;case 3:e.vertexAttrib3fv(X.location,be);break;case 4:e.vertexAttrib4fv(X.location,be);break;default:e.vertexAttrib1fv(X.location,be)}}}}v()}function S(){T();for(let R in i){let P=i[R];for(let U in P){let L=P[U];for(let B in L){let W=L[B];for(let z in W)h(W[z].object),delete W[z];delete L[B]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let U in P){let L=P[U];for(let B in L){let W=L[B];for(let z in W)h(W[z].object),delete W[z];delete L[B]}}delete i[R.id]}function p(R){for(let P in i){let U=i[P];for(let L in U){let B=U[L];if(B[R.id]===void 0)continue;let W=B[R.id];for(let z in W)h(W[z].object),delete W[z];delete B[R.id]}}}function M(R){for(let P in i){let U=i[P],L=R.isInstancedMesh===!0?R.id:0,B=U[L];if(B===void 0)continue;for(let W in B){let z=B[W];for(let Q in z)h(z[Q].object),delete z[Q];delete B[W]}if(delete U[L],Object.keys(U).length===0)delete i[P]}}function T(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function Sg(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==$n&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let M=p===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==yn&&p!==Nn&&!M&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Eg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Cn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:g,clipIntersection:_,clipShadows:x}=u,f=e.get(u);if(!s||g===null||g.length===0||r&&!x)if(r)h(null);else c();else{let v=r?0:i,b=v*4,y=f.clippingState||null;l.value=y,y=h(g,d,b,m);for(let S=0;S!==b;++S)y[S]=n[S];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let f=m+_*4,v=d.matrixWorldInverse;if(o.getNormalMatrix(v),x===null||x.length<f)x=new Float32Array(f);for(let b=0,y=m;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var Qu=256,Tg=3,Ag=20,yd=256,vd=16,Rg=3,Cg=new O,Ig=new Ue;class Ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=Cg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Ig);let _=new ir(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,sa(e))}_fromTexture(e,t){if(e.mapping===Ri||e.mapping===oi)this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ca(e,!1,!1),n=Math.log2(e)-Tg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ca(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Pg(),this._integrationMaterial=Lg();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vd);for(let r=0;r<=n;r++){let a=Ia.lodToRoughness(r,n);if(r>n-Rg)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Dg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Pg(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Lg(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function Dg(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Ng(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===zs||m===Hs)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Pa(g.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===zs||m===Hs,_=m===Ri||m===oi;if(g||_){let x=n.get(d),f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Ia(e);return x=g?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture}else if(x!==void 0)return x.texture;else{let v=d.image;if(g&&v&&v.height>0||_&&v&&l(v)){if(i===null)i=new Ia(e);return x=g?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",h),x.texture}else return null}}}return d}function o(d,m){if(m===zs)d.mapping=Ri;else if(m===Hs)d.mapping=oi;return d}function l(d){let m=0,g=6;for(let _=0;_<g;_++)if(d[_]!==void 0)m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=t.get(m);if(g!==void 0)t.delete(m),g.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Ug(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)In("WebGLRenderer: "+i+" extension not supported.");return s}}}function Fg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);if(_)t.remove(_),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(g){let _=g.attributes;for(let x in _)t.update(_[x],e.ARRAY_BUFFER)}function u(g){let _=g.index,x=g.attributes.position,f=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,y=new(x.count>=65535?ca:la)(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let p=_.array;f=_.version;for(let M=0,T=0;M<v;M+=3){let I=p[M+0],R=p[M+1],P=p[M+2];S[T++]=I,S[T++]=R,S[T++]=R,S[T++]=P,S[T++]=P,S[T++]=I}}else{f=x.version;for(let p=0,M=0;p<v;p+=3){let T=p+0,I=p+1,R=p+2;S[M++]=T,S[M++]=I,S[M++]=I,S[M++]=R,S[M++]=R,S[M++]=T}}y.version=f;let w=r.get(g);if(w)t.remove(w);r.set(g,y)}function d(g){let _=r.get(g);if(_){let x=g.index;if(x!==null){if(_.version<x.version)u(g)}}else u(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Og(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,m){if(m===0)return;e.drawElementsInstanced(i,d,r,u*a,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let x=0;x<m;x++)_+=d[x];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Bg(e,t,n){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",T)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;if(m===!0)b=1;if(g===!0)b=2;if(_===!0)b=3;let y=o.attributes.position.count*b,S=1;if(y>t.maxTextureSize)S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let w=new Float32Array(y*S*4*u),p=new ra(w,y,S,u);p.type=Nn,p.needsUpdate=!0;let M=b*4;for(let I=0;I<u;I++){let R=x[I],P=f[I],U=v[I],L=y*S*4*I;for(let B=0;B<R.count;B++){let W=B*M;if(m===!0)s.fromBufferAttribute(R,B),w[L+W+0]=s.x,w[L+W+1]=s.y,w[L+W+2]=s.z,w[L+W+3]=0;if(g===!0)s.fromBufferAttribute(P,B),w[L+W+4]=s.x,w[L+W+5]=s.y,w[L+W+6]=s.z,w[L+W+7]=0;if(_===!0)s.fromBufferAttribute(U,B),w[L+W+8]=s.x,w[L+W+9]=s.y,w[L+W+10]=s.z,w[L+W+11]=U.itemSize===4?s.w:1}}d={count:u,texture:p,size:new me(y,S)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function zg(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Hg={[Uo]:"LINEAR_TONE_MAPPING",[Fo]:"REINHARD_TONE_MAPPING",[Oo]:"CINEON_TONE_MAPPING",[Bs]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[ko]:"CUSTOM_TONE_MAPPING"};function Gg(e,t,n,i,s,r){let a=new hn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,u),m=new Ea(-1,1,1,-1,0,1),g=null,_=null,x=!1,f,v=null,b=[],y=!1,S=performance.now();this.setSize=function(w,p){if(a.setSize(w,p),o!==null)o.setSize(w,p);if(l!==null)l.setSize(w,p);for(let M=0;M<b.length;M++){let T=b[M];if(T.setSize)T.setSize(w,p)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let{width:p,height:M}=a;if(b.length>0&&o===null)o=new hn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new hn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1});let T=s===!0&&b.some((I)=>I.needsDepthTexture===!0);if(T!==(a.depthTexture!==null)){if(T===!0&&c===null){if(c=new hi(p,M),r===!0)c.format=Yn,c.type=Ci}a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T}for(let I=0;I<b.length;I++){let R=b[I];if(R.setSize)R.setSize(p,M);if(T&&R.needsDepthTexture===!0&&R.setDepthTexture)R.setDepthTexture(c)}},this.begin=function(w,p){if(x)return!1;if(w.toneMapping===Dn&&b.length===0)return!1;if(v=p,p!==null){let{width:M,height:T}=p;if(a.width!==M||a.height!==T)this.setSize(M,T)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,x=!0;let p=performance.now(),M=(p-S)/1e3;S=p;let T=a,I=o;for(let R=0;R<b.length;R++){let P=b[R];if(P.enabled===!1)continue;if(P.render(w,I,T,M),P.needsSwap!==!1)T=I,I=I===o?l:o}if(g!==w.outputColorSpace||_!==w.toneMapping){if(g=w.outputColorSpace,_=w.toneMapping,u.defines={},ht.getTransfer(g)===_t)u.defines.SRGB_TRANSFER="";let R=Hg[_];if(R)u.defines[R]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(v),w.render(d,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var Md=new Bt,Sd=new hi(1,1),wd=new fa(1),Ed=new ra,Td=new kl,Ad=new da,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function fs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=ed[s];if(r===void 0)r=new Float32Array(s),ed[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Ut(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function La(e,t){let n=td[t];if(n===void 0)n=new Int32Array(t),td[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Wg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2fv(this.addr,t),Ft(n,t)}}function Xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Ut(n,t))return;e.uniform3fv(this.addr,t),Ft(n,t)}}function qg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4fv(this.addr,t),Ft(n,t)}}function $g(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;sd.set(i),e.uniformMatrix2fv(this.addr,!1,sd),Ft(n,i)}}function Yg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;id.set(i),e.uniformMatrix3fv(this.addr,!1,id),Ft(n,i)}}function Zg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;nd.set(i),e.uniformMatrix4fv(this.addr,!1,nd),Ft(n,i)}}function Jg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Kg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2iv(this.addr,t),Ft(n,t)}}function jg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3iv(this.addr,t),Ft(n,t)}}function Qg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4iv(this.addr,t),Ft(n,t)}}function ex(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function tx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2uiv(this.addr,t),Ft(n,t)}}function nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3uiv(this.addr,t),Ft(n,t)}}function ix(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4uiv(this.addr,t),Ft(n,t)}}function Da(e){if(e.version===0)e.compareFunction=Il,e.needsUpdate=!0;return e}function sx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Da(Sd);else r=Md;n.setTexture2D(t||r,s)}function rx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Td,s)}function ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Da(wd);else r=Ad;n.setTextureCube(t||r,s)}function ox(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ed,s)}function lx(e){switch(e){case 5126:return Wg;case 35664:return Vg;case 35665:return Xg;case 35666:return qg;case 35674:return $g;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(e,t){e.uniform1fv(this.addr,t)}function hx(e,t){let n=fs(t,this.size,2);e.uniform2fv(this.addr,n)}function ux(e,t){let n=fs(t,this.size,3);e.uniform3fv(this.addr,n)}function dx(e,t){let n=fs(t,this.size,4);e.uniform4fv(this.addr,n)}function fx(e,t){let n=fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function px(e,t){let n=fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mx(e,t){let n=fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gx(e,t){e.uniform1iv(this.addr,t)}function xx(e,t){e.uniform2iv(this.addr,t)}function bx(e,t){e.uniform3iv(this.addr,t)}function _x(e,t){e.uniform4iv(this.addr,t)}function yx(e,t){e.uniform1uiv(this.addr,t)}function vx(e,t){e.uniform2uiv(this.addr,t)}function Mx(e,t){e.uniform3uiv(this.addr,t)}function Sx(e,t){e.uniform4uiv(this.addr,t)}function wx(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Da(Sd);else a=Md;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Ex(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Td,r[a])}function Tx(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Da(wd);else a=Ad;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Ax(e,t,n){let i=this.cache,s=t.length,r=La(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ed,r[a])}function Rx(e){switch(e){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return bx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return vx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}class Rd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}}class Cd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}}class Id{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var dc=/(\w+)(\])?(\[|\.)?/g;function rd(e,t){e.seq.push(t),e.map[t.id]=t}function Cx(e,t,n){let i=e.name,s=i.length;dc.lastIndex=0;while(!0){let r=dc.exec(i),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){rd(n,c===void 0?new Rd(o,e,t):new Cd(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new Id(o),rd(n,u);n=u}}}class ar{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Cx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ad(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ix=37297,Px=0;function Lx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var od=new et;function Dx(e){ht._getMatrix(od,ht.workingColorSpace,e);let t=`mat3( ${od.elements.map((n)=>n.toFixed(4))} )`;switch(ht.getTransfer(e)){case Al:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ld(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Lx(e.getShaderSource(t),o)}else return r}function Nx(e,t){let n=Dx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[Uo]:"Linear",[Fo]:"Reinhard",[Oo]:"Cineon",[Bs]:"ACESFilmic",[Bo]:"AgX",[zo]:"Neutral",[ko]:"Custom"};function Fx(e,t){let n=Ux[t];if(n===void 0)return Je("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ra=new O;function Ox(){ht.getLuminanceCoefficients(Ra);let e=Ra.x.toFixed(4),t=Ra.y.toFixed(4),n=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function kx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Bx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function zx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rr(e){return e!==""}function cd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(e){return e.replace(Hx,Gx)}function Gx(e,t){let n=it[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pc(n)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(e){return e.replace(Wx,Vx)}function Vx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Xx={[Os]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function qx(e){return Xx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $x={[oi]:"ENVMAP_MODE_REFRACTION"};function Yx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return $x[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[gu]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Jx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Zx[e.combine]||"ENVMAP_BLENDING_NONE"}function Kx(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=qx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yx(n),u=Jx(n),d=kx(n),m=Bx(r),g=s.createProgram(),_,x,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(rr).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(rr).join(`
`),x.length>0)x+=`
`}else _=[dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),x=[dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Dn?"#define TONE_MAPPING":"",n.toneMapping!==Dn?it.tonemapping_pars_fragment:"",n.toneMapping!==Dn?Fx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Nx("linearToOutputTexel",n.outputColorSpace),Ox(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rr).join(`
`);if(a=pc(a),a=cd(a,n),a=hd(a,n),o=pc(o),o=cd(o,n),o=hd(o,n),a=ud(a),o=ud(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let v=f+_+a,b=f+x+o,y=ad(s,s.VERTEX_SHADER,v),S=ad(s,s.FRAGMENT_SHADER,b);if(s.attachShader(g,y),s.attachShader(g,S),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function w(I){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(S)||"",L=R.trim(),B=P.trim(),W=U.trim(),z=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,y,S);else{let X=ld(s,y,"vertex"),J=ld(s,S,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+X+`
`+J)}else if(L!=="")Je("WebGLProgram: Program Info Log:",L);else if(B===""||W==="")Q=!1;if(Q)I.diagnostics={runnable:z,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:x}}}s.deleteShader(y),s.deleteShader(S),p=new ar(s,g),M=zx(s,g)}let p;this.getUniforms=function(){if(p===void 0)w(this);return p};let M;this.getAttributes=function(){if(M===void 0)w(this);return M};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(g,Ix);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}var jx=0;class Pd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Ld(e),t.set(e,n);return n}}class Ld{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}}function Qx(e){return e===Pi||e===na||e===ia}function eb(e,t,n,i,s,r){let a=new aa,o=new Pd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function g(p,M,T,I,R,P){let U=I.fog,L=R.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||B,W),Q=d[p.type],X=i.precision;if(p.precision!==null){if(X=i.getMaxPrecision(p.precision),X!==p.precision)Je("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead.")}let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,be=J!==void 0?J.length:0,ce=0;if(L.morphAttributes.position!==void 0)ce=1;if(L.morphAttributes.normal!==void 0)ce=2;if(L.morphAttributes.color!==void 0)ce=3;let ee,re,fe,Te;if(Q){let Re=On[Q];ee=Re.vertexShader,re=Re.fragmentShader}else{ee=p.vertexShader,re=p.fragmentShader;let Re=o.getVertexShaderStage(p),rt=o.getFragmentShaderStage(p);o.update(p,Re,rt),fe=Re.id,Te=rt.id}let Fe=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),tt=R.isInstancedMesh===!0,$e=R.isBatchedMesh===!0,Ne=!!p.map,Ke=!!p.matcap,ne=!!z,he=ne&&z.isPMREMTexture===!0,ue=!!p.aoMap,ae=!!p.lightMap,D=!!p.bumpMap&&p.wireframe===!1,j=!!p.normalMap,q=!!p.displacementMap,le=!!p.emissiveMap,we=!!p.metalnessMap,Ze=!!p.roughnessMap,F=p.anisotropy>0,pt=p.clearcoat>0,Ee=p.diffuseRoughness>0,qe=p.dispersion>0,de=p.retroreflectivity>0,st=p.iridescence>0,Ge=p.sheen>0,We=p.transmission>0,Lt=F&&!!p.anisotropyMap,C=pt&&!!p.clearcoatMap,E=pt&&!!p.clearcoatNormalMap,H=pt&&!!p.clearcoatRoughnessMap,oe=Ee&&!!p.diffuseRoughnessMap,ie=st&&!!p.iridescenceMap,ge=st&&!!p.iridescenceThicknessMap,ye=Ge&&!!p.sheenColorMap,Z=Ge&&!!p.sheenRoughnessMap,te=!!p.specularMap,_e=!!p.specularColorMap,Ve=!!p.specularIntensityMap,N=We&&!!p.transmissionMap,K=We&&!!p.thicknessMap,se=!!p.gradientMap,pe=!!p.alphaMap,Ae=p.alphaTest>0,Ie=!!p.alphaHash,Le=!!p.extensions,xe=Dn;if(p.toneMapped){if(Fe===null||Fe.isXRRenderTarget===!0)xe=e.toneMapping}let nt=he?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,He={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:ee,fragmentShader:re,defines:p.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:$e,batchingColor:$e&&R._colorsTexture!==null,instancing:tt,instancingColor:tt&&R.instanceColor!==null,instancingMorph:tt&&R.morphTexture!==null,outputColorSpace:Fe===null?e.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ne,matcap:Ke,envMap:ne,envMapMode:ne&&z.mapping,envMapPMREM:he,envMapMaxLod:he?nt.length-1:null,envMapSize:he?nt[0].width:null,aoMap:ue,lightMap:ae,bumpMap:D,normalMap:j,displacementMap:q,emissiveMap:le,normalMapObjectSpace:j&&p.normalMapType===Ru,normalMapTangentSpace:j&&p.normalMapType===El,packedNormalMap:j&&p.normalMapType===El&&Qx(p.normalMap.format),metalnessMap:we,roughnessMap:Ze,anisotropy:F,anisotropyMap:Lt,clearcoat:pt,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Ee,diffuseRoughnessMap:oe,dispersion:qe,retroreflection:de,iridescence:st,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Ge,sheenColorMap:ye,sheenRoughnessMap:Z,specularMap:te,specularColorMap:_e,specularIntensityMap:Ve,transmission:We,transmissionMap:N,thicknessMap:K,gradientMap:se,opaque:p.transparent===!1&&p.blending===ks&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ae,alphaHash:Ie,combine:p.combine,mapUv:Ne&&m(p.map.channel),aoMapUv:ue&&m(p.aoMap.channel),lightMapUv:ae&&m(p.lightMap.channel),bumpMapUv:D&&m(p.bumpMap.channel),normalMapUv:j&&m(p.normalMap.channel),displacementMapUv:q&&m(p.displacementMap.channel),emissiveMapUv:le&&m(p.emissiveMap.channel),metalnessMapUv:we&&m(p.metalnessMap.channel),roughnessMapUv:Ze&&m(p.roughnessMap.channel),anisotropyMapUv:Lt&&m(p.anisotropyMap.channel),clearcoatMapUv:C&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(p.sheenRoughnessMap.channel),specularMapUv:te&&m(p.specularMap.channel),specularColorMapUv:_e&&m(p.specularColorMap.channel),specularIntensityMapUv:Ve&&m(p.specularIntensityMap.channel),transmissionMapUv:N&&m(p.transmissionMap.channel),thicknessMapUv:K&&m(p.thicknessMap.channel),alphaMapUv:pe&&m(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||F),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ne||pe),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&j===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((Re)=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ne&&p.map.isVideoTexture===!0&&ht.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:le&&p.emissiveMap.isVideoTexture===!0&&ht.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ln,flipSided:p.side===jt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function _(p){let M=[];if(p.shaderID)M.push(p.shaderID);else M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let T in p.defines)M.push(T),M.push(p.defines[T]);if(p.isRawShaderMaterial===!1)x(M,p),f(M,p);return M.push(p.customProgramCacheKey),M.join()}function x(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function f(p,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);p.push(a.mask)}function v(p){let M=d[p.type],T;if(M){let I=On[M];T=Vu.clone(I.uniforms)}else T=p.uniforms;return T}function b(p,M){let T=h.get(M);if(T!==void 0)++T.usedTimes;else T=new Kx(e,M,p,s),c.push(T),h.set(M,T);return T}function y(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function S(p){o.remove(p)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function tb(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function nb(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function fd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function pd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function o(d,m,g,_,x,f){let v=e[t];if(v===void 0)v={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},e[t]=v;else v.id=d.id,v.object=d,v.geometry=m,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=f;return t++,v}function l(d,m,g,_,x,f,v){if(v.reversedDepth===!0)x=-x;let b=o(d,m,g,_,x,f);if(g.transmission>0)i.push(b);else if(g.transparent===!0)s.push(b);else n.push(b)}function c(d,m,g,_,x,f){let v=o(d,m,g,_,x,f);if(g.transmission>0)i.unshift(v);else if(g.transparent===!0)s.unshift(v);else n.unshift(v)}function h(d,m){if(n.length>1)n.sort(d||nb);if(i.length>1)i.sort(m||fd);if(s.length>1)s.sort(m||fd)}function u(){for(let d=t,m=e.length;d<m;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ib(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new pd,e.set(i,[a]);else if(s>=r.length)a=new pd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Ue};break;case"SpotLight":n={position:new O,direction:new O,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":n={color:new Ue,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function rb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ab=0;function ob(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function lb(e){let t=new sb,n=rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new dt,a=new dt;function o(c){let h=0,u=0,d=0,m=0,g=0,_=0,x=0,f=0,v=0,b=0,y=0,S=0,w=0,p=0,M=0,T=0;c.sort(ob);for(let R=0,P=c.length;R<P;R++){let U=c[R],{color:L,intensity:B,distance:W}=U,z=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Pi)z=U.shadow.map.texture;else z=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=L.r*B,u+=L.g*B,d+=L.b*B;else if(U.isSunLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=z;let be=X.getViewportCount();for(let ce=0;ce<be;ce++)i.sunShadowMatrix[_+ce]=X.getMatrix(ce),i.sunShadowCascade[_+ce]=X._cascadeData[ce];_+=be,g++}i.sun[m]=Q,m++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=U.shadow.matrix,S++}i.directional[x]=Q,x++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(L).multiplyScalar(B),Q.distance=W,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[v]=Q;let X=U.shadow;if(U.map){if(i.spotLightMap[M]=U.map,M++,X.updateMatrices(U),U.castShadow)T++}if(i.spotLightMatrix[v]=X.matrix,U.castShadow){let J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=z,p++}v++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(L).multiplyScalar(B),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=Q,b++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=U.shadow.matrix,w++}i.point[f]=Q,f++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(B),Q.groundColor.copy(U.groundColor).multiplyScalar(B),i.hemi[y]=Q,y++}}if(b>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2;else i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==m||I.directionalLength!==x||I.pointLength!==f||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==p||I.numSpotMaps!==M)i.sun.length=m,i.directional.length=x,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,I.sunLength=m,I.directionalLength=x,I.pointLength=f,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=p,I.numSpotMaps=M,i.version=ab++}function l(c,h){let u=0,d=0,m=0,g=0,_=0,x=0,f=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:i}}function md(e){let t=new lb(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cb(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new md(e),t.set(s,[o]);else if(r>=a.length)o=new md(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,db=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],fb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gd=new dt,sr=new O,fc=new O;function pb(e,t,n){let i=new Ei,s=new me,r=new me,a=new St,o=new nr,l=new Jl,c={},h=n.maxTextureSize,u={[ls]:jt,[jt]:ls,[Ln]:Ln},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let f=this.type;this.render=function(w,p,M){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Zr)Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os;let T=e.getRenderTarget(),I=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),P=e.state;if(P.setBlending(Ai),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=f!==this.type;if(U)p.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((B)=>B.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,B=w.length;L<B;L++){let W=w[L],z=W.shadow;if(z===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||U===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===os){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hn(s.x,s.y,{format:Pi,type:Un,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new hi(s.x,s.y,Nn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else{if(W.isPointLight)z.map=new Pa(s.x),z.map.depthTexture=new fa(s.x,li);else z.map=new hn(s.x,s.y),z.map.depthTexture=new hi(s.x,s.y,li);if(z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Ii,this.type===Os)z.map.depthTexture.compareFunction=X?Cl:Rl,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(W.isPointLight!==!0)z.updateMatrices(W,M);let be=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ce=0;ce<J;ce++){let ee=z.getCamera(ce);if(W.isPointLight){let{camera:re,matrix:fe}=z,Te=W.distance||re.far;if(Te!==re.far)re.far=Te,re.updateProjectionMatrix();sr.setFromMatrixPosition(W.matrixWorld),re.position.copy(sr),fc.copy(re.position),fc.add(db[ce]),re.up.copy(fb[ce]),re.lookAt(fc),re.updateMatrixWorld(),fe.makeTranslation(-sr.x,-sr.y,-sr.z),gd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),z._frustum.setFromProjectionMatrix(gd,re.coordinateSystem,re.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,ce),e.clear();else{if(ce===0)e.setRenderTarget(z.map),e.clear();let re=z.getViewport(ce);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),P.viewport(a)}i=z.getFrustum(ce),y(p,M,ee,W,be,this.type)}if(z.isPointLightShadow!==!0&&this.type===os)v(z,M);z.needsUpdate=!1}f=this.type,x.needsUpdate=!1,e.setRenderTarget(T,I,R)};function v(w,p){let M=t.update(_);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new hn(s.x,s.y,{format:Pi,type:Un});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(p,null,M,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(p,null,M,m,_,null)}function b(w,p,M,T){let I=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)I=R;else if(I=M.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=I.uuid,U=p.uuid,L=c[P];if(L===void 0)L={},c[P]=L;let B=L[U];if(B===void 0)B=I.clone(),L[U]=B,p.addEventListener("dispose",S);I=B}if(I.visible=p.visible,I.wireframe=p.wireframe,T===os)I.side=p.shadowSide!==null?p.shadowSide:p.side;else I.side=p.shadowSide!==null?p.shadowSide:u[p.side];if(I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=e.properties.get(I);P.light=M}return I}function y(w,p,M,T,I,R){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&R===os)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let L=t.update(w),B=w.material;if(Array.isArray(B)){let W=L.groups;for(let z=0,Q=W.length;z<Q;z++){let X=W[z],J=B[X.materialIndex];if(J&&J.visible){let be=b(w,J,T,R);w.onBeforeShadow(e,w,p,M,L,be,X),e.renderBufferDirect(M,null,L,be,w,X),w.onAfterShadow(e,w,p,M,L,be,X)}}}else if(B.visible){let W=b(w,B,T,R);w.onBeforeShadow(e,w,p,M,L,W,null),e.renderBufferDirect(M,null,L,W,w,null),w.onAfterShadow(e,w,p,M,L,W,null)}}}let U=w.children;for(let L=0,B=U.length;L<B;L++)y(U[L],p,M,T,I,R)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let T=c[M],I=w.target.uuid;if(I in T)T[I].dispose(),delete T[I]}}}function mb(e,t){function n(){let N=!1,K=new St,se=null,pe=new St(0,0,0,0);return{setMask:function(Ae){if(se!==Ae&&!N)e.colorMask(Ae,Ae,Ae,Ae),se=Ae},setLocked:function(Ae){N=Ae},setClear:function(Ae,Ie,Le,xe,nt){if(nt===!0)Ae*=xe,Ie*=xe,Le*=xe;if(K.set(Ae,Ie,Le,xe),pe.equals(K)===!1)e.clearColor(Ae,Ie,Le,xe),pe.copy(K)},reset:function(){N=!1,se=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,se=null,pe=null,Ae=null;return{setReversed:function(Ie){if(K!==Ie){let Le=t.get("EXT_clip_control");if(Ie)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);K=Ie;let xe=Ae;Ae=null,this.setClear(xe)}},getReversed:function(){return K},setTest:function(Ie){if(Ie)Se(e.DEPTH_TEST);else tt(e.DEPTH_TEST)},setMask:function(Ie){if(se!==Ie&&!N)e.depthMask(Ie),se=Ie},setFunc:function(Ie){if(K)Ie=Ou[Ie];if(pe!==Ie){switch(Ie){case cu:e.depthFunc(e.NEVER);break;case hu:e.depthFunc(e.ALWAYS);break;case uu:e.depthFunc(e.LESS);break;case No:e.depthFunc(e.LEQUAL);break;case du:e.depthFunc(e.EQUAL);break;case fu:e.depthFunc(e.GEQUAL);break;case pu:e.depthFunc(e.GREATER);break;case mu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Ie}},setLocked:function(Ie){N=Ie},setClear:function(Ie){if(Ae!==Ie){if(Ae=Ie,K)Ie=1-Ie;e.clearDepth(Ie)}},reset:function(){N=!1,se=null,pe=null,Ae=null,K=!1}}}function s(){let N=!1,K=null,se=null,pe=null,Ae=null,Ie=null,Le=null,xe=null,nt=null;return{setTest:function(He){if(!N)if(He)Se(e.STENCIL_TEST);else tt(e.STENCIL_TEST)},setMask:function(He){if(K!==He&&!N)e.stencilMask(He),K=He},setFunc:function(He,Re,rt){if(se!==He||pe!==Re||Ae!==rt)e.stencilFunc(He,Re,rt),se=He,pe=Re,Ae=rt},setOp:function(He,Re,rt){if(Ie!==He||Le!==Re||xe!==rt)e.stencilOp(He,Re,rt),Ie=He,Le=Re,xe=rt},setLocked:function(He){N=He},setClear:function(He){if(nt!==He)e.clearStencil(He),nt=He},reset:function(){N=!1,K=null,se=null,pe=null,Ae=null,Ie=null,Le=null,xe=null,nt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],_=null,x=!1,f=null,v=null,b=null,y=null,S=null,w=null,p=null,M=new Ue(0,0,0),T=0,I=!1,R=null,P=null,U=null,L=null,B=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Q>=1;else if(X.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Q>=2;let J=null,be={},ce=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),re=new St().fromArray(ce),fe=new St().fromArray(ee);function Te(N,K,se,pe){let Ae=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(N,Ie),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<se;Le++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,Ae);else e.texImage2D(K+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return Ie}let Fe={};Fe[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),Fe[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Fe[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(e.DEPTH_TEST),a.setFunc(No),j(!1),q(Io),Se(e.CULL_FACE),ae(Ai);function Se(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function tt(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function $e(N,K){if(N===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===K&&d[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),d[e.DRAW_FRAMEBUFFER]=K,d[e.READ_FRAMEBUFFER]=K,!0}if(d[N]===K)return!1;return e.bindFramebuffer(N,K),d[N]=K,!0}function Ne(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return d[N]||null}function Ke(N,K){let se=g,pe=!1;if(N){if(se=m.get(K),se===void 0)se=[],m.set(K,se);let Ae=N.textures;if(se.length!==Ae.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,Le=Ae.length;Ie<Le;Ie++)se[Ie]=e.COLOR_ATTACHMENT0+Ie;se.length=Ae.length,pe=!0}}else if(se[0]!==e.BACK)se[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(se)}function ne(N){if(_!==N)return e.useProgram(N),_=N,!0;return!1}let he={[cs]:e.FUNC_ADD,[Vh]:e.FUNC_SUBTRACT,[Xh]:e.FUNC_REVERSE_SUBTRACT};he[qh]=e.MIN,he[$h]=e.MAX;let ue={[Yh]:e.ZERO,[Zh]:e.ONE,[Jh]:e.SRC_COLOR,[jh]:e.SRC_ALPHA,[su]:e.SRC_ALPHA_SATURATE,[nu]:e.DST_COLOR,[eu]:e.DST_ALPHA,[Kh]:e.ONE_MINUS_SRC_COLOR,[Qh]:e.ONE_MINUS_SRC_ALPHA,[iu]:e.ONE_MINUS_DST_COLOR,[tu]:e.ONE_MINUS_DST_ALPHA,[ru]:e.CONSTANT_COLOR,[au]:e.ONE_MINUS_CONSTANT_COLOR,[ou]:e.CONSTANT_ALPHA,[lu]:e.ONE_MINUS_CONSTANT_ALPHA};function ae(N,K,se,pe,Ae,Ie,Le,xe,nt,He){if(N===Ai){if(x===!0)tt(e.BLEND),x=!1;return}if(x===!1)Se(e.BLEND),x=!0;if(N!==Wh){if(N!==f||He!==I){if(v!==cs||S!==cs)e.blendEquation(e.FUNC_ADD),v=cs,S=cs;if(He)switch(N){case ks:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Po:e.blendFunc(e.ONE,e.ONE);break;case Lo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Do:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ye("WebGLState: Invalid blending: ",N);break}else switch(N){case ks:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Po:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Lo:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,p=null,M.set(0,0,0),T=0,f=N,I=He}return}if(Ae=Ae||K,Ie=Ie||se,Le=Le||pe,K!==v||Ae!==S)e.blendEquationSeparate(he[K],he[Ae]),v=K,S=Ae;if(se!==b||pe!==y||Ie!==w||Le!==p)e.blendFuncSeparate(ue[se],ue[pe],ue[Ie],ue[Le]),b=se,y=pe,w=Ie,p=Le;if(xe.equals(M)===!1||nt!==T)e.blendColor(xe.r,xe.g,xe.b,nt),M.copy(xe),T=nt;f=N,I=!1}function D(N,K){N.side===Ln?tt(e.CULL_FACE):Se(e.CULL_FACE);let se=N.side===jt;if(K)se=!se;j(se),N.blending===ks&&N.transparent===!1?ae(Ai):ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;if(o.setTest(pe),pe)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);we(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):tt(e.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){if(R!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);R=N}}function q(N){if(N!==Hh){if(Se(e.CULL_FACE),N!==P)if(N===Io)e.cullFace(e.BACK);else if(N===Gh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else tt(e.CULL_FACE);P=N}function le(N){if(N!==U){if(z)e.lineWidth(N);U=N}}function we(N,K,se){if(N){if(Se(e.POLYGON_OFFSET_FILL),L!==K||B!==se){if(L=K,B=se,a.getReversed())K=-K,se=-se;e.polygonOffset(K,se)}}else tt(e.POLYGON_OFFSET_FILL)}function Ze(N){if(N)Se(e.SCISSOR_TEST);else tt(e.SCISSOR_TEST)}function F(N){if(N===void 0)N=e.TEXTURE0+W-1;if(J!==N)e.activeTexture(N),J=N}function pt(N,K,se){if(se===void 0)if(J===null)se=e.TEXTURE0+W-1;else se=J;let pe=be[se];if(pe===void 0)pe={type:void 0,texture:void 0},be[se]=pe;if(pe.type!==N||pe.texture!==K){if(J!==se)e.activeTexture(se),J=se;e.bindTexture(N,K||Fe[N]),pe.type=N,pe.texture=K}}function Ee(){let N=be[J];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function qe(){try{e.compressedTexImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function de(){try{e.compressedTexImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function st(){try{e.texSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Ge(){try{e.texSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function C(){try{e.texStorage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function E(){try{e.texStorage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function H(){try{e.texImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function oe(){try{e.texImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function ie(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function ge(N,K){if(u[N]!==K)e.pixelStorei(N,K),u[N]=K}function ye(N){if(re.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),re.copy(N)}function Z(N){if(fe.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),fe.copy(N)}function te(N,K){let se=c.get(K);if(se===void 0)se=new WeakMap,c.set(K,se);let pe=se.get(N);if(pe===void 0)pe=e.getUniformBlockIndex(K,N.name),e.uniformBlockBinding(K,pe,pe),se.set(N,pe)}function _e(N,K,se){let Ae=c.get(K).get(N);if(l[Ae]!==se)e.bindBufferBase(e.UNIFORM_BUFFER,Ae,se),l[Ae]=se}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,be={},d={},l={},m=new WeakMap,g=[],_=null,x=!1,f=null,v=null,b=null,y=null,S=null,w=null,p=null,M=new Ue(0,0,0),T=0,I=!1,R=null,P=null,U=null,L=null,B=null,re.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:tt,bindFramebuffer:$e,getBoundFramebuffer:Ne,drawBuffers:Ke,useProgram:ne,setBlending:ae,setMaterial:D,setFlipSided:j,setCullFace:q,setLineWidth:le,setPolygonOffset:we,setScissorTest:Ze,activeTexture:F,bindTexture:pt,unbindTexture:Ee,compressedTexImage2D:qe,compressedTexImage3D:de,texImage2D:H,texImage3D:oe,pixelStorei:ge,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:E,texSubImage2D:st,texSubImage3D:Ge,compressedTexSubImage2D:We,compressedTexSubImage3D:Lt,scissor:ye,viewport:Z,reset:Ve}}function gb(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,_=new FinalizationRegistry((C)=>g.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,E){return x?new OffscreenCanvas(C,E):Ds("canvas")}function v(C,E,H){let oe=1,ie=Lt(C);if(ie.width>H||ie.height>H)oe=H/Math.max(ie.width,ie.height);if(oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(oe*ie.width),ye=Math.floor(oe*ie.height);if(d===void 0)d=f(ge,ye);let Z=E?f(ge,ye):d;return Z.width=ge,Z.height=ye,Z.getContext("2d").drawImage(C,0,0,ge,ye),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+ye+")."),Z}else{if("data"in C)Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return C}return C}function b(C){if(C.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function y(C){e.generateMipmap(C)}function S(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(C,E,H,oe,ie,ge=!1){if(C!==null){if(e[C]!==void 0)return e[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;if(oe){if(ye=t.get("EXT_texture_norm16"),!ye)Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=E;if(E===e.RED){if(H===e.FLOAT)Z=e.R32F;if(H===e.HALF_FLOAT)Z=e.R16F;if(H===e.UNSIGNED_BYTE)Z=e.R8;if(H===e.UNSIGNED_SHORT&&ye)Z=ye.R16_EXT;if(H===e.SHORT&&ye)Z=ye.R16_SNORM_EXT}if(E===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)Z=e.R8UI;if(H===e.UNSIGNED_SHORT)Z=e.R16UI;if(H===e.UNSIGNED_INT)Z=e.R32UI;if(H===e.BYTE)Z=e.R8I;if(H===e.SHORT)Z=e.R16I;if(H===e.INT)Z=e.R32I}if(E===e.RG){if(H===e.FLOAT)Z=e.RG32F;if(H===e.HALF_FLOAT)Z=e.RG16F;if(H===e.UNSIGNED_BYTE)Z=e.RG8;if(H===e.UNSIGNED_SHORT&&ye)Z=ye.RG16_EXT;if(H===e.SHORT&&ye)Z=ye.RG16_SNORM_EXT}if(E===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)Z=e.RG8UI;if(H===e.UNSIGNED_SHORT)Z=e.RG16UI;if(H===e.UNSIGNED_INT)Z=e.RG32UI;if(H===e.BYTE)Z=e.RG8I;if(H===e.SHORT)Z=e.RG16I;if(H===e.INT)Z=e.RG32I}if(E===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(H===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(H===e.UNSIGNED_INT)Z=e.RGB32UI;if(H===e.BYTE)Z=e.RGB8I;if(H===e.SHORT)Z=e.RGB16I;if(H===e.INT)Z=e.RGB32I}if(E===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(H===e.UNSIGNED_INT)Z=e.RGBA32UI;if(H===e.BYTE)Z=e.RGBA8I;if(H===e.SHORT)Z=e.RGBA16I;if(H===e.INT)Z=e.RGBA32I}if(E===e.RGB){if(H===e.UNSIGNED_SHORT&&ye)Z=ye.RGB16_EXT;if(H===e.SHORT&&ye)Z=ye.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(E===e.RGBA){let te=ge?Al:ht.getTransfer(ie);if(H===e.FLOAT)Z=e.RGBA32F;if(H===e.HALF_FLOAT)Z=e.RGBA16F;if(H===e.UNSIGNED_BYTE)Z=te===_t?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&ye)Z=ye.RGBA16_EXT;if(H===e.SHORT&&ye)Z=ye.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function p(C,E){let H;if(C){if(E===null||E===li||E===Ci)H=e.DEPTH24_STENCIL8;else if(E===Nn)H=e.DEPTH32F_STENCIL8;else if(E===Ws)H=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===li||E===Ci)H=e.DEPTH_COMPONENT24;else if(E===Nn)H=e.DEPTH_COMPONENT32F;else if(E===Ws)H=e.DEPTH_COMPONENT16;return H}function M(C,E){if(b(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==cn)return Math.log2(Math.max(E.width,E.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return E.mipmaps.length;else return 1}function T(C){let E=new WeakRef(C);i.get(C).__ref=E,g.add(E),_.register(C,E,E)}function I(C){let E=i.get(C).__ref;if(E===void 0)return;g.delete(E),_.unregister(E)}function R(C){U(C.target)}function P(C){L(C.target)}function U(C){if(C.removeEventListener("dispose",R),I(C),W(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function L(C){C.removeEventListener("dispose",P),I(C),Q(C)}function B(){for(let C of g){let E=C.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)L(E);else U(E)}g.clear(),u.clear()}function W(C){let E=i.get(C);if(E.__webglInit===void 0)return;let H=C.source,oe=m.get(H);if(oe){let ie=oe[E.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)z(C);if(Object.keys(oe).length===0)m.delete(H)}i.remove(C)}function z(C){let E=i.get(C);e.deleteTexture(E.__webglTexture);let H=C.source,oe=m.get(H);delete oe[E.__cacheKey],a.memory.textures--}function Q(C){let E=i.get(C);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C)U(H);if(C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ge=0;ge<E.__webglFramebuffer[ie].length;ge++)e.deleteFramebuffer(E.__webglFramebuffer[ie][ge]);else e.deleteFramebuffer(E.__webglFramebuffer[ie]);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)e.deleteFramebuffer(E.__webglFramebuffer[ie]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)e.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)if(E.__webglColorRenderbuffer[ie])e.deleteRenderbuffer(E.__webglColorRenderbuffer[ie])}if(E.__webglDepthRenderbuffer)e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=C.textures;for(let ie=0,ge=oe.length;ie<ge;ie++){let ye=i.get(oe[ie]);if(ye.__webglTexture)e.deleteTexture(ye.__webglTexture),a.memory.textures--;i.remove(oe[ie])}i.remove(C)}let X=0;function J(){X=0}function be(){return X}function ce(C){X=C}function ee(){let C=X;if(C>=s.maxTextures)Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,C}function re(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function fe(C,E){let H=i.get(C);if(C.isVideoTexture)Ge(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let oe=C.image;if(oe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(H,C,E);return}}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+E)}function Te(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ae(H,C,E);return}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+E)}function Fe(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ae(H,C,E);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+E)}function Se(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){D(H,C,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+E)}let tt={[Gs]:e.REPEAT,[Jr]:e.CLAMP_TO_EDGE,[_u]:e.MIRRORED_REPEAT},$e={[rn]:e.NEAREST,[Kr]:e.NEAREST_MIPMAP_NEAREST,[Ho]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[yu]:e.LINEAR_MIPMAP_NEAREST,[hs]:e.LINEAR_MIPMAP_LINEAR},Ne={[Cu]:e.NEVER,[Il]:e.ALWAYS,[Iu]:e.LESS,[Rl]:e.LEQUAL,[Pu]:e.EQUAL,[Cl]:e.GEQUAL,[Lu]:e.GREATER,[Du]:e.NOTEQUAL};function Ke(C,E){let{magFilter:H,minFilter:oe}=E;if(E.type===Nn&&E.format!==Ii&&E.format!==Yn&&t.has("OES_texture_float_linear")===!1){if(H!==rn||oe!==rn&&oe!==Kr)In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=rn,oe=oe!==rn&&oe!==cn&&E.mipmaps.length>0?Kr:rn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,tt[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,tt[E.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,tt[E.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,$e[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,$e[oe]),E.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn)return;if(E.minFilter!==Ho&&E.minFilter!==hs)return;if(E.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ne(C,E){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,E.addEventListener("dispose",R),T(E);let oe=E.source,ie=m.get(oe);if(ie===void 0)ie={},m.set(oe,ie);let ge=re(E);if(ge!==C.__cacheKey){if(ie[ge]===void 0)ie[ge]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;ie[ge].usedTimes++;let ye=ie[C.__cacheKey];if(ye!==void 0){if(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0)z(E)}C.__cacheKey=ge,C.__webglTexture=ie[ge].texture}return H}function he(C,E,H){return Math.floor(Math.floor(C/H)/E)}function ue(C,E,H,oe){let ge=C.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,H,oe,E.data);else{ge.sort((Ve,N)=>Ve.start-N.start);let ye=0;for(let Ve=1;Ve<ge.length;Ve++){let N=ge[ye],K=ge[Ve],se=N.start+N.count,pe=he(K.start,E.width,4),Ae=he(N.start,E.width,4);if(K.start<=se+1&&pe===Ae&&he(K.start+K.count-1,E.width,4)===pe)N.count=Math.max(N.count,K.start+K.count-N.start);else++ye,ge[ye]=K}ge.length=ye+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let Ve=0,N=ge.length;Ve<N;Ve++){let K=ge[Ve],se=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Ae=se%E.width,Ie=Math.floor(se/E.width),Le=pe,xe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(e.TEXTURE_2D,0,Ae,Ie,Le,1,H,oe,E.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function ae(C,E,H){let oe=e.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)oe=e.TEXTURE_2D_ARRAY;if(E.isData3DTexture)oe=e.TEXTURE_3D;let ie=ne(C,E),ge=E.source;n.bindTexture(oe,C.__webglTexture,e.TEXTURE0+H);let ye=i.get(ge);if(ge.version!==ye.__version||ie===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let xe=ht.getPrimaries(ht.workingColorSpace),nt=E.colorSpace===Li?null:ht.getPrimaries(E.colorSpace),He=E.colorSpace===Li||xe===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,s.maxTextureSize);te=We(E,te);let _e=r.convert(E.format,E.colorSpace),Ve=r.convert(E.type),N=w(E.internalFormat,_e,Ve,E.normalized,E.colorSpace,E.isVideoTexture);Ke(oe,E);let K,se=E.mipmaps,pe=E.isVideoTexture!==!0,Ae=ye.__version===void 0||ie===!0,Ie=ge.dataReady,Le=M(E,te);if(E.isDepthTexture){if(N=p(E.format===Yn,E.type),Ae)if(pe)n.texStorage2D(e.TEXTURE_2D,1,N,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,N,te.width,te.height,0,_e,Ve,null)}else if(E.isDataTexture)if(se.length>0){if(pe&&Ae)n.texStorage2D(e.TEXTURE_2D,Le,N,se[0].width,se[0].height);for(let xe=0,nt=se.length;xe<nt;xe++)if(K=se[xe],pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,K.width,K.height,_e,Ve,K.data)}else n.texImage2D(e.TEXTURE_2D,xe,N,K.width,K.height,0,_e,Ve,K.data);E.generateMipmaps=!1}else if(pe){if(Ae)n.texStorage2D(e.TEXTURE_2D,Le,N,te.width,te.height);if(Ie)ue(E,te,_e,Ve)}else n.texImage2D(e.TEXTURE_2D,0,N,te.width,te.height,0,_e,Ve,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(pe&&Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,N,se[0].width,se[0].height,te.depth);for(let xe=0,nt=se.length;xe<nt;xe++)if(K=se[xe],E.format!==$n)if(_e!==null)if(pe){if(Ie)if(E.layerUpdates.size>0){let He=uc(K.width,K.height,E.format,E.type);for(let Re of E.layerUpdates){let rt=K.data.subarray(Re*He/K.data.BYTES_PER_ELEMENT,(Re+1)*He/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,Re,K.width,K.height,1,_e,rt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,te.depth,_e,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,N,K.width,K.height,te.depth,0,K.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ie)n.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,te.depth,_e,Ve,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,xe,N,K.width,K.height,te.depth,0,_e,Ve,K.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(pe&&Ae)n.texStorage2D(e.TEXTURE_2D,Le,N,se[0].width,se[0].height);for(let xe=0,nt=se.length;xe<nt;xe++)if(K=se[xe],E.format!==$n)if(_e!==null)if(pe){if(Ie)n.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,K.width,K.height,_e,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,xe,N,K.width,K.height,0,K.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,K.width,K.height,_e,Ve,K.data)}else n.texImage2D(e.TEXTURE_2D,xe,N,K.width,K.height,0,_e,Ve,K.data)}else if(E.isDataArrayTexture)if(pe){if(Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,N,te.width,te.height,te.depth);if(Ie)if(E.layerUpdates.size>0){let xe=uc(te.width,te.height,E.format,E.type);for(let nt of E.layerUpdates){let He=te.data.subarray(nt*xe/te.data.BYTES_PER_ELEMENT,(nt+1)*xe/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,te.width,te.height,1,_e,Ve,He)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ve,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,te.width,te.height,te.depth,0,_e,Ve,te.data);else if(E.isData3DTexture)if(pe){if(Ae)n.texStorage3D(e.TEXTURE_3D,Le,N,te.width,te.height,te.depth);if(Ie)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ve,te.data)}else n.texImage3D(e.TEXTURE_3D,0,N,te.width,te.height,te.depth,0,_e,Ve,te.data);else if(E.isFramebufferTexture){if(Ae)if(pe)n.texStorage2D(e.TEXTURE_2D,Le,N,te.width,te.height);else{let xe=te.width,nt=te.height;for(let He=0;He<Le;He++)n.texImage2D(e.TEXTURE_2D,He,N,xe,nt,0,_e,Ve,null),xe>>=1,nt>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let xe=e.canvas;if(xe.getAttribute("content")!=="drawable")xe.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==xe){xe.appendChild(te),u.add(E),xe.onpaint=(rt)=>{let It=rt.changedElements;for(let an of u)if(It.includes(an.image))an.needsUpdate=!0},xe.requestPaint();return}let nt;try{nt=xe.getElementImageDefaultSize(te)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;xe.requestPaint();return}let He=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(He===0||Re===0)return;if(Ae||C.__width!==He||C.__height!==Re)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,He,Re,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=He,C.__height=Re;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:He,height:Re}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(pe&&Ae){let xe=Lt(se[0]);n.texStorage2D(e.TEXTURE_2D,Le,N,xe.width,xe.height)}for(let xe=0,nt=se.length;xe<nt;xe++)if(K=se[xe],pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,_e,Ve,K)}else n.texImage2D(e.TEXTURE_2D,xe,N,_e,Ve,K);E.generateMipmaps=!1}else if(pe){if(Ae){let xe=Lt(te);n.texStorage2D(e.TEXTURE_2D,Le,N,xe.width,xe.height)}if(Ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ve,te)}else n.texImage2D(e.TEXTURE_2D,0,N,_e,Ve,te);if(b(E)&&E.mipmapsAutoUpdate===!0)y(oe);if(ye.__version=ge.version,E.onUpdate)E.onUpdate(E)}C.__version=E.version}function D(C,E,H){if(E.image.length!==6)return;let oe=ne(C,E),ie=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let ge=i.get(ie);if(ie.version!==ge.__version||oe===!0){n.activeTexture(e.TEXTURE0+H);let ye=ht.getPrimaries(ht.workingColorSpace),Z=E.colorSpace===Li?null:ht.getPrimaries(E.colorSpace),te=E.colorSpace===Li||ye===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,Ve=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Re=0;Re<6;Re++){if(!_e&&!Ve)N[Re]=v(E.image[Re],!0,s.maxCubemapSize);else N[Re]=Ve?E.image[Re].image:E.image[Re];N[Re]=We(E,N[Re])}let K=N[0],se=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),Ae=w(E.internalFormat,se,pe,E.normalized,E.colorSpace),Ie=E.isVideoTexture!==!0,Le=ge.__version===void 0||oe===!0,xe=ie.dataReady,nt=M(E,K);Ke(e.TEXTURE_CUBE_MAP,E);let He;if(E.isDepthTexture){if(Ae=p(E.format===Yn,E.type),Le)if(Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ae,K.width,K.height);else for(let Re=0;Re<6;Re++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,K.width,K.height,0,se,pe,null)}else if(_e){if(Ie&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ae,K.width,K.height);for(let Re=0;Re<6;Re++){He=N[Re].mipmaps;for(let rt=0;rt<He.length;rt++){let It=He[rt];if(E.format!==$n)if(se!==null)if(Ie){if(xe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,It.width,It.height,se,It.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,Ae,It.width,It.height,0,It.data);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ie){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,It.width,It.height,se,pe,It.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,Ae,It.width,It.height,0,se,pe,It.data)}}}else{if(He=E.mipmaps,Ie&&Le){if(He.length>0)nt++;let Re=Lt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ve){if(Ie){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,N[Re].width,N[Re].height,se,pe,N[Re].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,N[Re].width,N[Re].height,0,se,pe,N[Re].data);for(let rt=0;rt<He.length;rt++){let an=He[rt].image[Re].image;if(Ie){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,an.width,an.height,se,pe,an.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,Ae,an.width,an.height,0,se,pe,an.data)}}else{if(Ie){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se,pe,N[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,se,pe,N[Re]);for(let rt=0;rt<He.length;rt++){let It=He[rt];if(Ie){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,se,pe,It.image[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,Ae,se,pe,It.image[Re])}}}if(b(E)&&E.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(ge.__version=ie.version,E.onUpdate)E.onUpdate(E)}C.__version=E.version}function j(C,E,H,oe,ie,ge){let ye=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),te=w(H.internalFormat,ye,Z,H.normalized,H.colorSpace),_e=i.get(E),Ve=i.get(H);if(Ve.__renderTarget=E,!_e.__hasExternalTextures){let N=Math.max(1,E.width>>ge),K=Math.max(1,E.height>>ge);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,ge,te,N,K,E.depth,0,ye,Z,null);else n.texImage2D(ie,ge,te,N,K,0,ye,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),st(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,ie,Ve.__webglTexture,0,de(E));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,oe,ie,Ve.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function q(C,E,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){let oe=E.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ge=p(E.stencilBuffer,ie),ye=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(st(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(E),ge,E.width,E.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,de(E),ge,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,E.width,E.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,C)}else{let oe=E.textures;for(let ie=0;ie<oe.length;ie++){let ge=oe[ie],ye=r.convert(ge.format,ge.colorSpace),Z=r.convert(ge.type),te=w(ge.internalFormat,ye,Z,ge.normalized,ge.colorSpace);if(st(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(E),te,E.width,E.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,de(E),te,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,te,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(C,E,H){let oe=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(E.depthTexture);ie.__renderTarget=E;let ge=oe?E.depthTexture.image[0]:E.depthTexture.image;if(!ie.__webglTexture||ge.width!==E.width||ge.height!==E.height)ge.width=E.width,ge.height=E.height,E.depthTexture.needsUpdate=!0;if(oe)Se(E.depthTexture,0);else fe(E.depthTexture,0);let ye=ie.__webglTexture,Z=de(E),te=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,_e=E.depthTexture.format===Yn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ii)if(st(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,te,ye,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,te,ye,0);else if(E.depthTexture.format===Yn)if(st(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,te,ye,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,te,ye,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){let E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(oe){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=oe}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)le(E.__webglFramebuffer[oe],C,oe);else if(C.texture.mipmaps.length>0)le(E.__webglFramebuffer[0],C,0);else le(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=e.createRenderbuffer(),q(E.__webglDepthbuffer[oe],C,!1);else{let ie=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,ge)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),q(E.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(C,E,H){let oe=i.get(C);if(E!==void 0)j(oe.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)we(C)}function F(C){let E=C.texture,H=i.get(C),oe=i.get(E);C.addEventListener("dispose",P),T(C);let ie=C.textures,ge=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(!ye){if(oe.__webglTexture===void 0)oe.__webglTexture=e.createTexture();oe.__version=E.version,a.memory.textures++}if(ge){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let te=0;te<E.mipmaps.length;te++)H.__webglFramebuffer[Z][te]=e.createFramebuffer()}else H.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)H.__webglFramebuffer[Z]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(ye)for(let Z=0,te=ie.length;Z<te;Z++){let _e=i.get(ie[Z]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&st(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let te=ie[Z];H.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let _e=r.convert(te.format,te.colorSpace),Ve=r.convert(te.type),N=w(te.internalFormat,_e,Ve,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),K=de(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,N,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),q(H.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)j(H.__webglFramebuffer[Z][te],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,te);else j(H.__webglFramebuffer[Z],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(b(E))y(e.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(ye){for(let Z=0,te=ie.length;Z<te;Z++){let _e=ie[Z],Ve=i.get(_e),N=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)N=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Ve.__webglTexture),Ke(N,_e),j(H.__webglFramebuffer,C,_e,e.COLOR_ATTACHMENT0+Z,N,0),b(_e))y(N)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,oe.__webglTexture),Ke(Z,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)j(H.__webglFramebuffer[te],C,E,e.COLOR_ATTACHMENT0,Z,te);else j(H.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,Z,0);if(b(E))y(Z);else if(E.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)we(C)}function pt(C){let E=C.textures;for(let H=0,oe=E.length;H<oe;H++){let ie=E[H];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let ge=S(C),ye=i.get(ie).__webglTexture;n.bindTexture(ge,ye),y(ge),n.unbindTexture()}}}let Ee=[];function qe(C){if(C.samples>0){if(st(C)===!1){let{textures:E,width:H,height:oe}=C,ie=e.COLOR_BUFFER_BIT,ge=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(C),Z=E.length>1;if(Z)for(let _e=0;_e<E.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(C.resolveDepthBuffer){if(C.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ve=i.get(E[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ve,0)}if(e.blitFramebuffer(0,0,H,oe,0,0,H,oe,ie,e.NEAREST),l===!0){if(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)Ee.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<E.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ve=i.get(E[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,Ve,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function st(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(C){let E=a.render.frame;if(h.get(C)!==E)h.set(C,E),C.update()}function We(C,E){let{colorSpace:H,format:oe,type:ie}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return E;if(H!==Tl&&H!==Li)if(ht.getTransfer(H)===_t){if(oe!==$n||ie!==yn)Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ye("WebGLTextures: Unsupported texture color space:",H);return E}function Lt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=J,this.getTextureUnits=be,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=Se,this.rebindTextures=Ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=j,this.useMultisampledRTT=st,this.dispose=B}function xb(e,t){function n(i,s=Li){let r,a=ht.getTransfer(s);if(i===yn)return e.UNSIGNED_BYTE;if(i===Wo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return e.BYTE;if(i===Mu)return e.SHORT;if(i===Ws)return e.UNSIGNED_SHORT;if(i===Go)return e.INT;if(i===li)return e.UNSIGNED_INT;if(i===Nn)return e.FLOAT;if(i===Un)return e.HALF_FLOAT;if(i===Eu)return e.ALPHA;if(i===Tu)return e.RGB;if(i===$n)return e.RGBA;if(i===Ii)return e.DEPTH_COMPONENT;if(i===Yn)return e.DEPTH_STENCIL;if(i===Au)return e.RED;if(i===Xo)return e.RED_INTEGER;if(i===Pi)return e.RG;if(i===qo)return e.RG_INTEGER;if(i===$o)return e.RGBA_INTEGER;if(i===jr||i===Qr||i===ea||i===ta)if(a===_t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===Qo||i===el||i===tl||i===nl||i===na||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jo||i===Qo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tl)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===na)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===_l||i===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vl||i===Ml||i===ia||i===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ci)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`;class Dd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:bb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Ni(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nd extends Zn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",_=new Dd,x={},f=t.getContextAttributes(),v=null,b=null,y=[],S=[],w=new me,p=null,M=null,T=new Jt;T.viewport=new St;let I=new Jt;I.viewport=new St;let R=[T,I],P=new lc,U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=y[ee];if(re===void 0)re=new qs,y[ee]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=y[ee];if(re===void 0)re=new qs,y[ee]=re;return re.getGripSpace()},this.getHand=function(ee){let re=y[ee];if(re===void 0)re=new qs,y[ee]=re;return re.getHandSpace()};function B(ee){let re=S.indexOf(ee.inputSource);if(re===-1)return;let fe=y[re];if(fe!==void 0)fe.update(ee.inputSource,ee.frame,l||r),fe.dispatchEvent({type:ee.type,data:ee.inputSource})}function W(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",z);for(let ee=0;ee<y.length;ee++){let re=S[ee];if(re===null)continue;S[ee]=null,y[ee].disconnect(re)}U=null,L=null,_.reset();for(let ee in x)delete x[ee];if(e.setRenderTarget(v),d=null,u=null,h=null,i=null,b=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(w.width,w.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(a=ee,n.isPresenting===!0)Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",W),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(w),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let fe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new hn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe=null,Te=null,Fe=null;if(f.depth)Fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=f.stencil?Yn:Ii,Te=f.stencil?Ci:li;let Se={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Se),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new hn(u.textureWidth,u.textureHeight,{format:$n,type:yn,depthTexture:new hi(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(ee){for(let re=0;re<ee.removed.length;re++){let fe=ee.removed[re],Te=S.indexOf(fe);if(Te>=0)S[Te]=null,y[Te].disconnect(fe)}for(let re=0;re<ee.added.length;re++){let fe=ee.added[re],Te=S.indexOf(fe);if(Te===-1){for(let Se=0;Se<y.length;Se++)if(Se>=S.length){S.push(fe),Te=Se;break}else if(S[Se]===null){S[Se]=fe,Te=Se;break}if(Te===-1)break}let Fe=y[Te];if(Fe)Fe.connect(fe)}}function Q(ee,re){if(re===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:re,far:fe}=ee;if(_.texture!==null){if(_.depthNear>0)re=_.depthNear;if(_.depthFar>0)fe=_.depthFar}if(P.near=I.near=T.near=re,P.far=I.far=T.far=fe,U!==P.near||L!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,L=P.far;P.layers.mask=ee.layers.mask|6,T.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Te=ee.parent,Fe=P.cameras;Q(P,Te);for(let Se=0;Se<Fe.length;Se++)Q(Fe[Se],Te);if(P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),M===null&&ee.isPerspectiveCamera)M={camera:ee,fov:ee.fov,zoom:ee.zoom};X(ee,P,Te)};function X(ee,re,fe){if(fe===null)ee.matrix.copy(re.matrixWorld);else ee.matrix.copy(fe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=$r*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ee){if(o=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(ee){return x[ee]};let J=null;function be(ee,re){if(c=re.getViewerPose(l||r),m=re,c!==null){let fe=c.views;if(d!==null)e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b);let Te=!1;if(fe.length!==P.cameras.length)P.cameras.length=0,Te=!0;for(let $e=0;$e<fe.length;$e++){let Ne=fe[$e],Ke=null;if(d!==null)Ke=d.getViewport(Ne);else{let he=h.getViewSubImage(u,Ne);if(Ke=he.viewport,$e===0)e.setRenderTargetTextures(b,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(b)}let ne=R[$e];if(ne===void 0)ne=new Jt,ne.layers.enable($e),ne.viewport=new St,R[$e]=ne;if(ne.matrix.fromArray(Ne.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ne.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),$e===0)P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Te===!0)P.cameras.push(ne)}let Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let $e=h.getDepthInformation(fe[0]);if($e&&$e.isValid&&$e.texture)_.init($e,i.renderState)}if(Fe&&Fe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let $e=0;$e<fe.length;$e++){let Ne=fe[$e].camera;if(Ne){let Ke=x[Ne];if(!Ke)Ke=new pa,x[Ne]=Ke;let ne=h.getCameraImage(Ne);Ke.sourceTexture=ne}}}}for(let fe=0;fe<y.length;fe++){let Te=S[fe],Fe=y[fe];if(Te!==null&&Fe!==void 0)Fe.update(Te,re,l||r)}if(J)J(ee,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});m=null}let ce=new xd;ce.setAnimationLoop(be),this.setAnimationLoop=function(ee){J=ee},this.dispose=function(){}}}var yb=new dt,Ud=new et;Ud.set(-1,0,0,0,1,0,0,0,1);function vb(e,t){function n(x,f){if(x.matrixAutoUpdate===!0)x.updateMatrix();f.value.copy(x.matrix)}function i(x,f){if(f.color.getRGB(x.fogColor.value,Yl(e)),f.isFog)x.fogNear.value=f.near,x.fogFar.value=f.far;else if(f.isFogExp2)x.fogDensity.value=f.density}function s(x,f,v,b,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(x,f);else if(f.isMeshLambertMaterial){if(r(x,f),f.envMap)x.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(x,f),u(x,f);else if(f.isMeshPhongMaterial){if(r(x,f),h(x,f),f.envMap)x.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(x,f),d(x,f),f.isMeshPhysicalMaterial)m(x,f,y)}else if(f.isMeshMatcapMaterial)r(x,f),g(x,f);else if(f.isMeshDepthMaterial)r(x,f);else if(f.isMeshDistanceMaterial)r(x,f),_(x,f);else if(f.isMeshNormalMaterial)r(x,f);else if(f.isLineBasicMaterial){if(a(x,f),f.isLineDashedMaterial)o(x,f)}else if(f.isPointsMaterial)l(x,f,v,b);else if(f.isSpriteMaterial)c(x,f);else if(f.isShadowMaterial)x.color.value.copy(f.color),x.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(x,f){if(x.opacity.value=f.opacity,f.color)x.diffuse.value.copy(f.color);if(f.emissive)x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)x.map.value=f.map,n(f.map,x.mapTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.bumpMap){if(x.bumpMap.value=f.bumpMap,n(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===jt)x.bumpScale.value*=-1}if(f.normalMap){if(x.normalMap.value=f.normalMap,n(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===jt)x.normalScale.value.negate()}if(f.displacementMap)x.displacementMap.value=f.displacementMap,n(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias;if(f.emissiveMap)x.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,x.emissiveMapTransform);if(f.specularMap)x.specularMap.value=f.specularMap,n(f.specularMap,x.specularMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest;let v=t.get(f),{envMap:b,envMapRotation:y}=v;if(b){if(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)x.envMapRotation.value.premultiply(Ud);x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio}if(f.lightMap)x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,x.lightMapTransform);if(f.aoMap)x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,x.aoMapTransform)}function a(x,f){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map)x.map.value=f.map,n(f.map,x.mapTransform)}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,v,b){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*v,x.scale.value=b*.5,f.map)x.map.value=f.map,n(f.map,x.uvTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest}function c(x,f){if(x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map)x.map.value=f.map,n(f.map,x.mapTransform);if(f.alphaMap)x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform);if(f.alphaTest>0)x.alphaTest.value=f.alphaTest}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){if(f.gradientMap)x.gradientMap.value=f.gradientMap}function d(x,f){if(x.metalness.value=f.metalness,f.metalnessMap)x.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=f.roughness,f.roughnessMap)x.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,x.roughnessMapTransform);if(f.envMap)x.envMapIntensity.value=f.envMapIntensity}function m(x,f,v){if(x.ior.value=f.ior,f.diffuseRoughness>0){if(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform)}if(f.sheen>0){if(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)x.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,x.sheenColorMapTransform);if(f.sheenRoughnessMap)x.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)x.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,x.clearcoatMapTransform);if(f.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(x.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jt)x.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)x.dispersion.value=f.dispersion;if(f.retroreflectivity>0)x.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)x.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,x.iridescenceMapTransform);if(f.iridescenceThicknessMap)x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(f.transmission>0){if(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap)x.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=f.thickness,f.thicknessMap)x.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)x.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap)x.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,x.specularColorMapTransform);if(f.specularIntensityMap)x.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,x.specularIntensityMapTransform)}function g(x,f){if(f.matcap)x.matcap.value=f.matcap}function _(x,f){let v=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mb(e,t,n,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];if(y===void 0)g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",x);let S=b.program;i.updateUBOMapping(v,S);let w=t.render.frame;if(r[v.id]!==w)c(v),r[v.id]=w}function l(v){let b=e.createBuffer(),{__size:y,usage:S}=v;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,S),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],{uniforms:y,__cache:S}=v;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,p=y.length;w<p;w++){let M=y[w];if(Array.isArray(M))for(let T=0,I=M.length;T<I;T++)h(M[T],w,T,S);else h(M,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,b,y,S){if(d(v,b,y,S)===!0){let{__offset:w,value:p}=v;if(Array.isArray(p)){let M=0;for(let T=0;T<p.length;T++){let I=p[T],R=_(I,!0);u(I,v.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,y){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(v.isMatrix3)b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0;else if(ArrayBuffer.isView(v))b.set(v.subarray(0,b.length-y),y);else v.toArray(b,y)}function d(v,b,y,S){let w=v.value,p=b+"_"+y;if(Array.isArray(w)){if(S[p]===void 0)S[p]=[];let M=S[p],T=!1;for(let I=0;I<w.length;I++)if(m(w[I],M,I)===!0)T=!0;return T}return m(w,S,p)}function m(v,b,y){if(b[y]===void 0){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(ArrayBuffer.isView(v))b[y]=v.slice();else b[y]=v.clone();return!0}else{let S=b[y];if(typeof v==="number"||typeof v==="boolean"){if(S!==v)return b[y]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function g(v){let b=v.uniforms,y=0,S=16;for(let p=0,M=b.length;p<M;p++){let T=Array.isArray(b[p])?b[p]:[b[p]];for(let I=0,R=T.length;I<R;I++){let P=T[I],U=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(b[p])||Array.isArray(P.value),B=y;for(let z=0,Q=U.length;z<Q;z++){let X=U[z],J=_(X,L),be=y%S,ce=be%J.boundary,ee=be+ce;if(y+=ce,ee!==0&&S-ee<J.storage)y+=S-ee;if(z===0)B=y;y+=J.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let w=y%S;if(w>0)y+=S-w;return v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")y.boundary=4,y.storage=4;else if(v.isVector2)y.boundary=8,y.storage=8;else if(v.isVector3||v.isColor)y.boundary=16,y.storage=12;else if(v.isVector4)y.boundary=16,y.storage=16;else if(v.isMatrix3)y.boundary=16,y.storage=48;else if(v.isMatrix4)y.boundary=16,y.storage=64;else if(v.isTexture)Je("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))y.boundary=16,y.storage=v.byteLength;else Je("WebGLRenderer: Unsupported uniform value type.",v);if(b===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function x(v){let b=v.target;b.removeEventListener("dispose",x),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function wb(){if(Fn===null)Fn=new ha(Sb,16,16,Pi,Un),Fn.name="DFG_LUT",Fn.minFilter=cn,Fn.magFilter=cn,Fn.wrapS=Jr,Fn.wrapT=Jr,Fn.generateMipmaps=!1,Fn.needsUpdate=!0;return Fn}class gc{constructor(e={}){let{canvas:t=Nu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=d,_=new Set([$o,qo,Xo]),x=new Set([yn,li,Ws,Ci,Wo,Vo]),f=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,w=[],p=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,R=null,P=null,U=null,L=null;this._outputColorSpace=Vs;let B=0,W=0,z=null,Q=-1,X=null,J=new St,be=new St,ce=null,ee=new Ue(0),re=0,{width:fe,height:Te}=t,Fe=1,Se=null,tt=null,$e=new St(0,0,fe,Te),Ne=new St(0,0,fe,Te),Ke=!1,ne=new Ei,he=new ua,ue=!1,ae=!1,D=new dt,j=new O,q=new St,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ze(){return z===null?Fe:1}let F=n;function pt(A,k){return t.getContext(A,k)}let Ee,qe,de,st,Ge,We,Lt,C,E,H,oe,ie,ge,ye,Z,te,_e,Ve,N,K,se,pe,Ae;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${zh}`);if(t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",He,!1),F===null){if(F=pt("webgl2",A),F===null)if(pt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(A){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Ye("WebGLRenderer: "+A.message),A}function Ie(){if(Ee=new Ug(F),Ee.init(),se=new xb(F,Ee),qe=new wg(F,Ee,e,se),de=new mb(F,Ee),qe.reversedDepthBuffer&&u)de.buffers.depth.setReversed(!0);P=F.createFramebuffer(),U=F.createFramebuffer(),L=F.createFramebuffer(),st=new kg(F),Ge=new tb,We=new gb(F,Ee,de,Ge,qe,se,st),Lt=new Ng(T),C=new Op(F),pe=new Mg(F,C),E=new Fg(F,C,st,pe),H=new zg(F,E,C,pe,st),Ve=new Bg(F,qe,We),Z=new Eg(Ge),oe=new eb(T,Lt,Ee,qe,pe,Z),ie=new vb(T,Ge),ge=new ib,ye=new cb(Ee),_e=new vg(T,Lt,de,H,m,o),te=new pb(T,H,qe),Ae=new Mb(F,st,qe,de),N=new Sg(F,Ee,st),K=new Og(F,Ee,st),st.programs=oe.programs,T.capabilities=qe,T.extensions=Ee,T.properties=Ge,T.renderLists=ge,T.shadowMap=te,T.state=de,T.info=st}if(g!==yn)M=new Gg(g,t.width,t.height,a,i,s);let Le=new Nd(T,F);this.xr=Le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(A){if(A===void 0||A===Fe)return;Fe=A,this.setSize(fe,Te,!1)},this.getSize=function(A){return A.set(fe,Te)},this.setSize=function(A,k,Y=!0){if(Le.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}if(fe=A,Te=k,t.width=Math.floor(A*Fe),t.height=Math.floor(k*Fe),Y===!0)t.style.width=A+"px",t.style.height=k+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(fe*Fe,Te*Fe).floor()},this.setDrawingBufferSize=function(A,k,Y){if(fe=A,Te=k,Fe=Y,t.width=Math.floor(A*Y),t.height=Math.floor(k*Y),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,A,k)},this.setEffects=function(A){if(g===yn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,k,Y,G){if(A.isVector4)$e.set(A.x,A.y,A.z,A.w);else $e.set(A,k,Y,G);de.viewport(J.copy($e).multiplyScalar(Ze()).round())},this.getScissor=function(A){return A.copy(Ne)},this.setScissor=function(A,k,Y,G){if(A.isVector4)Ne.set(A.x,A.y,A.z,A.w);else Ne.set(A,k,Y,G);de.scissor(be.copy(Ne).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){de.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Se=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Y=!0){let G=0;if(A){let V=!1;if(z!==null){let ve=z.texture.format;V=_.has(ve)}if(V){let ve=z.texture.type,Oe=x.has(ve),Me=_e.getClearColor(),Pe=_e.getClearAlpha(),{r:Xe,g:je,b:ct}=Me;if(Oe)f[0]=Xe,f[1]=je,f[2]=ct,f[3]=Pe,F.clearBufferuiv(F.COLOR,0,f);else v[0]=Xe,v[1]=je,v[2]=ct,v[3]=Pe,F.clearBufferiv(F.COLOR,0,v)}else G|=F.COLOR_BUFFER_BIT}if(k)G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),M!==null)M.dispose();_e.dispose(),ge.dispose(),ye.dispose(),We.dispose(),Ge.dispose(),Lt.dispose(),H.dispose(),E.dispose(),pe.dispose(),Ae.dispose(),oe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Vc),Le.removeEventListener("sessionend",Xc),mi.stop()};function xe(A){A.preventDefault(),Nl("WebGLRenderer: Context Lost."),I=!0}function nt(){Nl("WebGLRenderer: Context Restored."),I=!1;let A=st.autoReset,k=te.enabled,Y=te.autoUpdate,G=te.needsUpdate,V=te.type;Ie(),st.autoReset=A,te.enabled=k,te.autoUpdate=Y,te.needsUpdate=G,te.type=V}function He(A){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){let k=A.target;k.removeEventListener("dispose",Re),rt(k)}function rt(A){It(A),Ge.remove(A)}function It(A){let k=Ge.get(A).programs;if(k!==void 0){if(k.forEach(function(Y){oe.releaseProgram(Y)}),A.isShaderMaterial||A.isNodeMaterial)oe.releaseShaderCache(A)}}this.renderBufferDirect=function(A,k,Y,G,V,ve){if(k===null)k=le;let Oe=V.isMesh&&V.matrixWorld.determinantAffine()<0,Me=vf(A,k,Y,G,V);de.setMaterial(G,Oe);let Pe=Y.index,Xe=1;if(G.wireframe===!0){if(Pe=E.getWireframeAttribute(Y),Pe===void 0)return;Xe=2}let je=Y.drawRange,ct=Y.attributes.position,Be=je.start*Xe,at=(je.start+je.count)*Xe;if(ve!==null)Be=Math.max(Be,ve.start*Xe),at=Math.min(at,(ve.start+ve.count)*Xe);if(Pe!==null)Be=Math.max(Be,0),at=Math.min(at,Pe.count);else if(ct!==void 0&&ct!==null)Be=Math.max(Be,0),at=Math.min(at,ct.count);let Et=at-Be;if(Et<0||Et===1/0)return;pe.setup(V,G,Me,Y,Pe);let yt,xt=N;if(Pe!==null)yt=C.get(Pe),xt=K,xt.setIndex(yt);if(V.isMesh)if(G.wireframe===!0)de.setLineWidth(G.wireframeLinewidth*Ze()),xt.setMode(F.LINES);else xt.setMode(F.TRIANGLES);else if(V.isLine){let Gt=G.linewidth;if(Gt===void 0)Gt=1;if(de.setLineWidth(Gt*Ze()),V.isLineSegments)xt.setMode(F.LINES);else if(V.isLineLoop)xt.setMode(F.LINE_LOOP);else xt.setMode(F.LINE_STRIP)}else if(V.isPoints)xt.setMode(F.POINTS);else if(V.isSprite)xt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(!Ee.get("WEBGL_multi_draw")){let{_multiDrawStarts:Gt,_multiDrawCounts:ke,_multiDrawCount:Yt}=V,ft=Pe?C.get(Pe).bytesPerElement:1,gi=Ge.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<Yt;Wt++)gi.setValue(F,"_gl_DrawID",Wt),xt.render(Gt[Wt]/ft,ke[Wt])}else xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)xt.renderInstances(Be,Et,V.count);else if(Y.isInstancedBufferGeometry){let Gt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,Gt);xt.renderInstances(Be,Et,ke)}else xt.render(Be,Et)};function an(A,k,Y,G){if(R!==null&&A.isNodeMaterial)R.setObject(G,A);if(ue===!0)Z.setState(A,Y,!1);if(A.transparent===!0&&A.side===Ln&&A.forceSinglePass===!1)A.side=jt,A.needsUpdate=!0,Ms(A,k,G),A.side=ls,A.needsUpdate=!0,Ms(A,k,G),A.side=Ln;else Ms(A,k,G)}this.compile=function(A,k,Y=null){if(Y===null)Y=A;if(R!==null)R.renderStart(A,k,Y);if(S=ye.get(Y),S.init(k),p.push(S),Y.traverseVisible(function(V){if(V.isLight&&V.layers.test(k.layers)){if(S.pushLight(V),V.castShadow)S.pushShadow(V)}}),A!==Y)A.traverseVisible(function(V){if(V.isLight&&V.layers.test(k.layers)){if(S.pushLight(V),V.castShadow)S.pushShadow(V)}});if(S.setupLights(),R!==null)R.updateLights(S.state.lightsArray);if(ae=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,ae),ue===!0)Z.setGlobalState(this.clippingPlanes,k);if(R!==null)te.render(S.state.shadowsArray,Y,k);let G=new Set;if(A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let Oe=0;Oe<ve.length;Oe++){let Me=ve[Oe];an(Me,Y,k,V),G.add(Me)}else an(ve,Y,k,V),G.add(ve)}),S=p.pop(),R!==null)R.renderEnd();return G},this.compileAsync=function(A,k,Y=null){let G=this.compile(A,k,Y);return new Promise((V)=>{function ve(){if(G.forEach(function(Oe){let Pe=Ge.get(Oe).currentProgram;if(Pe===void 0||Pe.isReady())G.delete(Oe)}),G.size===0){V(A);return}setTimeout(ve,10)}if(Ee.get("KHR_parallel_shader_compile")!==null)ve();else setTimeout(ve,10)})};let Va=null;function _f(A){if(Va)Va(A)}function Vc(){mi.stop()}function Xc(){mi.start()}let mi=new xd;if(mi.setAnimationLoop(_f),typeof self<"u")mi.setContext(self);this.setAnimationLoop=function(A){Va=A,Le.setAnimationLoop(A),A===null?mi.stop():mi.start()},Le.addEventListener("sessionstart",Vc),Le.addEventListener("sessionend",Xc),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R!==null)R.renderStart(A,k);let Y=Le.enabled===!0&&Le.isPresenting===!0,G=M!==null&&(z===null||Y)&&M.begin(T,z);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(k);k=Le.getCamera()}if(A.isScene===!0)A.onBeforeRender(T,A,k,z);if(S=ye.get(A,p.length),S.init(k),S.state.textureUnits=We.getTextureUnits(),p.push(S),D.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)he.setFromArrayCamera(k);else ne.setFromProjectionMatrix(D,Dl,k.reversedDepth);if(ae=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,ae),y=ge.get(A,w.length),y.init(),w.push(y),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();if(Oe!==null)Xa(Oe,k,-1/0,T.sortObjects)}if(Xa(A,k,0,T.sortObjects),y.finish(),R!==null)R.updateLights(S.state.lightsArray);if(T.sortObjects===!0)y.sort(Se,tt);if(we=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,we)_e.addToRenderList(y,A);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)Z.beginShadows();let V=S.state.shadowsArray;if(te.render(V,A,k),ue===!0)Z.endShadows();if((G&&M.hasRenderPass())===!1){let Oe=y.opaque,Me=y.transmissive;if(S.setupLights(),k.isArrayCamera){let Pe=k.cameras;if(Me.length>0)for(let Xe=0,je=Pe.length;Xe<je;Xe++){let ct=Pe[Xe];$c(Oe,Me,A,ct)}if(we)_e.render(A);for(let Xe=0,je=Pe.length;Xe<je;Xe++){let ct=Pe[Xe];qc(y,A,ct,ct.viewport)}}else{if(Me.length>0)$c(Oe,Me,A,k);if(we)_e.render(A);qc(y,A,k)}}if(z!==null&&W===0)We.updateMultisampleRenderTarget(z),We.updateRenderTargetMipmap(z);if(G)M.end(T);if(A.isScene===!0)A.onAfterRender(T,A,k);if(pe.resetDefaultState(),Q=-1,X=null,p.pop(),p.length>0){if(S=p[p.length-1],We.setTextureUnits(S.state.textureUnits),ue===!0)Z.setGlobalState(T.clippingPlanes,S.state.camera)}else S=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(R!==null)R.renderEnd()};function Xa(A,k,Y,G){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(k)}else if(A.isLight){if(S.pushLight(A),A.castShadow)S.pushShadow(A)}else if(A.isSprite){let Oe=k.isArrayCamera?he:ne;if(!A.frustumCulled||A.intersectsFrustum(Oe)){if(G)q.setFromMatrixPosition(A.matrixWorld).applyMatrix4(D);let Me=H.update(A),Pe=A.material;if(Pe.visible)y.push(A,Me,Pe,Y,q.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=k.isArrayCamera?he:ne;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Me=H.update(A),Pe=A.material;if(G){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();q.copy(A.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();q.copy(Me.boundingSphere.center)}q.applyMatrix4(A.matrixWorld).applyMatrix4(D)}if(Array.isArray(Pe)){let Xe=Me.groups;for(let je=0,ct=Xe.length;je<ct;je++){let Be=Xe[je],at=Pe[Be.materialIndex];if(at&&at.visible)y.push(A,Me,at,Y,q.z,Be,k)}}else if(Pe.visible)y.push(A,Me,Pe,Y,q.z,null,k)}}}let ve=A.children;for(let Oe=0,Me=ve.length;Oe<Me;Oe++)Xa(ve[Oe],k,Y,G)}function qc(A,k,Y,G){let{opaque:V,transmissive:ve,transparent:Oe}=A;if(S.setupLightsView(Y),ue===!0)Z.setGlobalState(T.clippingPlanes,Y);if(G)de.viewport(J.copy(G));if(V.length>0)mr(V,k,Y);if(ve.length>0)mr(ve,k,Y);if(Oe.length>0)mr(Oe,k,Y);de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function $c(A,k,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Be=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:Be?Un:yn,minFilter:hs,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ve=S.state.transmissionRenderTarget[G.id],Oe=G.viewport||J;ve.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let Me=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Xe=T.getActiveMipmapLevel();if(T.setRenderTarget(ve),T.getClearColor(ee),re=T.getClearAlpha(),re<1)T.setClearColor(16777215,.5);if(T.clear(),we)_e.render(Y);let je=T.toneMapping;T.toneMapping=Dn;let ct=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(S.setupLightsView(G),ue===!0)Z.setGlobalState(T.clippingPlanes,G);if(mr(A,Y,G),We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let at=0,Et=k.length;at<Et;at++){let yt=k[at],{object:xt,geometry:Gt,material:ke,group:Yt}=yt;if(ke.side===Ln&&xt.layers.test(G.layers)){let ft=ke.side;ke.side=jt,ke.needsUpdate=!0,Yc(xt,Y,G,Gt,ke,Yt),ke.side=ft,ke.needsUpdate=!0,Be=!0}}if(Be===!0)We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve)}if(T.setRenderTarget(Me,Pe,Xe),T.setClearColor(ee,re),ct!==void 0)G.viewport=ct;T.toneMapping=je}function mr(A,k,Y){let G=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ve=A.length;V<ve;V++){let Oe=A[V],{object:Me,geometry:Pe,group:Xe}=Oe,je=Oe.material;if(je.allowOverride===!0&&G!==null)je=G;if(Me.layers.test(Y.layers))Yc(Me,k,Y,Pe,je,Xe)}}function Yc(A,k,Y,G,V,ve){if(R!==null&&V.isNodeMaterial)R.setObject(A,V);if(A.onBeforeRender(T,k,Y,G,V,ve),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(T,k,Y,G,A,ve),V.transparent===!0&&V.side===Ln&&V.forceSinglePass===!1)V.side=jt,V.needsUpdate=!0,T.renderBufferDirect(Y,k,G,V,A,ve),V.side=ls,V.needsUpdate=!0,T.renderBufferDirect(Y,k,G,V,A,ve),V.side=Ln;else T.renderBufferDirect(Y,k,G,V,A,ve);A.onAfterRender(T,k,Y,G,V,ve)}function Zc(A){let k=0;for(let Y of A)if(Y.texture!==null)k++;return k}function Ms(A,k,Y){if(k.isScene!==!0)k=le;let G=Ge.get(A),V=S.state.lights,ve=S.state.shadowsArray,Oe=V.state.version,Me=oe.getParameters(A,V.state,ve,k,Y,S.state.lightProbeGridArray),Pe=oe.getProgramCacheKey(Me),Xe=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(G.envMap=Lt.get(A.envMap||G.environment,je),G.envMapRotation=G.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Xe===void 0)A.addEventListener("dispose",Re),Xe=new Map,G.programs=Xe,G.programVariants=new Map;let ct=Xe.get(Pe);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===Oe)return Kc(A,Me),ct}else{if(Me.uniforms=oe.getUniforms(A),R!==null&&A.isNodeMaterial)R.build(A,Y,Me);A.onBeforeCompile(Me,T),ct=oe.acquireProgram(Me,Pe),Xe.set(Pe,ct),G.uniforms=Me.uniforms}let Be=G.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Be.clippingPlanes=Z.uniform;if(Kc(A,Me),G.needsLights=Sf(A),G.lightsStateVersion=Oe,G.needsLights)Be.ambientLightColor.value=V.state.ambient,Be.sunLights.value=V.state.sun,Be.sunLightShadows.value=V.state.sunShadow,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.sunShadowMatrix.value=V.state.sunShadowMatrix,Be.sunShadowCascade.value=V.state.sunShadowCascade,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix;return G.numLightProbeGrids=Zc(S.state.lightProbeGridArray),G.currentProgram=ct,G.uniformsList=null,ct}function yf(A,k,Y,G,V){let ve=Ge.get(A),Oe=ve.currentProgram.id+","+G+","+V,Me=ve.programVariants.get(Oe);if(Me===void 0)Me=Ms(A,k,Y),ve.programVariants.set(Oe,Me);else ve.currentProgram=Me,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=V;return Me}function Jc(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ar.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Kc(A,k){let Y=Ge.get(A);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function vf(A,k,Y,G,V){if(k.isScene!==!0)k=le;We.resetTextureUnits();let ve=k.fog,Oe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,Me=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ht.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xe=Lt.get(G.envMap||Oe,Pe),je=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Et=!!Y.morphAttributes.color,yt=Dn;if(G.toneMapped){if(z===null||z.isXRRenderTarget===!0)yt=T.toneMapping}let xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=xt!==void 0?xt.length:0,ke=Ge.get(G),Yt=S.state.lights;if(ue===!0){if(ae===!0||A!==X){let Mt=A===X&&G.id===Q;Z.setState(G,A,Mt)}}let ft=!1,gi=!1;if(G.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==Yt.state.version)ft=!0;else if(V.isBatchedMesh&&ke.batching===!1)ft=!0;else if(!V.isBatchedMesh&&ke.batching===!0)ft=!0;else if(V.isBatchedMesh&&ke.batchingColor===!0&&V._colorsTexture===null)ft=!0;else if(V.isBatchedMesh&&ke.batchingColor===!1&&V._colorsTexture!==null)ft=!0;else if(V.isInstancedMesh&&ke.instancing===!1)ft=!0;else if(!V.isInstancedMesh&&ke.instancing===!0)ft=!0;else if(V.isSkinnedMesh&&ke.skinning===!1)ft=!0;else if(!V.isSkinnedMesh&&ke.skinning===!0)ft=!0;else if(V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null)ft=!0;else if(V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null)ft=!0;else if(V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null)ft=!0;else if(V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null)ft=!0;else if(ke.envMap!==Xe)ft=!0;else if(G.fog===!0&&ke.fog!==ve)ft=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Z.numPlanes||ke.numIntersection!==Z.numIntersection))ft=!0;else if(ke.vertexAlphas!==je)ft=!0;else if(ke.vertexTangents!==ct)ft=!0;else if(ke.morphTargets!==Be)ft=!0;else if(ke.morphNormals!==at)ft=!0;else if(ke.morphColors!==Et)ft=!0;else if(ke.morphTargetsCount!==Gt)ft=!0;else if(ke.numLightProbeGrids!==Zc(S.state.lightProbeGridArray))ft=!0;else if(ke.outputColorSpace!==Me||ke.toneMapping!==yt)gi=!0}else ft=!0,ke.__version=G.version;let Wt=ke.currentProgram;if(ft===!0||gi===!0){if(Wt=gi===!0?yf(G,k,V,Me,yt):Ms(G,k,V),R&&G.isNodeMaterial)R.onUpdateProgram(G,Wt,ke)}let gr=!1,ei=!1,xi=!1,ut=Wt.getUniforms(),Ot=ke.uniforms;if(de.useProgram(Wt.program))gr=!0,ei=!0,xi=!0;if(G.id!==Q)Q=G.id,ei=!0;if(gr||X!==A){if(de.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();ut.setValue(F,"projectionMatrix",A.projectionMatrix),ut.setValue(F,"viewMatrix",A.matrixWorldInverse);let Dt=ut.map.cameraPosition;if(Dt!==void 0)Dt.setValue(F,j.setFromMatrixPosition(A.matrixWorld));if(qe.logarithmicDepthBuffer)ut.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ut.setValue(F,"isOrthographic",A.isOrthographicCamera===!0);if(X!==A)X=A,ei=!0,xi=!0}if(ke.needsLights){if(Yt.state.sunShadowMap.length>0)ut.setValue(F,"sunShadowMap",Yt.state.sunShadowMap,We);if(Yt.state.directionalShadowMap.length>0)ut.setValue(F,"directionalShadowMap",Yt.state.directionalShadowMap,We);if(Yt.state.spotShadowMap.length>0)ut.setValue(F,"spotShadowMap",Yt.state.spotShadowMap,We);if(Yt.state.pointShadowMap.length>0)ut.setValue(F,"pointShadowMap",Yt.state.pointShadowMap,We)}if(V.isSkinnedMesh){ut.setOptional(F,V,"bindMatrix"),ut.setOptional(F,V,"bindMatrixInverse");let Mt=V.skeleton;if(Mt){if(Mt.boneTexture===null)Mt.computeBoneTexture();ut.setValue(F,"boneTexture",Mt.boneTexture,We)}}if(V.isBatchedMesh){if(ut.setOptional(F,V,"batchingTexture"),ut.setValue(F,"batchingTexture",V._matricesTexture,We),ut.setOptional(F,V,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",V._indirectTexture,We),ut.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null)ut.setValue(F,"batchingColorTexture",V._colorsTexture,We)}let pn=Y.morphAttributes;if(pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)Ve.update(V,Y,Wt);if(ei||ke.receiveShadow!==V.receiveShadow)ke.receiveShadow=V.receiveShadow,ut.setValue(F,"receiveShadow",V.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null)Ot.envMapIntensity.value=k.environmentIntensity;if(Ot.dfgLUT!==void 0)Ot.dfgLUT.value=wb();if(ei){if(ut.setValue(F,"toneMappingExposure",T.toneMappingExposure),ke.needsLights)Mf(Ot,xi);if(ve&&G.fog===!0)ie.refreshFogUniforms(Ot,ve);if(ie.refreshMaterialUniforms(Ot,G,Fe,Te,S.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Mt=b,Dt=0;for(let Tn of S.state.lightProbeGridArray){if(Tn.texture===null)continue;Mt.textures[Dt]=Tn.texture,Mt.min[Dt]=Tn.boundingBox.min,Mt.max[Dt]=Tn.boundingBox.max,Mt.resolution[Dt]=Tn.resolution,Mt.intensity[Dt]=Tn.intensity,Dt++}for(let Tn in Mt)Mt[Tn].length=Dt;Ot.probesSH.value=Mt.textures,Ot.probesMin.value=Mt.min,Ot.probesMax.value=Mt.max,Ot.probesResolution.value=Mt.resolution,Ot.probesIntensity.value=Mt.intensity}ar.upload(F,Jc(ke),Ot,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)ar.upload(F,Jc(ke),Ot,We),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ut.setValue(F,"center",V.center);if(ut.setValue(F,"modelViewMatrix",V.modelViewMatrix),ut.setValue(F,"normalMatrix",V.normalMatrix),ut.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Mt=G.uniformsGroups;for(let Dt=0,Tn=Mt.length;Dt<Tn;Dt++){let Qc=Mt[Dt];Ae.update(Qc,Wt),Ae.bind(Qc,Wt)}}return Wt}function Mf(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Sf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,k,Y){let G=Ge.get(A);if(G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Ge.get(A.texture).__webglTexture=k,Ge.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let Y=Ge.get(A);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Y=0){z=A,B=k,W=Y;let G=null,V=!1,ve=!1;if(A){let Me=Ge.get(A);if(Me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),J.copy(A.viewport),be.copy(A.scissor),ce=A.scissorTest,de.viewport(J),de.scissor(be),de.setScissorTest(ce),Q=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(Me.__hasExternalTextures)We.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(Me.__boundDepthTexture!==je){if(je!==null&&Ge.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Pe=A.texture;if(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)ve=!0;let Xe=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Xe[k]))G=Xe[k][Y];else G=Xe[k];V=!0}else if(A.samples>0&&We.useMultisampledRTT(A)===!1)G=Ge.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Xe))G=Xe[Y];else G=Xe;J.copy(A.viewport),be.copy(A.scissor),ce=A.scissorTest}else J.copy($e).multiplyScalar(Fe).round(),be.copy(Ne).multiplyScalar(Fe).round(),ce=Ke;if(Y!==0)G=P;if(de.bindFramebuffer(F.FRAMEBUFFER,G))de.drawBuffers(A,G);if(de.viewport(J),de.scissor(be),de.setScissorTest(ce),V){let Me=Ge.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,Y)}else if(ve){let Me=k;for(let Pe=0;Pe<A.textures.length;Pe++){let Xe=Ge.get(A.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Xe.__webglTexture,Y,Me)}}else if(A!==null&&Y!==0){let Me=Ge.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,Y)}Q=-1};function jc(A){let k=Ge.get(A);if(k.__readFormat!==A.format||k.__readType!==A.type)k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=qe.textureFormatReadable(A.format),k.__typeReadable=qe.textureTypeReadable(A.type);return k}if(this.readRenderTargetPixels=function(A,k,Y,G,V,ve,Oe,Me=0){if(!(A&&A.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0)Pe=Pe[Oe];if(Array.isArray(Pe))Pe=Pe[0];if(Pe){let Xe=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);try{let je=A.textures[Me],{format:ct,type:Be}=je;if(A.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Me);let at=jc(je);if(at.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=A.width-G&&(Y>=0&&Y<=A.height-V))F.readPixels(k,Y,G,V,se.convert(ct),se.convert(Be),ve)}finally{de.bindFramebuffer(F.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,k,Y,G,V,ve,Oe,Me=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0)Pe=Pe[Oe];if(Array.isArray(Pe))Pe=Pe[0];if(Pe)if(k>=0&&k<=A.width-G&&(Y>=0&&Y<=A.height-V)){let Xe=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);let je=A.textures[Me],{format:ct,type:Be}=je;if(A.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Me);let at=jc(je);if(at.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(k,Y,G,V,se.convert(ct),se.convert(Be),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(F.READ_FRAMEBUFFER,Xe);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Fu(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(yt),ve}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Y=0){let G=Math.pow(2,-Y),V=Math.floor(A.image.width*G),ve=Math.floor(A.image.height*G),Oe=k!==null?k.x:0,Me=k!==null?k.y:0;We.setTexture2D(A,0),de.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Oe,Me,V,ve),de.unbindTexture()},this.copyTextureToTexture=function(A,k,Y=null,G=null,V=0,ve=0){let Oe,Me,Pe,Xe,je,ct,Be,at,Et,yt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Y!==null)Oe=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,je=Y.min.y,ct=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-V);if(Oe=Math.floor(A.width*ut),Me=Math.floor(A.height*ut),A.isDataArrayTexture)Pe=yt.depth;else if(A.isData3DTexture)Pe=Math.floor(yt.depth*ut);else Pe=1;Xe=0,je=0,ct=0}if(G!==null)Be=G.x,at=G.y,Et=G.z;else Be=0,at=0,Et=0;let xt=se.convert(k.format),Gt=se.convert(k.type),ke;if(k.isData3DTexture)We.setTexture3D(k,0),ke=F.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)We.setTexture2DArray(k,0),ke=F.TEXTURE_2D_ARRAY;else We.setTexture2D(k,0),ke=F.TEXTURE_2D;de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Yt=de.getParameter(F.UNPACK_ROW_LENGTH),ft=de.getParameter(F.UNPACK_IMAGE_HEIGHT),gi=de.getParameter(F.UNPACK_SKIP_PIXELS),Wt=de.getParameter(F.UNPACK_SKIP_ROWS),gr=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),de.pixelStorei(F.UNPACK_SKIP_ROWS,je),de.pixelStorei(F.UNPACK_SKIP_IMAGES,ct);let ei=A.isDataArrayTexture||A.isData3DTexture,xi=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ut=Ge.get(A),Ot=Ge.get(k),pn=Ge.get(ut.__renderTarget),Mt=Ge.get(Ot.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,pn.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Dt=0;Dt<Pe;Dt++){if(ei)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,V,ct+Dt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,ve,Et+Dt);F.blitFramebuffer(Xe,je,Xe+Oe,je+Me,Be,at,Be+Oe,at+Me,F.DEPTH_BUFFER_BIT,F.NEAREST)}de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ge.has(A)){let ut=Ge.get(A),Ot=Ge.get(k);de.bindFramebuffer(F.READ_FRAMEBUFFER,U),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let pn=0;pn<Pe;pn++){if(ei)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.__webglTexture,V,ct+pn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,V);if(xi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.__webglTexture,ve,Et+pn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,ve);if(V!==0)F.blitFramebuffer(Xe,je,Xe+Oe,je+Me,Be,at,Be+Oe,at+Me,F.COLOR_BUFFER_BIT,F.NEAREST);else if(xi)F.copyTexSubImage3D(ke,ve,Be,at,Et+pn,Xe,je,Oe,Me);else F.copyTexSubImage2D(ke,ve,Be,at,Xe,je,Oe,Me)}de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(xi)if(A.isDataTexture||A.isData3DTexture)F.texSubImage3D(ke,ve,Be,at,Et,Oe,Me,Pe,xt,Gt,yt.data);else if(k.isCompressedArrayTexture)F.compressedTexSubImage3D(ke,ve,Be,at,Et,yt.width,yt.height,Pe,xt,yt.data);else F.texSubImage3D(ke,ve,Be,at,Et,Oe,Me,Pe,xt,Gt,yt);else if(A.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,ve,Be,at,Oe,Me,xt,Gt,yt.data);else if(A.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,ve,Be,at,yt.width,yt.height,xt,yt.data);else F.texSubImage2D(F.TEXTURE_2D,ve,Be,at,Oe,Me,xt,Gt,yt);if(de.pixelStorei(F.UNPACK_ROW_LENGTH,Yt),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(F.UNPACK_SKIP_PIXELS,gi),de.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),de.pixelStorei(F.UNPACK_SKIP_IMAGES,gr),ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)F.generateMipmap(ke);de.unbindTexture()},this.initRenderTarget=function(A){if(Ge.get(A).__webglFramebuffer===void 0)We.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)We.setTextureCube(A,0);else if(A.isData3DTexture)We.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)We.setTexture2DArray(A,0);else We.setTexture2D(A,0);de.unbindTexture()},this.resetState=function(){B=0,W=0,z=null,de.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var Qn=new Ue,or=new Ue,xc=new dt,Eb=new qt,Tb=new sn;class ze{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(e,t,n=0,i=0,s=0,r={}){let a={...this.base,...r},o=e.index?e.toNonIndexed():e,l=o.getAttribute("position"),c=o.getAttribute("normal"),h=new et;if(xc.compose(new O(n,i,s),Eb.setFromEuler(Tb.set(...a.rot??[0,0,0])),new O(...a.s??[1,1,1])),h.getNormalMatrix(xc),Qn.set(t),a.top)or.set(a.top);let u=new O,d=this.pos.length/3,m=a.pivot??[0,0,0],g=0,_=1,x=1;if(a.top){g=1/0,_=-1/0;for(let f=0;f<l.count;f++){let v=l.getY(f);g=Math.min(g,v),_=Math.max(_,v)}}for(let f=0;f<l.count;f++){let v=a.top?(l.getY(f)-g)/(_-g||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(xc),a.jitter&&f%3===0)x=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*a.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Qn.r+(or.r-Qn.r)*v)*x,(Qn.g+(or.g-Qn.g)*v)*x,(Qn.b+(or.b-Qn.b)*v)*x),this.mat.push(a.team??0,a.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(m[0],m[1],m[2],a.part?a.part+.98:0)}return this}skin(e){let t=this.pos.length/3,n=e.pos.length/3;for(let i of e.idx)this.idx.push(t+i);for(let[i,s]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(e,t,n,i,s,r,a,o){return this.add(new ui(e,t,n),i,s,r,a,o)}brick(e,t,n,i,s,r,a,o,l=.05){let c=Math.min(l,e/3,t/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let m of[-1,1])for(let g=0;g<3;g++)h.push(new O(u*e/2-(g===0?0:u*c),d*t/2-(g===1?0:d*c),m*n/2-(g===2?0:m*c)));return this.add(Ab(h),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Kn(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Js(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new tr(e,e<.09?7:11,e<.09?5:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Ks(e,0),t,n,i,s,r)}rod(e,t,n,i,s,r={},a=6){let o=new O(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=o.length(),c=new sn().setFromQuaternion(new qt().setFromUnitVectors(new O(0,1,0),o.divideScalar(l)));return this.add(new Kn(i,n,l,a),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(e,t,n,i,s,r,a,o={}){let c=[...e],h=[...t];for(let u=0;u<5;u++){let d=Math.hypot(...h),m=c.map((_,x)=>_+h[x]/d*(i/5)),g=u/4;Qn.set(r).lerp(or.set(a),g),this.rod(c,m,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Qn.getHexString(),o,7),c=m,h=h.map((_,x)=>_/d+n[x]/5)}return this}roof(e,t,n,i,s,r,a,o={},l=!1){let c=new er(new Qs([new me(-t/2,0),new me(t/2,0),new me(0,n)]),{depth:e,bevelEnabled:!1});if(c.translate(0,0,-e/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,a,{...o});let h=4,u=Math.atan2(n,t/2),d=Math.hypot(n,t/2),m=new Ue;for(let g of[-1,1])for(let _=0;_<h;_++){let x=(_+.5)/h,f=g*(t/2)*(1-x),v=n*x+.03,b="#"+m.set(i).multiplyScalar(_%2?.8:.64).getHexString();this.box(l?d/h+.03:e+.06,.05,l?e+.06:d/h+.03,b,s+(l?f:0),r+v,a+(l?0:f),{...o,jitter:0,rot:l?[0,0,-g*(u-.07)]:[g*(u-.07),0,0]})}return this.box(l?.1:e+.1,.08,l?e+.1:.1,"#"+m.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,a,{...o,jitter:0})}flag(e,t,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",e,t+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",e+.21*s,t+i-.14*s,n,{team:1})}build(){let e=new Tt,t=(n,i,s)=>e.setAttribute(n,new bt(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return t("position",this.pos,3),t("color",this.col,3),t("aMat",this.mat,2),t("aPart",this.part,4),t("normal",this.nrm,3),e.setIndex(this.idx),e.computeBoundingSphere(),e}}function Ab(e){let t=[],n=e.length,i=e.reduce((c,h)=>c.add(h),new O).divideScalar(n),s=new Set,r=new O,a=new O,o=new O;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(o.crossVectors(r.subVectors(e[h],e[c]),a.subVectors(e[u],e[c])),o.lengthSq()<1e-12)continue;o.normalize();let d=o.dot(e[c]);if(o.dot(i)>d)o.negate();let m=o.dot(e[c]);if(e.some((b)=>o.dot(b)>m+1e-6))continue;let g=[o.x,o.y,o.z,m].map((b)=>Math.round(b*1e3)).join();if(s.has(g))continue;s.add(g);let _=e.filter((b)=>Math.abs(o.dot(b)-m)<1e-6),x=_.reduce((b,y)=>b.add(y),new O).divideScalar(_.length),f=_[0].clone().sub(x).normalize(),v=new O().crossVectors(o,f);_.sort((b,y)=>Math.atan2(b.clone().sub(x).dot(v),b.clone().sub(x).dot(f))-Math.atan2(y.clone().sub(x).dot(v),y.clone().sub(x).dot(f)));for(let b=1;b<_.length-1;b++)for(let y of[_[0],_[b],_[b+1]])t.push(y.x,y.y,y.z)}let l=new Tt;return l.setAttribute("position",new bt(t,3)),l.computeVertexNormals(),l}var Fd=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function Od(e,t,n,i){let s=[e,t,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(e&&n)return[2,0];if(t&&i)return[2,1];return[3,e&&t?0:t&&n?1:n&&i?2:3]}function fi(e,t,n,i,s,r,a,o,l,c={}){let h=new Kn(t,n,i,s).toNonIndexed();return h.computeVertexNormals(),e.add(h,r,a,o,l,c)}var Na=(e)=>{let t=Math.sin(e*127.1+3.7)*43758.5;return t-Math.floor(t)},Rb=(e,t)=>Math.PI/2-(e+.5)/t*Math.PI*2,Qt=(e,t,n,i,s,r,a,o,l={},c=.02)=>c>.02?e.brick(s,r,a,o,Math.cos(t)*n,i,Math.sin(t)*n,{...l,rot:[0,-t,0]},c):e.box(s,r,a,o,Math.cos(t)*n,i,Math.sin(t)*n,{...l,rot:[0,-t,0]}),Cb=.76,Ib=(e)=>.8+e*.1;function kd(e,t){let n=new ze,i=Fd[t],s=(r,a,o,l,c)=>{let h=Na(c)>.5?e.wood:e.woodDark;fi(n,o,o*1.05,l,7,h,r,l/2,a,{rot:[0,c,0]}),n.cone(o,o*1.5,7,e.woodLight,r,l+o*.75,a,{rot:[0,c,0]})};if(i.forEach(([r,a],o)=>{for(let l of[.13,.38])s(r*l,a*l,.135,.86+Na(o*7+l*40)*.1,o*3+l*20);for(let l of[-1,1])for(let c of[.28,.66])n.box(r?.5:.06,.09,r?.06:.5,e.woodLight,r*.25+(r?0:l*.16),c,a*.25+(r?l*.16:0))}),t!==2&&t!==4)s(0,0,.2,1.02,2),n.cyl(.215,.215,.09,8,e.woodLight,0,.68,0);return n}function bc(e,t,n){let i=new ze,[s,r,a]=e.stone[t],o=Ib(t),l=Fd[n],c=Cb,h=n!==2&&n!==4,u=(d,m,g,_,x)=>{let f=_-g,v=(g+_)/2,b=d!==0,y=(S,w,p,M,T,I,R,P,U)=>{let L=b?d*T:R,B=b?R:m*T;return U?i.brick(b?S:p,w,b?p:S,M,L,I,B,P,U):i.box(b?S:p,w,b?p:S,M,L,I,B,P)};if(y(f,o,c-.1,s,v,o/2,0),y(f,.16,c,a,v,.08,0),y(f,.07,c,r,v,o+.005,0),y(f,.02,c-.36,t<2?e.woodLight:a,v,o+.05,0),t>3)y(f,.045,c-.07,e.gold,v,o-.07,0,{glow:.12});for(let S of[-1,1]){let w=Math.round(f/.5);for(let p=0;p<w;p++){let M=g+(p+.5)*(f/w);y(.27,.22,.17,r,M,o+.14,S*(c/2-.085),{},.03);let T=Na(x+p*5+S);y(.17,.11,.03,T>.5?r:a,M-.1+T*.2,.26+T*(o-.5),S*(c/2-.045),{},.012)}if(t>2)y(.18,o*.86,.08,a,v,o*.43,S*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([g,_],x)=>u(g,_,.3,.5,20+x));let d=.5,m=o+.14;if(fi(i,d*.94,d,m,8,s,0,m/2,0,{rot:[0,.3927,0]}),fi(i,d+.02,d+.05,.16,8,a,0,.08,0,{rot:[0,.3927,0]}),fi(i,d+.03,d*.96,.1,8,r,0,m+.02,0,{rot:[0,.3927,0]}),fi(i,d*.72,d*.72,.03,8,t<2?e.woodLight:a,0,m+.075,0,{rot:[0,.3927,0]}),t>1)fi(i,.16,.16,.03,8,"#ffffff",0,m+.095,0,{team:1,rot:[0,.3927,0]});for(let g=0;g<8;g++)Qt(i,g/8*6.283,d-.06,m+.17,.15,.22,.2,r,{},.03);if(t>3)fi(i,d*.97,d*.97,.045,8,e.gold,0,m-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function vn(e,t,n,i,s=.37){let[r,a,o]=t.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(f,v,b,y,S,w={})=>fi(e,f,v,b,8,y,0,S,0,{...h,...w}),d=(f)=>Rb(f,8)-Math.PI/8,m=n>=2,g=m?l:n===1?l*.52:0;if(g){let f=m?s*.9:s*.97;u(f,s,g,r,g/2),u(s+.05,s+.09,.13,o,.065);let v=m?9:4;for(let S=0;S<v;S++){let w=Na(S*3+n+i*7),p=(S*3+1)%8,M=.24+(S+.5)/v*(g-.4),T=(s+(f-s)*(M/g))*Math.cos(Math.PI/8);Qt(e,d(p)+(w-.5)*.2,T,M,.05,.1,.17,S%2?a:o,{},.015)}let b=s*Math.cos(Math.PI/8),y=d(7);if(Qt(e,y,b+.01,.2,.05,.32,.2,t.woodDark,{},.012),Qt(e,y,b+.015,.385,.08,.06,.28,a,{},.015),Qt(e,y,b+.09,.03,.14,.06,.26,a,{},.015),m)for(let S of l>.95?[0,2,4,6,7]:[0,2,4,6]){let w=l*(S===7?.64:S%4?.58:.46),p=(s+(f-s)*(w/l))*Math.cos(Math.PI/8);Qt(e,d(S),p,w,.03,.2,.08,"#25222a",{},.01),Qt(e,d(S),p+.012,w-.125,.05,.035,.15,a,{},.01),Qt(e,d(S),p+.012,w+.12,.045,.035,.13,a,{},.01)}if(m&&n>2)for(let S of[1,3,5,7]){let w=d(S)+Math.PI/8;e.rod([Math.cos(w)*(s+.13),0,Math.sin(w)*(s+.13)],[Math.cos(w)*s*.9,l*.7,Math.sin(w)*s*.9],.085,.055,o,{},4)}if(m&&n>1)u(f+.035,f+.035,.05,n>3?t.gold:a,l*.76,{glow:n>3?.12:0})}if(!m){let f=g;if(g)u(s+.02,s+.02,.05,a,g);for(let S of[-1,1])for(let w of[-1,1])e.rod([S*(g?.27:.36),f,w*(g?.27:.36)],[S*.27,l,w*.27],.06,.055,t.woodDark,{},6);if(!g)for(let S of[-1,1]){e.rod([-.32,.1,S*.33],[.27,l*.58,S*.29000000000000004],.032,.032,t.woodLight,{},5).rod([S*.33,.1,.32],[S*.29000000000000004,l*.58,-.27],.032,.032,t.woodLight,{},5);for(let w=0;w<4;w++)e.box(.2,.03,.04,t.woodLight,0,.14+w*(l/5),.33-w*.012)}let b=g||l*.55,y=l-b;for(let S=0;S<3;S++)e.box(.5,y/3-.012,.5,S%2?t.wood:t.woodLight,0,b+(S+.5)*(y/3),0);e.box(.14,.13,.52,"#2b2018",0,b+y*.55,0).box(.52,.13,.14,"#2b2018",0,b+y*.55,0)}let _=Math.max(.45,s+.08),x=l+.1;for(let f=0;f<8;f++)Qt(e,d(f),_-.1,l-.02,.16,.11,.1,m?o:t.woodDark,{},.025);if(u(_+.03,_-.02,.1,m?a:t.wood,l+.07),u(_-.02,_-.02,.02,"#ffffff",l+.125,{team:1}),u(_-.1,_-.1,.02,m&&n>2?o:t.woodLight,l+.14),m)for(let f=0;f<8;f++)Qt(e,d(f),_-.045,x+.13,.12,.21,.21,a,{},.03);if(n>3)for(let f=0;f<8;f++)Qt(e,d(f),_-.045,x+.255,.14,.045,.23,t.gold,{glow:.12},.012);if(!m)for(let f=0;f<8;f++)Qt(e,d(f),_-.02,x+.11,.05,.17,.33,f%2?t.woodLight:t.wood,{},.012);for(let f of[1,3,5,7]){let v=d(f),b=_+.035;if(f===7&&m&&l>.95)continue;Qt(e,v,b,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),Qt(e,v,b,l+.07,.04,.035,.25,n>2?t.gold:t.woodDark,{},.008)}return l+.15}var zd=(e)=>e>=4;function lr(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function kt(e,t,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=(c)=>c*c*(3-2*c),o=a(e-s),l=a(t-r);return(i(s,r)*(1-o)+i(s+1,r)*o)*(1-l)+(i(s,r+1)*(1-o)+i(s+1,r+1)*o)*l}var Bd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var Ua=(e)=>Uint8Array.from(e,(t)=>t.charCodeAt(0)-48);var Pb=2048,O1=Array.from({length:Pb},()=>[]);function Hd(e,t,n,i,s=!1){for(let r of i){let a=new Float64Array(t*t).fill(1/0),o=new Int32Array(t*t).fill(-1),l=[n];a[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%t,m=Math.floor(u/t);for(let g=0;g<4;g++){let _=d+Bd[g][0],x=m+Bd[g][1];if(_<2||x<2||_>=t-2||x>=t-2)continue;let f=x*t+_,v=e[f];if(v===7||v===8||v===10)continue;let b=a[u]+(v===3?.5:v<4?1:9);if(b<a[f]-1e-9)a[f]=b,o[f]=u,l.push(f)}}let c=(h)=>h%t>1&&h%t<t-2&&h>t*2&&h<t*(t-2)&&(e[h]===4||e[h]===5||e[h]===6);for(let h=o[r];h>=0&&h!==n;h=o[h]){let u=e[h];if(u>=4){for(let d of[h+1,h+t])if(c(d))e[d]=0}if(u>=4||s&&u!==2)e[h]=s?3:0}}}function Gd(e,t,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((o)=>e[o]<4)),a=()=>{let o=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=o.get(u))h.push(u);return h}for(let h of[1,t,-1,-t]){let u=c+h;if(!o.has(u)&&e[u]<4&&!r.has(u))o.set(u,c),l.push(u)}}return null};for(let o=a(),l=0;o&&l<40;o=a(),l++)r.add(o.find((c)=>!s.has(c))??o[0]);for(let o of[...r])if(r.delete(o),a())r.add(o);i.gates=[...r]}var cr=3;var Oa=[60,40],_c=50;function Wd(e,t,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=e.w||s+n.size>=e.h)return!1;if(n.vein&&!e.veins.some(([a,o])=>a===i&&o===s))return!1;let r=e.sockets.some(([a,o])=>i<a+2&&i+n.size>a&&s<o+2&&s+n.size>o);if(n.socket?!e.sockets.some(([a,o])=>a===i&&o===s):r)return!1;for(let a=0;a<n.size*n.size;a++){let o=(s+Math.floor(a/n.size))*e.w+i+a%n.size,l=e.tiles[o];if(t(o)||(n.vein?l!==7:zd(l)||l===1))return!1}return!0}function Vd(e,t,n,i){if(t.vein||t.socket){let s=(t.vein?e.veins:e.sockets).find(([r,a])=>n>=r-1&&n<=r+2&&i>=a-1&&i<=a+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(t.size-1)/2),Math.floor(i-(t.size-1)/2)]}var ms=(e,t,n=1)=>e.cost[t]?.map((i)=>Math.round(i*n))??null,kn=(e,t)=>t.every((n,i)=>(e[i]??0)>=n);var Xd=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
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
`;var yc="#e8b48a",Db="#8a5a33",Nb="#4b3020",Ub="#8d99a6";function $d(e){let t=new ze,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])t.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),t.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,yc,.07,.41,s*.29,i(s));t.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,Nb,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),t.ball(.165,yc,.015,.87,0,{s:[1,1.05,1]}).ball(.035,yc,.18,.86,0);for(let s of[-1,1])t.ball(.024,"#1c1512",.155,.905,s*.062);if(e==="stroh")t.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else t.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return t.rod([.05,.4,.29],[.3,.56,.3],.018,.018,Db,i(1)).brick(.1,.18,.1,Ub,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function Yd(){return{chip:()=>new ze().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new ze().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new ze().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new ze().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new ze().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new ze().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new ze().add(new ze().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new ze().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function ka(e){let t=new ze;t.rock(.55,e,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,e,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,e,.35,.1,-.5,{jitter:.25}).rock(.3,e,-.45,.08,.5,{jitter:.25});for(let[i,s,r,a]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])t.add(new ze().rock(a,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return t}var Fb="#6b4c33";function vc(e,t,n,i,s=Fb,r=.78){let a=new ze().rod([0,0,0],[.04,e*.65,.02],.1,.06,s);for(let[o,l,c,h]of t){if(Math.hypot(o,c)>.2)a.rod([.03,e*.45,0],[o*.8,l*e-h*.3,c*.8],.045,.025,s);a.add(new ze().rock(h,n,0,0,0).build(),n,o,l*e,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,o*9,0]}).ball(h*.82,n,o,l*e+h*.16,c,{top:i,s:[1,r,1]})}return a}function en(e,t,n=5,i=.22){let s=new ze;for(let r=0;r<n;r++){let a=r/n*6.3,o=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,e,Math.cos(a)*o,i*.4,Math.sin(a)*o,{top:t,rot:[Math.sin(a)*.35,0,-Math.cos(a)*.35]})}return s}function hr(e,t,n){let i=new ze,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,a,o,l,c]of s)i.add(new ze().rock(l,e,0,0,0).build(),e,r,a,o,{top:t,s:c,jitter:.2,rot:[r*3,n+o*4,0]});return i}var Bi={uTime:{value:0}},Ob=`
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
}`;function zi(e){let t=e.depth?new nr({depthPacking:wl}):new di({vertexColors:!0,transparent:!!e.clear,opacity:e.clear??1,depthWrite:!e.clear});return t.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Bi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Ob).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${e.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${e.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!e.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"burg"+JSON.stringify(e),t}var kb=new Ue("#ffffff");class Mc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(e,t,n,i){this.geo=e;this.scene=t;if(this.mesh=new Ys(e,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),t.add(this.mesh)}grow(e){let t=(i,s)=>{let r=new Float32Array(e*s);if(i)r.set(i.array);let a=new ai(r,s);return a.setUsage(Pl),a};this.cap=e,this.mats=t(this.mats,16),this.team=t(this.team,3),this.anim=t(this.anim,4);let n=new Tt;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(e,t,n,i,s,r=kb,a=0,o=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,m=this.n*16,g=Math.cos(i),_=Math.sin(i),x=Math.cos(u),f=Math.sin(u);d[m]=g*x*s,d[m+1]=f*s,d[m+2]=-_*x*s,d[m+3]=0,d[m+4]=-g*f*h,d[m+5]=x*h,d[m+6]=_*f*h,d[m+7]=0,d[m+8]=_*s,d[m+9]=0,d[m+10]=g*s,d[m+11]=0,d[m+12]=e,d[m+13]=t,d[m+14]=n,d[m+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let e of[this.mats,this.team,this.anim])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}class gs{size;list=[];where=new Map;falling=[];group=new Pn;constructor(e=12){this.size=e}kind(e,t,n){return this.list.push({geo:e,mat:t,depth:n,chunks:new Map})-1}put(e,t,n,i,s,r,a,o=a){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[e].chunks,h=new dt().compose(new O(n,i,s),new qt().setFromAxisAngle(new O(0,1,0),r),new O(a,o,a)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:t,m:h})}finish(){for(let e of this.list)for(let t of e.chunks.values()){let n=new Tt;for(let s in e.geo.attributes)n.setAttribute(s,e.geo.attributes[s]);n.setIndex(e.geo.index),n.setAttribute("iTeam",new ai(new Float32Array(t.length*3).fill(1),3)),n.setAttribute("iAnim",new ai(new Float32Array(t.length*4),4));let i=new Ys(n,e.mat,t.length);if(t.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,e.depth)i.castShadow=!0,i.customDepthMaterial=e.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(e,t=!1){let n=this.where.get(e);if(!n)return;this.where.delete(e),this.falling.push({...n,t:t?1:0,dir:e*2.4})}tick(e){for(let t of this.falling){t.t+=e*1.1;let n=new O,i=new qt,s=new O;if(t.m.decompose(n,i,s),t.t>=1)s.setScalar(0);else{let r=t.t*t.t*1.5;if(i.premultiply(new qt().setFromAxisAngle(new O(Math.cos(t.dir),0,Math.sin(t.dir)),r)),t.t>.8)s.multiplyScalar((1-t.t)*5)}t.mesh.setMatrixAt(t.i,new dt().compose(n,i,s)),t.mesh.instanceMatrix.needsUpdate=!0}for(let t=this.falling.length-1;t>=0;t--)if(this.falling[t].t>=1)this.falling.splice(t,1)}}var Bb=.42;class Sc{theme;big;canvas=document.createElement("canvas");gl;scene=new oa;cam=new Jt(36,1,1,260);sun=new Ta;air=new Sa;batches=new Map;world=new Pn;scenery=new gs;blocks=new gs;ground;chips=[];flights=[];mats={solid:zi({}),rise:zi({rise:!0}),sway:zi({sway:!0}),clear:zi({clear:.45}),depth:zi({depth:!0}),depthRise:zi({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(e,t){this.theme=e;this.big=t;this.gl=new gc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Bs,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Zr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Ue(e.sky),this.scene.fog=new $s(e.sky,...e.haze),this.sun.color.set(e.sun),this.sun.intensity=e.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(t?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(e.air),this.air.groundColor.set(e.earth),this.air.intensity=e.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(e,t,n="solid"){if(!this.batches.has(e))this.batches.set(e,new Mc(t().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(e){return this.batches.has(e)}at(e){return this.batches.get(e)}begin(){for(let e of this.batches.values())e.begin()}tile(e,t){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(e),a=Math.floor(t);return r<0||a<0||r>=n||a>=i?5:s[a*n+r]}height(e,t){let n=e-.5,i=t-.5,s=Math.floor(n),r=Math.floor(i),a=(h)=>h*h*(3-2*h),o=a(n-s),l=a(i-r),c=(h,u)=>this.tile(h,u)===2?Bb:0;return(c(s,r)*(1-o)+c(s+1,r)*o)*(1-l)+(c(s,r+1)*(1-o)+c(s+1,r+1)*o)*l}build(e){this.ground=e,this.world.traverse((P)=>{if(P instanceof Ht)P.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:t,h:n,tiles:i,zone:s}=e,r=this.theme,a=11,o=2,l=t*o+1,c=n*o+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),m=[],g=(P)=>new Ue(P),_=r.soil.map((P)=>P.map(g)),x=r.hill.map((P)=>P.map(g)),f=r.rock.map(g),v=g(r.mud),b=g(r.road),y=g(r.bed),S=new Ue,w=new Ue;for(let P=0;P<c;P++)for(let U=0;U<l;U++){let L=U/o,B=P/o,W=P*l+U,z=kt(L/2.2,B/2.2,a),Q=kt(L/6,B/6,a+1),X=kt(L*1.7,B*1.7,a+2),J=!0,be=!0,ce=0;S.setRGB(0,0,0);for(let[Fe,Se]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let tt=Math.max(0,Math.min(t-1,Math.floor(L+Fe))),$e=Math.max(0,Math.min(n-1,Math.floor(B+Se))),Ne=i[$e*t+tt],Ke=s[$e*t+tt]%_.length;if(Ne!==5)J=!1;if(Ne!==4)be=!1;if(w.copy(_[Ke][0]).lerp(_[Ke][1],Math.max(0,Math.min(1,z*.75+Q*.7-.25))),Ne===2)w.copy(x[Ke][0]).lerp(x[Ke][1],z);else if(Ne===3)w.lerp(b,.55+X*.45);else if(Ne===1)w.lerp(v,.8+X*.2);else if(Ne===4)w.copy(y);else if(Ne===5)w.lerp(f[Ke],.8);S.add(w),ce++}S.multiplyScalar(1/ce*(.9+X*.2));let ee=this.height(L,B)+(z-.5)*.07,re=!J&&!be&&this.touches(L,B,4),fe=re?(kt(L*1.1,B*1.1,a+3)-.5)*.8:0,Te=re?(kt(L*1.1+30,B*1.1,a+4)-.5)*.8:0;if(h[W*3]=L+fe,h[W*3+2]=B+Te,h[W*3+1]=J?ee+.45+Q*.5+X*.3:be?-.5:re?-.06:ee,u.set([S.r,S.g,S.b],W*3),d[W*2]=L/5,d[W*2+1]=B/5,U<l-1&&P<c-1)m.push(W,W+l,W+1,W+1,W+l,W+l+1)}let p=new Tt;p.setAttribute("position",new zt(h,3)),p.setAttribute("color",new zt(u,3)),p.setAttribute("uv",new zt(d,2)),p.setIndex(m),p.computeVertexNormals();let M=new Ht(p,new di({vertexColors:!0,map:zb(this.gl)}));if(M.receiveShadow=!0,this.world.add(M),r.paving&&e.deco)this.pave(h,m,l,o);let T=new Ht(new Ni(t*5,n*5).rotateX(-Math.PI/2),new di({color:f[0]}));T.position.set(t/2,-.3,n/2),this.world.add(T);let I=[],R=[];for(let P=0;P<n;P++)for(let U=0;U<t;U++){let L=!1;for(let W=-1;W<=1&&!L;W++)for(let z=-1;z<=1;z++)if(i[(P+W)*t+U+z]===4&&U+z>=0&&U+z<t)L=!0;if(!L)continue;let B=I.length/3;I.push(U,0,P,U,0,P+1,U+1,0,P,U+1,0,P+1),R.push(B,B+1,B+2,B+2,B+1,B+3)}if(R.length){let P=new Tt;P.setAttribute("position",new bt(I,3)),P.setIndex(R),P.computeVertexNormals();let U=new Ht(P,Hb(r.water));U.position.y=-.15,U.receiveShadow=!0,this.world.add(U)}this.dress()}pave(e,t,n,i){let{w:s,h:r,tiles:a,zone:o}=this.ground,l=this.ground.deco,c=this.theme.paving,h=c.worn.map(([,m])=>new Ue(m)),u=e.length/3,d=this.world.children[0].geometry.getAttribute("normal");for(let m of c.types){let g=new Float32Array(u*4),_=new Float32Array(u*2),x=(S,w)=>S>=0&&w>=0&&S<s&&w<r&&l[w*s+S]===m&&a[w*s+S]<8&&a[w*s+S]!==4,f=[];for(let S=0;S<u;S++){let w=S%n/i,p=Math.floor(S/n)/i,M=Math.min(s-1,Math.floor(w)),T=Math.min(r-1,Math.floor(p)),I=o[T*s+M]%c.worn.length,R=[[0,0],[-1,0],[0,-1],[-1,-1]].filter(([U,L])=>{let B=Math.floor(w+(U?-.01:.01)),W=Math.floor(p+(L?-.01:.01));return!x(B,W)&&a[W*s+B]!==8&&a[W*s+B]!==10}).length,P=kt(w/1.8,p/1.8,33)*.75+kt(w/.7,p/.7,34)*.25;_[S*2]=w/4,_[S*2+1]=-p/4,g.set([h[I].r,h[I].g,h[I].b,Math.max(0,Math.min(1,(c.worn[I][0]-P)*5+.5))*(R?.45:1)],S*4)}for(let S=0;S<t.length;S+=6){let w=t[S];if(x(Math.floor(w%n/i+.01),Math.floor(Math.floor(w/n)/i+.01)))for(let p=0;p<6;p++)f.push(t[S+p])}if(!f.length)continue;let v=new Tt;v.setAttribute("position",new zt(e,3)),v.setAttribute("normal",d),v.setAttribute("color",new zt(g,4)),v.setAttribute("uv",new zt(_,2)),v.setIndex(f);let b=this.floors.get(m);if(!b)b=new Zs(c.draw(m)),b.wrapS=b.wrapT=Gs,b.colorSpace=Vs,b.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.floors.set(m,b);let y=new Ht(v,new di({vertexColors:!0,map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));y.receiveShadow=!0,y.renderOrder=-1,this.world.add(y)}}floors=new Map;touches(e,t,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(e+i,t+s)===n)}dress(){let{w:e,h:t,tiles:n,zone:i}=this.ground,s=this.theme,r=lr(77),a=this.scenery=new gs,{solid:o,sway:l,depth:c}=this.mats,h=(b,y=o,S=c)=>b.map((w)=>a.kind(w().build(),y,S)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),m=h(s.wall),[g,_,x]=h([s.prop,s.rubble,s.vein]),f=s.decor.map((b)=>h(b,l,null));for(let b=0;b<t;b++)for(let y=0;y<e;y++){let S=b*e+y,w=n[S],p=i[S],M=y+.5,T=b+.5,I=()=>(r()-.5)*.35,R=this.height(M,T);if(w===6){let P=u[p%u.length];a.put(P[Math.floor(r()*P.length)],S,M+I(),R,T+I(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(w===5){let P=3;for(let L=1;L<3&&P===3;L++)for(let[B,W]of[[L,0],[-L,0],[0,L],[0,-L]])if(this.tile(M+B,T+W)!==5){P=L;break}if(P>2&&r()<.45)continue;let U=.85+r()*.3+P*.1;a.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,M+I()*.5,P>1?.3:-.05,T+I()*.5,r()*6.3,U,U*(.8+P*.28+kt(y/3,b/3,5)*.7))}else if(s.dress&&(w===8||w===10))continue;else if(w===8){let P=kt(y/2.3,b/2.3,9);a.put(m[Math.min(m.length-1,Math.floor(P*1.15*m.length))],-1,M,R,T,Math.floor(r()*4)*Math.PI/2,1,.8+kt(y/1.7,b/1.7,4)*.65)}else if(w===10)a.put(g,-1,M,R,T,r()*6.3,1,.6+r()*.7);else if(w===9)a.put(_,S,M,R,T,r()*6.3,.9+r()*.25);else if(w<4&&w!==3&&w!==1&&r()<s.decorChance[p%s.decorChance.length]*(this.ground.deco?.[S]?.3:1)){let P=f[p%f.length];if(P.length)a.put(P[Math.floor(r()*P.length)],-1,M+I()*2,R,T+I()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<t+7;b+=2)for(let y=-7;y<e+7;y+=2){if(y>-1&&b>-1&&y<e&&b<t)continue;let S=1.5+r()*.9;a.put(d[Math.floor(r()*d.length)],-1,y+r(),.1,b+r(),r()*6.3,S,S*(.9+r()*.7))}for(let[b,y]of this.ground.veins)a.put(x,y*e+b+1e6,b+1,this.height(b+1,y+1),y+1,r()*6.3,1);let v=this.blocks=new gs(18);s.dress?.({ground:this.ground,kind:(b,y)=>v.kind(b().build(),o,y?null:c),put:(b,y,S,w,p)=>v.put(b,-1,y,S,w,p,1),find:(b,y,S,w,p,M)=>v.put(b,y,S,w,p,M,1),height:(b,y)=>this.height(b,y)}),this.world.add(a.finish(),v.finish())}cover(e){this.blocks.drop(e,!0)}clear(e,t=!1){this.ground.tiles[e]=0,this.scenery.drop(e,t)}burst(e,t,n,i,s,r,a=.12,o=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=o*(.6+Math.random()*.6);this.chips.push({x:e,y:t,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:a*(.6+Math.random()*.7),color:new Ue(r[c%r.length]),g:l})}}effects(e){let t=this.at("chip");for(let n of this.chips){if(n.left-=e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vy-=n.g*e,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)t.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=e*1e3;let s=Math.min(1,i.t/i.time),[r,a,o]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(a-i.y0)*s+l,u=i.z0+(o-i.z0)*s;if(s>=1){i.end?.(r,a,o),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,o-i.z0)||1,m=(a-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(o-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(m))}}render(e,t,n,i=0){if(Bi.uTime.value=(Bi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(e*this.ratio)||this.canvas.height!==Math.round(t*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1);let s=this.eye,r=t-i,a=Math.tan(this.cam.fov*Math.PI/360),o=e/r,l=(o<1?s.span/o:s.span)/(2*a)*(t/r)*(o<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Bi.uTime.value*61)*c,u=Math.cos(Bi.uTime.value*53)*c;this.cam.aspect=e/t,this.cam.setViewOffset(e,t,0,i/2,e,t),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let m=Math.min(60,s.span*(o<1?.75/o:.75*o)+5),g=m*2/this.sun.shadow.mapSize.x,_=Math.round(s.x/g)*g,x=Math.round(s.y/g)*g,f=this.sun.shadow.camera;if(this.sun.position.set(_-22,40,x+13),this.sun.target.position.set(_,0,x),f.right!==m)f.left=f.bottom=-m,f.right=f.top=m,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.blocks.tick(n),this.effects(n);for(let v of this.batches.values())v.end();this.gl.render(this.scene,this.cam)}adapt(e){if(this.frames++,this.spent+=e,this.spent<2)return;let t=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=t<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new O;screen(e,t,n,i,s){return this.v.set(e,n,t).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(e,t,n,i){let s=0,r=0,a=0;for(let o=0;o<3;o++){this.v.set(e/n*2-1,-(t/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(a-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,a=this.height(s,r)}return[s,r]}portrait(e,t,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),a=this.at(e);r.width=r.height=t,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();a.begin(),a.add(0,0,0,-.5,1,new Ue(i),1,.6),a.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let o=a.mesh.geometry.boundingSphere??(a.mesh.geometry.computeBoundingSphere(),a.mesh.geometry.boundingSphere),l=new Jt(24,1,.1,60),c=o.radius*2.35/n+.4;return l.position.set(o.center.x+c*1.1,o.center.y+c*1.15,o.center.z+c*1.9),l.lookAt(o.center),this.gl.setPixelRatio(1),this.gl.setSize(t,t,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,a.begin(),a.end(),r}}function zb(e){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=lr(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(o,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(o+u>-c&&o+u<512+c&&l+d>-c&&l+d<512+c)h(o+u,l+d)};for(let o=0;o<120;o++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let m=i.createRadialGradient(u,d,0,u,d,l);m.addColorStop(0,`rgba(${c},${c},${c},${h})`),m.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=m,i.fillRect(u-l,d-l,l*2,l*2)})}for(let o=0;o<5200;o++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let a=new Zs(n);return a.wrapS=a.wrapT=Gs,a.colorSpace=Vs,a.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),a}function Hb(e){let t=new ya({color:e,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return t.onBeforeCompile=(n)=>{n.uniforms.uTime=Bi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},t}var Ec=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],Gb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',Wb='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',xs=(e,t)=>e.map((n,i)=>n?`<span class="good${t&&t[i]<n?" miss":""}">${Ec[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',Vb='<svg viewBox="0 0 24 24" width="13" fill="currentColor" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',ur=(e)=>e.toLocaleString("de",{maximumFractionDigits:1});class Tc{v;inset=0;ups=[];tab="new";held=!1;groups=[];root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(e){return this.root.querySelector(e)}constructor(e){this.v=e;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${Wb}<span>Sprint</span></button><button class="main" data-b="menu">${Gb}<span>Bauen</span><em hidden></em></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let t of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(t).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(t)=>{let n=t.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(t.preventDefault(),n.dataset.b==="run")e.send({c:"run"}),mn(12);else if(n.dataset.c)e.send({c:n.dataset.c}),mn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("pointerdown",()=>{this.held=!0},!0);for(let t of["pointerup","pointercancel"])window.addEventListener(t,()=>setTimeout(()=>{this.held=!1},80));this.root.addEventListener("click",(t)=>{this.held=!1;let n=t.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Nt("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="tab")this.tab=i.t==="up"?"up":"new",this.el(".b-build").scrollTop=0,this.show("build");else if(i.b==="look")e.picked=s,this.show("pick");else if(i.b==="grow")e.send({c:"up",id:s,...i.all?{all:1}:{}});else if(i.b==="path")e.send({c:"path",id:e.picked,k:s,...i.all?{all:1}:{}});else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")e.send({c:"up",id:e.picked});else if(i.b==="all")e.send({c:"up",id:e.picked,all:1});else if(i.b==="sell")e.send({c:"sell",id:e.picked}),this.cancel();else if(i.b==="tech")e.send({c:"tech",n:s});else if(i.b==="trade")e.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")e.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${e.name(Number(i.a))}`)})}set(e,t){let n=this.el(e);if(this.html.get(n)===t)return!1;return this.html.set(n,t),n.innerHTML=t,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let e of this.root.children)e.hidden=!e.classList.contains("b-toast");this.open=""}toast(e,t=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${Qe(e)}</p>${t?`<small>${Qe(t)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.tab="new",this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(e){let t=this.list()[e];if(t===void 0||!this.open_(t))return;this.v.choose(t),this.show("")}placed(){let e=this.v.game.defs.builds[this.v.placing];if(!e.shot||e.most)this.cancel()}show(e){if(this.open=e,e!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((e,t)=>e.hidden||e.from?[]:[t])}get gone_(){return this.s?.h[this.v.you]?.[5]===2}mine(e){let{builds:t}=this.v.game.defs;return Object.values(this.s.b).filter((n)=>(t[n[0]].id===e||t[n[0]].from===e)&&n[5]===this.v.you&&n[7]).length}open_(e){let t=this.v.game.defs.builds[e];return(!t.need||this.mine(t.need)>0)&&(!t.most||Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you).length<t.most)&&!this.gone_}update(e){this.s=e,this.group(e);let t=this.v,{you:n,game:i}=t,s=i.defs,r=n>=0&&!e.over,a=i.info(e,t),o=e.r[n],l=r?i.grab?.(e,t)??null:null;if(this.el(".b-top").hidden=e.over,e.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(o?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${o.map((g,_)=>`<span class="good">${Ec[_]}${g}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${Qe(a.title)}</b><small>${Qe(a.text)}</small></span></div>`+(o?`<div class="chip" aria-label="Herzen">${Xb(e.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||t.placing>=0||!!this.open,this.el(".b-acts .run").hidden=this.gone_,this.el(".b-acts .main").classList.toggle("up",this.gone_),this.el(".b-acts .main span").textContent=this.gone_?"Ausbauen":"Bauen";let c=n>=0?e.h[n][8]:0;this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0);let h=this.el(".b-acts .main em");if(h.hidden=!this.ups.length,h.textContent=String(this.ups.length),this.el(".b-grab").hidden=!l,l){let g=this.el(".b-grab button");if(g.dataset.c=l.c,this.set(".b-grab button",`${Qe(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||t.placing>=0)t.placing=-1,this.open=""}let u=r&&!l?i.tip(e,t):"";if(u!==this.tipText)this.tipText=u,this.tipUntil=performance.now()+14e3,this.set(".b-tip",u?`<p>${Qe(u)}</p>`:"");this.el(".b-tip").hidden=!u||performance.now()>this.tipUntil||!!this.open||t.placing>=0;let d=this.el(".b-list");if(d.hidden=n>=0,n<0)this.set(".b-list",e.h.map((g,_)=>`<div class="${g[5]?"out":""}"><span class="dot" style="background:${on[t.lobby.seats[_]?.color??7]}"></span><span>${Qe(t.name(_))}</span><small>${e.k[_][0]} erlegt</small></div>`).join(""));let m=this.el(".b-mode");if(m.hidden=!(r&&t.placing>=0&&!this.open),!m.hidden){let g=s.builds[t.placing],_=g.size===1&&!g.shot&&!g.lure;this.set(".b-mode",`<div><b>${Qe(g.name)}</b>${xs(ms(g,0,this.factor(t.placing,0)),o)} ${_?"Felder antippen oder Linie ziehen":g.vein?"Goldader antippen":g.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(e,t,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,e,t,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}group(e){let t=this.v,n=e.h[t.you],i=e.r[t.you],s=new Map;if(this.groups=[],this.ups=[],!n||t.you<0)return;let r=(a)=>Math.hypot(e.b[a][1]-n[0],e.b[a][2]-n[1]);for(let a in e.b){let o=Number(a),l=e.b[o],c=t.game.defs.builds[l[0]];if(l[5]!==t.you||!l[7])continue;let h=s.get(l[0])??{k:l[0],n:0,id:0,lv:0,same:0,busy:0,any:o,cost:null,path:0};if(s.set(l[0],h),h.n++,l[3]>e.b[h.any][3])h.any=o;if(l[6]<100){h.busy++;continue}if(!c.cost[l[3]+1]){if(c.into&&(!h.path||r(o)<r(h.path)))h.path=o;continue}if(!h.id||l[3]<h.lv)h.id=o,h.lv=l[3],h.same=1;else if(l[3]===h.lv){if(h.same++,r(o)<r(h.id))h.id=o}}for(let a of s.values()){if(a.id){let o=e.b[a.id];if(a.path=0,a.cost=ms(t.game.defs.builds[a.k],a.lv+1,this.factor(a.k,a.lv+1,o[1],o[2])),a.cost&&kn(i,a.cost))this.ups.push(a.id)}else if(a.path&&this.ways(a.k,a.path).some(([,o])=>kn(i,o)))this.ups.push(a.path);this.groups.push(a)}this.groups.sort((a,o)=>a.k-o.k)}ways(e,t){let{builds:n}=this.v.game.defs,i=this.s.b[t];return(n[e].into??[]).map((s)=>{let r=n.findIndex((a)=>a.id===s);return[r,ms(n[r],0,this.factor(r,0,i[1],i[2]))]})}build(e){let t=this.el(".b-build");if(t.hidden=!e||this.open!=="build",t.hidden||this.held)return;let n=this.v,i=n.game.defs,s=this.s.r[n.you],r=this.gone_?"up":this.tab,a=(h,u,d)=>`<button data-b="tab" data-t="${h}" aria-pressed="${r===h}">${u}${d?`<em>${d}</em>`:""}</button>`,o=t.scrollTop,l=`<header><div class="b-tabs">${this.gone_?"":a("new","Neu bauen",0)}${a("up","Ausbauen",this.ups.length)}</div><button data-b="close" aria-label="Schließen">×</button></header>`,c="";if(r==="new"){let h=0,u=this.list().map((d,m)=>{let g=i.builds[d],_=ms(g,0,this.factor(d,0)),x=this.open_(d),f=kn(s,_),v=g.need&&!this.mine(g.need)?i.builds.find((y)=>y.id===g.need):null;if(x&&f)h++;let b=v?`<small>${Vb}erst ${Qe(v.name)} bauen</small>`:x?xs(_,s):`<small>${(g.most??1)>1?`alle ${g.most} gebaut`:"hast du schon"}</small>`;return`<button data-b="pick" data-n="${m}" data-i="${d}-0" class="${x&&f?"can":"no"}"${x?"":" disabled"} title="${Qe(g.text)}"><kbd>${m<10?(m+1)%10:""}</kbd><span><b>${Qe(g.name)}</b>${g.short?`<small>${Qe(g.short)}</small>`:""}<span class="price">${b}</span></span></button>`}).join("");c=`${l}<p class="b-hint">${h?"<i></i>Umrandet: kannst du jetzt bauen":"Dafür reicht es gerade nicht. Was fehlt, ist rot."}</p><div class="b-grid">${u}</div>`}else{let h=this.groups.map((u)=>{let d=i.builds[u.k],m=`${Qe(d.name)}${u.n>1?` <small>×${u.n}</small>`:""}`;if(u.path){let y=this.s.b[u.path],S=this.ways(u.k,u.path);return`<li class="${S.some(([,p])=>kn(s,p))?"can":""}"><button class="look" data-b="look" data-n="${u.path}" data-i="${u.k}-${y[3]}" aria-label="${Qe(d.name)} ansehen"></button><span><b>${m}</b><small>Wird zu ${S.map(([p])=>Qe(i.builds[p].name)).join(" oder ")}</small></span><span class="do"><button class="yes" data-b="look" data-n="${u.path}">Weg wählen</button></span></li>`}if(!u.id||!u.cost){let y=this.s.b[u.any];return`<li class="off"><button class="look" data-b="look" data-n="${u.any}" data-i="${u.k}-${y[3]}" aria-label="${Qe(d.name)} ansehen"></button><span><b>${m}</b><small>${u.busy?"wird gerade ausgebaut":d.hp.length>1?`Stufe ${y[3]+1}, höchste Stufe`:"hat nur eine Stufe"}</small></span></li>`}let g=kn(s,u.cost),_=this.stats(u.k,u.lv).filter((y)=>y[2]!==void 0&&y[2]!==y[1]),[x,f,v,b]=_.find((y)=>y[0]!=="Haltbarkeit"&&y[0]!=="Reichweite")??_[0]??["",0,0,""];return`<li class="${g?"can":""}"><button class="look" data-b="look" data-n="${u.id}" data-i="${u.k}-${u.lv},${u.k}-${u.lv+1}" aria-label="${Qe(d.name)} ansehen"></button><span><b>${m}</b><small>Stufe ${u.lv+1} → ${u.lv+2}${u.same<u.n?` (${u.same} davon)`:""}</small><small class="gain">${x} ${ur(f)} → ${ur(v)}${b}</small></span><span class="do"><button class="yes" data-b="grow" data-n="${u.id}"${g?"":" disabled"} aria-label="${Qe(d.name)} ausbauen"><span>Ausbauen</span>${xs(u.cost,s)}</button>${u.same>1?`<button data-b="grow" data-all="1" data-n="${u.id}"${g?"":" disabled"}>Alle ${u.same} ausbauen</button>`:""}</span></li>`}).join("");c=`${l}<p class="b-hint">${h?"Mit dem Preis baust du eins aus, und zwar das nächste bei dir. Auch Antippen in der Burg geht.":"Hier steht alles, was du gebaut hast. Bau zuerst etwas."}</p><ul class="b-grow">${h}</ul>`}if(this.set(".b-build",c)){for(let h of t.querySelectorAll("[data-i]"))h.prepend(...h.dataset.i.split(",").map((u)=>{let[d,m]=u.split("-").map(Number);return wc(n.icon(d,m))}));t.scrollTop=o}}stats(e,t){let n=this.v.game.defs.builds[e],i=!!n.cost[t+1],s=(r,a,o="")=>[r,a(t),i?a(t+1):void 0,o];return[s("Haltbarkeit",(r)=>n.hp[r]),s("Schaden",(r)=>n.shot?.[r].dmg),s("Reichweite",(r)=>n.shot?.[r].range),s(this.v.game.burn??"Gift je Sekunde",(r)=>{let a=n.shot?.[r].burn?.[0];return a&&Math.round(a)}),s("Schüsse je Sekunde",(r)=>n.shot&&Math.round(10/n.shot[r].every)/10),s("Ziele zugleich",(r)=>n.shot?.[r].multi),s("Springt weiter auf",(r)=>n.shot?.[r].chain),s("Umkreis",(r)=>n.shot?.[r].splash&&Math.round(n.shot[r].splash*10)/10),s("Betäubt",(r)=>n.shot?.[r].stun&&Math.round(n.shot[r].stun*10)/10," s"),s("Bremst um",(r)=>{let a=n.shot?.[r].slow?.[0];return a===void 0?void 0:Math.round((1-a)*100)}," %"),...this.v.game.defs.goods.map((r,a)=>s(`${r} je Sekunde`,(o)=>n.make?.[o][a]||void 0)),s(`${this.v.game.defs.goods[n.take?.good??1]} je Sekunde`,(r)=>n.take?.rate[r]),s("Flickt je Sekunde",(r)=>n.mend?n.mend.share[r]*100:void 0," %"),s("Türme: Schaden +",(r)=>n.aura?.dmg&&Math.round(n.aura.dmg[r]*100)," %"),s("Türme: Tempo +",(r)=>n.aura?.rate&&Math.round(n.aura.rate[r]*100)," %"),s("Türme: Reichweite +",(r)=>n.aura?.range&&Math.round(n.aura.range[r]*100)," %"),s("Stacheln",(r)=>n.thorns?.[r]),s("Türme schneller um",(r)=>n.drill?Math.round((n.drill[r]-1)*100):void 0," %")]}sheet(e){let t=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(t.hidden=!e||this.open!=="goods"&&!(this.open==="pick"&&n.picked),t.hidden||this.held)return;let r=i.r[n.you],a=n.game.lab(i,n),o=(p)=>`<header><h2>${p}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=t.scrollTop,c=()=>`<ul>${s.goods.flatMap((p,M)=>s.goods.map((T,I)=>M===I?"":`<li><span>${Oa[0]} ${p} gegen ${Oa[1]} ${T}</span><button data-b="trade" data-a="${M}" data-n="${I}"${a&&r[M]>=Oa[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let p=n.lobby.seats.map((M,T)=>T===n.you?"":`<li><span><b>${Qe(M.name)}</b>${i.r[T].map((I,R)=>`${I} ${s.goods[R]}`).join(", ")}</span>${s.goods.map((I,R)=>`<button data-b="gift" data-a="${T}" data-n="${R}" aria-label="${_c} ${s.goods[R]} schenken"${r[R]>0?"":" disabled"}>${Ec[R].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${o("Vorräte")}<p>${_c} verschenken: auf den Rohstoff tippen.</p><ul>${p}</ul><p style="margin-top:12px">${a?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${a?c():""}`))t.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],m=h[5]===n.you,g=u.cost[d+1]?ms(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,_=m?Object.values(i.b).filter((p)=>p[0]===h[0]&&p[5]===n.you&&p[3]<=d).length:0,x=this.stats(h[0],d).map(([p,M,T,I])=>M===void 0?"":`<span>${p} ${ur(M)}${I}${T!==void 0&&T!==M?` <i>→ ${ur(T)}${I}</i>`:""}</span>`).join(""),f=m&&a&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${Qe(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((p,M)=>{let T=i.tech[n.you][M],I=p.cost[T];return`<li><span><b>${Qe(p.name)} ${T}/${p.cost.length}</b>${Qe(p.text)}</span>${I?`<button data-b="tech" data-n="${M}"${kn(r,I)?"":" disabled"}>${xs(I,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",v=n.game.note?.(i,n,n.picked)??"",b=m&&!g,y=(p)=>this.stats(p,0).filter((M)=>M[1]!==void 0).map(([M,T,,I])=>`<span>${M} ${ur(T)}${I}</span>`).join(""),S=!u.into||!m?"":b?`<p class="b-fork">${h[6]<100?`Im Bau, ${h[6]} %`:"Wähl einen Weg. Danach gibt es kein Zurück, aber fünf weitere Stufen."}</p><div class="b-ways">${this.ways(h[0],n.picked).map(([p,M])=>{let T=s.builds[p],I=kn(r,M)&&h[6]>=100,R=Object.values(i.b).filter((P)=>P[0]===h[0]&&P[5]===n.you&&!u.cost[P[3]+1]&&P[6]>=100).length;return`<article data-w="${p}-0"><div><b>${Qe(T.name)}</b><p>${Qe(T.text)}</p></div><div class="stats">${y(p)}</div><button class="yes" data-b="path" data-n="${p}"${I?"":" disabled"}>Wählen ${xs(M,r)}</button>${R>1?`<button data-b="path" data-all="1" data-n="${p}"${I?"":" disabled"}>Für alle ${R}</button>`:""}</article>`}).join("")}</div>`:`<p class="b-fork">Nach Stufe ${u.hp.length} wählst du: <b>${u.into.map((p)=>Qe(s.builds.find((M)=>M.id===p).name)).join("</b> oder <b>")}</b>.</p>`,w=`${o(`${Qe(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${Qe(u.text)}${v&&v!=="lab"?` ${Qe(v)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${m?"":` Gehört ${Qe(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((p,M)=>`<figure data-l="${M}"${M===d?' class="on"':M<d?' class="done"':""}><figcaption>${M+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${x}</div>${S}${m?`<div class="row">${g?`<button class="yes" data-b="up"${h[6]<100||!kn(r,g)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${xs(g,r)}`}</button>${_>1?`<button data-b="all"${kn(r,g)?"":" disabled"}>Alle ${_} ausbauen</button>`:""}`:u.hp.length>1&&!u.into?`<button disabled>${h[6]<100?`Im Bau, ${h[6]} %`:"Höchste Stufe"}</button>`:""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${f}`;if(this.set(".b-sheet",w)){for(let p of t.querySelectorAll(".steps [data-l]"))p.prepend(wc(n.icon(h[0],Number(p.dataset.l))));for(let p of t.querySelectorAll(".b-ways [data-w]"))p.prepend(wc(n.icon(Number(p.dataset.w.split("-")[0]),4)));t.scrollTop=l}}}var wc=(e)=>{let t=document.createElement("canvas");return t.width=e.width,t.height=e.height,t.getContext("2d").drawImage(e,0,0),t},Xb=(e)=>Array.from({length:cr},(t,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${e>=n+.95?"#ff5470":e>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var Ac=new Ue("#ffffff");class Cc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];waves=[];me=null;constructor(e){this.game=e;let t=document.createElement("style");t.textContent=Xd,document.head.append(t),window.burg=this}get you(){return this.lobby.you}send(e){window.kit.send({t:"in",...e})}name(e){return this.lobby.seats[e]?.name??"?"}start(e,t){this.lobby=t,this.seen=0,this.land={...e,tiles:Ua(e.tiles),zone:Ua(e.zone),deco:e.deco?Ua(e.deco):void 0},this.taken=new Int32Array(e.w*e.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=this.waves.length=0,this.placing=-1,this.picked=0,this.me=null;let n=t.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new Sc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[a,o]of Object.entries({...Yd(),...this.game.more}))i.model(a,o);i.model("hero",()=>$d(this.game.hat)),r.forEach((a,o)=>i.model("m"+o,this.game.mobs[a.id])),s.forEach((a,o)=>{if(!a.from)i.model("g"+o,()=>this.game.build(a.id,0),"clear")}),this.panel??=new Tc(this),this.icons.clear(),s.forEach((a,o)=>{if(!a.from)this.icon(o,0)})}if(this.stage.build(this.land),this.drawMini(),this.colors=t.seats.map((i)=>new Ue(on[i.color])),this.stage.eye.x=e.w/2,this.stage.eye.y=e.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}icon(e,t){let n=`b${e}-${t}`,i=this.icons.get(n);if(!i)this.stage.model(n,()=>this.game.build(this.game.defs.builds[e].id,t),"rise"),this.icons.set(n,i=this.stage.portrait(n,128,1.3,"#ffb52e"));return i}icons=new Map;snap(e,t){if(this.lobby=t,this.s=e,t.seats.length!==this.colors.length||this.seen===0)this.colors=t.seats.map((n)=>new Ue(on[n.color]));for(let n in e.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in e.b){let i=e.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++){let a=(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size;this.taken[a]=Number(n),this.stage.cover(a)}}if(this.picked&&!e.b[this.picked])this.picked=0;for(let n of e.ev)this.happen(n,e);this.panel.update(e)}near(e,t){let n=Math.hypot(e-this.stage.eye.x,t-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(e,t,...n){let i=this.near(e,t);if(i>.06)Nt(n[0],n[1],n[2],n[3],n[4]*i)}float(e,t,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:e,y:t,z:s,text:n,color:i,t:0})}happen(e,t){let[n,i,s,r,a,o]=e,l=this.stage,c=this.game.defs;if(n==="shot"){let h=t.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,m=h[2]+u.size/2,g=this.tower(String(i)),_=this.game.fly[u.id],x=l.height(d,m)+(u.size>1?1.3:1.25+h[3]*.1);if(g.aim=Math.atan2(r-m,s-d),g.kick=1,!_){this.bolts.push({a:[d,x+.15,m],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,m,"sawtooth",1900,240,.16,.06);return}let[f,v,b]=_,y=(u.shot?.[h[3]].splash??0)>0,S=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:x,z0:m,arc:v*Math.min(1,Math.hypot(s-d,r-m)/5),t:0,time:Math.max(60,a),size:b,to:()=>{let w=this.bodies.get("m"+o);if(w)S[0]=w.x,S[2]=w.y,S[1]=l.height(w.x,w.y)+.45;return S},end:(w,p,M)=>{let T=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:f==="fire"?["#ff8a2a","#ffd24a","#5a3a2a"]:f==="bees"?["#ffd24a","#2b2118"]:y?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(w,p,M,y?12:3,y?3.2:1.6,T,y?.14:.07,.5),y)this.play(w,M,"noise",700,90,.28,.16)}}),u.size>1||v>1)this.play(d,m,"noise",420,120,.16,.1);else this.play(d,m,"triangle",520,210,.07,.05)}else if(n==="pulse"){let h=t.b[i];if(!h)return;let u=h[1]+.5,d=h[2]+.5;this.tower(String(i)).kick=1,this.waves.push({x:u,y:d,r:s,t:0}),l.burst(u,.15,d,10,3,["#e0cfa8","#c9ad7a"],.1,.45,1),this.play(u,d,"triangle",130,92,.7,.16),this.play(u,d,"sine",262,250,.5,.06)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,a)+.5,a],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),a===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),a===this.you)mn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Nt("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${a} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Nt("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Nt("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(e,t,this)}tower(e){let t=this.towers.get(e);if(!t)this.towers.set(e,t={aim:.6,kick:0,hit:0,hp:100});return t}draw(e,t,n,i,s,r){if(!this.stage)return;let a=this.stage,o=innerWidth,l=innerHeight,c=l>o&&this.you>=0,h=c?l-t.h:0,u=this.game.defs;this.size={w:o,h:l,lift:h*.62},a.begin(),i.h.forEach((g,_)=>{let x=n.h[_]??g,f=Math.hypot(g[0]-x[0],g[1]-x[1])>3,v=f?g[0]:bi(x[0],g[0],s),b=f?g[1]:bi(x[1],g[1],s),y=this.body("h"+_,v,b,g[4],r,7.5),S=g[3];if(_===this.you)this.me=g[5]===2?this.castle(i)??{x:v,y:b}:{x:v,y:b};let w=this.standing(v,b),p=S>1?1-Hi()*(S===4?2.4:1.8)%1:0;if(S>1&&p<.12&&y.act<=0){y.act=.3;let T=v+Math.cos(g[2])*.7,I=b+Math.sin(g[2])*.7;a.burst(T,w+.5,I,2,1.3,S===2?["#c99a5c","#7da044"]:S===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(v,b,S===2?"noise":"triangle",S===2?800:900,S===2?200:500,.06,.07)}if(y.act-=r,!(g[6]&&!g[5]&&Math.sin(Hi()*22)>.2))a.at("hero").add(v,w,b,-Ka(x[2],g[2],s),1,this.colors[_]??Ac,y.phase,y.walk,p,y.hit,1,g[5]&&this.game.lies?1.35:0);if(g[7]&&Math.random()<r*30)a.burst(v,.1,b,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let g in i.m){let _=i.m[g],x=n.m[g]??_,f=bi(x[1],_[1],s),v=bi(x[2],_[2],s),b=u.mobs[_[0]],y=this.body("m"+g,f,v,_[4],r,4.6/Math.sqrt(b.size+.2));if(d.add("m"+g),_[5]&16&&y.act<=0)y.act=1;if(y.act>0)y.act=Math.max(0,y.act-r*2.6);let S=_[5]&1?this.game.muddy?3:1.2:_[5]&2?2.2:Math.min(1,y.hit),w=a.height(f,v)+(b.fly?1.25+Math.sin(Hi()*2.5+Number(g))*.12:0);if(a.at("m"+_[0]).add(f,w,v,-Ka(x[3],_[3],s),1,Ac,y.phase,y.walk,y.act,S,1,_[5]&4?Math.sin(Hi()*30)*.05:0),_[5]&8){if(Math.random()<.6)a.burst(f-Math.cos(_[3]),.15,v-Math.sin(_[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(b.size>.8&&y.walk>.5&&Math.sin(y.phase)>.97){let p=this.near(f,v);if(b.size>1)a.shake=Math.max(a.shake,.3*p);this.play(f,v,"sine",62,34,.14,.2)}}for(let g of this.bodies.keys())if(g[0]==="m"&&!d.has(g))this.bodies.delete(g);for(let g in i.b){let _=i.b[g],x=u.builds[_[0]],[f,v]=Rc(x)?this.joint(_[1],_[2]):[void 0,0],b=`b${_[0]}-${_[3]}${f===void 0?"":"-"+f}`,y=_[1]+x.size/2,S=_[2]+x.size/2,w=this.tower(g);if(!a.has(b))a.model(b,()=>this.game.build(x.id,_[3],f),"rise");w.kick=Math.max(0,w.kick-r*5),w.hit=Math.max(0,w.hit-r*5);let p=x.size>1&&!x.shot?-1.5708:v*-1.5708;a.at(b).add(y,a.height(y,S),S,p,1,this.colors[_[5]]??Ac,_[7]?1:_[6]/100,w.aim,w.kick,w.hit*.7)}for(let g of this.towers.keys())if(!i.b[g])this.towers.delete(g);let m=i.q[this.you];if(m)for(let g=1;g<m.length;g+=3)this.phantom(m[g],m[g+1],m[g+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),a.render(o,l,r,this.size.lift),this.overlay(e,i,r)}castle(e){let t=0,n=0,i=0;for(let s in e.b){let r=e.b[s];if(r[5]===this.you)t++,n+=r[1],i+=r[2]}return t?{x:n/t+.5,y:i/t+.5}:null}joint(e,t){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],m=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return m?Rc(m)?2:m.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},a=r(e+1,t),o=r(e,t+1),l=r(e-1,t),c=r(e,t-1);return Od(a+Math.min(l,1)>1&&a>0,o+Math.min(c,1)>1&&o>0,l+Math.min(a,1)>1&&l>0,c+Math.min(o,1)>1&&c>0)}phantom(e,t,n,i){let s=this.game.defs.builds[e].size/2,r=Rc(this.game.defs.builds[e]);this.stage.at("g"+e).add(t+s,this.stage.height(t+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[e].shot?-1.5708:r?this.joint(t,n)[1]*-1.5708:0,1,new Ue(i),1,.6,0,0)}standing(e,t){let n=this.taken[Math.floor(t)*this.land.w+Math.floor(e)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(e%1,1-e%1,t%1,1-t%1)*4);return this.stage.height(e,t)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(e,t,n,i,s,r){let a=this.bodies.get(e);if(!a)this.bodies.set(e,a={x:t,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let o=Math.min(.5,Math.hypot(t-a.x,n-a.y)),l=o/Math.max(s,.001);return a.phase+=o*r,a.walk+=(Math.min(1,l/1.2)-a.walk)*Math.min(1,s*10),a.x=t,a.y=n,a.hit=i<a.hp?1:Math.max(0,a.hit-s*7),a.hp=i,a}keep(e,t,n){let i=Math.min(t/2,Math.max(0,n));return Math.max(i,Math.min(t-i,e))}camera(e,t){let n=this.stage.eye,i=(d)=>1-Math.exp(-t*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[m,g]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],_=Math.hypot(m-n.x,g-n.y)>14,x=_?1:i(this.fingers.size?30:9);n.x+=(m-n.x)*x,n.y+=(g-n.y)*x,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=t,s.until<=0||s.mob&&!e.m[s.mob]&&s.until>1.5){let d=1.5,m=s.mob;s.mob="";for(let g in e.m){let _=e.m[g],x=_[5]&16?1.5:0;for(let f in e.m){let v=e.m[f];if(Math.abs(v[1]-_[1])<6&&Math.abs(v[2]-_[2])<6)x+=r[v[0]].size}if(x<1)continue;for(let f in e.b){let v=e.b[f];if(Math.abs(v[1]-_[1])<4&&Math.abs(v[2]-_[2])<4){x+=2;break}}for(let f of e.h)if(!f[5]&&Math.hypot(f[0]-_[1],f[1]-_[2])<6)x+=2;if(g===m)x+=1;if(x>d)d=x,s.mob=g}if(!s.mob){s.i=(s.i+1)%e.h.length;for(let g=0;g<e.h.length&&e.h[s.i][5];g++)s.i=(s.i+1)%e.h.length}s.until=s.mob?6:9}let a=e.m[s.mob],o=[...e.h[s.i]??[]];if(!a&&!o.length)return;if(!a){let d=0,m=0,g=0;for(let _ in e.b){let x=e.b[_];if(x[5]===s.i)d++,m+=x[1],g+=x[2]}if(d>2)o[0]=m/d+.5,o[1]=g/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(a?a[1]:o[0],this.land.w,l-5),h=this.keep(a?a[2]:o[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(e,t,n){return this.stage.screen(e,t,n+this.stage.height(e,t),this.size.w,this.size.h)}ring(e,t,n,i,s,r="",a=2,o=[]){e.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(t+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?e.lineTo(h.x,h.y):e.moveTo(h.x,h.y)}if(e.setLineDash(o),r)e.fillStyle=r,e.fill();e.lineWidth=a,e.strokeStyle=s,e.stroke(),e.setLineDash([])}guide(e,t,n,i,s,r=1.4){let a=this.at(t,n,r),{w:o,h:l,lift:c}=this.size,u=l-c-20,m=Math.max(13,Math.min(18,o/30));if(a.on&&a.x>26&&a.x<o-26&&a.y>96&&a.y<u){Wi(e,i,a.x,a.y-8+Math.sin(Hi()*4)*3,m,s),e.fillStyle=s,e.beginPath(),e.moveTo(a.x-6,a.y+5),e.lineTo(a.x+6,a.y+5),e.lineTo(a.x,a.y+13),e.fill();return}if(!this.me)return;let g=Math.atan2(n-this.me.y,t-this.me.x),_=o/2,x=(96+u)/2,f=Math.min((o/2-26-14)/Math.max(.01,Math.abs(Math.cos(g))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(g)))),v=_+Math.cos(g)*f,b=x+Math.sin(g)*f;e.save(),e.translate(v,b),e.rotate(g),e.fillStyle=s,e.strokeStyle="rgba(0,0,0,.6)",e.lineWidth=3,e.beginPath(),e.moveTo(15,0),e.lineTo(-7,-11),e.lineTo(-2,0),e.lineTo(-7,11),e.closePath(),e.stroke(),e.fill(),e.restore();let y=e.measureText(i).width/2+8;Wi(e,i,Math.max(y,Math.min(o-y,v-Math.cos(g)*30)),b-Math.sin(g)*26+(Math.abs(Math.sin(g))<.5?20:0),m*.85,s)}arrow(e,t,n,i){e.save(),e.globalAlpha=.75,e.lineCap=e.lineJoin="round";for(let[s,r]of[[i*1.1,"rgba(20,12,4,.5)"],[i*.5,"#ffeec2"]])e.lineWidth=s,e.strokeStyle=r,e.beginPath(),e.moveTo(t-i,n+i*.45),e.lineTo(t,n-i*.45),e.lineTo(t+i,n+i*.45),e.stroke();e.restore()}bar(e,t,n,i,s,r,a=5){e.fillStyle="rgba(10,8,6,.72)",e.beginPath(),e.roundRect(t-i/2-1,n-1,i+2,a+2,3),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(t-i/2,n,Math.max(2,i*s),a,2),e.fill()}overlay(e,t,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&t.b[this.picked]){let r=t.b[this.picked],a=i.builds[r[0]],o=r[1]+a.size/2,l=r[2]+a.size/2,c=a.shot?.[r[3]],h=c?.range??a.take?.reach??a.mend?.reach??a.aura?.reach??a.lure;if(this.ring(e,o,l,a.size*.72,"#ffffff","",3),h)this.ring(e,o,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],a=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.aura?.reach??r.lure;if(this.grid(e,r.size),this.ghost&&a)this.ring(e,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,a,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[o,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+o])this.ring(e,o+1,l+1,1.25+Math.sin(Hi()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(t,this,e);for(let r=this.marks.length-1;r>=0;r--){let a=this.marks[r];if(a.t+=n*2.4,a.t>1){this.marks.splice(r,1);continue}this.ring(e,a.x,a.y,.5*(1-a.t)+.08,`rgba(160,255,140,${1-a.t})`,"",3)}for(let r in t.b){let a=t.b[r],o=i.builds[a[0]];if(a[4]>=99&&a[6]>=100)continue;let l=this.at(a[1]+o.size/2,a[2]+o.size/2,o.size>1?1.9:1.5);if(!l.on)continue;let c=(o.size>1?44:28)*s;if(a[4]<99)this.bar(e,l.x,l.y,c,a[4]/100,a[4]>55?"#8fd65c":a[4]>25?"#ffc640":"#ff5a3c");if(a[6]<100)this.bar(e,l.x,l.y-8,c,a[6]/100,"#7fc8ff",4)}if(!t.over&&this.placing<0&&!this.picked&&this.me)for(let r of this.panel.ups){let a=t.b[r];if(!a)continue;let o=i.builds[a[0]],l=a[1]+o.size/2,c=a[2]+o.size/2;if(Math.hypot(l-this.me.x,c-this.me.y)>4.5)continue;let h=this.at(l,c,o.size>1?1.5:1.2);if(h.on)this.arrow(e,h.x,h.y-(a[4]<99?13:0),4.5*s)}for(let r=this.waves.length-1;r>=0;r--){let a=this.waves[r];if(a.t+=n*2.2,a.t>=1){this.waves.splice(r,1);continue}this.ring(e,a.x,a.y,a.r*(.25+.75*a.t),`rgba(255,214,110,${.8*(1-a.t)})`,`rgba(255,214,110,${.12*(1-a.t)})`,4*(1-a.t)+1)}for(let r in t.m){let a=t.m[r],o=this.bodies.get("m"+r),l=i.mobs[a[0]];if(!o||a[4]>=100&&!l.boss)continue;let c=this.at(o.x,o.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(e,c.x,c.y,(20+l.size*42)*s,a[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)Wi(e,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}t.h.forEach((r,a)=>{let o=this.bodies.get("h"+a);if(!o)return;let l=this.at(o.x,o.y,1.45+this.standing(o.x,o.y)-this.stage.height(o.x,o.y));if(!l.on)return;if(Wi(e,this.name(a),l.x,l.y,Math.max(11,13.5*s),Gi(on[this.lobby.seats[a]?.color??7],.25)),!r[5]&&r[4]<cr)this.bar(e,l.x,l.y+10,34*s,r[4]/cr,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let a=this.bolts[r];if(a.t+=n*5,a.t>=1){this.bolts.splice(r,1);continue}let o=this.stage.screen(a.a[0],a.a[2],a.a[1],this.size.w,this.size.h),l=this.stage.screen(a.b[0],a.b[2],a.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-o.x,l.y-o.y)*.1;for(let[u,d]of[[7*s,`rgba(${this.game.spark?.[0]??"120,170,255"},${.35*(1-a.t)})`],[2.4*s,`rgba(${this.game.spark?.[1]??"235,245,255"},${1-a.t})`]]){e.beginPath(),e.moveTo(o.x,o.y);for(let m=1;m<c;m++)e.lineTo(bi(o.x,l.x,m/c)+Math.sin(a.seed*7+m*12.9+Math.floor(a.t*4)*3)*h,bi(o.y,l.y,m/c)+Math.cos(a.seed*5+m*7.7+Math.floor(a.t*4)*5)*h);e.lineTo(l.x,l.y),e.lineWidth=u,e.strokeStyle=d,e.lineJoin="round",e.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let a=this.floats[r];if(a.t+=n*.9,a.t>=1){this.floats.splice(r,1);continue}let o=this.at(a.x,a.y,a.z+a.t*.9);e.globalAlpha=Math.min(1,(1-a.t)*2),Wi(e,a.text,o.x,o.y,Math.max(13,16*s),a.color),e.globalAlpha=1}if(!t.over)this.minimap(e,t)}grid(e,t){let n=this.ghost?{x:this.ghost[0]+t/2,y:this.ghost[1]+t/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);e.lineWidth=1;for(let a=r-i;a<=r+i;a++)for(let o=s-i;o<=s+i;o++){let l=a*this.land.w+o,c=Math.hypot(o+.5-n.x,a+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[o,a],[o+1,a],[o+1,a+1],[o,a+1]].map(([u,d])=>this.at(u,d,.03));e.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,e.beginPath(),h.forEach((u,d)=>d?e.lineTo(u.x,u.y):e.moveTo(u.x,u.y)),e.closePath(),e.stroke()}}drawMini(){this.mini=Ic(this.land,this.game.map)}minimap(e,t){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,a=i/this.land.w;this.miniAt={x:s,y:r,s:i},e.save(),e.beginPath(),e.roundRect(s,r,i,i,10),e.globalAlpha=.93,e.fillStyle="#000",e.fill(),e.clip(),e.imageSmoothingEnabled=!1,e.drawImage(this.mini,s,r,i,i),e.globalAlpha=1;for(let o in t.b){let l=t.b[o],c=this.game.defs.builds[l[0]].size;e.fillStyle=on[this.lobby.seats[l[5]]?.color??7],e.fillRect(s+l[1]*a,r+l[2]*a,Math.max(1.6,c*a),Math.max(1.6,c*a))}if(Math.sin(Hi()*7)>-.3)for(let o of this.game.marks?.(t,this)??[])e.strokeStyle=o.c,e.lineWidth=n?4:2.5,e.beginPath(),e.arc(s+o.x*a,r+o.y*a,n?11:6,0,7),e.stroke();for(let o in t.m){let l=t.m[o],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);e.fillStyle="#ff2a1e",e.beginPath(),e.arc(s+l[1]*a,r+l[2]*a,c,0,7),e.fill()}t.h.forEach((o,l)=>{e.fillStyle=on[this.lobby.seats[l]?.color??7],e.strokeStyle=l===this.you?"#fff":"#000",e.lineWidth=1.5,e.beginPath(),e.arc(s+o[0]*a,r+o[1]*a,l===this.you?4:n?5:3,0,7),e.fill(),e.stroke()}),e.restore(),e.strokeStyle="rgba(255,255,255,.35)",e.lineWidth=1.5,e.beginPath(),e.roundRect(s,r,i,i,10),e.stroke()}allowed(e,t,n){let i=this.game.defs.builds[e];return Wd(this.land,(s)=>this.taken[s]>0,i,t,n)&&(this.game.may?.(this.s,this,e,t,n)??!0)}spot(e,t){return this.stage.pick(e,t,this.size.w,this.size.h)}aim(e,t){let[n,i]=this.spot(e,t),s=this.game.defs.builds[this.placing],r=Vd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[e,t]=this.ghost,n=t*this.land.w+e;if(this.painted.has(n))return;if(!this.allowed(this.placing,e,t)){if(!this.painted.size)this.float(e+.5,t+.5,"geht hier nicht","#ff8f7a",.6),Nt("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:e,y:t}),mn(10)}choose(e){this.placing=e,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let e=this.game.defs.builds[this.placing];return e.size===1&&!e.shot&&!e.lure}listen(){let e=document.querySelector("#view"),t=this.fingers;e.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{e.setPointerCapture(i.pointerId)}catch{}if(t.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,t.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),e.addEventListener("pointermove",(i)=>{let s=t.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(t.size===2){let[o,l]=[...t.values()],c=Math.hypot(o.x-l.x,o.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let o=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*o)),this.look.y=Math.max(-16,Math.min(16,this.look.y-a*o*1.2))}});let n=(i,s)=>{let r=t.get(i.pointerId);t.delete(i.pointerId);let a=this.pinch>0;if(!r||a){if(!t.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let o=this.painted.size;if(this.place(),this.painted.size>o)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};e.addEventListener("pointerup",(i)=>n(i,!0)),e.addEventListener("pointercancel",(i)=>n(i,!1)),e.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(e,t){let n=this.miniAt;if(e>n.x&&e<n.x+n.s&&t>n.y&&t<n.y+n.s){let a=this.land.w/n.s;this.go((e-n.x)*a,(t-n.y)*a);return}let[i,s]=this.spot(e,t),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,a]=this.spot(e,t+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(a)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Nt("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(e,t){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:e,y:t}),this.marks.push({x:Math.floor(e)+.5,y:Math.floor(t)+.5,t:0}),this.look.x=this.look.y=0}input(e){if(e.aEdge)this.panel.menu();if(e.bEdge)this.send({c:"run"});if(Math.hypot(e.x,e.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(e.x*20)/20,y:Math.round(e.y*20)/20}}result(e,t){return this.lobby=t,this.s=e,this.panel.hide(),this.game.result(e,this)}zone(e,t){return this.land.zone[Math.floor(t)*this.land.w+Math.floor(e)]??0}}var Rc=(e)=>e.id==="wall"||e.from==="wall",Hi=()=>performance.now()/1e3;function Ic(e,t,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:a,veins:o}=e,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=t[a[h]%t.length];c.fillStyle=u===4?n:u===5?Gi(d,-.5):u===6?Gi(d,-.3):u===8||u===10?"#3b3a3d":u===1?Gi(d,-.4):u===3?Gi(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of o)c.fillRect(h*2,u*2,4,4);return l}var Zd=(e)=>[0,1,2,3,4].map(e),lt=(e,t)=>Zd((n)=>Math.round(e*t**n)),At=(e,t)=>Zd((n)=>[Math.round(e*2.05**n/10)*10,Math.round(t*1.6**n/5)*5]),Mn=(e,...t)=>[{...e,into:t.map((n)=>n.id)},...t.map((n)=>({size:e.size,secs:e.secs,vein:e.vein,...n,from:e.id}))];function Pc(e,t){let n=e.map((i)=>[...i]);while(n.length<t){let[i,s]=n[n.length-1];n.push([Math.round(i*1.24/10)*10,Math.round(s*1.13/10)*10])}return n}var dr={goods:["Gold","Holz"],start:[70,90],store:{6:110,7:4500},builds:[...Mn({id:"wall",name:"Mauer",short:"Hält Nashörner auf",text:"Hält Nashörner auf. Ihr selbst klettert drüber.",size:1,secs:1.1,hp:[170,430,1e3,2300],cost:[[0,8],[10,8],[26,14],[65,26]]},{id:"fort",name:"Bollwerk",short:"Hält am meisten aus",text:"Dick, schwer und kaum kleinzukriegen.",hp:lt(5600,1.9),cost:At(140,50)},{id:"barb",name:"Stachelwehr",short:"Hält und sticht",text:"Hält weniger aus als ein Bollwerk, aber wer dagegen rennt, tut sich richtig weh.",hp:lt(3900,1.8),cost:At(160,60),thorns:lt(220,2)}),...Mn({id:"sling",name:"Steinschleuder",short:"Günstiger Turm",text:"Günstiger Turm gegen alles Kleine.",size:1,secs:2.5,hp:[150,260,420],cost:[[35,25],[40,20],[85,35]],shot:[9,18,35].map((e,t)=>({way:"pfeil",dmg:e,range:5.6+t*.25,every:.85,speed:13}))},{id:"rapid",name:"Schnellschleuder",short:"Schießt pausenlos",text:"Ein Hagel kleiner Steine auf ein einzelnes Ziel.",hp:lt(620,1.5),cost:At(180,60),shot:lt(31,2).map((e,t)=>({way:"pfeil",dmg:e,range:6.3+t*.2,every:.34,speed:15}))},{id:"shard",name:"Scherbenschleuder",short:"Trifft auch daneben",text:"Die Steine zersplittern und treffen alle, die dicht beisammen stehen.",hp:lt(620,1.5),cost:At(190,65),shot:lt(48,2).map((e,t)=>({way:"pfeil",dmg:e,range:6.1+t*.2,every:.9,speed:12,splash:1.25+t*.08}))}),...Mn({id:"mine",name:"Goldmine",short:"Bringt Gold",text:"Muss auf eine Goldader. Die Ader ist irgendwann fast leer.",size:2,secs:4,vein:!0,hp:[260,420,700],cost:[[0,35],[60,30],[150,60]],make:[[2.4,0],[4.4,0],[7.5,0]]},{id:"deep",name:"Tiefstollen",short:"Wird nie leer",text:"Gräbt so tief, dass die Ader nie versiegt.",deep:!0,hp:lt(1100,1.5),cost:At(300,110),make:[11,16,23,32,45].map((e)=>[e,0])},{id:"rush",name:"Goldrausch",short:"Viel Gold, bald leer",text:"Findet eine neue Ader und plündert sie schnell. Danach kommt nur noch ein Drittel.",hp:lt(1e3,1.5),cost:At(280,100),make:[17,27,42,64,96].map((e)=>[e,0])}),...Mn({id:"saw",name:"Sägewerk",short:"Bringt Holz",text:"Fällt Bäume im Umkreis. Wer alles fällt, steht im Freien.",size:2,secs:4,hp:[260,420,700],cost:[[35,15],[55,30],[130,60]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:6.5}},{id:"mill",name:"Großsägewerk",short:"Viel Holz, großer Umkreis",text:"Holt Bäume von weit her, solange es welche gibt.",hp:lt(1e3,1.5),cost:At(220,60),take:{tile:6,good:1,rate:[8,12,17,24,34],reach:11}},{id:"grove",name:"Baumschule",short:"Holz ohne zu fällen",text:"Zieht eigene Bäume. Der Wald bleibt stehen, das Holz geht nie aus.",hp:lt(900,1.5),cost:At(240,70),make:[5.5,8,11.5,16,23].map((e)=>[0,e])}),{id:"thorn",name:"Dornenwall",short:"Mauer, die sticht",text:"Schwächer als Mauer, aber wer dagegen rennt, tut sich weh.",size:1,secs:1.4,hp:[120,300,700,1600,3600],cost:[[12,14],[25,18],[60,30],[140,60],[330,110]],thorns:[14,34,80,180,400]},...Mn({id:"mud",name:"Schlammwerfer",short:"Turm, der bremst",text:"Bremst alle im Umkreis des Treffers.",size:1,secs:3,hp:[160,280,460],cost:[[70,40],[90,45],[200,80]],shot:[[6,.6],[14,.5],[32,.4]].map(([e,t],n)=>({way:"wucht",dmg:e,range:5.5+n*.4,every:1.6,speed:9,splash:1.3+n*.2,slow:[t,2.2]}))},{id:"glue",name:"Zähschlamm",short:"Bremst am stärksten",text:"Wer hier hineintritt, kommt kaum noch vom Fleck.",hp:lt(680,1.5),cost:At(270,110),shot:lt(50,1.9).map((e,t)=>({way:"wucht",dmg:e,range:6.5+t*.25,every:1.5,speed:9,splash:1.8+t*.12,slow:[.3-t*.03,3]}))},{id:"slide",name:"Schlammlawine",short:"Große Fläche, harter Schlag",text:"Bremst etwas weniger, begräbt dafür ganze Gruppen.",hp:lt(680,1.5),cost:At(300,120),shot:lt(105,2).map((e,t)=>({way:"wucht",dmg:e,range:6.5+t*.25,every:1.8,speed:8,splash:2.3+t*.15,slow:[.45,2.2]}))}),...Mn({id:"bees",name:"Bienenkorb",short:"Springt von Ziel zu Ziel",text:"Die Bienen stechen und fliegen gleich zum nächsten Nashorn weiter.",size:1,secs:2.8,hp:[140,250,420],cost:[[55,45],[75,45],[170,80]],shot:[13,26,52].map((e,t)=>({way:"magie",dmg:e,range:5.2+t*.25,every:1.15,speed:7,chain:2}))},{id:"hornet",name:"Hornissennest",short:"Sticht richtig zu",text:"Weniger Sprünge, aber jeder Stich brennt lange nach.",hp:lt(620,1.5),cost:At(260,110),shot:lt(110,2).map((e,t)=>({way:"magie",dmg:e,range:6+t*.2,every:1.1,speed:9,chain:1,burn:[e*.25,3]}))},{id:"swarm",name:"Riesenschwarm",short:"Erwischt alle",text:"Springt auf bis zu acht weitere Nashörner über.",hp:lt(620,1.5),cost:At(260,110),shot:lt(76,2).map((e,t)=>({way:"magie",dmg:e,range:6+t*.2,every:1.15,speed:8,chain:4+t}))}),...Mn({id:"pitch",name:"Pechkessel",short:"Setzt in Brand",text:"Kurze Reichweite, aber was getroffen ist, brennt weiter. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[180,320,520],cost:[[60,50],[80,50],[180,90]],shot:[[5,12],[10,25],[20,52]].map(([e,t],n)=>({way:"magie",dmg:e,range:4.3+n*.25,every:1.5,speed:9,splash:1.1,burn:[t,4]}))},{id:"blaze",name:"Feuersturm",short:"Brennt ganze Flächen ab",text:"Eine Feuerwand vor der Mauer.",hp:lt(760,1.5),cost:At(290,120),shot:lt(88,2).map((e,t)=>({way:"magie",dmg:e*.5,range:5.2+t*.2,every:1.5,speed:9,splash:2.1+t*.12,burn:[e,4]}))},{id:"ember",name:"Ewige Glut",short:"Brennt heiß und lange",text:"Trifft nur wenige, die aber brennen lichterloh. Gut gegen Kolosse und das Urhorn.",hp:lt(760,1.5),cost:At(290,120),shot:lt(185,2).map((e,t)=>({way:"magie",dmg:e*.3,range:5.2+t*.2,every:1.3,speed:10,splash:.8,burn:[e,8]}))}),{id:"shop",name:"Werkstatt",short:"Bessere Türme",text:"Schaltet Katapult, Speerturm, Donnergong, Trommel und Forschung frei. Jede Stufe lässt deine Türme schneller schießen.",size:2,secs:5,most:1,hp:[320,650,1300,2600,5200],cost:[[90,80],[190,110],[480,240],[1300,480],[3200,900]],drill:[1,1.1,1.2,1.32,1.45]},...Mn({id:"cata",name:"Katapult",short:"Trifft ganze Gruppen",text:"Große Brocken treffen ganze Gruppen. Gut gegen Panzer.",size:2,secs:4.5,need:"shop",hp:[300,480,760],cost:[[130,80],[150,70],[320,120]],shot:[34,72,150].map((e,t)=>({way:"wucht",dmg:e,range:7.2+t*.3,every:2.3,speed:8,splash:1.7+t*.1}))},{id:"fire",name:"Brandkatapult",short:"Große Fläche, brennt nach",text:"Brennende Brocken, nach denen alles ringsum weiterbrennt.",hp:lt(1200,1.5),cost:At(620,210),shot:lt(215,2).map((e,t)=>({way:"wucht",dmg:e,range:8+t*.25,every:2.3,speed:8,splash:2.1+t*.1,burn:[e*.3,4]}))},{id:"crush",name:"Felsbrecher",short:"Ein riesiger Brocken",text:"Zerschmettert Panzer und betäubt, was danebensteht.",hp:lt(1300,1.5),cost:At(660,220),shot:lt(470,2).map((e,t)=>({way:"wucht",dmg:e,range:8+t*.25,every:2.7,speed:7,splash:1.3,stun:.5+t*.1}))}),...Mn({id:"spear",name:"Speerturm",short:"Schießt weit und hart",text:"Sehr weit, sehr hart, aber langsam.",size:1,secs:4,need:"shop",hp:[200,340,560],cost:[[150,70],[180,70],[380,130]],shot:[80,170,350].map((e,t)=>({way:"pfeil",dmg:e,range:9+t*.5,every:2.8,speed:20}))},{id:"harpoon",name:"Harpune",short:"Hält die Großen fest",text:"Ein gewaltiger Treffer, der das Ziel ausbremst.",hp:lt(900,1.5),cost:At(730,230),shot:lt(780,2).map((e,t)=>({way:"pfeil",dmg:e,range:10.5+t*.3,every:2.7,speed:20,slow:[.5,2.5]}))},{id:"volley",name:"Speersalve",short:"Drei Ziele auf einmal",text:"Wirft mehrere Speere zugleich, jeden auf ein anderes Ziel.",hp:lt(900,1.5),cost:At(730,230),shot:lt(330,2).map((e,t)=>({way:"pfeil",dmg:e,range:10+t*.3,every:2.5,speed:20,multi:3+Math.floor(t/2)}))}),...Mn({id:"gong",name:"Donnergong",short:"Betäubt alles ringsum",text:"Jeder Schlag trifft und betäubt alle Nashörner in der Nähe. Gehört direkt hinter die Mauer.",size:1,secs:3.5,need:"shop",hp:[240,420,680],cost:[[120,60],[150,70],[320,120]],shot:[18,38,80].map((e,t)=>({way:"wucht",dmg:e,range:3.1+t*.2,every:3.2,speed:0,pulse:!0,stun:.5+t*.15}))},{id:"quake",name:"Bebengong",short:"Schlägt hart zu",text:"Der Boden bebt: viel Schaden auf alle ringsum.",hp:lt(1e3,1.5),cost:At(520,190),shot:lt(190,2).map((e,t)=>({way:"wucht",dmg:e,range:3.8+t*.2,every:2.8,speed:0,pulse:!0,stun:.7}))},{id:"hush",name:"Starrgong",short:"Betäubt am längsten",text:"Danach steht erst einmal alles still.",hp:lt(1e3,1.5),cost:At(500,180),shot:lt(75,2).map((e,t)=>({way:"wucht",dmg:e,range:4.2+t*.25,every:3,speed:0,pulse:!0,stun:1.3+t*.2}))}),...Mn({id:"drum",name:"Trommel",short:"Stärkt Türme daneben",text:"Feuert alle Türme in der Nähe an, auch die der anderen. Von mehreren Trommeln zählt nur die beste.",size:1,secs:3,need:"shop",hp:[200,360,600],cost:[[110,70],[170,80],[360,140]],aura:{reach:4,dmg:[.1,.15,.2]}},{id:"war",name:"Kriegstrommel",short:"Mehr Schaden",text:"Die Türme schlagen viel härter zu.",hp:lt(900,1.5),cost:At(560,200),aura:{reach:4.6,dmg:[.3,.38,.46,.55,.65]}},{id:"hunt",name:"Jagdtrommel",short:"Schneller und weiter",text:"Die Türme schießen schneller und weiter.",hp:lt(900,1.5),cost:At(560,200),aura:{reach:4.6,rate:[.18,.23,.28,.34,.4],range:[.08,.1,.12,.15,.18]}}),{id:"hut",name:"Flickhütte",short:"Repariert von selbst",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[260,420,680,1100,1800],cost:[[70,60],[120,70],[260,120],[700,230],[1700,420]],mend:{share:[.008,.014,.021,.028,.036],reach:5}},{id:"salt",name:"Salzstein",short:"Lockt Nashörner an",text:"Nashörner in der Nähe lecken lieber daran, als euch zu jagen.",size:1,secs:2,most:2,hp:[700,1700,4e3,9500,22e3],cost:[[45,30],[110,50],[260,110],[650,220],[1600,420]],lure:8}],mobs:[{id:"calf",name:"Kalb",hp:42,speed:3.75,size:.36,dmg:9,every:1,gold:5,bite:.5},{id:"rhino",name:"Nashorn",hp:120,speed:3.15,size:.55,dmg:24,every:1.3,gold:11,bite:1},{id:"ram",name:"Rammbock",hp:170,speed:2.9,size:.6,dmg:30,every:1.4,gold:18,bite:1.5},{id:"tank",name:"Panzerbulle",hp:430,speed:2.1,size:.85,dmg:62,every:1.7,gold:38,bite:2,big:!0,soft:{pfeil:.55,wucht:1.35}},{id:"giant",name:"Koloss",hp:1500,speed:1.75,size:1.15,dmg:150,every:2,gold:120,bite:3,big:!0,soft:{pfeil:.8,wucht:1.1}},{id:"boss",name:"Urhorn",hp:5200,speed:2,size:1.6,dmg:300,every:1.9,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.85}}],techs:[{id:"dmg",name:"Scharfe Steine",text:"Türme +18 % Schaden",cost:Pc([[100,40],[240,90],[520,180],[1e3,320]],20)},{id:"wall",name:"Dicke Balken",text:"Gebäude +22 % Haltbarkeit",cost:Pc([[80,80],[200,160],[440,300],[900,520]],20)},{id:"yield",name:"Gute Werkzeuge",text:"Minen und Holz +20 %",cost:Pc([[90,50],[220,110],[460,220]],8)},{id:"boots",name:"Flinke Stiefel",text:"Ihr lauft 9 % schneller",cost:[[60,30],[150,60],[320,120],[700,220]]}]};var Jd=5;var _M=Array.from({length:20},(e,t)=>(t+1)*10);var Kd=[{id:"savanne",name:"Savanne",rock:.1,wood:.24,water:.03},{id:"schlucht",name:"Schlucht",rock:.26,wood:.15,water:0},{id:"oase",name:"Oase",rock:.07,wood:.3,water:.15}],pi=4.5,qb=(e,t="gross")=>Math.round((e<=4?84:e<=6?94:104)*(t==="riesig"?1.35:1)/2)*2;function jd(e,t,n,i="gross"){let s=Kd.find((f)=>f.id===e)??Kd[0],r=lr(n),a=qb(t,i),o=a/2,l=new Uint8Array(a*a),c=new Uint8Array(a*a),h=(f,v)=>v*a+f,u=(f,v)=>f>0&&v>0&&f<a-1&&v<a-1,d=(f,v)=>Math.hypot(f+.5-o,v+.5-o);for(let f=0;f<a;f++)for(let v=0;v<a;v++){let b=h(v,f),y=d(v,f),S=kt(v/7,f/7,n),w=kt(v/5+40,f/5,n+1),p=kt(v/9,f/9+40,n+2);if(c[b]=kt(v/12,f/12,n+3)>.55?1:0,!u(v,f)||Math.min(v,f,a-1-v,a-1-f)<2+kt(v/4,f/4,n+5)*2){l[b]=5;continue}if(y<pi+6){l[b]=y<pi?1:0;continue}if(S>1-s.rock-.16)l[b]=5;else if(p>1-s.water-.12)l[b]=4;else if(w>1-s.wood-.14&&r()<.86)l[b]=6}let m=t+(i==="riesig"?8:5),g=[],_=[];for(let f=a*.26;g.length<m&&f>7;f-=.5)for(let v=0;v<60&&g.length<m;v++){let b=Math.floor(7+r()*(a-14)),y=Math.floor(7+r()*(a-14));if(d(b,y)<pi+11||g.some((S)=>Math.hypot(S.x-b,S.y-y)<Math.max(f,12)))continue;g.push({x:b,y,r:3.4+r()*1.5,kind:g.length%3,gates:[],inner:[]})}for(let f of g){let v=Math.atan2(o-f.y,o-f.x)+(r()-.5)*2.2,b=(.95+r()*.75)/f.r,y=f.kind===1?v+Math.PI*(.7+r()*.5):null;for(let T=Math.floor(f.y-f.r-4);T<=f.y+f.r+4;T++)for(let I=Math.floor(f.x-f.r-4);I<=f.x+f.r+4;I++){if(!u(I,T))continue;let R=h(I,T),P=I-f.x,U=T-f.y,L=Math.hypot(P,U),B=Math.atan2(U,P),W=f.r+(kt(Math.cos(B)*2+9,Math.sin(B)*2+9,n+f.x)-.5)*1.3,z=(X,J)=>X!==null&&Math.abs(Math.atan2(Math.sin(B-X),Math.cos(B-X)))<J*(f.r/Math.max(L,1)),Q=z(v,b)||z(y,b*.72);if(L<W)l[R]=0,c[R]=2,f.inner.push(R);else if(L<W+1.7)if(Q){if(l[R]=0,L<W+1)f.gates.push(R)}else l[R]=f.kind===2&&Math.sin(B*3+f.x)>.1?6:5;else if(Q&&L<W+4)l[R]=0;else if(L<W+3.6&&l[R]===0&&r()<.5)l[R]=6}let S=f.inner.filter((T)=>{let I=T%a,R=Math.floor(T/a);return[T+1,T+a,T+a+1].every((P)=>f.inner.includes(P))&&(I-f.x)*Math.cos(v)+(R-f.y)*Math.sin(v)<.5}).sort((T,I)=>(T%a-f.x)*Math.cos(v)+(Math.floor(T/a)-f.y)*Math.sin(v)-(I%a-f.x)*Math.cos(v)-(Math.floor(I/a)-f.y)*Math.sin(v)),w=S[Math.min(S.length-1,1)]??h(f.x,f.y),p=w%a,M=Math.floor(w/a);_.push([p,M]);for(let T of[w,w+1,w+a,w+a+1])l[T]=7;f.inner=f.inner.filter((T)=>l[T]===0)}for(let f=0,v=0;f<(i==="riesig"?9:6)&&v<600;v++){let b=Math.floor(6+r()*(a-12)),y=Math.floor(6+r()*(a-12)),S=[h(b,y),h(b+1,y),h(b,y+1),h(b+1,y+1)];if(d(b,y)<pi+7||S.some((w)=>l[w]!==0||c[w]===2)||_.some(([w,p])=>Math.hypot(w-b,p-y)<9))continue;_.push([b,y]),f++;for(let w of S)l[w]=7}Hd(l,a,h(Math.floor(o),Math.floor(o)),g.map((f)=>f.inner[0]??h(f.x,f.y)));for(let f of g)Gd(l,a,h(Math.floor(o),Math.floor(o)),f);let x=Array.from({length:Math.max(8,t)},(f,v)=>{let b=v/Math.max(8,t)*Math.PI*2;return[o+Math.cos(b)*(pi+3.4),o+Math.sin(b)*(pi+3.4)]});return{w:a,h:a,tiles:l,zone:c,veins:_,sockets:[],spots:g,starts:x,doors:[[o,o]]}}var Ba="#1d1612",$b="#dfe6ec",Bn=(e)=>{e(1),e(-1)},Dc=(e,t,n)=>e.stone[t>=n?4:t+1];function Qd(e,t,n,i,s,r,a){let o=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;Bn((c)=>{e.box(t,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*o,0,0]});for(let h of[-1,1])e.rod([s+h*t/2,0,r+c*(n/2+.03)],[s+h*t/2,i+.12,r-c*.05],.03,.025,a.woodDark)}),e.rod([s-t/2-.08,i+.03,r],[s+t/2+.08,i+.03,r],.03,.03,a.woodLight)}function ef(e,t,[n,i,s],r,a=22,o=r.woodDark){let l={part:a,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;e.box(.09,6.4*t/10,.09,o,n+Math.cos(h)*t,i+Math.sin(h)*t,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)e.box(t*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});e.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var Lc=(e,t,n,i,s)=>{e.brick(.36,.2,.28,s.iron,t,.21,n,{},.03);for(let r of[-.11,.11])Bn((a)=>e.cyl(.065,.065,.04,8,"#39424c",t+r,.07,n+a*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)e.rock(.08,"#ffcf3f",t-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function za(e,t,n){let i=ka(n),[s,r,a]=Dc(e,t-1,2);if(t===0)return Bn((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,e.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,e.woodLight)),i.cyl(.1,.1,.8,8,e.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,e.woodLight).cyl(.13,.1,.18,9,e.woodLight,0,.45,0),Lc(i,.74,.1,2,e),i;let o=t>1,l=.72+t*.06;if(i.box(.1,l-.12,.5,Ba,.5,(l-.12)/2,0),o)Bn((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,a,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else Bn((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,e.woodDark)),i.brick(.14,.12,.84,e.wood,.5,l+.02,0).roof(.5,.96,.24,e.woodLight,.36,l+.08,0);let c=1.16+t*.18,h=.2+t*.03,u=t>2?e.gold:e.woodDark;for(let d of[-.72,-.22])Bn((m)=>i.rod([d,.1,m*.34],[-.47,c,m*.15],.055,.045,o?e.wood:e.woodDark));i.box(.5,.05,.05,e.woodLight,-.47,c*.55,.26).box(.5,.05,.05,e.woodLight,-.47,c*.55,-.26);for(let d of t>2?[-.1,.1]:[0])ef(i,h,[-.47,c+.05,d],e,22,u);if(t>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,e.gold,-.47,.32,0,{glow:.1},.02);if(Bn((d)=>i.box(.5,.03,.03,e.iron,.78,.02,d*.1)),Lc(i,.78,0,2+t*2,e),t>1)Lc(i,.66,.66,t*2,e);return i}function Nc(e,t){let n=new ze,[i,s,r]=Dc(e,t,9),a=[t?.52:.1,.5+t*.06,t?-.3:-.2],o=.3+t*.07,l={part:22,pivot:a},c=t>1?.14:.07;if(t>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(t)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?e.wood:e.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(o,o,.03,20,$b,...a,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,t>1?e.gold:e.iron,...a,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",a[0]+Math.cos(d)*o,a[1]+Math.sin(d)*o,a[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,e.wood,a[0],a[1]-.06,a[2]+.15).brick(.8,.12,.17,e.wood,a[0],a[1]-.06,a[2]-.15);for(let u of[-.3,.3])Bn((d)=>n.rod([a[0]+u,0,a[2]+d*.24],[a[0]+u,a[1]-.08,a[2]+d*.14],.04,.04,e.woodDark));if(n.cyl(.1,.1,.7,9,e.woodLight,a[0]-.16,a[1]+.08,a[2]+.15,{rot:[0,0,1.571]}),t===0)Qd(n,.8,.8,.62,-.45,-.3,e);if(t===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,e.woodDark);n.roof(1.16,1.26,.42,e.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(t===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,Ba,.145,.43,-.3).brick(.06,.08,.76,e.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),ef(n,.34,[-.36,.52,.4],e,22,e.gold);let h=[[3,0],[2,1],[1,2]].slice(0,t+1);for(let[u,d]of h)for(let m=0;m<u;m++)n.cyl(.105,.105,.8,8,(m+d)%2?e.woodLight:e.wood,.3,c+.1+d*.18,.66+(m-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function tf(e,t){let n=new ze,[i,s,r]=Dc(e,t,9);if(t===0)Qd(n,1.3,1.3,.98,-.15,0,e),n.box(.02,.6,.4,Ba,.3,.32,0).brick(.34,.26,.5,e.wood,.68,.13,.55).cyl(.13,.13,.3,9,e.woodLight,.7,.15,-.55);if(t===1){n.cyl(.7,.76,.66,12,e.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let a=0;a<8;a++){let o=a/8*6.283+.39;n.rod([-.1+Math.cos(o)*.77,0,Math.sin(o)*.77],[-.1+Math.cos(o)*.72,.68,Math.sin(o)*.72],.05,.045,e.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,Ba,.66,.26,0).brick(.06,.06,.46,e.woodDark,.68,.52,0)}if(t===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,e.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),Bn((a)=>n.box(.04,.24,.2,"#ffd985",.505,.55,a*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,e.iron,.74,.36,-.5).brick(.2,.24,.2,e.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,e.woodDark).brick(.05,.3,.36,e.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,e.woodDark,.895,.79,.72).box(.03,.08,.2,t>1?e.gold:e.iron,.9,.9,.72),n}function nf(e,t){let n=new ze,[i,s,r]=e.stone[t>2?4:t+1];if(t<2){let l=3+t*2;n.rod([-.48,.34,0],[.48,.34,0],.07,.07,e.woodDark,{},7);for(let c=0;c<l;c++){let h=((c+.5)/l-.5)*.92;Bn((u)=>n.rod([h,0,u*.42],[h+.02,.62,-u*.3],.05,.045,c%2?e.wood:e.woodLight).rod([h+.02,.61,-u*.29],[h+.03,.82,-u*.52],.045,.004,"#efd2a0"))}if(t)n.brick(.98,.16,.5,"#8b6a42",0,.06,0,{},.05);return n}if(n.brick(.98,.14,.98,r,0,.07,0,{},.03).brick(.86,.3,.86,i,0,.26,0,{},.04).brick(.92,.07,.92,s,0,.42,0,{},.02),t>2)n.brick(.9,.05,.9,e.gold,0,.35,0,{glow:.1},.02);let a=t>2?"#f3f7fb":"#cfd9e2",o=t>2?.6:.44;for(let[l,c]of[[0,0],[.28,.28],[-.28,.28],[.28,-.28],[-.28,-.28]])n.cyl(.085,.1,.06,6,e.iron,l,.47,c).cone(.07,o,5,e.iron,l,.49+o/2,c,{top:a});for(let l=0;l<8;l++){let c=l/8*6.283+.2;n.rod([Math.cos(c)*.38,.26,Math.sin(c)*.38],[Math.cos(c)*(.66+t*.02),.44,Math.sin(c)*(.66+t*.02)],.05,.004,a)}return n}var Uc=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function sf(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let T of e)for(let I of[T.a,T.b])for(let R=0;R<3;R++){let P=Math.max(...T.r)*(R===2?Math.max(1,T.wide??1):1)+s+i*2;o[R]=Math.min(o[R],I[R]-P),l[R]=Math.max(l[R],I[R]+P)}o[1]=Math.max(o[1],-i*2);let c=10,h=new Float64Array(n*c);e.forEach((T,I)=>{let R=T.wide??1,P=T.b[0]-T.a[0],U=T.b[1]-T.a[1],L=(T.b[2]-T.a[2])/R;h.set([...T.a,P,U,L,1/(P*P+U*U+L*L||1),T.r[0],T.r[1]-T.r[0],1/R],I*c)});let u=(T,I,R)=>{let P=1e9;for(let L=0;L<n;L++){let B=L*c,W=T-h[B],z=I-h[B+1],Q=(R-h[B+2])*h[B+9],X=h[B+3],J=h[B+4],be=h[B+5],ce=(W*X+z*J+Q*be)*h[B+6];ce=ce<0?0:ce>1?1:ce;let ee=W-X*ce,re=z-J*ce,fe=Q-be*ce,Te=Math.sqrt(ee*ee+re*re+fe*fe)-h[B+7]-h[B+8]*ce;if(a[L]=Te,Te<P)P=Te}let U=0;for(let L=0;L<n;L++)if(a[L]-P<s*6)U+=Math.exp((P-a[L])/s);return P-s*(Math.log(U)-.2)+(r?r*Uc(T*1.4,I*2.6,R*2.6):0)},d=[0,1,2].map((T)=>Math.ceil((l[T]-o[T])/i/4)*4+1),[m,g,_]=d,x=new Float32Array(m*g*_),f=(T,I,R)=>(R*g+I)*m+T;for(let T=0;T<_;T+=4)for(let I=0;I<g;I+=4)for(let R=0;R<m;R+=4){let P=u(o[0]+(R+1.5)*i,o[1]+(I+1.5)*i,o[2]+(T+1.5)*i),U=Math.abs(P)<i*4.2+r;for(let L=T;L<Math.min(_,T+4);L++)for(let B=I;B<Math.min(g,I+4);B++)for(let W=R;W<Math.min(m,R+4);W++)x[f(W,B,L)]=U?u(o[0]+W*i,o[1]+B*i,o[2]+L*i):P}let v={pos:[],nrm:[],col:[],part:[],idx:[]},b=new Int32Array(m*g*_).fill(-1),y=e.map((T)=>new Ue(T.c)),S=new Ue(t.belly??"#888"),w=new Ue(t.back??"#888"),p=new Ue;for(let T=0;T<_-1;T++)for(let I=0;I<g-1;I++)for(let R=0;R<m-1;R++){let P=0,U=0,L=0,B=0,W=(ae)=>x[f(R+(ae&1),I+(ae>>1&1),T+(ae>>2))];for(let ae=0;ae<8;ae++)for(let D of[1,2,4]){if(ae&D)continue;let j=W(ae),q=W(ae|D);if(j<0===q<0)continue;let le=j/(j-q);P+=(ae&1)+(D===1?le:0),U+=(ae>>1&1)+(D===2?le:0),L+=(ae>>2)+(D===4?le:0),B++}if(!B)continue;let z=o[0]+(R+P/B)*i,Q=o[1]+(I+U/B)*i,X=o[2]+(T+L/B)*i;b[f(R,I,T)]=v.pos.length/3,v.pos.push(z,Math.max(0,Q),X);let J=0,be=0,ce=0;for(let ae=0;ae<8;ae++){let D=W(ae);J+=ae&1?D:-D,be+=ae&2?D:-D,ce+=ae&4?D:-D}let ee=Math.hypot(J,be,ce)||1;J/=ee,be/=ee,ce/=ee,v.nrm.push(J,be,ce),u(z,Q,X);let re=0,fe=0,Te=0,Fe=0,Se=0,tt=-1,$e=0,Ne=Math.min(...a),Ke=new Map;for(let ae=0;ae<n;ae++){let D=Math.exp((Ne-a[ae])/(s*.8));if(D<.01)continue;re+=D,fe+=y[ae].r*D,Te+=y[ae].g*D,Fe+=y[ae].b*D;let j=e[ae];if(!j.part){Se+=D;continue}let q=j.part+"|"+j.pivot.join(),le=(Ke.get(q)??0)+D;if(Ke.set(q,le),le>$e)$e=le,tt=ae}p.setRGB(fe/re,Te/re,Fe/re);let ne=Math.min(1,Se/re+.35);p.lerp(w,Math.max(0,be-.35)*.85*ne).lerp(S,Math.max(0,-be-.1)*.8*ne);let he=1+Uc(z*3.1+2,Q*3.7,X*3.3)*.16+Uc(z*.9,Q*1.3+1,X)*.14,ue=1-Math.max(0,-be)*.22;if(v.col.push(p.r*he*ue,p.g*he*ue,p.b*he*ue),tt<0)v.part.push(0,0,0,0);else{let ae=e[tt];v.part.push(...ae.pivot,ae.part+.98*($e/($e+Se)))}}let M=(T,I,R,P,U)=>{if(T<0||I<0||R<0||P<0)return;if(U)v.idx.push(T,R,I,I,R,P);else v.idx.push(T,I,R,I,P,R)};for(let T=1;T<_-1;T++)for(let I=1;I<g-1;I++)for(let R=1;R<m-1;R++){let P=x[f(R,I,T)]<0;if(P!==x[f(R+1,I,T)]<0)M(b[f(R,I-1,T-1)],b[f(R,I,T-1)],b[f(R,I-1,T)],b[f(R,I,T)],!P);if(P!==x[f(R,I+1,T)]<0)M(b[f(R-1,I,T-1)],b[f(R,I,T-1)],b[f(R-1,I,T)],b[f(R,I,T)],P);if(P!==x[f(R,I,T+1)]<0)M(b[f(R-1,I-1,T)],b[f(R,I-1,T)],b[f(R-1,I,T)],b[f(R,I,T)],!P)}return v}function bs(e){let{bulk:t,head:n}=e,i=[.42,.66,0],s={part:3,pivot:i},r=[],a=.42*e.leg,o=(u,d,m,g,_={})=>r.push({a:[u[0],u[1]+a-.42,u[2]],b:[d[0],d[1]+a-.42,d[2]],r:[m,g],c:e.hide,..._});o([.3,.7,0],[-.1,.66,0],.32*t,.33*t,{wide:1.02}),o([-.1,.66,0],[-.52,.7,0],.33*t,.29*t,{wide:1.02}),o([.38,.95,0],[.16,.97,0],.18*t,.13*t),o([-.5,.86,0],[-.62,.84,0],.16*t,.13*t),o([.42,.74,0],[.76,.68,0],.25*n,.185*n,s),o([.76,.66,0],[1.14,.5,0],.18*n,.118*n,{...s,wide:1.06}),o([1.12,.49,0],[1.26,.4,0],.13*n,.1*n,{...s,wide:1.25}),o([.8,.54,0],[1.14,.37,0],.14*n,.085*n,{...s,c:e.belly});for(let u of[-1,1]){let d={part:u>0?1:2,pivot:[.3,.6*e.leg,0]},m={part:u>0?2:1,pivot:[-.48,.6*e.leg,0]},g=(_,x,f)=>{r.push({a:[_,.62*e.leg,u*.2*t],b:[_+.02,.3*e.leg,u*.21*t],r:[f*1.45,f],c:e.hide,...x},{a:[_+.02,.3*e.leg,u*.21*t],b:[_+.03,.09,u*.21*t],r:[f,f*.95],c:e.hide,...x})};g(.3,d,.112*Math.sqrt(t)),g(-.48,m,.12*Math.sqrt(t))}let l=new ze().skin(sf(r,{cell:e.cell??.058,blend:.045,belly:e.belly,back:e.back})),c=a-.42,h=s;for(let u of[-1,1]){l.cone(.085,.3,7,e.hide,.68,.94+c+(n-1)*.15,u*.16*n,{...h,rot:[u*.42,0,.2],s:[.55,1,1]}).cone(.055,.2,6,"#b98a7a",.712,.925+c+(n-1)*.15,u*.165*n,{...h,rot:[u*.42,0,.2],s:[.5,1,1]}),l.ball(.036*n,e.eye??"#16100c",.95,.655+c,u*.15*n,{...h,glow:e.eye?1:0}).ball(.05*n,e.back,.94,.69+c,u*.14*n,{...h,s:[1.3,.55,.8]}),l.ball(.02,"#2a201b",1.32,.44+c,u*.06*n,h);for(let[d,m]of[[.33,u>0?1:2],[-.45,u>0?2:1]])for(let g of[-1,0,1])l.ball(.04,"#cfc4b2",d+.095-Math.abs(g)*.02,.045,u*.21*t+g*.065,{part:m,pivot:[d-.03,.6*e.leg,0],s:[.9,.9,.9]})}if(l.rod([-.8,.84+c,0],[-.94,.5+c,0],.03,.018,e.hide,{part:4,pivot:[-.8,.84+c,0]}).cone(.045,.15,5,"#2b211b",-.95,.45+c,0,{part:4,pivot:[-.8,.84+c,0],rot:[0,0,3]}),l.horn([1.2,.54+c,0],[.5,1,0],[-.8,.35,0],e.h1*1.35,.105*n*Math.min(1.3,.6+e.h1),e.horn,e.tip,h),e.h2)l.horn([1.02,.66+c,0],[.3,1,0],[-.5,.2,0],e.h2*1.3,.08*n*Math.min(1.3,.7+e.h2),e.horn,e.tip,h);return e.extra?.(l,h),lf(l,e.scale)}var lf=(e,t)=>{let n=e.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*t,i.getY(r)*t,i.getZ(r)*t),s.setXYZW(r,s.getX(r)*t,s.getY(r)*t,s.getZ(r)*t,s.getW(r));return Object.assign(new ze,{build:()=>n})},cf={calf:()=>bs({hide:"#b39d8c",back:"#c8b29e",belly:"#dcc8b4",horn:"#8a7a66",tip:"#d8ccb4",h1:.14,h2:0,bulk:.9,head:1.22,leg:.95,scale:.55,cell:.07}),rhino:()=>bs({hide:"#7f7a78",back:"#9a9592",belly:"#b3a79d",horn:"#6a5c4b",tip:"#e2d6bd",h1:.42,h2:.2,bulk:1,head:1,leg:1,scale:.82}),ram:()=>bs({hide:"#9a5a3c",back:"#b4714c",belly:"#cf9f7c",horn:"#3b2a22",tip:"#ffd9a0",h1:.7,h2:.26,bulk:.94,head:1.05,leg:1.08,scale:.9,extra:(e,t)=>{for(let n of[-1,1]){e.box(.3,.035,.02,"#ffe9c9",.9,.58,n*.172,{...t,rot:[0,0,-.45]}).box(.24,.035,.02,"#d33a26",.86,.52,n*.178,{...t,rot:[0,0,-.45]});for(let i of[-.1,-.3,-.5])e.box(.05,.3,.02,"#d33a26",i,.79,n*.275,{rot:[n*.45,0,.25]})}}}),tank:()=>bs({hide:"#5b646e",back:"#6e7985",belly:"#8b8f93",horn:"#2e3338",tip:"#c9d3dc",h1:.46,h2:.3,bulk:1.16,head:1.1,leg:.84,scale:1.18,cell:.066,extra:(e,t)=>{for(let[n,i]of[[.3,.43],[-.06,.465],[-.42,.43]]){e.add(Yb(i,.33),"#8fa0ae",n,.58,0,{jitter:.1});for(let s of[-1.1,-.55,0,.55,1.1])e.ball(.026,"#d9e4ec",n+.11,.58+Math.cos(s)*(i+.015),Math.sin(s)*(i+.015))}e.brick(.3,.05,.3,"#8fa0ae",.84,.86,0,{...t,rot:[0,0,-.42]});for(let n of[.3,-.06,-.42])e.cone(.05,.17,5,"#dfe8ee",n,1.1,0)}}),giant:()=>bs({hide:"#6f6a5c",back:"#7d8a4e",belly:"#8d8470",horn:"#584a38",tip:"#efe2c4",h1:.66,h2:.4,bulk:1.2,head:1.05,leg:.95,scale:1.58,cell:.06,extra:(e)=>{for(let[t,n,i]of[[.25,.12,.13],[-.1,-.14,.16],[-.4,.08,.14],[.05,.18,.1]])e.ball(i,"#6d8a35",t,1-Math.abs(n)*.25,n,{top:"#a9c254",s:[1.2,.55,1.1]});e.rod([-.12,1.05,-.05],[-.16,1.36,-.06],.03,.02,"#6b4c33").ball(.16,"#5f7d2e",-.16,1.42,-.06,{top:"#a9c254",s:[1,.75,1]});for(let t of[-1,1])e.rock(.12,"#8f8a7c",-.3,.72,t*.4).rock(.1,"#8f8a7c",.12,.85,t*.35)}}),boss:()=>bs({hide:"#3a2b2e",back:"#4d3538",belly:"#5c4040",horn:"#1b1416",tip:"#ff7a2a",h1:.95,h2:.55,bulk:1.18,head:1.14,leg:.98,scale:2.15,cell:.055,eye:"#ffb43a",extra:(e,t)=>{for(let n of[-1,1]){e.horn([.78,.84,n*.16],[.1,.8,n*.8],[.7,.3,0],.5,.07,"#1b1416","#ff7a2a",t);for(let[i,s,r,a]of[[.1,.78,.385,.5],[-.2,.6,.415,-.6],[-.45,.8,.345,.3],[.32,.55,.375,-.3]])e.box(.2,.028,.02,"#ff6a1e",i,s,n*r*.93,{glow:1.1,rot:[n*-.2,0,a]})}for(let n=0;n<6;n++)e.cone(.07,.24-Math.abs(n-2)*.025,5,"#1b1416",.4-n*.2,1.12-Math.abs(n-1.5)*.02,0,{rot:[0,0,.35]})}})};function Yb(e,t){let n=new ze;for(let s=0;s<9;s++){let r=-1.35+s/8*2.7;n.box(t,.045,e*.36,"#ffffff",0,Math.cos(r)*e,Math.sin(r)*e,{rot:[r,0,0]})}return n.build()}var pr="#9a6a3c",Rt="#7d5230",wn="#b98a55",Zb="#a39a8c",Fc="#8a8276",Ct="#77838f",gt="#ffc640",Ha="#d8c08a",kc="#8d7863",vt={stone:[["#c7ad84","#dcc7a1","#a48a66"],["#c7ad84","#dcc7a1","#a48a66"],["#aaa79c","#c8c5ba","#85827a"],["#8b97a6","#afbac7","#66717f"],["#596375","#788498","#3f4756"]],wood:"#a06d3f",woodLight:"#c6945c",woodDark:"#754c2c",iron:"#5f6b78",gold:"#f2b93c"},Jb=(e,t)=>e?bc(vt,e,t):kd(vt,t),De={part:20,pivot:[0,0,0]},vs={sling(e){let t=new ze,n=vn(t,vt,e,.8),i=1+e*.07,s=e>3?gt:Ct;t.cyl(.11,.14,.1,8,e>1?s:Rt,0,n+.05,0,De).rod([0,n,0],[0,n+.34*i,0],.065,.055,Rt,De,8);for(let r of[-1,1])if(t.rod([0,n+.3*i,0],[.05,n+.66*i,r*.26*i],.058,.042,wn,De,8).rod([.05,n+.62*i,r*.25*i],[-.28,n+.45*i,0],.018,.018,"#5b2c2c",De),e>1)t.cyl(.056,.056,.07,8,s,.045,n+.6*i,r*.235*i,De);return t.rock(.1*i,"#8b8379",-.28,n+.45*i,0,De)},mud(e){let t=new ze,n=vn(t,vt,e,.58,.4),i=e>1?gt:Ct;t.cyl(.33,.25,.38+e*.05,12,Rt,0,n+.2,0,De);for(let s of[.12,.32+e*.04])t.cyl(.29+s*.14,.28+s*.14,.05,12,i,0,n+s,0,De);return t.cyl(.28,.28,.04,12,"#4e3019",0,n+.39+e*.05,0,De).rock(.07,"#6b4324",.08,n+.42+e*.05,.08,De).rod([.1,n+.26,0],[.58,n+.5,0],.1,.15,i,De,10).cyl(.11,.11,.02,10,"#2a1a0e",.59,n+.505,0,{...De,rot:[0,0,-1.11]})},spear(e){let t=new ze,n=vn(t,vt,Math.min(4,e+1),1.02,.35),i=1+e*.08,s=e>2?gt:Ct;t.cyl(.13,.18,.2,8,Ct,0,n+.1,0,De).brick(.98*i,.11,.16,pr,.03,n+.26,0,De).brick(.14,.17,.3,s,.34*i,n+.28,0,De);for(let r of[-1,1]){let a=[.36*i,n+.3,r*.08];for(let o=1;o<=3;o++){let l=o/3,c=[(.36-.24*l*l)*i,n+.3+l*.05,r*(.08+.48*l)*i];t.rod(a,c,.055-o*.008,.048-o*.008,e>1?s:Rt,De,7),a=c}t.rod(a,[-.34,n+.34,0],.012,.012,Ha,De)}t.rod([-.36,n+.36,0],[.62*i,n+.36,0],.027,.027,wn,De).cone(.07,.22,6,e>2?gt:"#dfe8f0",.72*i,n+.36,0,{...De,rot:[0,0,-1.57]});for(let r of[-1,1])t.box(.15,.012,.08,"#ffffff",-.28,n+.36,r*.045,{...De,team:1,rot:[r*.5,0,0]});return t},cata(e,t){let n=new ze,i=1+e*.05,s=e>0,[r,a,o]=vt.stone[Math.min(4,e+1)];if(!s)for(let l=0;l<7;l++)n.brick(1.78,.14,.235,l%2?pr:wn,0,.1,(l-3)*.245,{},.025);else{n.brick(1.84,.16,1.84,o,0,.08,0,{},.04).brick(1.72,.08,1.72,r,0,.18,0,{},.03);for(let l of[-1,1])for(let c of[-.3,.3])n.brick(.36,.2,.14,a,c,.3,l*.82,{},.03).brick(.14,.2,.36,a,l*.82,.3,c,{},.03)}for(let[l,c]of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]]){let h=.42+e*.1;if(n.brick(.26,h,.26,s?r:Rt,l,h/2,c,{},.03).brick(.3,.07,.3,"#ffffff",l,h+.03,c,{team:1},.025),e>2)n.cone(.1,.16,4,gt,l,h+.14,c,{rot:[0,.785,0]})}for(let l of[-1,1]){n.brick(1.3,.15,.13,pr,0,.42,l*.34,De).rod([.28,.45,l*.34],[.05,1.06*i,l*.3],.07,.055,Rt,De).rod([-.42,.45,l*.34],[.02,1.04*i,l*.3],.055,.045,Rt,De);for(let c of[-.46,.46])n.cyl(.24,.24,.09,12,wn,c,.34,l*.46,{...De,rot:[1.571,0,0]}).cyl(.07,.07,.12,8,Ct,c,.34,l*.46,{...De,rot:[1.571,0,0]})}return n.rod([.03,1.02*i,-.36],[.03,1.02*i,.36],.05,.05,Ct,De).rod([.32,.62,0],[-.72,1.34*i,0],.06,.05,wn,De).cyl(.2,.13,.13,9,e>2?gt:Ct,-.76,1.4*i,0,De).rock(t==="crush"?.3:.17,t==="fire"?"#ff7a22":"#7d756c",-.77,(t==="crush"?1.6:1.52)*i,0,t==="fire"?{...De,glow:.8}:De).brick(.34,.34,.42,e>2?"#4b545e":Fc,.38,.6,0,De),n},thorn:(e)=>Sn(nf(vt,Math.min(3,e)),e-3,.47,.42),mine:(e)=>za(vt,e,kc),saw:(e)=>Nc(vt,e),shop(e){let t=new ze,[n,i,s]=vt.stone[e?Math.min(4,e+1):1],r=e?n:Rt,a=.8+e*.14,o=.12+a,l=e>1?gt:Ct,c=o+.24;if(t.brick(1.8,.14,1.7,e?s:Fc,0,.07,0).brick(1.5,a,1.35,e>1?i:"#d9c29a",-.05,.1+a/2,0),e)t.brick(1.56,.36,1.41,n,-.05,.3,0,{},.03);for(let[u,d]of[[-.8,-.68],[.7,-.68],[-.8,.68],[.7,.68]]){let m=e?.2:.14;if(t.brick(m,a+.1,m,r,u,.12+a/2,d),e>1)t.cone(.1,.2,4,gt,u*1.06,o+.14,d*1.1,{rot:[0,.785,0]})}t.roof(1.8,1.75,.72,"#efe6d6",-.05,o,0,{team:.9}),t.box(.05,.56,.4,Rt,.74,.42,.28).box(.05,.28,.3,"#ffd985",.74,.62,-.3,{glow:.5});for(let[u,d]of e?[[-.5,-.35],[-.5,.35]]:[[-.5,-.35]]){let m=o+.33+e*.08;if(t.brick(.3,1.1,.3,e?n:Zb,u,m,d),e)t.brick(.38,.1,.38,l,u,m+.52,d);t.ball(.1,"#ff8a3a",u,m+.59,d,{glow:.9,part:24,pivot:[u,m+.53,d]})}if(e>1)t.brick(.44,.5,.44,n,.2,o+.72,0).box(.02,.2,.18,"#ffd985",.43,o+.78,0,{glow:.6}).cone(.42,.42,4,"#efe6d6",.2,o+1.17,0,{rot:[0,.785,0],team:.9}).ball(.07,gt,.2,o+1.42,0);let h=.26+e*.03;t.cyl(h,h,.09,8,l,.82,c,0,{rot:[0,0,1.571],part:0});for(let u=0;u<8;u++){let d=u/8*6.283;t.box(.09,.1,.09,l,.82,c+Math.cos(d)*(h+.02),Math.sin(d)*(h+.02),{rot:[d,0,0]})}return t.cyl(.09,.09,.11,8,e>1?Ct:gt,.82,c,0,{rot:[0,0,1.571]})},hut:(e)=>Sn(tf(vt,Math.min(2,e)),e-2,.8,.14),salt(e){let t=new ze;t.cyl(.42,.48,.16,8,e>1?gt:Fc,0,.08,0,{jitter:.1});for(let[n,i,s,r]of[[0,0,.85,.24],[.22,.14,.52,.16],[-.2,.18,.44,.15],[-.1,-.24,.58,.16],[.2,-.16,.4,.13]])t.cyl(r*.45,r,s*(1+e*.15),6,"#f3d9e0",n,.14+s*(1+e*.15)/2,i,{top:"#ffffff",rot:[i*.6,n*9,-n*.6],glow:.14});return t}};function Sn(e,t,n,i){for(let s=0;s<Math.min(4,t);s++){let r=Math.PI/4+s*Math.PI/2,a=Math.cos(r)*n*1.3,o=Math.sin(r)*n*1.3;e.cyl(.035,.06,.24,6,gt,a,i+.1,o,{glow:.15}).ball(.085,t>3?"#8fe6ff":gt,a,i+.27,o,{glow:t>3?1:.3})}return e}function fn(e,t,n,i=.37){let s=vn(e,vt,t<2?3:4,n+t*.05-(t<2?0:.12),i);return Sn(e,t,.36,s+.2),s}var fr=(e,t,n,i,s,r={})=>{for(let[a,o,l]of[[0,0,1],[.5,.25,.7],[-.45,.3,.75],[.05,-.5,.65]])e.cone(.11*s,.42*s*l,6,"#ff7a22",t+a*.22*s,n+.2*s*l,i+o*.22*s,{...r,glow:.9,top:"#ffd94a",part:24,pivot:[t,n,i]});return e},Bc=(e,t,n,i,s,r="#dba63c",a="#f2cd6a")=>([[.26,0],[.3,.12],[.29,.24],[.23,.36],[.14,.47]].forEach(([o,l],c)=>e.cyl(o*s*.86,o*s,.13*s,12,c%2?a:r,t,n+(l+.07)*s,i)),e.cyl(.075*s,.075*s,.03,9,"#2b1a0c",t+.285*s,n+.16*s,i,{rot:[0,0,-1.571]}),e),hf=(e,t,n,i)=>e.ball(.045,"#ffcf3a",t,n,i,{s:[1.4,1,1]}).ball(.032,"#2b2118",t-.05,n,i).box(.03,.01,.13,"#ffffff",t,n+.045,i),zc=(e,t,n,i)=>{for(let s=0;s<t;s++){let r=s*2.4;hf(e,Math.cos(r)*n,i+s%3*.13,Math.sin(r)*n)}return e};function uf(e,t,n,i,s="#1c1512"){e.cyl(.3*n,.2*n,.3*n,12,"#39342f",0,t+.3*n,0,De).cyl(.33*n,.33*n,.06,12,i,0,t+.46*n,0,De).cyl(.27*n,.27*n,.03,12,s,0,t+.48*n,0,De);for(let r of[-1,1])e.rod([0,t,r*.36*n],[0,t+.5*n,r*.36*n],.045,.04,Rt,De)}function Hc(e,t,n,i,s,r=0){for(let a of[-1,1])e.rod([0,t,a*.4],[0,t+.92*s,a*.36],.055,.045,Rt,{},7);e.brick(.12,.1,1,wn,0,t+.94*s,0),e.cyl(.31*s,.31*s,.06,18,n,0,t+.5*s,0,{rot:[0,0,1.571],glow:r}).cyl(.34*s,.34*s,.035,18,i,0,t+.5*s,0,{rot:[0,0,1.571]}).cyl(.12*s,.12*s,.1,12,i,0,t+.5*s,0,{rot:[0,0,1.571],glow:r})}function Gc(e,t,n,i,s="#f0e0c0"){e.cyl(.36*n,.3*n,.44*n,14,"#ffffff",0,t+.24*n,0,{team:.85}).cyl(.37*n,.37*n,.05,14,i,0,t+.44*n,0).cyl(.33*n,.33*n,.05,14,i,0,t+.05,0).cyl(.33*n,.33*n,.02,14,s,0,t+.475*n,0);for(let r=0;r<7;r++){let a=r/7*6.283;e.rod([Math.cos(a)*.37*n,t+.43*n,Math.sin(a)*.37*n],[Math.cos(a+.45)*.32*n,t+.07,Math.sin(a+.45)*.32*n],.014,.014,Ha)}for(let r of[-1,1])e.rod([-.1,t+.5*n,r*.1],[-.42,t+.78*n,r*.26],.022,.022,wn).ball(.055,Rt,-.08,t+.5*n,r*.09)}var rf=(e,t,n,i,s)=>{e.rod([0,t,n],[0,t+.3*i,n],.055,.05,Rt,De,7);for(let r of[-1,1])e.rod([0,t+.28*i,n],[.05,t+.6*i,n+r*.16*i],.048,.036,wn,De,7).rod([.05,t+.57*i,n+r*.155*i],[-.26,t+.42*i,n],.016,.016,"#5b2c2c",De).cyl(.048,.048,.06,7,s,.045,t+.54*i,n+r*.145*i,De)};Object.assign(vs,{bees(e){let t=new ze,n=vn(t,vt,e,.5,.36);return Bc(t,0,n,0,1.12+e*.1),zc(t,2+e*2,.45,n+.35)},pitch(e){let t=new ze,n=vn(t,vt,e,.52,.38);return fr(t,0,n,0,.55),uf(t,n+.06,1+e*.08,e>1?gt:Ct),t},gong(e){let t=new ze,n=vn(t,vt,e,.34,.4);return Hc(t,n,"#d9a441","#9a6a28",1+e*.07),t},drum(e){let t=new ze,n=vn(t,vt,e,.3,.4);return Gc(t,n,1.1+e*.07,e>1?gt:Rt),t}});var af={rapid(e){let t=new ze,n=fn(t,e,.78),i=1.05+e*.05;t.cyl(.3,.3,.08,10,Ct,0,n+.04,0,De);for(let s of e<2?[-.19,.19]:[-.27,0,.27])rf(t,n+.05,s,i,e>2?gt:Ct),t.rock(.07,"#8b8379",-.27,n+.46*i,s,De);return t.cyl(.13,.11,.18,8,Rt,-.3,n+.1,0,De).rock(.08,"#a59c90",-.3,n+.21,.03,De)},shard(e){let t=new ze,n=fn(t,e,.78),i=1.45+e*.08;rf(t,n,0,i,e>2?gt:Ct);for(let s=0;s<6;s++){let r=s*1.05;t.cone(.07,.22,4,s%2?"#dfe8f0":"#8fa0ae",-.3+Math.cos(r)*.1,n+.43*i+Math.sin(r)*.1,(s%3-1)*.07,{...De,rot:[0,0,r-1.57]})}return t.rock(.13,"#7d8894",-.3,n+.43*i,0,De)},glue(e){let t=new ze,n=fn(t,e,.56,.4);t.cyl(.4,.28,.42,12,"#6d4a2a",0,n+.22,0,De);for(let i of[.1,.38])t.cyl(.33+i*.18,.32+i*.18,.05,12,e>2?gt:Ct,0,n+i,0,De);t.cyl(.36,.36,.04,12,"#d08a2a",0,n+.43,0,{...De,glow:.25});for(let i=0;i<5;i++){let s=i*1.257+.3;t.rod([Math.cos(s)*.39,n+.42,Math.sin(s)*.39],[Math.cos(s)*.38,n+.42-.14-i%3*.08,Math.sin(s)*.38],.05,.035,"#e09a36",{...De,glow:.25})}return t.rod([.15,n+.3,0],[.62,n+.52,0],.1,.15,Ct,De,10).cyl(.12,.12,.02,10,"#e09a36",.63,n+.525,0,{...De,rot:[0,0,-1.11],glow:.3})},slide(e){let t=new ze,n=fn(t,e,.56,.4),i=1.15+e*.06;for(let s of[-1,1])t.brick(.5,.34,.1,Rt,0,n+.17,s*.36,De);t.cyl(.33*i,.28*i,.72,12,pr,.04,n+.44,0,{...De,rot:[0,0,-1.05]});for(let s of[-.2,.06,.3])t.cyl((.315+s*.06)*i+.02,(.31+s*.06)*i+.02,.06,12,e>2?gt:Ct,.04+s*.87,n+.44+s*.5,0,{...De,rot:[0,0,-1.05]});return t.ball(.29*i,"#5a3b20",.34,n+.62,0,De).ball(.12,"#7d5936",.55,n+.8,.1,De)},hornet(e){let t=new ze,n=fn(t,e,.5,.36),i=1.1+e*.07;return t.rod([-.3,n,0],[-.3,n+1*i,0],.05,.045,Rt).rod([-.34,n+.98*i,0],[.14,n+.98*i,0],.045,.04,Rt),[[.1,0],[.2,.12],[.27,.27],[.27,.42],[.2,.56],[.1,.67]].forEach(([s,r],a)=>t.cyl(s*i,s*i*.9,.15*i,11,a%2?"#a69a86":"#8d8271",.06,n+(.16+r)*i,0)),t.cyl(.07,.07,.03,8,"#1d1410",.33*i,n+.42*i,0,{rot:[0,0,-1.571]}),zc(t,4+e,.48,n+.3)},swarm(e){let t=new ze,n=fn(t,e,.5,.38),i=.78+e*.04;for(let[s,r]of[[.18,.16],[-.2,.14],[0,-.22]])Bc(t,s,n,r,i);return Bc(t,0,n+.42*i,0,i*.9,"#e6b84a","#ffe08a"),zc(t,8+e*2,.52,n+.25)},blaze(e){let t=new ze,n=fn(t,e,.5,.4),i=1.1+e*.06;return fr(t,0,n,0,.6),uf(t,n+.06,i,e>2?gt:Ct,"#ff7a22"),fr(t,0,n+.5*i,0,1.25+e*.12)},ember(e){let t=new ze,n=fn(t,e,.62,.38),i=.24+e*.018;t.cyl(.34,.16,.24,8,"#39342f",0,n+.14,0,De);for(let s=0;s<6;s++){let r=s/6*6.283;t.horn([Math.cos(r)*.32,n+.22,Math.sin(r)*.32],[Math.cos(r)*.5,1,Math.sin(r)*.5],[-Math.cos(r)*1.1,0,-Math.sin(r)*1.1],.5,.05,e>2?gt:Ct,"#ffd24a",De)}return t.ball(i,"#ff5a1a",0,n+.46,0,{...De,glow:1,top:"#ffd24a"}).ball(i*.5,"#fff0b0",0,n+.5,0,{...De,glow:1})},fire:(e)=>{let t=vs.cata(Math.min(3,e<2?2:3),"fire");return fr(t,.62,.16,.62,.8),t.cyl(.2,.15,.14,8,Ct,.62,.2,.62),Sn(t,e,.66,.85)},crush:(e)=>Sn(vs.cata(Math.min(3,e<2?2:3),"crush").rock(.24,"#7d756c",.62,.3,.62).rock(.2,"#8b8379",.7,.28,.2),e,.66,.85),harpoon(e){let t=vs.spear(Math.min(3,e<2?2:3)),n=vn(new ze,vt,4,1.02,.35)-(e<2?.12:0);t.cyl(.19,.19,.2,10,"#5b4630",-.3,n+.34,.27,{...De,rot:[1.571,0,0]});for(let i=0;i<4;i++)t.cyl(.2,.2,.03,10,Ha,-.3,n+.34,.2+i*.05,{...De,rot:[1.571,0,0]});for(let i of[-1,1])t.horn([.86,n+.36,0],[.1,.1,i],[-1.4,0,0],.34,.05,Ct,e>2?gt:"#e8f0f6",De);return Sn(t,e,.36,n+.2)},volley(e){let t=vs.spear(Math.min(3,e<2?2:3)),n=vn(new ze,vt,4,1.02,.35)-(e<2?.12:0);for(let i of e<2?[-1,1]:[-2,-1,1,2])t.rod([-.34,n+.42,i*.11],[.56,n+.42,i*.19],.025,.025,wn,De).cone(.06,.2,6,e>2?gt:"#dfe8f0",.65,n+.42,i*.2,{...De,rot:[0,0,-1.57]});return t.brick(.2,.08,.66,Rt,-.1,n+.46,0,De),Sn(t,e,.36,n+.2)},quake(e){let t=new ze,n=fn(t,e,.34,.42);Hc(t,n,"#c9652e","#7a3418",1.22+e*.05);for(let i=0;i<5;i++){let s=i*1.257;t.rock(.13+i%2*.04,"#8b8379",Math.cos(s)*.46,.08,Math.sin(s)*.46)}return t},hush(e){let t=new ze,n=fn(t,e,.34,.42),i=1.22+e*.05;return Hc(t,n,"#7fd0e8","#3d7f9c",i,.35),t.ball(.09,"#c9f2ff",0,n+1.06*i,0,{glow:.8})},war(e){let t=new ze,n=fn(t,e,.3,.42),i=1.25+e*.05;Gc(t,n,i,"#b3321f");for(let s of[-1,1])t.horn([0,n+.3*i,s*.36*i],[0,.3,s],[0,1.5,0],.5,.075,"#efe2c4","#fff8e6");return fr(t,-.36,n+.06,.34,.5),t},hunt(e){let t=new ze,n=fn(t,e,.3,.42),i=1.15+e*.05;Gc(t,n,i,"#4f7a34","#e9d6a8");for(let s=0;s<5;s++){let r=(s-2)*.15;t.rod([-.38,n+.1,r*.6],[-.5,n+.95-Math.abs(s-2)*.09,r*1.5],.035,.012,s%2?"#4f9a5c":"#e8703a",{s:[1,1,1]})}return t.rod([.36,n,.3],[.36,n+1,.3],.025,.025,wn).cone(.06,.2,5,"#dfe8f0",.36,n+1.1,.3)},deep(e){let t=za(vt,3,kc),[n,,i]=vt.stone[4];t.brick(.5,.5+e*.08,.5,n,.1,.25,-.74,{},.04).brick(.56,.08,.56,i,.1,.5+e*.08,-.74).cyl(.13,.17,.9+e*.1,8,vt.stone[3][0],.1,.9+e*.1,-.74).cyl(.17,.17,.07,8,gt,.1,1.36+e*.15,-.74);for(let s of[-.34,.34])t.ball(.08,"#ffd24a",.66,.62,s,{glow:1});return Sn(t,e,.68,.06)},rush(e){let t=za(vt,e<2?2:3,kc);for(let n=0;n<10+e*6;n++){let i=n*2.4,s=.34*Math.sqrt((n+1)/(10+e*6));t.rock(.09+n%3*.02,n%4?"#ffcf3f":"#ffe48a",.56+Math.cos(i)*s,.1+(1-s/.36)*(.24+e*.06),-.64+Math.sin(i)*s,{glow:.3})}return Sn(t,e,.68,.06)},mill(e){let t=Nc(vt,2);for(let n=0;n<4+e*2;n++)t.cyl(.1,.1,.72,8,n%2?wn:pr,-.5+n%3*.02,.24+Math.floor(n/3)*.17,.52+n%3*.2,{rot:[0,0,1.571]});return t.rod([.82,0,-.82],[.82,1.3,-.82],.06,.05,Rt).rod([.82,1.24,-.82],[.2,1.42,-.5],.05,.04,Rt).rod([.24,1.4,-.52],[.24,.96,-.52],.014,.014,Ha),Sn(t,e,.68,.16)},grove(e){let t=new ze,[n,i]=vt.stone[e<2?3:4];t.brick(1.86,.16,1.86,n,0,.08,0,{},.04).brick(1.66,.1,1.66,"#5b3d22",0,.16,0,{},.03);for(let r of[-1,1])t.brick(1.9,.14,.12,i,0,.22,r*.88).brick(.12,.14,1.9,i,r*.88,.22,0);let s=3;for(let r=0;r<s*s;r++){let a=(r%s-1)*.54,o=(Math.floor(r/s)-1)*.54,l=.34+e*.12+r*7%4*.07;if(r===2)continue;t.rod([a,.2,o],[a,.2+l,o],.035,.03,"#7a5a3e").ball(.15+e*.022,r%2?"#6a8a34":"#7f9f3e",a,.26+l,o,{top:"#b9d060",s:[1,1.15,1]})}return t.cyl(.15,.13,.22,9,Rt,.54,.32,-.54).cyl(.13,.13,.02,9,"#58b7d8",.54,.43,-.54),Sn(t,e,.68,.3)}},Kb=1.12;function jb(e,t,n){let i=bc(vt,t<2?3:4,n),s=e==="barb",r=s?2:1+Math.floor(t/2),a=vt.stone[t<2?3:4],o=Kb+(t<2?0:.04);if(!s){i.brick(.56,.3,.56,a[0],0,o+.1,0,{},.05).brick(.66,.1,.66,t>2?gt:a[1],0,o+.28,0,{},.03);for(let h of[-.24,.24])for(let u of[-.24,.24])i.brick(.16,.16,.16,a[1],h,o+.4,u,{},.03);for(let h=0;h<r;h++)i.cyl(.035,.06,.2,6,gt,(h-(r-1)/2)*.2,o+.42,0).ball(.085,t>3?"#8fe6ff":gt,(h-(r-1)/2)*.2,o+.58,0,{glow:t>3?1:.35});return i}let l=t>2?gt:"#eef4f9",c=8+t*2;for(let h=0;h<c;h++){let u=h/c*6.283+.2,d=.34+h%3*.3;i.rod([Math.cos(u)*.3,d,Math.sin(u)*.3],[Math.cos(u)*(.74+t*.03),d+.16,Math.sin(u)*(.74+t*.03)],.085,.006,l)}for(let h of[-.26,0,.26])i.cone(.085,.42+t*.05,5,Ct,h,o+.2,0,{top:l});return i}var df={"fly-fire":()=>new ze().rock(.13,"#ff7a22",0,0,0,{glow:.9}).cone(.1,.34,6,"#ffb02e",-.2,0,0,{glow:.9,rot:[0,0,1.57]}),"fly-bees":()=>{let e=new ze;for(let[t,n,i]of[[0,0,0],[-.16,.08,.1],[-.14,-.06,-.11],[-.3,.02,.02]])hf(e,t,n,i);return e}},ff=(e,t,n=2)=>e==="wall"?Jb(t,n):e==="fort"||e==="barb"?jb(e,t,n):af[e]?lf(af[e](t),.94+t*.045):vs[e](t),_s=(e)=>vc(1.5+e*.16,[[0,1,0,.5],[.42,.94,.12,.38],[-.34,.92,.28,.38],[-.12,.97,-.4,.36]],e%2?"#6a7f2c":"#59752f",e%2?"#b6bd55":"#9fb54c","#7a5a3e",.5),ys=()=>vc(.95,[[0,.72,0,.42],[.25,.52,.2,.3],[-.26,.55,-.1,.32]],"#4d6f2f","#93b04c"),Oc=()=>{let e=new ze().rod([0,0,0],[.12,.7,.03],.1,.08,"#8a6a44").rod([.12,.7,.03],[.34,1.55,.06],.08,.06,"#8a6a44");for(let t=0;t<8;t++){let n=t/8*6.283,i=Math.cos(n),s=Math.sin(n);e.rod([.34,1.55,.06],[.34+i*.45,1.68,.06+s*.45],.05,.09,"#4f8a35",{},3).rod([.34+i*.45,1.68,.06+s*.45],[.34+i*.85,1.38,.06+s*.85],.09,.008,"#7cb046",{},3)}for(let t of[0,2,4])e.ball(.08,"#6b4526",.34+Math.cos(t)*.1,1.48,.06+Math.sin(t)*.1);return e},of=()=>new ze().cone(.3,.8,7,"#b06a3c",0,.38,0,{jitter:.2}).cone(.18,.5,6,"#a8623a",.2,.22,.1,{jitter:.2}),Qb=()=>{let e=new ze;for(let t=0;t<4;t++)for(let n of[-1,1])e.horn([t*.14-.2,.02,n*.04],[0,.6,n],[0,.2,-n*1.6],.34,.022,"#e9dfc8","#fff8e6");return e.ball(.09,"#efe6d0",.42,.08,0,{s:[1.4,1,1]})},pf=(e)=>{let t=e==="schlucht",n=e==="oase";return{sky:t?"#e9b98a":n?"#bfe0dc":"#f0d3a0",haze:[16,60],sun:"#ffe3b4",sunPower:3.1,air:"#cfe0ff",earth:"#a8764a",airPower:1.5,water:"#2f8f9d",soil:t?[["#c07a45","#d6995c"],["#b56c3c","#cc8a50"],["#dcae74","#e6c08a"]]:n?[["#a8a94e","#c4b964"],["#8da447","#aeb559"],["#d9c084","#e6d29c"]]:[["#c6a458","#d8ba6c"],["#aea14c","#c2b25c"],["#d9b577","#e7ca90"]],rock:t?["#a35a34","#9a5230","#a35a34"]:["#a27c58","#94755a","#a27c58"],mud:"#6a4a30",road:"#b08a58",hill:[["#cdb06a","#dcc47e"]],bed:"#c9b57e",trees:n?[[Oc,()=>_s(0),ys],[Oc,ys],[ys,Oc]]:[[()=>_s(0),()=>_s(1),ys],[()=>_s(1),()=>_s(2),ys],[ys,()=>_s(0)]],rocks:[0,1,2].map((i)=>()=>t?hr("#a4552f","#dd9a63",i):hr("#96704f","#d3ab7c",i)),wall:[()=>hr("#96704f","#d3ab7c",0)],prop:of,rubble:()=>hr("#96704f","#d3ab7c",2),vein:()=>ka("#8d7863"),decor:[[()=>en("#8f8a3a","#e6d47c"),()=>en("#a2943f","#f0dd8c",7,.3),()=>en("#8f8a3a","#e6d47c",4,.16),()=>en("#a2943f","#f0dd8c",8,.34),()=>en("#8f8a3a","#e6d47c",6,.26),()=>en("#9a8f40","#ead884",5,.2),of],[()=>en("#6d8436","#c6cf6a"),()=>en("#7d8c3a","#d6d677",7,.3),()=>en("#8f9a40","#e0de86",9,.36),()=>en("#6d8436","#c6cf6a",5,.2),()=>en("#7d8c3a","#d6d677",6,.26),()=>en("#5d7a30","#b6c85a"),Qb],[()=>en("#a2943f","#f0dd8c",4,.18)]],decorChance:[.3,.34,.1]}};var Ga={savanne:["#c9ab5e","#b0a450","#e6cc92"],schlucht:["#c98350","#bb7442","#e4c08c"],oase:["#b3b356","#96ab4d","#e2ce98"]},e_=(e)=>dr.builds.findIndex((t)=>t.id===e),En=(e,t,n)=>{let i=e_(n);return Object.values(e.b).filter((s)=>(s[0]===i||dr.builds[s[0]].from===n)&&s[5]===t.you)},mf=(e)=>e.dead?`${e.h.filter((t)=>!t[5]).length} von ${e.h.length} dabei`:`${e.lives} Leben`,gf=(e)=>e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:`${e} s`;function Wc(e,t){let n=e.h[t.you];if(!n)return[];return t.land.spots.filter((i)=>!Object.values(e.b).some((s)=>s[5]!==t.you&&Math.hypot(s[1]-i.x,s[2]-i.y)<6)).map((i)=>({...i,d:Math.hypot(i.x-n[0],i.y-n[1])})).sort((i,s)=>i.d-s.d)}var bf={defs:dr,hat:"stroh",muddy:!0,theme:pf,build:ff,mobs:cf,map:Ga.savanne,fly:{sling:["stone",.5,1],mud:["mud",1.1,1],cata:["boulder",2.2,1.1],spear:["spear",.25,1],rapid:["stone",.35,.8],shard:["stone",.6,1.5],glue:["mud",1.1,1.2],slide:["mud",1.6,1.9],fire:["fire",2.2,1.7],crush:["boulder",2,1.7],harpoon:["spear",.2,1.4],volley:["spear",.3,.8],bees:["bees",.5,1],hornet:["bees",.4,1.3],swarm:["bees",.6,1.6],pitch:["fire",.8,.8],blaze:["fire",1,1.3],ember:["fire",.5,1]},more:df,spark:["255,190,40","255,240,170"],burn:"Brand je Sekunde",info:(e)=>({title:e.final?"Das Urhorn ist da":e.herd?`Herde ${e.herd} von ${e.herds}`:"Die Suhle ist ruhig",text:e.herd>=e.herds?`noch ${gf(e.next)} durchhalten, ${mf(e)}`:`${e.herd?"nächste":"erste Herde"} in ${gf(e.next)}, ${mf(e)}`}),lab:(e,t)=>En(e,t,"shop").some((n)=>n[7]),tip(e,t){if(e.h[t.you][5]===2)return"Du bist raus, deine Burg kämpft weiter. Du kannst sie ausbauen und Vorräte verschenken.";let n=e.dead?-1:e.h.findIndex((i,s)=>i[5]&&s!==t.you);if(n>=0)return`${t.name(n)} sitzt in der Suhle. Stell dich 2 Sekunden in den hellen Kreis daneben.`;if(!En(e,t,"wall").length)return En(e,t,"mine").length||Wc(e,t)[0]?.d<5?"Gute Stelle. Mauer jetzt den Eingang zu: Bauen, dann Mauer.":"Lauf zu einer Nische mit Goldader, dort kannst du dich einmauern.";if(!En(e,t,"mine").length)return"Setz eine Goldmine auf die Ader. Ohne Gold keine Burg.";if(!En(e,t,"sling").length)return"Jetzt eine Steinschleuder hinter die Mauer, in die Nähe des Eingangs.";if(!En(e,t,"saw").length)return e.r[t.you][1]<40?"Holz wird knapp. Tipp auf einen Baum oder bau ein Sägewerk.":"Ein Sägewerk bringt laufend Holz.";if(t.panel.ups.length&&Object.values(e.b).every((i)=>i[5]!==t.you||!i[3]))return"Du kannst etwas ausbauen: Tipp das Gebäude an, oder Bauen und dann Ausbauen.";if(e.herd>=2&&En(e,t,"wall").some((i)=>i[3]===0))return"Tipp auf deine Mauer und bau sie aus. Die Nashörner werden stärker.";if(e.herd>=4&&!En(e,t,"shop").length)return"Die Werkstatt schaltet Katapult, Speerturm, Gong, Trommel und Forschung frei.";if(En(e,t,"sling").some((i)=>dr.builds[i[0]].into&&i[3]===2))return"Deine Schleuder ist ausgewachsen. Tipp sie an und wähl einen Ausbaupfad.";return""},may:(e,t,n,i,s)=>{let r=t.land.w/2;return Math.hypot(i+.5-r,s+.5-r)>pi+1&&Math.hypot(i+.5-e.ring[0],s+.5-e.ring[1])>2.2},grab:(e,t)=>e.h[t.you][5]===1?{text:"Tippen zum Ausbrechen",done:e.taps[t.you]/100,c:"tap"}:null,marks:(e,t)=>t.you>=0&&!En(e,t,"wall").length?Wc(e,t).slice(0,2).map((n)=>({x:n.x,y:n.y,c:"#a8f0ff"})):!e.dead&&e.h.some((n)=>n[5])?[{x:e.ring[0],y:e.ring[1],c:"#fff2a8"}]:[],overlay(e,t,n){let i=!e.dead&&e.h.some((o)=>o[5]),[s,r]=e.ring,a=performance.now()/1e3;if(i){if(t.ring(n,s,r,1.5,"#fff2a8",`rgba(255,236,140,${.2+Math.sin(a*4)*.08})`,4),e.help>0)t.ring(n,s,r,1.5*e.help,"#8dff8a","rgba(120,255,120,.35)",3);if(t.you>=0&&!e.h[t.you][5])t.guide(n,s,r,"Befreien","#fff2a8",.3)}if(t.you>=0&&!e.h[t.you][5]&&!En(e,t,"wall").length&&e.herd<3){for(let o of Wc(e,t).slice(0,2))if(o.d>4)t.guide(n,o.x,o.y,"Nische","#a8f0ff",.4);else for(let l of o.gates)if(!t.taken[l])t.ring(n,l%t.land.w+.5,Math.floor(l/t.land.w)+.5,.42,"#a8f0ff","rgba(150,230,255,.25)",2)}for(let o in e.m)if(e.m[o][0]===Jd&&t.you>=0)t.guide(n,e.m[o][1],e.m[o][2],"","#ff7a2a",3)},event(e,t,n){let[i,s,r]=e,a=n.you;if(i==="herd"){if(s===t.herds||s<4||(t.herds<=30?!0:s%10===0)||[4,6,9].includes(s))n.panel.toast(s===t.herds?"Das Urhorn kommt":`Herde ${s}`,s===t.herds?"Erlegt es oder haltet durch":s===1?"Ab hinter die Mauer!":s===4?"Rammböcke nehmen Anlauf auf Mauern":s===6?"Panzerbullen: Katapulte helfen":s===9?"Kolosse sind unterwegs":"");Nt("sawtooth",s===t.herds?70:105,s===t.herds?38:62,1.3,.22),Nt("sawtooth",158,90,1.1,.12,.08),n.stage.shake=Math.max(n.stage.shake,.7)}else if(i==="dash"){let o=t.m[s];if(o)n.float(o[1],o[2],"!","#ff5a3c",1.6),n.play(o[1],o[2],"sawtooth",130,260,.3,.16)}else if(i==="crash")n.stage.burst(s,.4,r,16,3.4,["#d8c29a","#a98a5c","#8a8276"],.18,.9),n.stage.shake=Math.min(1,n.stage.shake+.7*n.near(s,r)),n.play(s,r,"noise",500,50,.4,.3);else if(i==="bite"){let o=t.h[s];if(n.stage.burst(o[0],.7,o[1],10,2.6,["#ff5470","#ffd0d8"],.09,.6),s===a)mn(90),n.stage.shake=1,Nt("square",210,70,.25,.14)}else if(i==="boss")n.panel.toast("Ein Urhorn kommt","Es ist noch jung. Türme und Gong bremsen es");else if(i==="life")n.panel.toast(`Herde ${t.herd}`,`${s} Leben zurück, ihr habt ${t.lives}`);else if(i==="all")n.panel.toast("Alle gefangen",`Ihr kommt frei, aber das kostet ${s} Leben extra`),Nt("triangle",300,90,.8,.18);else if(i==="caught"&&t.dead){if(n.panel.toast(s===a?"Du bist raus":`${n.name(s)} ist raus`,s===a?"Deine Burg kämpft weiter, du kannst sie noch ausbauen":`${t.h.filter((o)=>!o[5]).length} sind noch dabei`),Nt("triangle",420,80,.9,.18),s===a)mn(400)}else if(i==="caught"){if(n.panel.toast(s===a?"Gefangen":`${n.name(s)} ist gefangen`,s===a?"Die anderen können dich befreien":"Der helle Kreis neben der Suhle befreit"),Nt("triangle",420,110,.6,.16),s===a)mn(250)}else if(i==="rescue")n.panel.toast("Befreit",`von ${n.name(s)}`),[523,659,784].forEach((o,l)=>Nt("triangle",o,o,.16,.12,l*.09));else if(i==="escape")n.panel.toast(s===a?"Ausgebrochen":`${n.name(s)} ist ausgebrochen`,s===a?"Lauf!":""),Nt("triangle",400,900,.3,.12);else if(i==="run"){let o=t.h[s];n.stage.burst(o[0],.1,o[1],8,1.8,["#e8d6ae"],.16,.5,2),n.play(o[0],o[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,523,659,784]:[330,277,220,165]).forEach((o,l)=>Nt("triangle",o,o,.3,.16,l*.16))},result(e,t){let n=e.h.map((s,r)=>r).sort((s,r)=>e.k[r][0]+e.k[r][2]*5-e.k[s][0]-e.k[s][2]*5),i=Math.floor(e.time/60);return{title:e.win?"Die Burg steht":"Überrannt",text:e.win?`${e.herds} Herden überstanden. Das Urhorn sucht sich eine andere Suhle.`:`Nach ${i} Minuten in Herde ${e.herd} war keiner mehr übrig.`,rows:n.map((s)=>({name:t.name(s),color:on[t.lobby.seats[s]?.color??7],value:`${e.k[s][0]} erlegt${e.k[s][2]?`, ${e.k[s][2]} befreit`:""}`}))}}},xf=new Map;function t_(e,t){if(e!=="map")return null;let n=xf.get(t);if(!n){let i=jd(t,4,7),s=Ic(i,Ga[t]);xf.set(t,n=ja(120,72,(r)=>r.drawImage(s,(s.width-120)/2,(s.height-72)/2,120,72,0,0,120,72)))}return ja(120,72,(i)=>i.drawImage(n,0,0))}var Wa=new Cc(bf),n_=Wa.start.bind(Wa);Wa.start=(e,t)=>{bf.map=Ga[t.settings.map]??Ga.savanne,n_(e,t)};rh({id:"nashornalarm",title:"Nashornalarm",right:"buttons",view:Wa,preview:t_,how:["<b>Gemeinsam:</b> In der Mitte liegt eine Suhle, aus der immer größere Nashörner kommen. Haltet alle Herden durch oder erlegt am Ende das Urhorn.","<b>Einmauern:</b> Such dir eine Nische mit Goldader und mauere den Eingang zu. Ihr Siedler klettert über Mauern, Nashörner nicht.","<b>Laufen:</b> Links den Daumen auflegen und ziehen, oder auf den Boden tippen. Ein Tipp auf einen Baum fällt ihn.","<b>Bauen:</b> Baumenü öffnen, Gebäude wählen, Felder antippen. Mauern lassen sich als Linie ziehen.","<b>Ausbauen:</b> Auf ein eigenes Gebäude tippen, oder „Bauen“ und dann „Ausbauen“. Nach der letzten Grundstufe wählst du einen von zwei Wegen mit fünf weiteren Stufen. Wer in der Nähe steht, repariert von selbst.","<b>Gold und Holz</b> kommen aus Minen, Sägewerken und erlegten Nashörnern. Oben auf die Vorräte tippen, um etwas zu verschenken.","<b>Gefangen:</b> Wer keine Herzen mehr hat, landet in der Suhle. Ein Mitspieler befreit dich im hellen Kreis daneben, oder du brichst mit viel Tippen selbst aus. Ist „endgültig raus“ eingestellt, kommt niemand mehr frei, die Burg lässt sich aber weiter ausbauen.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
