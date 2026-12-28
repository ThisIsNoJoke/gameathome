var Nt=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Be=(e)=>document.querySelector(e),as={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},os=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function qs(e,t){let n,i=()=>{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),n.onopen=()=>{Be("#net").hidden=!0},n.onmessage=(s)=>t(JSON.parse(s.data)),n.onclose=()=>{Be("#net").hidden=!1,setTimeout(i,1000)}};return i(),(s)=>{if(n.readyState===1)n.send(JSON.stringify(s))}}async function Ys(e,t=""){let n=await fetch("/api/info").then((s)=>s.json()).catch(()=>null),i=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${i&&n?.advertisedHost?n.advertisedHost:location.host}/g/glutwacht/?room=${e}${t}`}var ti=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,ni=[ti('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),ti('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),ti('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),ti('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>')],ls=ti('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),$s=ti('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),Zs=ti('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var $l=20;var Qt=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Ti=["wood","food","stone","fur"],Js={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell"},ii={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},Ks={mild:{label:"Mild",beasts:0.65,damage:0.65,cold:0.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},Bn=105,js=65;var si={tree:0,bush:1,mine:2};var _a={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:0.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:0.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:0.3,rest:0.9,radius:0.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:0.5,rest:1.2,radius:0.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:0.65,rest:1.3,radius:0.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:1300,speed:2.7,damage:26,reach:2.3,windup:0.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"}},xa=Object.keys(_a);var ri={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{wood:12,stone:8},hp:260}},Ai=Object.keys(ri);var va={blade:{name:"Klingen",text:"Alle schlagen härter zu.",costs:[{stone:6,wood:4},{stone:12,fur:3},{stone:20,fur:6}]},coat:{name:"Pelzmäntel",text:"Alle frieren langsamer.",costs:[{fur:7},{fur:16}]},bow:{name:"Bögen",text:"Alle können schießen.",costs:[{wood:10,fur:2},{wood:14,stone:10}]}},Zl=Object.keys(va),ya=["camp","beacon","hut","chest"];var Ma=(e,t)=>Ti.every((n)=>e[n]>=(t[n]??0));var Qs=(e)=>{try{navigator.vibrate?.(e)}catch{}};function Jl(e,t,n){let i=null,s=null,r="",a="",o=null,l={x:0,y:0,a:!1,b:!1},c=new Set;document.body.className="pad";let u=qs({room:e,pid:t,name:n},(R)=>{if(R.t==="lobby"){if(i=R,!R.running)s=null;h()}else if(R.t==="hand"){let C=s?.over;if(s=R,R.buzz)Qs(R.buzz===3?[200,80,300]:R.buzz===2?[40,40,40]:55);if(r!=="play"||R.over!==(C??""))h();else v()}else if(R.t==="say")if(R.ok){if(Qs(30),f(!1),o&&Be("#again"))Be("#again").textContent="+ "+ri[o].name,Be("#again").dataset.build=o,Be("#again").hidden=!1}else w(R.text)});Ys(e,"&watch=1").then((R)=>{if(a=R,r==="lobby")h()});let p=(R,C)=>`<span class="cost">${Ti.map((D,U)=>R[D]?`<i class="${C[D]<R[D]?"short":""}" title="${Js[D]}">${ni[U]}${R[D]}</i>`:"").join("")}</span>`;function h(){let R=i;if(!R)return;let C=R.you<0,D=!!s?.over;if(R.running&&!C&&!D){if(r!=="play")g();v();return}r="lobby",x();let U=(O,W,j)=>`<div class="pick">${Object.keys(W).map((z)=>`<button data-set="${O}" data-v="${z}" aria-pressed="${z===j}">${W[z].label}</button>`).join("")}</div>`;Be("#ui").innerHTML=`<section class="wait"><header><h1>${D?s.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1><span>Raum <b>${Nt(R.code)}</b></span></header>
      ${C?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!R.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${Nt(a.replace(/^https?:\/\//,""))}</b></p>`:D?`<p>${s.over==="won"?"Der Urbär ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${R.people.map((O,W)=>`<li class="${O.on?"":"off"}" style="--c:${Qt[O.color]}">${W===R.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${Nt(O.name)}</li>`).join("")}</ul>
      ${R.boss?`<h2>Karte</h2>${U("size",ii,R.size)}<h2>Winter</h2>${U("mood",Ks,R.mood)}<button class="go" data-do="start" ${R.screens?"":"disabled"}>${D?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${Nt(R.people.find((O)=>O.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function g(){r="play",Be("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${$s}<i></i></div><div class="bar warm" aria-label="Wärme">${Zs}<i></i></div><div class="bar food" aria-label="Sättigung">${ni[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,b(Be("#stick")),T(Be("#a"),"a"),T(Be("#b"),"b")}function v(){if(r!=="play"||!s)return;let R=s;for(let[O,W]of[["hp",R.hp],["warm",R.warm],["food",R.food]]){let j=Be(`.bar.${O}`);j.style.setProperty("--v",W+"%"),j.classList.toggle("low",W<30)}let C=R.stock.map((O,W)=>`<span>${ni[W]}${O}</span>`).join("")+`<span>${ls}${R.embers}</span>`;if(Be(".stock").innerHTML!==C)Be(".stock").innerHTML=C;let D=Be("#a span");if(D.textContent!==R.verb)D.textContent=R.verb;Be("#a").classList.toggle("ready",R.verb!=="Schlagen"&&!R.verb.startsWith("Braucht")),Be("#b").hidden=!R.up[2],Be("#ui").classList.toggle("fallen",R.down>0);let U=Be(".lying");if(U.hidden=R.down<=0,U.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${R.down} Sekunden.`,R.down>0)f(!1);if(!Be("#sheet").hidden)m()}let A="";function m(){let R=s,C=Object.fromEntries(Ti.map((U,O)=>[U,R.stock[O]])),D=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Ai.map((U)=>`<button data-build="${U}" class="${Ma(C,ri[U].cost)?"":"poor"}"><b>${ri[U].name}</b><small>${ri[U].text}</small>${p(ri[U].cost,C)}</button>`).join("")}</div>
      <h2>Für alle verbessern${R.fire?"":" <small>nur an einem Feuer</small>"}</h2>
      <div class="cards">${Zl.map((U,O)=>{let W=va[U],j=W.costs[R.up[O]];return`<button data-up="${U}" class="${j&&R.fire&&Ma(C,j)?"":"poor"}" ${j?"":"disabled"}><b>${W.name} ${"●".repeat(R.up[O])}${"○".repeat(W.costs.length-R.up[O])}</b><small>${W.text}</small>${j?p(j,C):'<span class="cost">Höchste Stufe</span>'}</button>`}).join("")}</div>`;if(D!==A||!Be("#sheet").innerHTML)A=D,Be("#sheet").innerHTML=D}function f(R){let C=Be("#sheet");if(!C||C.hidden===!R)return;if(R)x(),m();C.hidden=!R}let S=0;function w(R){let C=Be("#say");if(!C)return;C.textContent=R,C.hidden=!1,Qs(20),clearTimeout(S),S=window.setTimeout(()=>{C.hidden=!0},1900)}document.addEventListener("click",(R)=>{let C=R.target.closest("[data-do],[data-set],[data-build],[data-up]");if(!C)return;let D=C.dataset;if(D.set)return u({t:D.set,v:D.v});if(D.build)return o=D.build,u({t:"build",kind:D.build});if(D.up)return o=null,u({t:"upgrade",kind:D.up});if(D.do==="sheet")return f(Be("#sheet").hidden);if(D.do==="menu"){let U=Be("#menu");return U.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${i?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,U.showModal()}if(D.do==="close"||D.do==="full"||D.do==="stop")Be("#menu").close();if(D.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(D.do==="close")return;u({t:D.do})});function x(){l.x=l.y=0,l.a=l.b=!1,I(!0)}function b(R){let C=-1,D=0,U=0,O=R.querySelector("i"),W=R.querySelector("b"),j=54,z=(V,te)=>{let _e=R.getBoundingClientRect();O.style.translate=`${D-_e.left}px ${U-_e.top}px`,W.style.translate=`${V-_e.left}px ${te-_e.top}px`};R.addEventListener("pointerdown",(V)=>{if(C>=0)return;C=V.pointerId;try{R.setPointerCapture(C)}catch{}D=V.clientX,U=V.clientY,R.classList.add("on"),z(D,U)}),R.addEventListener("pointermove",(V)=>{if(V.pointerId!==C)return;let te=V.clientX-D,_e=V.clientY-U,Me=Math.hypot(te,_e);if(Me>j)D+=te*(1-j/Me),U+=_e*(1-j/Me),te*=j/Me,_e*=j/Me;z(V.clientX,V.clientY);let se=Math.hypot(te,_e)<9;l.x=se?0:te/j,l.y=se?0:_e/j,I()});let re=(V)=>{if(V.pointerId!==C)return;C=-1,R.classList.remove("on"),O.style.translate=W.style.translate="",l.x=l.y=0,I(!0)};R.addEventListener("pointerup",re),R.addEventListener("pointercancel",re)}function T(R,C){R.addEventListener("pointerdown",(U)=>{U.preventDefault();try{R.setPointerCapture(U.pointerId)}catch{}l[C]=!0,R.classList.add("on"),Qs(12),I(!0)});let D=()=>{l[C]=!1,R.classList.remove("on"),I(!0)};R.addEventListener("pointerup",D),R.addEventListener("pointercancel",D)}window.addEventListener("keydown",(R)=>{if(r!=="play"||R.repeat)return;if(R.code==="Space"||R.code.startsWith("Arrow"))R.preventDefault();c.add(R.code),I(!0)}),window.addEventListener("keyup",(R)=>{if(c.delete(R.code),r==="play")I(!0)}),window.addEventListener("blur",()=>c.clear()),window.addEventListener("contextmenu",(R)=>{if(r==="play")R.preventDefault()}),document.addEventListener("touchmove",(R)=>{if(r==="play"&&!R.target.closest("#sheet, dialog"))R.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(R)=>R.preventDefault());let d=0,y=0;function I(R=!1){let C=performance.now();if(!R&&C-d<45){y||=window.setTimeout(()=>{y=0,I(!0)},45);return}d=C;let D=(...W)=>Number(W.some((j)=>c.has(j))),U=D("KeyD","ArrowRight")-D("KeyA","ArrowLeft"),O=D("KeyS","ArrowDown")-D("KeyW","ArrowUp");u({t:"in",x:Math.round((U||l.x)*100)/100,y:Math.round((O||l.y)*100)/100,a:l.a||!!D("Space"),b:l.b||!!D("KeyE")})}}function Ju(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function on(e,t,n){let i=(h,g)=>{let v=Math.imul(h,374761393)+Math.imul(g,668265263)+Math.imul(n|0,1274126177);return v=Math.imul(v^v>>>13,1274126177),((v^v>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,p=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(p-u)*c}function Ku(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function ju(e,t,n){let i=Ju(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(x,b)=>b*e+x,c=(x,b)=>x>=1&&b>=1&&x<e-1&&b<e-1,u=(x,b,T)=>{let d=Math.floor(b),y=Math.floor(T);if(!c(d,y)||r[l(d,y)]||s[l(d,y)])return;r[l(d,y)]=1,a.push({t:x,x:d,y})},p=[{kind:"camp",x:o,y:o}],h=i()*Math.PI*2;for(let x=0;x<t;x++){let b=h+(x+(i()-0.5)*0.35)/t*Math.PI*2,T=e*(0.33+i()*0.08);p.push({kind:"beacon",x:Math.floor(o+Math.cos(b)*T)+0.5,y:Math.floor(o+Math.sin(b)*T)+0.5})}let g=(x,b,T)=>{for(let d=0,y=0;d<b&&y<400;y++){let I=Math.floor(5+i()*(e-10)),R=Math.floor(5+i()*(e-10));if(p.some((C)=>Math.hypot(C.x-I,C.y-R)<T))continue;p.push(x==="hut"?{kind:x,x:I,y:R}:{kind:x,x:I+0.5,y:R+0.5}),d++}};g("hut",Math.round(e/26),13),g("chest",Math.round(e/9),8);for(let x=0;x<t+1;x++){let b=h+(x+0.5)/t*Math.PI*2+i()*0.3,T=e*(0.17+i()*0.22),d=o+Math.cos(b)*T,y=o+Math.sin(b)*T,I=4+i()*3;for(let R=1;R<e-1;R++)for(let C=1;C<e-1;C++)if(Math.hypot(C-d,R-y)+(on(C/3,R/3,n+5)-0.5)*3.5<I&&!p.some((D)=>Math.hypot(D.x-C-0.5,D.y-R-0.5)<4))s[l(C,R)]=1}for(let x of p)for(let[b,T]of Ku(x))r[l(b,T)]=1;let v=(x,b,T,d)=>{let y=i()*6;for(let I=0;I<d;I++)u(x,b+Math.cos(y+I*2.4)*Math.sqrt(I)*0.8,T+Math.sin(y+I*2.4)*Math.sqrt(I)*0.8)},A=(x,b)=>[o+Math.cos(b)*x,o+Math.sin(b)*x];v(si.bush,...A(6,h+1),4),v(si.mine,...A(7,h+3),2),v(si.tree,...A(8,h+5),14);let m=[];for(let x=0;x<e/5;x++){let b=4+i()*(e-8),T=4+i()*(e-8);if(Math.hypot(b-o,T-o)<10||[...m,...p].some((d)=>Math.hypot(d.x-b,d.y-T)<6))continue;m.push({x:b,y:T}),v(x%2?si.bush:si.mine,b,T,3+x%3)}for(let x=1;x<e-1;x++)for(let b=1;b<e-1;b++){if(Math.hypot(b-o,x-o)<7.5||m.some((y)=>Math.hypot(b-y.x,x-y.y)<3.5))continue;if(p.some((y)=>Math.hypot(b+0.5-y.x,x+0.5-y.y)<(y.kind==="beacon"?5:2.6)))continue;let T=on(b/6.5,x/6.5,n)*0.7+on(b/2.5,x/2.5,n+9)*0.3,d=Math.min(b,x,e-1-b,e-1-x)<3?0.14:0;if(T+d>0.62?i()<0.82:i()<0.02)u(si.tree,b,x)}let f=new Uint8Array(e*e),S=[l(Math.floor(o),Math.floor(o))];f[S[0]]=1;while(S.length){let x=S.pop(),b=x%e,T=x/e|0;for(let[d,y]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=b+d,R=T+y,C=l(I,R);if(!c(I,R)||f[C]||r[C])continue;f[C]=1,S.push(C)}}let w=(x)=>{for(let b=-2;b<=2;b++)for(let T=-2;T<=2;T++)if(f[l(Math.floor(x.x)+b,Math.floor(x.y)+T)])return!0;return!1};return p.every((x)=>x.kind!=="beacon"||w(x))?{size:e,seed:n,terrain:s,nodes:a,sites:p.filter((x)=>x.kind==="camp"||w(x))}:null}function Kl(e,t,n){for(let i=0;i<50;i++){let s=ju(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Cc="188";var Ic=0,Xa=1,Pc=2;var di=1,Lc=2,Xi=3,qi=0,Xt=1,qt=2,fi=0,pi=1,xs=2,qa=3,Ya=4,Dc=5;var Yi=100,Nc=101,Uc=102,Fc=103,Oc=104,Bc=200,zc=201,kc=202,Hc=203,Gc=204,Wc=205,Vc=206,Xc=207,qc=208,Yc=209,$c=210,Zc=211,Jc=212,Kc=213,jc=214,Qc=0,eh=1,th=2,$a=3,nh=4,ih=5,sh=6,rh=7,ah=0,oh=1,lh=2,vn=0,Za=1,Ja=2,Ka=3,vs=4,ja=5,Qa=6,eo=7;var mi=301,Vn=302,ys=303,Ms=304,Rr=1000,Cr=1001,ch=1002,Zt=1003,Ir=1004;var to=1005;var Pt=1006,hh=1007;var Xn=1008;var dn=1009,uh=1010,dh=1011,bs=1012,no=1013,qn=1014,yn=1015,nn=1016,io=1017,so=1018,gi=1020,fh=35902,ph=35899,mh=1021,gh=1022,fn=1023,_i=1026,Pn=1027,Ss=1028,ro=1029,xi=1030,ao=1031;var oo=1033,Pr=33776,Lr=33777,Dr=33778,Nr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,_o=37489,Ur=37490,xo=37491,vo=37808,yo=37809,Mo=37810,bo=37811,So=37812,Eo=37813,wo=37814,To=37815,Ao=37816,Ro=37817,Co=37818,Io=37819,Po=37820,Lo=37821,Do=36492,No=36494,Uo=36495,Fo=36283,Oo=36284,Fr=36285,Bo=36286;var zo=0,_h=1,vi="",$i="srgb",ko="srgb-linear",Ho="linear",xt="srgb";var xh=512,vh=513,yh=514,Go=515,Mh=516,bh=517,Wo=518,Vo=519;var Xo=35048;var qo="300 es",Yo=2000;function Qu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ed.Float16Array=Float16Array;function td(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _s(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sh(){let e=_s("canvas");return e.style.display="block",e}var jl={},Wi=null;function $o(...e){let t="THREE."+e.shift();if(Wi)Wi("log",t,...e);else console.log(t,...e)}function Eh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function We(...e){e=Eh(e);let t="THREE."+e.shift();if(Wi)Wi("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=Eh(e);let t="THREE."+e.shift();if(Wi)Wi("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function xn(...e){let t=e.join(" ");if(t in jl)return;jl[t]=!0,We(...e)}function wh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Th={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ln{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,ms=Math.PI/180,Vi=180/Math.PI;function Zi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[e&255]+Ut[e>>8&255]+Ut[e>>16&255]+Ut[e>>24&255]+"-"+Ut[t&255]+Ut[t>>8&255]+"-"+Ut[t>>16&15|64]+Ut[t>>24&255]+"-"+Ut[n&63|128]+Ut[n>>8&255]+"-"+Ut[n>>16&255]+Ut[n>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function Zo(e,t){return(e%t+t)%t}function nd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function id(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function gs(e,t,n){return(1-n)*e+n*t}function sd(e,t,n,i){return gs(e,t,1-Math.exp(-n*i))}function rd(e,t=1){return t-Math.abs(Zo(e,t*2)-t)}function ad(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function od(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function ld(e,t){return e+Math.floor(Math.random()*(t-e+1))}function cd(e,t){return e+Math.random()*(t-e)}function hd(e){return e*(0.5-Math.random())}function ud(e){if(e!==void 0)Ql=e;let t=Ql+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dd(e){return e*ms}function fd(e){return e*Vi}function pd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function md(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Es(e){return Math.pow(2,Math.floor(Math.log2(e)))}function gd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),u=a((t+i)/2),p=r((t-i)/2),h=a((t-i)/2),g=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*p,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*p,o*c);break;case"ZXZ":e.set(l*p,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*v,l*g,o*c);break;case"YXY":e.set(l*g,o*u,l*v,o*c);break;case"ZYZ":e.set(l*v,l*g,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Jo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Rh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Jo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Ko={DEG2RAD:ms,RAD2DEG:Vi,generateUUID:Zi,clamp:it,euclideanModulo:Zo,mapLinear:nd,inverseLerp:id,lerp:gs,damp:sd,pingpong:rd,smoothstep:ad,smootherstep:od,randInt:ld,randFloat:cd,randFloatSpread:hd,seededRandom:ud,degToRad:dd,radToDeg:fd,isPowerOfTwo:pd,ceilPowerOfTwo:md,floorPowerOfTwo:Es,setQuaternionFromProperEuler:gd,normalize:Rh,denormalize:Ah};class Ze{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],p=s[r+0],h=s[r+1],g=s[r+2],v=s[r+3];if(u!==v||o!==p||l!==h||c!==g){let A=o*p+l*h+c*g+u*v;if(A<0)p=-p,h=-h,g=-g,v=-v,A=-A;let m=1-a;if(A<0.9995){let f=Math.acos(A),S=Math.sin(f);m=Math.sin(m*f)/S,a=Math.sin(a*f)/S,o=o*m+p*a,l=l*m+h*a,c=c*m+g*a,u=u*m+v*a}else{o=o*m+p*a,l=l*m+h*a,c=c*m+g*a,u=u*m+v*a;let f=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=f,l*=f,c*=f,u*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],p=s[r+1],h=s[r+2],g=s[r+3];return e[t]=a*g+c*u+o*h-l*p,e[t+1]=o*g+c*p+l*u-a*h,e[t+2]=l*g+c*h+a*p-o*u,e[t+3]=c*g-a*u-o*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),p=o(n/2),h=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=p*c*u+l*h*g,this._y=l*h*u-p*c*g,this._z=l*c*g+p*h*u,this._w=l*c*u-p*h*g;break;case"YXZ":this._x=p*c*u+l*h*g,this._y=l*h*u-p*c*g,this._z=l*c*g-p*h*u,this._w=l*c*u+p*h*g;break;case"ZXY":this._x=p*c*u-l*h*g,this._y=l*h*u+p*c*g,this._z=l*c*g+p*h*u,this._w=l*c*u-p*h*g;break;case"ZYX":this._x=p*c*u-l*h*g,this._y=l*h*u+p*c*g,this._z=l*c*g-p*h*u,this._w=l*c*u+p*h*g;break;case"YZX":this._x=p*c*u+l*h*g,this._y=l*h*u+p*c*g,this._z=l*c*g-p*h*u,this._w=l*c*u-p*h*g;break;case"XZY":this._x=p*c*u-l*h*g,this._y=l*h*u-p*c*g,this._z=l*c*g+p*h*u,this._w=l*c*u+p*h*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],p=n+a+u;if(p>0){let h=0.5/Math.sqrt(p+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ba=new B,ec=new Jt;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],p=n[2],h=n[5],g=n[8],v=i[0],A=i[3],m=i[6],f=i[1],S=i[4],w=i[7],x=i[2],b=i[5],T=i[8];return s[0]=r*v+a*f+o*x,s[3]=r*A+a*S+o*b,s[6]=r*m+a*w+o*T,s[1]=l*v+c*f+u*x,s[4]=l*A+c*S+u*b,s[7]=l*m+c*w+u*T,s[2]=p*v+h*f+g*x,s[5]=p*A+h*S+g*b,s[8]=p*m+h*w+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,p=a*o-c*s,h=l*s-r*o,g=t*u+n*p+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*l-c*n)*v,e[2]=(a*n-i*r)*v,e[3]=p*v,e[4]=(c*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=h*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Sa=new $e,tc=new $e().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),nc=new $e().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _d(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=In(s.r),s.g=In(s.g),s.b=In(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:tc,fromXYZ:nc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:tc,fromXYZ:nc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var at=_d();function In(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Gi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ri;class jo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ri===void 0)Ri=_s("canvas");Ri.width=e.width,Ri.height=e.height;let i=Ri.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=In(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(In(t[n]/255)*255);else t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var xd=0;class ws{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ea(i[r].image));else s.push(Ea(i[r]))}else s=Ea(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ea(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return jo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return We("Texture: Unable to serialize Texture."),{}}var vd=0,wa=new B;class Ot extends Ln{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ot.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Zi(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=300;Ot.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],p=o[1],h=o[5],g=o[9],v=o[2],A=o[6],m=o[10];if(Math.abs(c-p)<0.01&&Math.abs(u-v)<0.01&&Math.abs(g-A)<0.01){if(Math.abs(c+p)<0.1&&Math.abs(u+v)<0.1&&Math.abs(g+A)<0.1&&Math.abs(l+h+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(h+1)/2,x=(m+1)/2,b=(c+p)/4,T=(u+v)/4,d=(g+A)/4;if(S>w&&S>x)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=b/n,s=T/n;else if(w>x)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=b/i,s=d/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=T/s,i=d/s;return this.set(n,i,s,t),this}let f=Math.sqrt((A-g)*(A-g)+(u-v)*(u-v)+(p-c)*(p-c));if(Math.abs(f)<0.001)f=1;return this.x=(A-g)/f,this.y=(u-v)/f,this.z=(p-c)/f,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qo extends Ln{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ot({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Qo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ji extends Ot{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class el extends Ot{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class dt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,p,h,g,v,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,p,h,g,v,A)}set(e,t,n,i,s,r,a,o,l,c,u,p,h,g,v,A){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=u,m[14]=p,m[3]=h,m[7]=g,m[11]=v,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),r=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=r*c,h=r*u,g=a*c,v=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+g*l,t[5]=p-v*l,t[9]=-a*o,t[2]=v-p*l,t[6]=g+h*l,t[10]=r*o}else if(e.order==="YXZ"){let p=o*c,h=o*u,g=l*c,v=l*u;t[0]=p+v*a,t[4]=g*a-h,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=v+p*a,t[10]=r*o}else if(e.order==="ZXY"){let p=o*c,h=o*u,g=l*c,v=l*u;t[0]=p-v*a,t[4]=-r*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=v-p*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let p=r*c,h=r*u,g=a*c,v=a*u;t[0]=o*c,t[4]=g*l-h,t[8]=p*l+v,t[1]=o*u,t[5]=v*l+p,t[9]=h*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let p=r*o,h=r*l,g=a*o,v=a*l;t[0]=o*c,t[4]=v-p*u,t[8]=g*u+h,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+g,t[10]=p-v*u}else if(e.order==="XZY"){let p=r*o,h=r*l,g=a*o,v=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=p*u+v,t[5]=r*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*c,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,Md)}lookAt(e,t,n){let i=this.elements;if(Yt.subVectors(e,t),Yt.lengthSq()===0)Yt.z=1;if(Yt.normalize(),zn.crossVectors(n,Yt),zn.lengthSq()===0){if(Math.abs(n.z)===1)Yt.x+=0.0001;else Yt.z+=0.0001;Yt.normalize(),zn.crossVectors(n,Yt)}return zn.normalize(),er.crossVectors(Yt,zn),i[0]=zn.x,i[4]=er.x,i[8]=Yt.x,i[1]=zn.y,i[5]=er.y,i[9]=Yt.y,i[2]=zn.z,i[6]=er.z,i[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],p=n[9],h=n[13],g=n[2],v=n[6],A=n[10],m=n[14],f=n[3],S=n[7],w=n[11],x=n[15],b=i[0],T=i[4],d=i[8],y=i[12],I=i[1],R=i[5],C=i[9],D=i[13],U=i[2],O=i[6],W=i[10],j=i[14],z=i[3],re=i[7],V=i[11],te=i[15];return s[0]=r*b+a*I+o*U+l*z,s[4]=r*T+a*R+o*O+l*re,s[8]=r*d+a*C+o*W+l*V,s[12]=r*y+a*D+o*j+l*te,s[1]=c*b+u*I+p*U+h*z,s[5]=c*T+u*R+p*O+h*re,s[9]=c*d+u*C+p*W+h*V,s[13]=c*y+u*D+p*j+h*te,s[2]=g*b+v*I+A*U+m*z,s[6]=g*T+v*R+A*O+m*re,s[10]=g*d+v*C+A*W+m*V,s[14]=g*y+v*D+A*j+m*te,s[3]=f*b+S*I+w*U+x*z,s[7]=f*T+S*R+w*O+x*re,s[11]=f*d+S*C+w*W+x*V,s[15]=f*y+S*D+w*j+x*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],p=e[10],h=e[14],g=e[3],v=e[7],A=e[11],m=e[15],f=o*h-l*p,S=a*h-l*u,w=a*p-o*u,x=r*h-l*c,b=r*p-o*c,T=r*u-a*c;return t*(v*f-A*S+m*w)-n*(g*f-A*x+m*b)+i*(g*S-v*x+m*T)-s*(g*w-v*b+A*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],p=e[10],h=e[11],g=e[12],v=e[13],A=e[14],m=e[15],f=t*a-n*r,S=t*o-i*r,w=t*l-s*r,x=n*o-i*a,b=n*l-s*a,T=i*l-s*o,d=c*v-u*g,y=c*A-p*g,I=c*m-h*g,R=u*A-p*v,C=u*m-h*v,D=p*m-h*A,U=f*D-S*C+w*R+x*I-b*y+T*d;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(a*D-o*C+l*R)*O,e[1]=(i*C-n*D-s*R)*O,e[2]=(v*T-A*b+m*x)*O,e[3]=(p*b-u*T-h*x)*O,e[4]=(o*I-r*D-l*y)*O,e[5]=(t*D-i*I+s*y)*O,e[6]=(A*w-g*T-m*S)*O,e[7]=(c*T-p*w+h*S)*O,e[8]=(r*C-a*I+l*d)*O,e[9]=(n*I-t*C-s*d)*O,e[10]=(g*b-v*w+m*f)*O,e[11]=(u*w-c*b-h*f)*O,e[12]=(a*y-r*R-o*d)*O,e[13]=(t*R-n*y+i*d)*O,e[14]=(v*S-g*x-A*f)*O,e[15]=(c*x-u*S+p*f)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,p=s*l,h=s*c,g=s*u,v=r*c,A=r*u,m=a*u,f=o*l,S=o*c,w=o*u,{x,y:b,z:T}=n;return i[0]=(1-(v+m))*x,i[1]=(h+w)*x,i[2]=(g-S)*x,i[3]=0,i[4]=(h-w)*b,i[5]=(1-(p+m))*b,i[6]=(A+f)*b,i[7]=0,i[8]=(g+S)*T,i[9]=(A-f)*T,i[10]=(1-(p+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ci.set(i[0],i[1],i[2]).length(),a=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ln.copy(this);let l=1/r,c=1/a,u=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),p=(t+e)/(t-e),h=(n+i)/(n-i),g,v;if(o)g=s/(r-s),v=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),h=-(n+i)/(n-i),g,v;if(o)g=1/(r-s),v=r/(r-s);else if(a===2000)g=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ci=new B,ln=new dt,yd=new B(0,0,0),Md=new B(1,1,1),zn=new B,er=new B,Yt=new B,ic=new dt,sc=new Jt;class Vt{constructor(e=0,t=0,n=0,i=Vt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],p=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(it(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(it(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(p,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(it(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vt.DEFAULT_ORDER="XYZ";class Or{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var bd=0,rc=new B,Ii=new Jt,Sn=new dt,tr=new B,cs=new B,Sd=new B,Ed=new Jt,ac=new B(1,0,0),oc=new B(0,1,0),lc=new B(0,0,1),cc={type:"added"},wd={type:"removed"},Pi={type:"childadded",child:null},Ta={type:"childremoved",child:null},Aa=!0,Ra=!0;class Gt extends Ln{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();let e=new B,t=new Vt,n=new Jt,i=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new $e}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Aa,this.matrixWorldAutoUpdate=Ra,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(ac,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ac,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)tr.copy(e);else tr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Sn.lookAt(cs,tr,this.up);else Sn.lookAt(tr,cs,this.up);if(this.quaternion.setFromRotationMatrix(Sn),i)Sn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ii.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),p=r(e.skeletons),h=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(p.length>0)n.skeletons=p;if(h.length>0)n.animations=h;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Aa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Aa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ra}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ra=e}}Gt.DEFAULT_UP=new B(0,1,0);class Wn extends Gt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Td={type:"move"};class Ts{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let A=t.getJointPose(v,n),m=this._getHandJoint(l,v);if(A!==null)m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius;m.visible=A!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=c.position.distanceTo(u.position),h=0.02,g=0.005;if(l.inputState.pinching&&p>h+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&p<=h-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Td)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},ai={h:0,s:0,l:0};function Ca(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Zo(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ca(r,s,e+0.3333333333333333),this.g=Ca(r,s,e),this.b=Ca(r,s,e-0.3333333333333333)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ch[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else We("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return at.workingToColorSpace(Ft.copy(this),e),Math.round(it(Ft.r*255,0,255))*65536+Math.round(it(Ft.g*255,0,255))*256+Math.round(it(Ft.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ft.copy(this),t);let{r:n,g:i,b:s}=Ft,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e="srgb"){at.workingToColorSpace(Ft.copy(this),e);let{r:t,g:n,b:i}=Ft;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(cn),this.setHSL(cn.h+e,cn.s+t,cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(cn),e.getHSL(ai),cn.s===0)cn.h=ai.h;if(ai.s===0)ai.h=cn.h;let n=gs(cn.h,ai.h,t),i=gs(cn.s,ai.s,t),s=gs(cn.l,ai.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ft=new Ve;Ve.NAMES=Ch;class Br extends Gt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var hn=new B,En=new B,Ia=new B,wn=new B,Li=new B,Di=new B,hc=new B,Pa=new B,La=new B,Da=new B,Na=new _t,Ua=new _t,Fa=new _t;class Rn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),En.subVectors(n,t),Ia.subVectors(e,t);let r=hn.dot(hn),a=hn.dot(En),o=hn.dot(Ia),l=En.dot(En),c=En.dot(Ia),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,h=(l*o-a*c)*p,g=(r*c-a*o)*p;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,wn)===null)return!1;return wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,wn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,wn.x),o.addScaledVector(r,wn.y),o.addScaledVector(a,wn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Na.setScalar(0),Ua.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Na,s.x),r.addScaledVector(Ua,s.y),r.addScaledVector(Fa,s.z),r}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),En.subVectors(e,t),hn.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),hn.cross(En).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Li.subVectors(i,n),Di.subVectors(s,n),Pa.subVectors(e,n);let o=Li.dot(Pa),l=Di.dot(Pa);if(o<=0&&l<=0)return t.copy(n);La.subVectors(e,i);let c=Li.dot(La),u=Di.dot(La);if(c>=0&&u<=c)return t.copy(i);let p=o*u-c*l;if(p<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Li,r);Da.subVectors(e,s);let h=Li.dot(Da),g=Di.dot(Da);if(g>=0&&h<=g)return t.copy(s);let v=h*l-o*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Di,a);let A=c*g-h*u;if(A<=0&&u-c>=0&&h-g>=0)return hc.subVectors(s,i),a=(u-c)/(u-c+(h-g)),t.copy(i).addScaledVector(hc,a);let m=1/(A+v+p);return r=v*m,a=p*m,t.copy(n).addScaledVector(Li,r).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dn{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,un);else un.fromBufferAttribute(s,r);un.applyMatrix4(e.matrixWorld),this.expandByPoint(un)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();nr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();nr.copy(n.boundingBox)}nr.applyMatrix4(e.matrixWorld),this.union(nr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(hs),ir.subVectors(this.max,hs),Ni.subVectors(e.a,hs),Ui.subVectors(e.b,hs),Fi.subVectors(e.c,hs),!Oa(Ad,Ni,Ui,Fi,ir))return!1;kn.subVectors(Ui,Ni),Hn.subVectors(Fi,Ui),oi.subVectors(Ni,Fi);let t=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-oi.z,oi.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,oi.z,0,-oi.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-oi.y,oi.x,0];if(!Oa(t,Ni,Ui,Fi,ir))return!1;return sr.crossVectors(kn,Hn),t=[sr.x,sr.y,sr.z],Oa(t,Ni,Ui,Fi,ir)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(un).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Tn=[new B,new B,new B,new B,new B,new B,new B,new B],un=new B,nr=new Dn,Ni=new B,Ui=new B,Fi=new B,kn=new B,Hn=new B,oi=new B,hs=new B,ir=new B,sr=new B,li=new B,Ad=[1,0,0,0,1,0,0,0,1];function Oa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){li.fromArray(e,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=n.dot(li),u=i.dot(li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var wt=new B,rr=new Ze,Rd=0;class St extends Ln{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Jo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}}class zr extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kr extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Cd=new Dn,us=new B,Ba=new B;class Yn{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(Ba)),this.expandByPoint(us.copy(e.center).sub(Ba));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Id=0,en=new dt,za=new Gt,Oi=new B,$t=new Dn,ds=new Dn,mn=new B,ar=new B,or=new B;class Mt extends Ln{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Qu(e))?kr:zr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Dn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if($t.setFromBufferAttribute(s),this.morphTargetsRelative)ar.addVectors(this.boundingBox.min,$t.min),or.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or);else this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Yn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ds.setFromBufferAttribute(a),this.morphTargetsRelative)ar.addVectors($t.min,ds.min),or.addVectors($t.max,ds.max),$t.expandByPoint(ar),$t.expandByPoint(or);else $t.expandByPoint(ds.min),$t.expandByPoint(ds.max)}$t.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(mn.fromBufferAttribute(a,l),o)Oi.fromBufferAttribute(e,l),mn.add(Oi);i=Math.max(i,n.distanceToSquared(mn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new B,o[y]=new B;let c=new B,u=new B,p=new B,h=new Ze,g=new Ze,v=new Ze,A=new B,m=new B;function f(y,I,R){l[y]=l[I]=l[R]=1,c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,I),p.fromBufferAttribute(n,R),h.fromBufferAttribute(s,y),g.fromBufferAttribute(s,I),v.fromBufferAttribute(s,R),u.sub(c),p.sub(c),g.sub(h),v.sub(h);let C=1/(g.x*v.y-v.x*g.y);if(!isFinite(C))return;A.copy(u).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(C),m.copy(p).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(C),a[y].add(A),a[I].add(A),a[R].add(A),o[y].add(m),o[I].add(m),o[R].add(m)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let y=0,I=S.length;y<I;++y){let R=S[y],{start:C,count:D}=R;for(let U=C,O=Math.min(e.count,C+D);U<O;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new B,x=new B,b=new B,T=new B;function d(y){b.fromBufferAttribute(i,y),T.copy(b);let I=a[y];if(w.copy(I),w.sub(b.multiplyScalar(b.dot(I))).normalize(),w.lengthSq()===0){if(Math.abs(T.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(T,w).normalize()}x.crossVectors(T,I);let C=x.dot(o[y])<0?-1:1;r.setXYZW(y,w.x,w.y,w.z,C)}for(let y=0,I=n.count;y<I;++y)if(l[y])d(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let i=new B,s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),v=e.getX(p+1),A=e.getX(p+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,A),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,A),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let p=0,h=t.count;p<h;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,p=new l.constructor(o.length*c),h=0,g=0;for(let v=0,A=o.length;v<A;v++){if(a.isInterleavedBufferAttribute)h=o[v]*a.data.stride+a.offset;else h=o[v]*c;for(let m=0;m<c;m++)p[g++]=l[h++]}return new St(p,c,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Mt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let p=l[c],h=e(p,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,p=l.length;u<p;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,h=u.length;p<h;p++)c.push(u[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ka=new B,Pd=new B,Ld=new $e;class _n{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ka.subVectors(n,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ka),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ld.getNormalMatrix(e),i=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Dd=0;class Nn extends Ln{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ve().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new _n().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ze().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var An=new B,Ha=new B,lr=new B,cr=new B;class Hr{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ha.copy(e).add(t).multiplyScalar(0.5),lr.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(Ha);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(lr),a=cr.dot(this.direction),o=-cr.dot(lr),l=cr.lengthSq(),c=Math.abs(1-r*r),u,p,h,g;if(c>0)if(u=r*o-a,p=r*a-o,g=s*c,u>=0)if(p>=-g)if(p<=g){let v=1/c;u*=v,p*=v,h=u*(u+r*p+2*a)+p*(r*u+p+2*o)+l}else p=s,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*o)+l;else p=-s,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*o)+l;else if(p<=-g)u=Math.max(0,-(-r*s+a)),p=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+p*(p+2*o)+l;else if(p<=g)u=0,p=Math.min(Math.max(-s,-o),s),h=p*(p+2*o)+l;else u=Math.max(0,-(r*s+a)),p=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+p*(p+2*o)+l;else p=r>0?-s:s,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Ha).addScaledVector(lr,p);return h}intersectSphere(e,t){if(e.radius<0)return null;An.subVectors(e.center,this.origin);let n=An.dot(this.direction),i=An.dot(An)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;if(l>=0)n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l;else n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l;if(c>=0)s=(e.min.y-p.y)*c,r=(e.max.y-p.y)*c;else s=(e.max.y-p.y)*c,r=(e.min.y-p.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-p.z)*u,o=(e.max.z-p.z)*u;else a=(e.max.z-p.z)*u,o=(e.min.z-p.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,p=e.y-r.y,h=e.z-r.z,g=t.x-r.x,v=t.y-r.y,A=t.z-r.z,m=n.x-r.x,f=n.y-r.y,S=n.z-r.z,w=Math.abs(o),x=Math.abs(l),b=Math.abs(c),T,d,y,I,R,C,D,U,O,W,j,z;if(w>=x&&w>=b)if(y=o,C=u,O=g,z=m,o>=0)T=l,d=c,I=p,R=h,D=v,U=A,W=f,j=S;else T=c,d=l,I=h,R=p,D=A,U=v,W=S,j=f;else if(x>=b)if(y=l,C=p,O=v,z=f,l>=0)T=c,d=o,I=h,R=u,D=A,U=g,W=S,j=m;else T=o,d=c,I=u,R=h,D=g,U=A,W=m,j=S;else if(y=c,C=h,O=A,z=S,c>=0)T=o,d=l,I=u,R=p,D=g,U=v,W=m,j=f;else T=l,d=o,I=p,R=u,D=v,U=g,W=f,j=m;if(y===0)return null;let re=T/y,V=d/y,te=1/y,_e=I-re*C,Me=R-V*C,se=D-re*O,he=U-V*O,Ce=W-re*z,ze=j-V*z,Fe=Ce*he-ze*se,Re=_e*ze-Me*Ce,ht=se*Me-he*_e;if(i){if(Fe<0||Re<0||ht<0)return null}else if((Fe<0||Re<0||ht<0)&&(Fe>0||Re>0||ht>0))return null;let Ke=Fe+Re+ht;if(Ke===0)return null;let Je=te*(Fe*C+Re*O+ht*z);if(Ke>0?Je<0:Je>0)return null;return this.at(Je/Ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class As extends Nn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var uc=new dt,ci=new Hr,hr=new Yn,dc=new B,ur=new B,dr=new B,fr=new B,fc=new B,pc=new B,mc=new B,pr=new Ze,mr=new Ze,gr=new Ze,Ga=new _t,_r=new _t,gc=new B,xr=new B;class Wt extends Gt{constructor(e=new Mt,t=new As){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_r.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(Ga.fromBufferAttribute(r[l],t),a)_r.addScaledVector(Ga,u);else _r.addScaledVector(Ga.sub(n),u)}n.add(_r)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(hr.copy(n.boundingSphere),hr.applyMatrix4(s),ci.copy(e.ray).recast(e.near),hr.containsPoint(ci.origin)===!1){if(ci.intersectSphere(hr,dc)===null)return;if(ci.origin.distanceToSquared(dc)>(e.far-e.near)**2)return}if(uc.copy(s).invert(),ci.copy(e.ray).applyMatrix4(uc),n.boundingBox!==null){if(ci.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ci)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:p,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){let A=p[g],m=r[A.materialIndex],f=Math.max(A.start,h.start),S=Math.min(a.count,Math.min(A.start+A.count,h.start+h.count));for(let w=f,x=S;w<x;w+=3){let b=a.getX(w),T=a.getX(w+1),d=a.getX(w+2);if(i=vr(this,m,e,n,l,c,u,b,T,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=A.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let A=g,m=v;A<m;A+=3){let f=a.getX(A),S=a.getX(A+1),w=a.getX(A+2);if(i=vr(this,r,e,n,l,c,u,f,S,w),i)i.faceIndex=Math.floor(A/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){let A=p[g],m=r[A.materialIndex],f=Math.max(A.start,h.start),S=Math.min(o.count,Math.min(A.start+A.count,h.start+h.count));for(let w=f,x=S;w<x;w+=3){let b=w,T=w+1,d=w+2;if(i=vr(this,m,e,n,l,c,u,b,T,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=A.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let A=g,m=v;A<m;A+=3){let f=A,S=A+1,w=A+2;if(i=vr(this,r,e,n,l,c,u,f,S,w),i)i.faceIndex=Math.floor(A/3),t.push(i)}}}}function Nd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;xr.copy(o),xr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xr);if(c<n.near||c>n.far)return null;return{distance:c,point:xr.clone(),object:e}}function vr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,ur),e.getVertexAttribute("position",l,dr),e.getVertexAttribute("position",c,fr);let u=Nd(e,t,n,i,ur,dr,fr,gc);if(u){let p=new B;if(Rn.getBarycoord(gc,ur,dr,fr,p),s)e.getVertexAttribute("uv",o,pr),e.getVertexAttribute("uv",l,mr),e.getVertexAttribute("uv",c,gr),u.uv=new Ze().addScaledVector(pr,p.x).addScaledVector(mr,p.y).addScaledVector(gr,p.z);if(r)e.getVertexAttribute("uv1",o,pr),e.getVertexAttribute("uv1",l,mr),e.getVertexAttribute("uv1",c,gr),u.uv1=new Ze().addScaledVector(pr,p.x).addScaledVector(mr,p.y).addScaledVector(gr,p.z);if(a){if(e.getVertexAttribute("normal",o,fc),e.getVertexAttribute("normal",l,pc),e.getVertexAttribute("normal",c,mc),u.normal=new B().addScaledVector(fc,p.x).addScaledVector(pc,p.y).addScaledVector(mc,p.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new B,materialIndex:0};Rn.getNormal(ur,dr,fr,h.normal),u.face=h,u.barycoord=p}return u}class Un extends Ot{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,p){super(null,r,a,o,l,c,i,s,u,p);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn extends St{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Bi=new dt,_c=new dt,yr=[],xc=new Dn,Ud=new dt,fs=new Wt,ps=new Yn;class Ki extends Wt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ud)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Dn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),xc.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(xc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Yn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),ps.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Bi),_c.multiplyMatrices(n,Bi),fs.matrixWorld=_c,fs.raycast(e,yr);for(let r=0,a=yr.length;r<a;r++){let o=yr[r];o.instanceId=s,o.object=this,t.push(o)}yr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Un(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var hi=new Yn,Fd=new Ze(0.5,0.5),Mr=new B;class ui{constructor(e=new _n,t=new _n,n=new _n,i=new _n,s=new _n,r=new _n){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],p=s[6],h=s[7],g=s[8],v=s[9],A=s[10],m=s[11],f=s[12],S=s[13],w=s[14],x=s[15];if(i[0].setComponents(l-r,h-c,m-g,x-f).normalize(),i[1].setComponents(l+r,h+c,m+g,x+f).normalize(),i[2].setComponents(l+a,h+u,m+v,x+S).normalize(),i[3].setComponents(l-a,h-u,m-v,x-S).normalize(),n)i[4].setComponents(o,p,A,w).normalize(),i[5].setComponents(l-o,h-p,m-A,x-w).normalize();else if(i[4].setComponents(l-o,h-p,m-A,x-w).normalize(),t===2000)i[5].setComponents(l+o,h+p,m+A,x+w).normalize();else if(t===2001)i[5].setComponents(o,p,A,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=Fd.distanceTo(e.center);return hi.radius=0.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var vc=new dt;class Gr{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(vc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ui;n[i].setFromProjectionMatrix(vc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ui;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Gr().copy(this)}}class tl extends Nn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var yc=new dt,Va=new Hr,br=new Yn,Sr=new B;class Rs extends Gt{constructor(e=new Mt,t=new tl){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=s,e.ray.intersectsSphere(br)===!1)return;yc.copy(i).invert(),Va.copy(e.ray).applyMatrix4(yc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let g=p,v=h;g<v;g++){let A=l.getX(g);Sr.fromBufferAttribute(u,A),Mc(Sr,A,o,i,e,t,this)}}else{let p=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let g=p,v=h;g<v;g++)Sr.fromBufferAttribute(u,g),Mc(Sr,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mc(e,t,n,i,s,r,a){let o=Va.distanceSqToPoint(e);if(o<n){let l=new B;Va.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Wr extends Ot{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $n extends Ot{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Vr extends $n{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xr extends Ot{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zn extends Mt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],p=0,h=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2));function g(v,A,m,f,S,w,x,b,T,d,y){let I=w/T,R=x/d,C=w/2,D=x/2,U=b/2,O=T+1,W=d+1,j=0,z=0,re=new B;for(let V=0;V<W;V++){let te=V*R-D;for(let _e=0;_e<O;_e++){let Me=_e*I-C;re[v]=Me*f,re[A]=te*S,re[m]=U,l.push(re.x,re.y,re.z),re[v]=0,re[A]=0,re[m]=b>0?1:-1,c.push(re.x,re.y,re.z),u.push(_e/T),u.push(1-V/d),j+=1}}for(let V=0;V<d;V++)for(let te=0;te<T;te++){let _e=p+te+O*V,Me=p+te+O*(V+1),se=p+(te+1)+O*(V+1),he=p+(te+1)+O*V;o.push(_e,Me,he),o.push(Me,se,he),z+=6}a.addGroup(h,z,y),h+=z,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cs extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new B,c=new Ze;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,p=3;u<=t;u++,p+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[p]/e+1)/2,c.y=(r[p+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ji extends Mt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],p=[],h=[],g=0,v=[],A=n/2,m=0;if(f(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(c),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(p,3)),this.setAttribute("uv",new ct(h,2));function f(){let w=new B,x=new B,b=0,T=(t-e)/n;for(let d=0;d<=s;d++){let y=[],I=d/s,R=I*(t-e)+e;for(let C=0;C<=i;C++){let D=C/i,U=D*o+a,O=Math.sin(U),W=Math.cos(U);x.x=R*O,x.y=-I*n+A,x.z=R*W,u.push(x.x,x.y,x.z),w.set(O,T,W).normalize(),p.push(w.x,w.y,w.z),h.push(D,1-I),y.push(g++)}v.push(y)}for(let d=0;d<i;d++)for(let y=0;y<s;y++){let I=v[y][d],R=v[y+1][d],C=v[y+1][d+1],D=v[y][d+1];if(e>0||y!==0)c.push(I,R,D),b+=3;if(t>0||y!==s-1)c.push(R,C,D),b+=3}l.addGroup(m,b,0),m+=b}function S(w){let x=g,b=new Ze,T=new B,d=0,y=w===!0?e:t,I=w===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,A*I,0),p.push(0,I,0),h.push(0.5,0.5),g++;let R=g;for(let C=0;C<=i;C++){let U=C/i*o+a,O=Math.cos(U),W=Math.sin(U);T.x=y*W,T.y=A*I,T.z=y*O,u.push(T.x,T.y,T.z),p.push(0,I,0),b.x=O*0.5+0.5,b.y=W*0.5*I+0.5,h.push(b.x,b.y),g++}for(let C=0;C<i;C++){let D=x+C,U=R+C;if(w===!0)c.push(U,U+1,D);else c.push(U+1,U,D);d+=3}l.addGroup(m,d,w===!0?1:2),m+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Is extends ji{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends Mt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let S=new B,w=new B,x=new B;for(let b=0;b<t.length;b+=3)h(t[b+0],S),h(t[b+1],w),h(t[b+2],x),o(S,w,x,f)}function o(f,S,w,x){let b=x+1,T=[];for(let d=0;d<=b;d++){T[d]=[];let y=f.clone().lerp(w,d/b),I=S.clone().lerp(w,d/b),R=b-d;for(let C=0;C<=R;C++)if(C===0&&d===b)T[d][C]=y;else T[d][C]=y.clone().lerp(I,C/R)}for(let d=0;d<b;d++)for(let y=0;y<2*(b-d)-1;y++){let I=Math.floor(y/2);if(y%2===0)p(T[d][I+1]),p(T[d+1][I]),p(T[d][I]);else p(T[d][I+1]),p(T[d+1][I+1]),p(T[d+1][I])}}function l(f){let S=new B;for(let w=0;w<s.length;w+=3)S.x=s[w+0],S.y=s[w+1],S.z=s[w+2],S.normalize().multiplyScalar(f),s[w+0]=S.x,s[w+1]=S.y,s[w+2]=S.z}function c(){let f=new B;for(let S=0;S<s.length;S+=3){f.x=s[S+0],f.y=s[S+1],f.z=s[S+2];let w=A(f)/2/Math.PI+0.5,x=m(f)/Math.PI+0.5;r.push(w,1-x)}g(),u()}function u(){for(let f=0;f<r.length;f+=6){let S=r[f+0],w=r[f+2],x=r[f+4],b=Math.max(S,w,x),T=Math.min(S,w,x);if(b>0.9&&T<0.1){if(S<0.2)r[f+0]+=1;if(w<0.2)r[f+2]+=1;if(x<0.2)r[f+4]+=1}}}function p(f){s.push(f.x,f.y,f.z)}function h(f,S){let w=f*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function g(){let f=new B,S=new B,w=new B,x=new B,b=new Ze,T=new Ze,d=new Ze;for(let y=0,I=0;y<s.length;y+=9,I+=6){f.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),w.set(s[y+6],s[y+7],s[y+8]),b.set(r[I+0],r[I+1]),T.set(r[I+2],r[I+3]),d.set(r[I+4],r[I+5]),x.copy(f).add(S).add(w).divideScalar(3);let R=A(x);v(b,I+0,f,R),v(T,I+2,S,R),v(d,I+4,w,R)}}function v(f,S,w,x){if(x<0&&f.x===1)r[S]=f.x-1;if(w.x===0&&w.z===0)r[S]=x/2/Math.PI+0.5}function A(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.vertices,e.indices,e.radius,e.detail)}}class Ps extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ps(e.radius,e.detail)}}class Ls extends Mt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,p=t/o,h=[],g=[],v=[],A=[];for(let m=0;m<c;m++){let f=m*p-r;for(let S=0;S<l;S++){let w=S*u-s;g.push(w,-f,0),v.push(0,0,1),A.push(S/a),A.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let S=f+l*m,w=f+l*(m+1),x=f+1+l*(m+1),b=f+1+l*m;h.push(S,w,b),h.push(w,x,b)}this.setIndex(h),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ds extends Mt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,p=(t-e)/i,h=new B,g=new Ze;for(let v=0;v<=i;v++){for(let A=0;A<=n;A++){let m=s+A/n*r;h.x=u*Math.cos(m),h.y=u*Math.sin(m),o.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}u+=p}for(let v=0;v<i;v++){let A=v*(n+1);for(let m=0;m<n;m++){let f=m+A,S=f,w=f+n+1,x=f+n+2,b=f+1;a.push(S,w,b),a.push(w,x,b)}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ns extends Mt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new B,p=new B,h=[],g=[],v=[],A=[];for(let m=0;m<=n;m++){let f=[],S=m/n,w=r+S*a,x=e*Math.cos(w),b=Math.sqrt(e*e-x*x),T=0;if(m===0&&r===0)T=0.5/t;else if(m===n&&o===Math.PI)T=-0.5/t;for(let d=0;d<=t;d++){let y=d/t,I=i+y*s;u.x=-b*Math.cos(I),u.y=x,u.z=b*Math.sin(I),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),A.push(y+T,1-S),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<t;f++){let S=c[m][f+1],w=c[m][f],x=c[m+1][f],b=c[m+1][f+1];if(m!==0||r>0)h.push(S,w,b);if(m!==n-1||o<Math.PI)h.push(w,x,b)}this.setIndex(h),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function yi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(bc(s))if(s.isRenderTargetTexture)We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(bc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Bt(e){let t={};for(let n=0;n<e.length;n++){let i=yi(e[n]);for(let s in i)t[s]=i[s]}return t}function bc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Od(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return at.workingColorSpace}var Ih={clone:yi,merge:Bt},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends Nn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class il extends Kt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Us extends Nn{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yr extends Nn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qi extends Nn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sl extends Nn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function zi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Er(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Mi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class rl extends Mi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),v=g*g,A=v*g,m=-p*A+2*p*v-p*g,f=(1+p)*A+(-1.5-2*p)*v+(-0.5+p)*g+1,S=(-1-h)*A+(1.5+h)*v+0.5*g,w=h*A-h*v;for(let x=0;x!==a;++x)s[x]=m*r[c+x]+f*r[l+x]+S*r[o+x]+w*r[u+x];return s}}class al extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let p=0;p!==a;++p)s[p]=r[l+p]*u+r[o+p]*c;return s}}class ol extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ll extends Mi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(i-t),v=1-g;for(let A=0;A!==a;++A)s[A]=r[l+A]*v+r[o+A]*g;return s}let p=a*2,h=e-1;for(let g=0;g!==a;++g){let v=r[l+g],A=r[o+g],m=h*p+g*2,f=u[m],S=u[m+1],w=e*p+g*2,x=c[w],b=c[w+1],T=Hd(n,t,f,x,i);s[g]=Ph(T,v,S,b,A)}return s}}function Ph(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function kd(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Hd(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Ph(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=kd(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class rn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zi(t,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zi(e.times,Array),values:zi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Er(e.settings))n.settings={inTangents:zi(e.settings.inTangents,Array),outTangents:zi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Er(this.settings))Sc(this.settings.inTangents,e),Sc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Er(this.settings))Ec(this.settings.inTangents,e),Ec(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(td(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,p=u-n,h=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[p+g]||v!==t[h+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,p=r*n;for(let h=0;h!==n;++h)t[p+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Er(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Sc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Ec(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=2301;class bi extends rn{constructor(e,t,n){super(e,t,n)}}bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=2300;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;class cl extends rn{constructor(e,t,n,i){super(e,t,n,i)}}cl.prototype.ValueTypeName="color";class hl extends rn{constructor(e,t,n,i){super(e,t,n,i)}}hl.prototype.ValueTypeName="number";class ul extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Jt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class $r extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}}$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;class Si extends rn{constructor(e,t,n){super(e,t,n)}}Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=2300;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;class dl extends rn{constructor(e,t,n,i){super(e,t,n,i)}}dl.prototype.ValueTypeName="vector";class fl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,p=l.length;u<p;u+=2){let h=l[u],g=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Lh=new fl;class pl{constructor(e){if(this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Fs extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zr extends Fs{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Wa=new dt,wc=new B,Tc=new B;class Jr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wa,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var wr=new B,Tr=new Jt,gn=new B;class Kr extends Gt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(wr,Tr,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wr,Tr,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(wr,Tr,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wr,Tr,gn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Gn=new B,Ac=new Ze,Rc=new Ze;class Ht extends Kr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ms*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(ms*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Rc),t.subVectors(Rc,Ac)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ms*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Dh extends Jr{constructor(){super(new Ht(90,1,0.5,500));this.isPointLightShadow=!0}}class Os extends Fs{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class jr extends Kr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Nh extends Jr{constructor(){super(new jr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Qr extends Fs{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ea extends Mt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var ki=-90,Hi=1;class Bs extends Gt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(ki,Hi,e,t);i.layers=this.layers,this.add(i);let s=new Ht(ki,Hi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ki,Hi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ki,Hi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ki,Hi,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ki,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;if(e.isWebGLRenderer===!0)A=e.state.buffers.depth.getReversed();else A=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),A&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),A&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),A&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),A&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),A&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),A&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,p,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ml extends Ht{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var gl="\\[\\]\\.:\\/",Gd=new RegExp("["+gl+"]","g"),_l="[^"+gl+"]",Wd="[^"+gl.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",_l),Xd=/(WCOD+)?/.source.replace("WCOD",Wd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),$d=new RegExp("^"+Vd+Xd+qd+Yd+"$"),Zd=["material","materials","bones","map"],Ar=["__proto__","constructor","prototype"];class Uh{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(e){let t=$d.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Zd.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ar.includes(n)||Ar.includes(t.objectIndex)||Ar.includes(i)||Ar.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Uh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);class Fh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Cn=Jd();function Jd(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Kd(e){if(Math.abs(e)>65504)We("DataUtils.toHalfFloat(): Value out of range.");e=it(e,-65504,65504),Cn.floatView[0]=e;let t=Cn.uint32View[0],n=t>>23&511;return Cn.baseTable[n]+((t&8388607)>>Cn.shiftTable[n])}function jd(e){let t=e>>10;return Cn.uint32View[0]=Cn.mantissaTable[Cn.offsetTable[t]+(e&1023)]+Cn.exponentTable[t],Cn.floatView[0]}class zs{static toHalfFloat(e){return Kd(e)}static fromHalfFloat(e){return jd(e)}}function xl(e,t,n,i){let s=Qd(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qd(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)We("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function su(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ef(e){let t=new WeakMap;function n(l,c){let{array:u,usage:p}=l,h=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,p),l.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:p,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,p);else{h.sort(s);let g=0;for(let v=1;v<h.length;v++){let A=h[g],m=h[v];if(m.start<=A.start+A.count+1)A.count=Math.max(A.count,m.start+m.count-A.start);else++g,h[g]=m}h.length=g+1;for(let v=0,A=h.length;v<A;v++){let m=h[v];e.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let p=t.get(l);if(!p||p.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yf=`#ifdef USE_ANISOTROPY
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,ep=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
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
#endif`,gp=`#ifdef USE_MORPHNORMALS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform float backgroundBlurriness;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:tf,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:af,alphatest_pars_fragment:of,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:yf,color_fragment:Mf,color_pars_fragment:bf,color_pars_vertex:Sf,color_vertex:Ef,common:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:If,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Uf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:$f,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:ep,lights_fragment_maps:tp,lights_fragment_end:np,lightprobes_pars_fragment:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:op,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:_p,morphtarget_vertex:xp,normal_fragment_begin:vp,normal_fragment_maps:yp,normal_pars_fragment:Mp,normal_pars_vertex:bp,normal_vertex:Sp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Ip,premultiplied_alpha_fragment:Pp,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Np,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:zp,shadowmask_pars_fragment:kp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Vp,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Yp,tonemapping_pars_fragment:$p,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:Kp,uv_pars_vertex:jp,uv_vertex:Qp,worldpos_vertex:em,background_vert:tm,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:am,depth_vert:om,depth_frag:lm,distance_vert:cm,distance_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:_m,meshlambert_frag:xm,meshmatcap_vert:vm,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:bm,meshphong_vert:Sm,meshphong_frag:Em,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Im,shadow_vert:Pm,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Nm};class ra extends sn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zn(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:fi});s.uniforms.tEquirect.value=t;let r=new Wt(i,s),a=t.minFilter;if(t.minFilter===Xn)t.minFilter=Pt;return new Bs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class bl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Wt(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===mi||e.mapping===Vn){if(this._cubemapMaterial===null)this._cubemapMaterial=Bh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Oh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Oh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ia(e,t,n){return new ra(e,{minFilter:Xn,generateMipmaps:t,type:nn,colorSpace:ko,depthBuffer:n})}function es(e,t,n){return new Kt({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:Xt,blending:fi,depthTest:!1,depthWrite:!1})}function Oh(e){return es(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(e){return es(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Um=256,zh=256,Fm=512;class ru{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Es(6/s),16),Um),a=Math.min(2*r,zh),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ia(r,!1,!1),n.texture.minFilter=Pt;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Om();let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-0.5/(c*c),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===mi||e.mapping===Vn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Es(i),zh),Fm);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ia(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Om(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ze(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},bn={basic:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Bt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Bt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Bt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Bt([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Bt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Bt([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Bt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Bt([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Bt([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Bt([ye.lights,ye.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};bn.physical={uniforms:Bt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ta={r:0,b:0,g:0},Bm=new dt,au=new $e;au.set(-1,0,0,0,1,0,0,0,1);function zm(e,t,n,i,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,u=null,p=0,h=null,g=new WeakMap,v=null;function A(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let d=T.mapping;if((d===mi||d===Vn||d===ys||d===Ms)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=m(b);else T=t.get(T)}return T}function m(b){let T=b.background,d=g.get(b);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(b,d);let y=b.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==y){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(v===null)v=new ru(e);if(d.renderTarget=v.fromTexture(T,y,d.renderTarget),d.texture!==T){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);T.addEventListener("dispose",d.onTextureDispose),d.texture=T}d.version=T.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function f(b){let T=!1,d=A(b);if(d===null)w(a,o);else if(d&&d.isColor)w(d,1),T=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(b,T){let d=A(T);if(d&&d.isCubeTexture){if(c===void 0)c=new Wt(new Zn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:yi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(au);if(c.material.toneMapped=at.getTransfer(d.colorSpace)!==xt,u!==d||p!==d.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=d,p=d.version,h=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Wt(new Ls(2,2),new Kt({name:"BackgroundMaterial",uniforms:yi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=at.getTransfer(d.colorSpace)!==xt,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),u!==d||p!==d.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=d,p=d.version,h=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function w(b,T){b.getRGB(ta,nl(e)),n.buffers.color.setClear(ta.r,ta.g,ta.b,T,r)}function x(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,v!==null)v.dispose(),v=null}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:f,addToRenderList:S,dispose:x}}function km(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(C,D,U,O,W){let j=!1,z=p(C,O,U,D);if(r!==z)r=z,c(r.object);if(j=g(C,O,U,W),j)v(C,O,U,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(j||a){if(a=!1,x(C,D,U,O),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function u(C){return e.deleteVertexArray(C)}function p(C,D,U,O){let W=O.wireframe===!0,j=i[D.id];if(j===void 0)j={},i[D.id]=j;let z=C.isInstancedMesh===!0?C.id:0,re=j[z];if(re===void 0)re={},j[z]=re;let V=re[U.id];if(V===void 0)V={},re[U.id]=V;let te=V[W];if(te===void 0)te=h(l()),V[W]=te;return te}function h(C){let D=[],U=[],O=[];for(let W=0;W<n;W++)D[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:O,object:C,attributes:{},index:null}}function g(C,D,U,O){let W=r.attributes,j=D.attributes,z=0,re=U.getAttributes();for(let V in re)if(re[V].location>=0){let _e=W[V],Me=j[V];if(Me===void 0){if(V==="instanceMatrix"&&C.instanceMatrix)Me=C.instanceMatrix;if(V==="instanceColor"&&C.instanceColor)Me=C.instanceColor}if(_e===void 0)return!0;if(_e.attribute!==Me)return!0;if(Me&&_e.data!==Me.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==O)return!0;return!1}function v(C,D,U,O){let W={},j=D.attributes,z=0,re=U.getAttributes();for(let V in re)if(re[V].location>=0){let _e=j[V];if(_e===void 0){if(V==="instanceMatrix"&&C.instanceMatrix)_e=C.instanceMatrix;if(V==="instanceColor"&&C.instanceColor)_e=C.instanceColor}let Me={};if(Me.attribute=_e,_e&&_e.data)Me.data=_e.data;W[V]=Me,z++}r.attributes=W,r.attributesNum=z,r.index=O}function A(){let C=r.newAttributes;for(let D=0,U=C.length;D<U;D++)C[D]=0}function m(C){f(C,0)}function f(C,D){let U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;if(U[C]=1,O[C]===0)e.enableVertexAttribArray(C),O[C]=1;if(W[C]!==D)e.vertexAttribDivisor(C,D),W[C]=D}function S(){let C=r.newAttributes,D=r.enabledAttributes;for(let U=0,O=D.length;U<O;U++)if(D[U]!==C[U])e.disableVertexAttribArray(U),D[U]=0}function w(C,D,U,O,W,j,z){if(z===!0)e.vertexAttribIPointer(C,D,U,W,j);else e.vertexAttribPointer(C,D,U,O,W,j)}function x(C,D,U,O){A();let W=O.attributes,j=U.getAttributes(),z=D.defaultAttributeValues;for(let re in j){let V=j[re];if(V.location>=0){let te=W[re];if(te===void 0){if(re==="instanceMatrix"&&C.instanceMatrix)te=C.instanceMatrix;if(re==="instanceColor"&&C.instanceColor)te=C.instanceColor}if(te!==void 0){let _e=te.normalized,Me=te.itemSize,se=t.get(te);if(se===void 0)continue;let{buffer:he,type:Ce,bytesPerElement:ze}=se,Fe=Ce===e.INT||Ce===e.UNSIGNED_INT||te.gpuType===no;if(te.isInterleavedBufferAttribute){let Re=te.data,ht=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Ke=te.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Je=0;Je<V.locationSize;Je++)f(V.location+Je,Re.meshPerAttribute);if(C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=Re.meshPerAttribute*Re.count}else for(let Je=0;Je<V.locationSize;Je++)m(V.location+Je);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Je=0;Je<V.locationSize;Je++)w(V.location+Je,Me/V.locationSize,Ce,_e,ht*ze,(Ke+Me/V.locationSize*Je)*ze,Fe)}else{if(te.isInstancedBufferAttribute){for(let Re=0;Re<V.locationSize;Re++)f(V.location+Re,te.meshPerAttribute);if(C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=te.meshPerAttribute*te.count}else for(let Re=0;Re<V.locationSize;Re++)m(V.location+Re);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Re=0;Re<V.locationSize;Re++)w(V.location+Re,Me/V.locationSize,Ce,_e,Me*ze,Me/V.locationSize*Re*ze,Fe)}}else if(z!==void 0){let _e=z[re];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(V.location,_e);break;case 3:e.vertexAttrib3fv(V.location,_e);break;case 4:e.vertexAttrib4fv(V.location,_e);break;default:e.vertexAttrib1fv(V.location,_e)}}}}S()}function b(){I();for(let C in i){let D=i[C];for(let U in D){let O=D[U];for(let W in O){let j=O[W];for(let z in j)u(j[z].object),delete j[z];delete O[W]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let U in D){let O=D[U];for(let W in O){let j=O[W];for(let z in j)u(j[z].object),delete j[z];delete O[W]}}delete i[C.id]}function d(C){for(let D in i){let U=i[D];for(let O in U){let W=U[O];if(W[C.id]===void 0)continue;let j=W[C.id];for(let z in j)u(j[z].object),delete j[z];delete W[C.id]}}}function y(C){for(let D in i){let U=i[D],O=C.isInstancedMesh===!0?C.id:0,W=U[O];if(W===void 0)continue;for(let j in W){let z=W[j];for(let re in z)u(z[re].object),delete z[re];delete W[j]}if(delete U[O],Object.keys(U).length===0)delete i[D]}}function I(){if(R(),a=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:A,enableAttribute:m,disableUnusedAttributes:S}}function Hm(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){if(d!==fn&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(d){let y=d===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==dn&&d!==yn&&!y&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;if(n.reversedDepthBuffer===!0&&p===!1)We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&p===!0)We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,maxSamples:b,samples:T}}function Wm(e){let t=this,n=null,i=0,s=!1,r=!1,a=new _n,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||i!==0||s;return s=h,i=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,g){let{clippingPlanes:v,clipIntersection:A,clipShadows:m}=p,f=e.get(p);if(!s||v===null||v.length===0||r&&!m)if(r)u(null);else c();else{let S=r?0:i,w=S*4,x=f.clippingState||null;l.value=x,x=u(v,h,w,g);for(let b=0;b!==w;++b)x[b]=n[b];f.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(p,h,g,v){let A=p!==null?p.length:0,m=null;if(A!==0){if(m=l.value,v!==!0||m===null){let f=g+A*4,S=h.matrixWorldInverse;if(o.getNormalMatrix(S),m===null||m.length<f)m=new Float32Array(f);for(let w=0,x=g;w!==A;++w,x+=4)a.copy(p[w]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}var kh=256,Vm=3,Xm=20,ou=256,lu=16,qm=3,Ym=new B,$m=new Ve;class sa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Ym}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:p,autoClearDepth:h,autoClearStencil:g}=o,v=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null)e.background=o.getClearColor($m);let A=new Bs(n,i,c);if(A.position.copy(a),A.update(o,e),o.autoClear=u,o.autoClearColor=p,o.autoClearDepth=h,o.autoClearStencil=g,e.background=v,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kh,Es(e))}_fromTexture(e,t){if(e.mapping===mi||e.mapping===Vn)this._setSize(e.image.length===0?kh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ia(e,!1,!1),n=Math.log2(e)-Vm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ia(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Zm(),this._integrationMaterial=Jm();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/lu);for(let r=0;r<=n;r++){let a=sa.lodToRoughness(r,n);if(r>n-qm)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(ou*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Km();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Zm(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function Jm(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function Km(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function jm(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,g=!1){if(h===null||h===void 0)return null;if(g)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===ys||g===Ms)if(t.has(h)){let v=t.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let A=new ra(v.height);return A.fromEquirectangularTexture(e,h),t.set(h,A),h.addEventListener("dispose",c),o(A.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,v=g===ys||g===Ms,A=g===mi||g===Vn;if(v||A){let m=n.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(i===null)i=new sa(e);return m=v?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let S=h.image;if(v&&S&&S.height>0||A&&S&&l(S)){if(i===null)i=new sa(e);return m=v?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture}else return null}}}return h}function o(h,g){if(g===ys)h.mapping=mi;else if(g===Ms)h.mapping=Vn;return h}function l(h){let g=0,v=6;for(let A=0;A<v;A++)if(h[A]!==void 0)g++;return g===v}function c(h){let g=h.target;g.removeEventListener("dispose",c);let v=t.get(g);if(v!==void 0)t.delete(g),v.dispose()}function u(h){let g=h.target;g.removeEventListener("dispose",u);let v=n.get(g);if(v!==void 0)n.delete(g),v.dispose()}function p(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:p}}function Qm(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)xn("WebGLRenderer: "+i+" extension not supported.");return s}}}function eg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((v)=>delete s[v]);function o(v){l(v.target)}function l(v){if(v.index!==null)t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let A=r.get(v);if(A)t.remove(A),r.delete(v);if(i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;n.memory.geometries--}function c(v,A){if(s[A.id]!==void 0)return A;return A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),n.memory.geometries++,A}function u(v){let A=v.attributes;for(let m in A)t.update(A[m],e.ARRAY_BUFFER)}function p(v){let A=v.index,m=v.attributes.position,f=0;if(m===void 0)return;let S=A!==null?A.count:m.count-1,x=new(m.count>=65535?kr:zr)(Math.ceil(S/3)*6,1),b=x.array;if(A!==null){let d=A.array;f=A.version;for(let y=0,I=0;y<S;y+=3){let R=d[y+0],C=d[y+1],D=d[y+2];b[I++]=R,b[I++]=C,b[I++]=C,b[I++]=D,b[I++]=D,b[I++]=R}}else{f=m.version;for(let d=0,y=0;d<S;d+=3){let I=d+0,R=d+1,C=d+2;b[y++]=I,b[y++]=R,b[y++]=R,b[y++]=C,b[y++]=C,b[y++]=I}}x.version=f;let T=r.get(v);if(T)t.remove(T);r.set(v,x)}function h(v){let A=r.get(v);if(A){let m=v.index;if(m!==null){if(A.version<m.version)p(v)}}else p(v);return r.get(v)}function g(){for(let v in s){let A=s[v].deref();if(A!==void 0)l(A)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function tg(e,t,n){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){e.drawElements(i,h,r,p*a),n.update(h,i,1)}function c(p,h,g){if(g===0)return;e.drawElementsInstanced(i,h,r,p*a,g),n.update(h,i,g)}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,g);let A=0;for(let m=0;m<g;m++)A+=h[m];n.update(A,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ng(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ig(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let I=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(h!==void 0)h.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;if(g===!0)w=1;if(v===!0)w=2;if(A===!0)w=3;let x=o.attributes.position.count*w,b=1;if(x>t.maxTextureSize)b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize;let T=new Float32Array(x*b*4*p),d=new Ji(T,x,b,p);d.type=yn,d.needsUpdate=!0;let y=w*4;for(let R=0;R<p;R++){let C=m[R],D=f[R],U=S[R],O=x*b*4*R;for(let W=0;W<C.count;W++){let j=W*y;if(g===!0)s.fromBufferAttribute(C,W),T[O+j+0]=s.x,T[O+j+1]=s.y,T[O+j+2]=s.z,T[O+j+3]=0;if(v===!0)s.fromBufferAttribute(D,W),T[O+j+4]=s.x,T[O+j+5]=s.y,T[O+j+6]=s.z,T[O+j+7]=0;if(A===!0)s.fromBufferAttribute(U,W),T[O+j+8]=s.x,T[O+j+9]=s.y,T[O+j+10]=s.z,T[O+j+11]=U.itemSize===4?s.w:1}}h={count:p,texture:d,size:new Ze(x,b)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let A=0;A<c.length;A++)g+=c[A];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function sg(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u)t.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==u)g.update(),r.set(g,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var rg={[Za]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[Ka]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[eo]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function ag(e,t,n,i,s,r){let a=new sn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Mt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let p=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Wt(u,p),g=new jr(-1,1,1,-1,0,1),v=null,A=null,m=!1,f,S=null,w=[],x=!1,b=performance.now();this.setSize=function(T,d){if(a.setSize(T,d),o!==null)o.setSize(T,d);if(l!==null)l.setSize(T,d);for(let y=0;y<w.length;y++){let I=w[y];if(I.setSize)I.setSize(T,d)}},this.setEffects=function(T){w=T,x=w.length>0&&w[0].isRenderPass===!0;let{width:d,height:y}=a;if(w.length>0&&o===null)o=new sn(d,y,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(d,y,{type:nn,depthBuffer:!1,stencilBuffer:!1});let I=s===!0&&w.some((R)=>R.needsDepthTexture===!0);if(I!==(a.depthTexture!==null)){if(I===!0&&c===null){if(c=new $n(d,y),r===!0)c.format=Pn,c.type=gi}a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I}for(let R=0;R<w.length;R++){let C=w[R];if(C.setSize)C.setSize(d,y);if(I&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(T,d){if(m)return!1;if(T.toneMapping===vn&&w.length===0)return!1;if(S=d,d!==null){let{width:y,height:I}=d;if(a.width!==y||a.height!==I)this.setSize(y,I)}if(x===!1)T.setRenderTarget(a);return f=T.toneMapping,T.toneMapping=vn,!0},this.hasRenderPass=function(){return x},this.end=function(T){T.toneMapping=f,m=!0;let d=performance.now(),y=(d-b)/1000;b=d;let I=a,R=o;for(let C=0;C<w.length;C++){let D=w[C];if(D.enabled===!1)continue;if(D.render(T,R,I,y),D.needsSwap!==!1)I=R,R=R===o?l:o}if(v!==T.outputColorSpace||A!==T.toneMapping){if(v=T.outputColorSpace,A=T.toneMapping,p.defines={},at.getTransfer(v)===xt)p.defines.SRGB_TRANSFER="";let C=rg[A];if(C)p.defines[C]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(S),T.render(h,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),p.dispose()}}var cu=new Ot,hu=new $n(1,1),uu=new Vr(1),du=new Ji,fu=new el,pu=new Wr,Hh=[],Gh=[],Wh=new Float32Array(16),Vh=new Float32Array(9),Xh=new Float32Array(4);function ts(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Hh[s];if(r===void 0)r=new Float32Array(s),Hh[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function At(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function aa(e,t){let n=Gh[t];if(n===void 0)n=new Int32Array(t),Gh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function og(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function lg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2fv(this.addr,t),Rt(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(At(n,t))return;e.uniform3fv(this.addr,t),Rt(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4fv(this.addr,t),Rt(n,t)}}function ug(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Xh.set(i),e.uniformMatrix2fv(this.addr,!1,Xh),Rt(n,i)}}function dg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Vh.set(i),e.uniformMatrix3fv(this.addr,!1,Vh),Rt(n,i)}}function fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Wh.set(i),e.uniformMatrix4fv(this.addr,!1,Wh),Rt(n,i)}}function pg(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2iv(this.addr,t),Rt(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3iv(this.addr,t),Rt(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4iv(this.addr,t),Rt(n,t)}}function xg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function vg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2uiv(this.addr,t),Rt(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3uiv(this.addr,t),Rt(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4uiv(this.addr,t),Rt(n,t)}}function oa(e){if(e.version===0)e.compareFunction=Vo,e.needsUpdate=!0;return e}function bg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=oa(hu);else r=cu;n.setTexture2D(t||r,s)}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||fu,s)}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=oa(uu);else r=pu;n.setTextureCube(t||r,s)}function wg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||du,s)}function Tg(e){switch(e){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(e,t){e.uniform1fv(this.addr,t)}function Rg(e,t){let n=ts(t,this.size,2);e.uniform2fv(this.addr,n)}function Cg(e,t){let n=ts(t,this.size,3);e.uniform3fv(this.addr,n)}function Ig(e,t){let n=ts(t,this.size,4);e.uniform4fv(this.addr,n)}function Pg(e,t){let n=ts(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Lg(e,t){let n=ts(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dg(e,t){let n=ts(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ng(e,t){e.uniform1iv(this.addr,t)}function Ug(e,t){e.uniform2iv(this.addr,t)}function Fg(e,t){e.uniform3iv(this.addr,t)}function Og(e,t){e.uniform4iv(this.addr,t)}function Bg(e,t){e.uniform1uiv(this.addr,t)}function zg(e,t){e.uniform2uiv(this.addr,t)}function kg(e,t){e.uniform3uiv(this.addr,t)}function Hg(e,t){e.uniform4uiv(this.addr,t)}function Gg(e,t,n){let i=this.cache,s=t.length,r=aa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=oa(hu);else a=cu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Wg(e,t,n){let i=this.cache,s=t.length,r=aa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||fu,r[a])}function Vg(e,t,n){let i=this.cache,s=t.length,r=aa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=oa(uu);else a=pu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Xg(e,t,n){let i=this.cache,s=t.length,r=aa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||du,r[a])}function qg(e){switch(e){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Xg}}class mu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}}class gu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class _u{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var vl=/(\w+)(\])?(\[|\.)?/g;function qh(e,t){e.seq.push(t),e.map[t.id]=t}function Yg(e,t,n){let i=e.name,s=i.length;vl.lastIndex=0;while(!0){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){qh(n,c===void 0?new mu(o,e,t):new gu(o,e,t));break}else{let p=n.map[o];if(p===void 0)p=new _u(o),qh(n,p);n=p}}}class Gs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Yg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Yh(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $g=37297,Zg=0;function Jg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var $h=new $e;function Kg(e){at._getMatrix($h,at.workingColorSpace,e);let t=`mat3( ${$h.elements.map((n)=>n.toFixed(4))} )`;switch(at.getTransfer(e)){case Ho:return[t,"LinearTransferOETF"];case xt:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Zh(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Jg(e.getShaderSource(t),o)}else return r}function jg(e,t){let n=Kg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qg={[Za]:"Linear",[Ja]:"Reinhard",[Ka]:"Cineon",[vs]:"ACESFilmic",[Qa]:"AgX",[eo]:"Neutral",[ja]:"Custom"};function e0(e,t){let n=Qg[t];if(n===void 0)return We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var na=new B;function t0(){at.getLuminanceCoefficients(na);let e=na.x.toFixed(4),t=na.y.toFixed(4),n=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function n0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function i0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function s0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Hs(e){return e!==""}function Jh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(e){return e.replace(r0,a0)}function a0(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ml(n)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(e){return e.replace(o0,l0)}function l0(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var c0={[di]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function h0(e){return c0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u0={[Vn]:"ENVMAP_MODE_REFRACTION"};function d0(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return u0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f0={[ah]:"ENVMAP_BLENDING_MULTIPLY",[oh]:"ENVMAP_BLENDING_MIX",[lh]:"ENVMAP_BLENDING_ADD"};function p0(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return f0[e.combine]||"ENVMAP_BLENDING_NONE"}function m0(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=h0(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=d0(n),p=p0(n),h=n0(n),g=i0(r),v=s.createProgram(),A,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Hs).join(`
`),A.length>0)A+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Hs).join(`
`),m.length>0)m+=`
`}else A=[Qh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),m=[Qh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vn?"#define TONE_MAPPING":"",n.toneMapping!==vn?et.tonemapping_pars_fragment:"",n.toneMapping!==vn?e0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,jg("linearToOutputTexel",n.outputColorSpace),t0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Hs).join(`
`);if(a=Ml(a),a=Jh(a,n),a=Kh(a,n),o=Ml(o),o=Jh(o,n),o=Kh(o,n),a=jh(a),o=jh(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",n.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let S=f+A+a,w=f+m+o,x=Yh(s,s.VERTEX_SHADER,S),b=Yh(s,s.FRAGMENT_SHADER,w);if(s.attachShader(v,x),s.attachShader(v,b),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function T(R){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(x)||"",U=s.getShaderInfoLog(b)||"",O=C.trim(),W=D.trim(),j=U.trim(),z=!0,re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,x,b);else{let V=Zh(s,x,"vertex"),te=Zh(s,b,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+V+`
`+te)}else if(O!=="")We("WebGLProgram: Program Info Log:",O);else if(W===""||j==="")re=!1;if(re)R.diagnostics={runnable:z,programLog:O,vertexShader:{log:W,prefix:A},fragmentShader:{log:j,prefix:m}}}s.deleteShader(x),s.deleteShader(b),d=new Gs(s,v),y=s0(s,v)}let d;this.getUniforms=function(){if(d===void 0)T(this);return d};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(v,$g);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=b,this}var g0=0;class xu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new vu(e),t.set(e,n);return n}}class vu{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}}function _0(e){return e===xi||e===Ur||e===Fr}function x0(e,t,n,i,s,r){let a=new Or,o=new xu,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function v(d,y,I,R,C,D){let U=R.fog,O=C.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||W,j),re=h[d.type],V=i.precision;if(d.precision!==null){if(V=i.getMaxPrecision(d.precision),V!==d.precision)We("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead.")}let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=te!==void 0?te.length:0,Me=0;if(O.morphAttributes.position!==void 0)Me=1;if(O.morphAttributes.normal!==void 0)Me=2;if(O.morphAttributes.color!==void 0)Me=3;let se,he,Ce,ze;if(re){let ve=bn[re];se=ve.vertexShader,he=ve.fragmentShader}else{se=d.vertexShader,he=d.fragmentShader;let ve=o.getVertexShaderStage(d),tt=o.getFragmentShaderStage(d);o.update(d,ve,tt),Ce=ve.id,ze=tt.id}let Fe=e.getRenderTarget(),Re=e.state.buffers.depth.getReversed(),ht=C.isInstancedMesh===!0,Ke=C.isBatchedMesh===!0,Je=!!d.map,k=!!d.matcap,Z=!!z,ne=Z&&z.isPMREMTexture===!0,ie=!!d.aoMap,ee=!!d.lightMap,Ie=!!d.bumpMap&&d.wireframe===!1,Ee=!!d.normalMap,Oe=!!d.displacementMap,Ye=!!d.emissiveMap,we=!!d.metalnessMap,st=!!d.roughnessMap,L=d.anisotropy>0,pt=d.clearcoat>0,je=d.diffuseRoughness>0,ot=d.dispersion>0,ce=d.retroreflectivity>0,ke=d.iridescence>0,Te=d.sheen>0,De=d.transmission>0,ae=L&&!!d.anisotropyMap,E=pt&&!!d.clearcoatMap,_=pt&&!!d.clearcoatNormalMap,N=pt&&!!d.clearcoatRoughnessMap,q=je&&!!d.diffuseRoughnessMap,J=ke&&!!d.iridescenceMap,le=ke&&!!d.iridescenceThicknessMap,ue=Te&&!!d.sheenColorMap,Y=Te&&!!d.sheenRoughnessMap,Q=!!d.specularMap,pe=!!d.specularColorMap,He=!!d.specularIntensityMap,P=De&&!!d.transmissionMap,K=De&&!!d.thicknessMap,oe=!!d.gradientMap,de=!!d.alphaMap,xe=d.alphaTest>0,be=!!d.alphaHash,Ae=!!d.extensions,fe=vn;if(d.toneMapped){if(Fe===null||Fe.isXRRenderTarget===!0)fe=e.toneMapping}let Qe=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ue={shaderID:re,shaderType:d.type,shaderName:d.name,vertexShader:se,fragmentShader:he,defines:d.defines,customVertexShaderID:Ce,customFragmentShaderID:ze,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:Ke,batchingColor:Ke&&C._colorsTexture!==null,instancing:ht,instancingColor:ht&&C.instanceColor!==null,instancingMorph:ht&&C.morphTexture!==null,outputColorSpace:Fe===null?e.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Je,matcap:k,envMap:Z,envMapMode:Z&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Qe.length-1:null,envMapSize:ne?Qe[0].width:null,aoMap:ie,lightMap:ee,bumpMap:Ie,normalMap:Ee,displacementMap:Oe,emissiveMap:Ye,normalMapObjectSpace:Ee&&d.normalMapType===_h,normalMapTangentSpace:Ee&&d.normalMapType===zo,packedNormalMap:Ee&&d.normalMapType===zo&&_0(d.normalMap.format),metalnessMap:we,roughnessMap:st,anisotropy:L,anisotropyMap:ae,clearcoat:pt,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:je,diffuseRoughnessMap:q,dispersion:ot,retroreflection:ce,iridescence:ke,iridescenceMap:J,iridescenceThicknessMap:le,sheen:Te,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:pe,specularIntensityMap:He,transmission:De,transmissionMap:P,thicknessMap:K,gradientMap:oe,opaque:d.transparent===!1&&d.blending===pi&&d.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:be,combine:d.combine,mapUv:Je&&g(d.map.channel),aoMapUv:ie&&g(d.aoMap.channel),lightMapUv:ee&&g(d.lightMap.channel),bumpMapUv:Ie&&g(d.bumpMap.channel),normalMapUv:Ee&&g(d.normalMap.channel),displacementMapUv:Oe&&g(d.displacementMap.channel),emissiveMapUv:Ye&&g(d.emissiveMap.channel),metalnessMapUv:we&&g(d.metalnessMap.channel),roughnessMapUv:st&&g(d.roughnessMap.channel),anisotropyMapUv:ae&&g(d.anisotropyMap.channel),clearcoatMapUv:E&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:pe&&g(d.specularColorMap.channel),specularIntensityMapUv:He&&g(d.specularIntensityMap.channel),transmissionMapUv:P&&g(d.transmissionMap.channel),thicknessMapUv:K&&g(d.thicknessMap.channel),alphaMapUv:de&&g(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ee||L),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Je||de),fog:!!U,useFog:d.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&Ee===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Re,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter((ve)=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:fe,decodeVideoTexture:Je&&d.map.isVideoTexture===!0&&at.getTransfer(d.map.colorSpace)===xt,decodeVideoTextureEmissive:Ye&&d.emissiveMap.isVideoTexture===!0&&at.getTransfer(d.emissiveMap.colorSpace)===xt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===qt,flipSided:d.side===Xt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ae&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&d.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function A(d){let y=[];if(d.shaderID)y.push(d.shaderID);else y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let I in d.defines)y.push(I),y.push(d.defines[I]);if(d.isRawShaderMaterial===!1)m(y,d),f(y,d);return y.push(d.customProgramCacheKey),y.join()}function m(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function f(d,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(d.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);d.push(a.mask)}function S(d){let y=h[d.type],I;if(y){let R=bn[y];I=Ih.clone(R.uniforms)}else I=d.uniforms;return I}function w(d,y){let I=u.get(y);if(I!==void 0)++I.usedTimes;else I=new m0(e,y,d,s),c.push(I),u.set(y,I);return I}function x(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function b(d){o.remove(d)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:S,acquireProgram:w,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:T}}function v0(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function y0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function eu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function tu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let g=0;if(h.isInstancedMesh)g+=2;if(h.isSkinnedMesh)g+=1;return g}function o(h,g,v,A,m,f){let S=e[t];if(S===void 0)S={id:h.id,object:h,geometry:g,material:v,materialVariant:a(h),groupOrder:A,renderOrder:h.renderOrder,z:m,group:f},e[t]=S;else S.id=h.id,S.object=h,S.geometry=g,S.material=v,S.materialVariant=a(h),S.groupOrder=A,S.renderOrder=h.renderOrder,S.z=m,S.group=f;return t++,S}function l(h,g,v,A,m,f,S){if(S.reversedDepth===!0)m=-m;let w=o(h,g,v,A,m,f);if(v.transmission>0)i.push(w);else if(v.transparent===!0)s.push(w);else n.push(w)}function c(h,g,v,A,m,f){let S=o(h,g,v,A,m,f);if(v.transmission>0)i.unshift(S);else if(v.transparent===!0)s.unshift(S);else n.unshift(S)}function u(h,g){if(n.length>1)n.sort(h||y0);if(i.length>1)i.sort(g||eu);if(s.length>1)s.sort(g||eu)}function p(){for(let h=t,g=e.length;h<g;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function M0(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new tu,e.set(i,[a]);else if(s>=r.length)a=new tu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function b0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new Ve};break;case"SpotLight":n={position:new B,direction:new B,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":n={color:new Ve,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function S0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var E0=0;function w0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function T0(e){let t=new b0,n=S0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new dt,a=new dt;function o(c){let u=0,p=0,h=0,g=0,v=0,A=0,m=0,f=0,S=0,w=0,x=0,b=0,T=0,d=0,y=0,I=0;c.sort(w0);for(let C=0,D=c.length;C<D;C++){let U=c[C],{color:O,intensity:W,distance:j}=U,z=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===xi)z=U.shadow.map.texture;else z=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=O.r*W,p+=O.g*W,h+=O.b*W;else if(U.isSunLight){let re=t.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,te=n.get(U);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[v]=te,i.sunShadowMap[v]=z;let _e=V.getViewportCount();for(let Me=0;Me<_e;Me++)i.sunShadowMatrix[A+Me]=V.getMatrix(Me),i.sunShadowCascade[A+Me]=V._cascadeData[Me];A+=_e,v++}i.sun[g]=re,g++}else if(U.isDirectionalLight){let re=t.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,te=n.get(U);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=U.shadow.matrix,b++}i.directional[m]=re,m++}else if(U.isSpotLight){let re=t.get(U);re.position.setFromMatrixPosition(U.matrixWorld),re.color.copy(O).multiplyScalar(W),re.distance=j,re.coneCos=Math.cos(U.angle),re.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),re.decay=U.decay,i.spot[S]=re;let V=U.shadow;if(U.map){if(i.spotLightMap[y]=U.map,y++,V.updateMatrices(U),U.castShadow)I++}if(i.spotLightMatrix[S]=V.matrix,U.castShadow){let te=n.get(U);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=z,d++}S++}else if(U.isRectAreaLight){let re=t.get(U);re.color.copy(O).multiplyScalar(W),re.halfWidth.set(U.width*0.5,0,0),re.halfHeight.set(0,U.height*0.5,0),i.rectArea[w]=re,w++}else if(U.isPointLight){let re=t.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),re.distance=U.distance,re.decay=U.decay,U.castShadow){let V=U.shadow,te=n.get(U);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,te.shadowCameraNear=V.camera.near,te.shadowCameraFar=V.camera.far,i.pointShadow[f]=te,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=U.shadow.matrix,T++}i.point[f]=re,f++}else if(U.isHemisphereLight){let re=t.get(U);re.skyColor.copy(U.color).multiplyScalar(W),re.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[x]=re,x++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2;else i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let R=i.hash;if(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==x||R.numSunShadows!==v||R.numDirectionalShadows!==b||R.numPointShadows!==T||R.numSpotShadows!==d||R.numSpotMaps!==y)i.sun.length=g,i.directional.length=m,i.spot.length=S,i.rectArea.length=w,i.point.length=f,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,R.sunLength=g,R.directionalLength=m,R.pointLength=f,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=x,R.numSunShadows=v,R.numDirectionalShadows=b,R.numPointShadows=T,R.numSpotShadows=d,R.numSpotMaps=y,i.version=E0++}function l(c,u){let p=0,h=0,g=0,v=0,A=0,m=0,f=u.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let x=c[S];if(x.isSunLight){let b=i.sun[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(f),p++}else if(x.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),h++}else if(x.isSpotLight){let b=i.spot[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),v++}else if(x.isRectAreaLight){let b=i.rectArea[A];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(x.width*0.5,0,0),b.halfHeight.set(0,x.height*0.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),A++}else if(x.isPointLight){let b=i.point[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(f),g++}else if(x.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function nu(e){let t=new T0(e),n=[],i=[],s=[];function r(p){u.camera=p,n.length=0,i.length=0,s.length=0}function a(p){if(p.isLightProbeGrid)s.push(p);else n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A0(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new nu(e),t.set(s,[o]);else if(r>=a.length)o=new nu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`,I0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],P0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],iu=new dt,ks=new B,yl=new B;function L0(e,t,n){let i=new ui,s=new Ze,r=new Ze,a=new _t,o=new Qi,l=new sl,c={},u=n.maxTextureSize,p={[qi]:Xt,[Xt]:qi,[qt]:qt},h=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:R0,fragmentShader:C0}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let v=new Mt;v.setAttribute("position",new St(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new Wt(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=di;let f=this.type;this.render=function(T,d,y){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Lc)We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=di;let I=e.getRenderTarget(),R=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),D=e.state;if(D.setBlending(fi),D.buffers.depth.getReversed()===!0)D.buffers.color.setClear(0,0,0,0);else D.buffers.color.setClear(1,1,1,1);D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=f!==this.type;if(U)d.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((W)=>W.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,W=T.length;O<W;O++){let j=T[O],z=j.shadow;if(z===void 0){We("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let re=z.getFrameExtents();if(s.multiply(re),r.copy(z.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/re.x),s.x=r.x*re.x,z.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/re.y),s.y=r.y*re.y,z.mapSize.y=r.y}let V=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||U===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Xi){if(j.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:xi,type:nn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new $n(s.x,s.y,yn),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=_i,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt}else{if(j.isPointLight)z.map=new ra(s.x),z.map.depthTexture=new Vr(s.x,qn);else z.map=new sn(s.x,s.y),z.map.depthTexture=new $n(s.x,s.y,qn);if(z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=_i,this.type===di)z.map.depthTexture.compareFunction=V?Wo:Go,z.map.depthTexture.minFilter=Pt,z.map.depthTexture.magFilter=Pt;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(j.isPointLight!==!0)z.updateMatrices(j,y);let _e=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Me=0;Me<te;Me++){let se=z.getCamera(Me);if(j.isPointLight){let{camera:he,matrix:Ce}=z,ze=j.distance||he.far;if(ze!==he.far)he.far=ze,he.updateProjectionMatrix();ks.setFromMatrixPosition(j.matrixWorld),he.position.copy(ks),yl.copy(he.position),yl.add(I0[Me]),he.up.copy(P0[Me]),he.lookAt(yl),he.updateMatrixWorld(),Ce.makeTranslation(-ks.x,-ks.y,-ks.z),iu.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),z._frustum.setFromProjectionMatrix(iu,he.coordinateSystem,he.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Me),e.clear();else{if(Me===0)e.setRenderTarget(z.map),e.clear();let he=z.getViewport(Me);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),D.viewport(a)}i=z.getFrustum(Me),x(d,y,se,j,_e,this.type)}if(z.isPointLightShadow!==!0&&this.type===Xi)S(z,y);z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(I,R,C)};function S(T,d){let y=t.update(A);if(h.defines.VSM_SAMPLES!==T.blurSamples)h.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new sn(s.x,s.y,{format:xi,type:nn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(d,null,y,h,A,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(d,null,y,g,A,null)}function w(T,d,y,I){let R=null,C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)R=C;else if(R=y.isPointLight===!0?l:o,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=R.uuid,U=d.uuid,O=c[D];if(O===void 0)O={},c[D]=O;let W=O[U];if(W===void 0)W=R.clone(),O[U]=W,d.addEventListener("dispose",b);R=W}if(R.visible=d.visible,R.wireframe=d.wireframe,I===Xi)R.side=d.shadowSide!==null?d.shadowSide:d.side;else R.side=d.shadowSide!==null?d.shadowSide:p[d.side];if(R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=e.properties.get(R);D.light=y}return R}function x(T,d,y,I,R,C){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&C===Xi)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=t.update(T),W=T.material;if(Array.isArray(W)){let j=O.groups;for(let z=0,re=j.length;z<re;z++){let V=j[z],te=W[V.materialIndex];if(te&&te.visible){let _e=w(T,te,I,C);T.onBeforeShadow(e,T,d,y,O,_e,V),e.renderBufferDirect(y,null,O,_e,T,V),T.onAfterShadow(e,T,d,y,O,_e,V)}}}else if(W.visible){let j=w(T,W,I,C);T.onBeforeShadow(e,T,d,y,O,j,null),e.renderBufferDirect(y,null,O,j,T,null),T.onAfterShadow(e,T,d,y,O,j,null)}}}let U=T.children;for(let O=0,W=U.length;O<W;O++)x(U[O],d,y,I,R,C)}function b(T){T.target.removeEventListener("dispose",b);for(let y in c){let I=c[y],R=T.target.uuid;if(R in I)I[R].dispose(),delete I[R]}}}function D0(e,t){function n(){let P=!1,K=new _t,oe=null,de=new _t(0,0,0,0);return{setMask:function(xe){if(oe!==xe&&!P)e.colorMask(xe,xe,xe,xe),oe=xe},setLocked:function(xe){P=xe},setClear:function(xe,be,Ae,fe,Qe){if(Qe===!0)xe*=fe,be*=fe,Ae*=fe;if(K.set(xe,be,Ae,fe),de.equals(K)===!1)e.clearColor(xe,be,Ae,fe),de.copy(K)},reset:function(){P=!1,oe=null,de.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,oe=null,de=null,xe=null;return{setReversed:function(be){if(K!==be){let Ae=t.get("EXT_clip_control");if(be)Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT);else Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);K=be;let fe=xe;xe=null,this.setClear(fe)}},getReversed:function(){return K},setTest:function(be){if(be)Re(e.DEPTH_TEST);else ht(e.DEPTH_TEST)},setMask:function(be){if(oe!==be&&!P)e.depthMask(be),oe=be},setFunc:function(be){if(K)be=Th[be];if(de!==be){switch(be){case Qc:e.depthFunc(e.NEVER);break;case eh:e.depthFunc(e.ALWAYS);break;case th:e.depthFunc(e.LESS);break;case $a:e.depthFunc(e.LEQUAL);break;case nh:e.depthFunc(e.EQUAL);break;case ih:e.depthFunc(e.GEQUAL);break;case sh:e.depthFunc(e.GREATER);break;case rh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=be}},setLocked:function(be){P=be},setClear:function(be){if(xe!==be){if(xe=be,K)be=1-be;e.clearDepth(be)}},reset:function(){P=!1,oe=null,de=null,xe=null,K=!1}}}function s(){let P=!1,K=null,oe=null,de=null,xe=null,be=null,Ae=null,fe=null,Qe=null;return{setTest:function(Ue){if(!P)if(Ue)Re(e.STENCIL_TEST);else ht(e.STENCIL_TEST)},setMask:function(Ue){if(K!==Ue&&!P)e.stencilMask(Ue),K=Ue},setFunc:function(Ue,ve,tt){if(oe!==Ue||de!==ve||xe!==tt)e.stencilFunc(Ue,ve,tt),oe=Ue,de=ve,xe=tt},setOp:function(Ue,ve,tt){if(be!==Ue||Ae!==ve||fe!==tt)e.stencilOp(Ue,ve,tt),be=Ue,Ae=ve,fe=tt},setLocked:function(Ue){P=Ue},setClear:function(Ue){if(Qe!==Ue)e.clearStencil(Ue),Qe=Ue},reset:function(){P=!1,K=null,oe=null,de=null,xe=null,be=null,Ae=null,fe=null,Qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},g=new WeakMap,v=[],A=null,m=!1,f=null,S=null,w=null,x=null,b=null,T=null,d=null,y=new Ve(0,0,0),I=0,R=!1,C=null,D=null,U=null,O=null,W=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,re=0,V=e.getParameter(e.VERSION);if(V.indexOf("WebGL")!==-1)re=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=re>=1;else if(V.indexOf("OpenGL ES")!==-1)re=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=re>=2;let te=null,_e={},Me=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),he=new _t().fromArray(Me),Ce=new _t().fromArray(se);function ze(P,K,oe,de){let xe=new Uint8Array(4),be=e.createTexture();e.bindTexture(P,be),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<oe;Ae++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(K+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return be}let Fe={};Fe[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Fe[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Fe[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(e.DEPTH_TEST),a.setFunc($a),Ee(!1),Oe(Xa),Re(e.CULL_FACE),ee(fi);function Re(P){if(u[P]!==!0)e.enable(P),u[P]=!0}function ht(P){if(u[P]!==!1)e.disable(P),u[P]=!1}function Ke(P,K){if(P===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===K&&h[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),h[e.DRAW_FRAMEBUFFER]=K,h[e.READ_FRAMEBUFFER]=K,!0}if(h[P]===K)return!1;return e.bindFramebuffer(P,K),h[P]=K,!0}function Je(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return h[P]||null}function k(P,K){let oe=v,de=!1;if(P){if(oe=g.get(K),oe===void 0)oe=[],g.set(K,oe);let xe=P.textures;if(oe.length!==xe.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Ae=xe.length;be<Ae;be++)oe[be]=e.COLOR_ATTACHMENT0+be;oe.length=xe.length,de=!0}}else if(oe[0]!==e.BACK)oe[0]=e.BACK,de=!0;if(de)e.drawBuffers(oe)}function Z(P){if(A!==P)return e.useProgram(P),A=P,!0;return!1}let ne={[Yi]:e.FUNC_ADD,[Nc]:e.FUNC_SUBTRACT,[Uc]:e.FUNC_REVERSE_SUBTRACT};ne[Fc]=e.MIN,ne[Oc]=e.MAX;let ie={[Bc]:e.ZERO,[zc]:e.ONE,[kc]:e.SRC_COLOR,[Gc]:e.SRC_ALPHA,[$c]:e.SRC_ALPHA_SATURATE,[qc]:e.DST_COLOR,[Vc]:e.DST_ALPHA,[Hc]:e.ONE_MINUS_SRC_COLOR,[Wc]:e.ONE_MINUS_SRC_ALPHA,[Yc]:e.ONE_MINUS_DST_COLOR,[Xc]:e.ONE_MINUS_DST_ALPHA,[Zc]:e.CONSTANT_COLOR,[Jc]:e.ONE_MINUS_CONSTANT_COLOR,[Kc]:e.CONSTANT_ALPHA,[jc]:e.ONE_MINUS_CONSTANT_ALPHA};function ee(P,K,oe,de,xe,be,Ae,fe,Qe,Ue){if(P===fi){if(m===!0)ht(e.BLEND),m=!1;return}if(m===!1)Re(e.BLEND),m=!0;if(P!==Dc){if(P!==f||Ue!==R){if(S!==Yi||b!==Yi)e.blendEquation(e.FUNC_ADD),S=Yi,b=Yi;if(Ue)switch(P){case pi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xs:e.blendFunc(e.ONE,e.ONE);break;case qa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ya:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case pi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case qa:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}w=null,x=null,T=null,d=null,y.set(0,0,0),I=0,f=P,R=Ue}return}if(xe=xe||K,be=be||oe,Ae=Ae||de,K!==S||xe!==b)e.blendEquationSeparate(ne[K],ne[xe]),S=K,b=xe;if(oe!==w||de!==x||be!==T||Ae!==d)e.blendFuncSeparate(ie[oe],ie[de],ie[be],ie[Ae]),w=oe,x=de,T=be,d=Ae;if(fe.equals(y)===!1||Qe!==I)e.blendColor(fe.r,fe.g,fe.b,Qe),y.copy(fe),I=Qe;f=P,R=!1}function Ie(P,K){P.side===qt?ht(e.CULL_FACE):Re(e.CULL_FACE);let oe=P.side===Xt;if(K)oe=!oe;Ee(oe),P.blending===pi&&P.transparent===!1?ee(fi):ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;if(o.setTest(de),de)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);we(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Re(e.SAMPLE_ALPHA_TO_COVERAGE):ht(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(P){if(C!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);C=P}}function Oe(P){if(P!==Ic){if(Re(e.CULL_FACE),P!==D)if(P===Xa)e.cullFace(e.BACK);else if(P===Pc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ht(e.CULL_FACE);D=P}function Ye(P){if(P!==U){if(z)e.lineWidth(P);U=P}}function we(P,K,oe){if(P){if(Re(e.POLYGON_OFFSET_FILL),O!==K||W!==oe){if(O=K,W=oe,a.getReversed())K=-K,oe=-oe;e.polygonOffset(K,oe)}}else ht(e.POLYGON_OFFSET_FILL)}function st(P){if(P)Re(e.SCISSOR_TEST);else ht(e.SCISSOR_TEST)}function L(P){if(P===void 0)P=e.TEXTURE0+j-1;if(te!==P)e.activeTexture(P),te=P}function pt(P,K,oe){if(oe===void 0)if(te===null)oe=e.TEXTURE0+j-1;else oe=te;let de=_e[oe];if(de===void 0)de={type:void 0,texture:void 0},_e[oe]=de;if(de.type!==P||de.texture!==K){if(te!==oe)e.activeTexture(oe),te=oe;e.bindTexture(P,K||Fe[P]),de.type=P,de.texture=K}}function je(){let P=_e[te];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function ot(){try{e.compressedTexImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ce(){try{e.compressedTexImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ke(){try{e.texSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Te(){try{e.texSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ae(){try{e.compressedTexSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function E(){try{e.texStorage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function _(){try{e.texStorage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function N(){try{e.texImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function q(){try{e.texImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function J(P){if(p[P]!==void 0)return p[P];else return e.getParameter(P)}function le(P,K){if(p[P]!==K)e.pixelStorei(P,K),p[P]=K}function ue(P){if(he.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),he.copy(P)}function Y(P){if(Ce.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),Ce.copy(P)}function Q(P,K){let oe=c.get(K);if(oe===void 0)oe=new WeakMap,c.set(K,oe);let de=oe.get(P);if(de===void 0)de=e.getUniformBlockIndex(K,P.name),e.uniformBlockBinding(K,de,de),oe.set(P,de)}function pe(P,K,oe){let xe=c.get(K).get(P);if(l[xe]!==oe)e.bindBufferBase(e.UNIFORM_BUFFER,xe,oe),l[xe]=oe}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},te=null,_e={},h={},l={},g=new WeakMap,v=[],A=null,m=!1,f=null,S=null,w=null,x=null,b=null,T=null,d=null,y=new Ve(0,0,0),I=0,R=!1,C=null,D=null,U=null,O=null,W=null,he.set(0,0,e.canvas.width,e.canvas.height),Ce.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:ht,bindFramebuffer:Ke,getBoundFramebuffer:Je,drawBuffers:k,useProgram:Z,setBlending:ee,setMaterial:Ie,setFlipSided:Ee,setCullFace:Oe,setLineWidth:Ye,setPolygonOffset:we,setScissorTest:st,activeTexture:L,bindTexture:pt,unbindTexture:je,compressedTexImage2D:ot,compressedTexImage3D:ce,texImage2D:N,texImage3D:q,pixelStorei:le,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:pe,texStorage2D:E,texStorage3D:_,texSubImage2D:ke,texSubImage3D:Te,compressedTexSubImage2D:De,compressedTexSubImage3D:ae,scissor:ue,viewport:Y,reset:He}}function N0(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,p=new Set,h,g=new WeakMap,v=new Set,A=new FinalizationRegistry((E)=>v.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function f(E,_){return m?new OffscreenCanvas(E,_):_s("canvas")}function S(E,_,N){let q=1,J=ae(E);if(J.width>N||J.height>N)q=N/Math.max(J.width,J.height);if(q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(q*J.width),ue=Math.floor(q*J.height);if(h===void 0)h=f(le,ue);let Y=_?f(le,ue):h;return Y.width=le,Y.height=ue,Y.getContext("2d").drawImage(E,0,0,le,ue),We("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+ue+")."),Y}else{if("data"in E)We("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+").");return E}return E}function w(E){if(E.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function x(E){e.generateMipmap(E)}function b(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(E,_,N,q,J,le=!1){if(E!==null){if(e[E]!==void 0)return e[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;if(q){if(ue=t.get("EXT_texture_norm16"),!ue)We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=_;if(_===e.RED){if(N===e.FLOAT)Y=e.R32F;if(N===e.HALF_FLOAT)Y=e.R16F;if(N===e.UNSIGNED_BYTE)Y=e.R8;if(N===e.UNSIGNED_SHORT&&ue)Y=ue.R16_EXT;if(N===e.SHORT&&ue)Y=ue.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.R8UI;if(N===e.UNSIGNED_SHORT)Y=e.R16UI;if(N===e.UNSIGNED_INT)Y=e.R32UI;if(N===e.BYTE)Y=e.R8I;if(N===e.SHORT)Y=e.R16I;if(N===e.INT)Y=e.R32I}if(_===e.RG){if(N===e.FLOAT)Y=e.RG32F;if(N===e.HALF_FLOAT)Y=e.RG16F;if(N===e.UNSIGNED_BYTE)Y=e.RG8;if(N===e.UNSIGNED_SHORT&&ue)Y=ue.RG16_EXT;if(N===e.SHORT&&ue)Y=ue.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RG8UI;if(N===e.UNSIGNED_SHORT)Y=e.RG16UI;if(N===e.UNSIGNED_INT)Y=e.RG32UI;if(N===e.BYTE)Y=e.RG8I;if(N===e.SHORT)Y=e.RG16I;if(N===e.INT)Y=e.RG32I}if(_===e.RGB_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(N===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(N===e.UNSIGNED_INT)Y=e.RGB32UI;if(N===e.BYTE)Y=e.RGB8I;if(N===e.SHORT)Y=e.RGB16I;if(N===e.INT)Y=e.RGB32I}if(_===e.RGBA_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(N===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(N===e.UNSIGNED_INT)Y=e.RGBA32UI;if(N===e.BYTE)Y=e.RGBA8I;if(N===e.SHORT)Y=e.RGBA16I;if(N===e.INT)Y=e.RGBA32I}if(_===e.RGB){if(N===e.UNSIGNED_SHORT&&ue)Y=ue.RGB16_EXT;if(N===e.SHORT&&ue)Y=ue.RGB16_SNORM_EXT;if(N===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(N===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(_===e.RGBA){let Q=le?Ho:at.getTransfer(J);if(N===e.FLOAT)Y=e.RGBA32F;if(N===e.HALF_FLOAT)Y=e.RGBA16F;if(N===e.UNSIGNED_BYTE)Y=Q===xt?e.SRGB8_ALPHA8:e.RGBA8;if(N===e.UNSIGNED_SHORT&&ue)Y=ue.RGBA16_EXT;if(N===e.SHORT&&ue)Y=ue.RGBA16_SNORM_EXT;if(N===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(N===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function d(E,_){let N;if(E){if(_===null||_===qn||_===gi)N=e.DEPTH24_STENCIL8;else if(_===yn)N=e.DEPTH32F_STENCIL8;else if(_===bs)N=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===qn||_===gi)N=e.DEPTH_COMPONENT24;else if(_===yn)N=e.DEPTH_COMPONENT32F;else if(_===bs)N=e.DEPTH_COMPONENT16;return N}function y(E,_){if(w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==Pt)return Math.log2(Math.max(_.width,_.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return _.mipmaps.length;else return 1}function I(E){let _=new WeakRef(E);i.get(E).__ref=_,v.add(_),A.register(E,_,_)}function R(E){let _=i.get(E).__ref;if(_===void 0)return;v.delete(_),A.unregister(_)}function C(E){U(E.target)}function D(E){O(E.target)}function U(E){if(E.removeEventListener("dispose",C),R(E),j(E),E.isVideoTexture)u.delete(E);if(E.isHTMLTexture)p.delete(E)}function O(E){E.removeEventListener("dispose",D),R(E),re(E)}function W(){for(let E of v){let _=E.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)O(_);else U(_)}v.clear(),p.clear()}function j(E){let _=i.get(E);if(_.__webglInit===void 0)return;let N=E.source,q=g.get(N);if(q){let J=q[_.__cacheKey];if(J.usedTimes--,J.usedTimes===0)z(E);if(Object.keys(q).length===0)g.delete(N)}i.remove(E)}function z(E){let _=i.get(E);e.deleteTexture(_.__webglTexture);let N=E.source,q=g.get(N);delete q[_.__cacheKey],a.memory.textures--}function re(E){let _=i.get(E);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E)U(N);if(E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let le=0;le<_.__webglFramebuffer[J].length;le++)e.deleteFramebuffer(_.__webglFramebuffer[J][le]);else e.deleteFramebuffer(_.__webglFramebuffer[J]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)e.deleteFramebuffer(_.__webglFramebuffer[J]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let J=0;J<_.__webglColorRenderbuffer.length;J++)if(_.__webglColorRenderbuffer[J])e.deleteRenderbuffer(_.__webglColorRenderbuffer[J])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=E.textures;for(let J=0,le=q.length;J<le;J++){let ue=i.get(q[J]);if(ue.__webglTexture)e.deleteTexture(ue.__webglTexture),a.memory.textures--;i.remove(q[J])}i.remove(E)}let V=0;function te(){V=0}function _e(){return V}function Me(E){V=E}function se(){let E=V;if(E>=s.maxTextures)We("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return V+=1,E}function he(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Ce(E,_){let N=i.get(E);if(E.isVideoTexture)Te(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let q=E.image;if(q===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(N,E,_);return}}else if(E.isExternalTexture)N.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+_)}function ze(E,_){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ee(N,E,_);return}else if(E.isExternalTexture)N.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+_)}function Fe(E,_){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ee(N,E,_);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+_)}function Re(E,_){let N=i.get(E);if(E.version>0&&N.__version!==E.version){Ie(N,E,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+_)}let ht={[Rr]:e.REPEAT,[Cr]:e.CLAMP_TO_EDGE,[ch]:e.MIRRORED_REPEAT},Ke={[Zt]:e.NEAREST,[Ir]:e.NEAREST_MIPMAP_NEAREST,[to]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[hh]:e.LINEAR_MIPMAP_NEAREST,[Xn]:e.LINEAR_MIPMAP_LINEAR},Je={[xh]:e.NEVER,[Vo]:e.ALWAYS,[vh]:e.LESS,[Go]:e.LEQUAL,[yh]:e.EQUAL,[Wo]:e.GEQUAL,[Mh]:e.GREATER,[bh]:e.NOTEQUAL};function k(E,_){let{magFilter:N,minFilter:q}=_;if(_.type===yn&&_.format!==_i&&_.format!==Pn&&t.has("OES_texture_float_linear")===!1){if(N!==Zt||q!==Zt&&q!==Ir)xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");N=Zt,q=q!==Zt&&q!==Pt&&_.mipmaps.length>0?Ir:Zt}if(e.texParameteri(E,e.TEXTURE_WRAP_S,ht[_.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,ht[_.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,ht[_.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,Ke[N]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Ke[q]),_.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Je[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Zt)return;if(_.minFilter!==to&&_.minFilter!==Xn)return;if(_.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Z(E,_){let N=!1;if(E.__webglInit===void 0)E.__webglInit=!0,_.addEventListener("dispose",C),I(_);let q=_.source,J=g.get(q);if(J===void 0)J={},g.set(q,J);let le=he(_);if(le!==E.__cacheKey){if(J[le]===void 0)J[le]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,N=!0;J[le].usedTimes++;let ue=J[E.__cacheKey];if(ue!==void 0){if(J[E.__cacheKey].usedTimes--,ue.usedTimes===0)z(_)}E.__cacheKey=le,E.__webglTexture=J[le].texture}return N}function ne(E,_,N){return Math.floor(Math.floor(E/N)/_)}function ie(E,_,N,q){let le=E.updateRanges;if(le.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,N,q,_.data);else{le.sort((He,P)=>He.start-P.start);let ue=0;for(let He=1;He<le.length;He++){let P=le[ue],K=le[He],oe=P.start+P.count,de=ne(K.start,_.width,4),xe=ne(P.start,_.width,4);if(K.start<=oe+1&&de===xe&&ne(K.start+K.count-1,_.width,4)===de)P.count=Math.max(P.count,K.start+K.count-P.start);else++ue,le[ue]=K}le.length=ue+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),pe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let He=0,P=le.length;He<P;He++){let K=le[He],oe=Math.floor(K.start/4),de=Math.ceil(K.count/4),xe=oe%_.width,be=Math.floor(oe/_.width),Ae=de,fe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,be),n.texSubImage2D(e.TEXTURE_2D,0,xe,be,Ae,1,N,q,_.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,pe)}}function ee(E,_,N){let q=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)q=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)q=e.TEXTURE_3D;let J=Z(E,_),le=_.source;n.bindTexture(q,E.__webglTexture,e.TEXTURE0+N);let ue=i.get(le);if(le.version!==ue.__version||J===!0){if(n.activeTexture(e.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let fe=at.getPrimaries(at.workingColorSpace),Qe=_.colorSpace===vi?null:at.getPrimaries(_.colorSpace),Ue=_.colorSpace===vi||fe===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=S(_.image,!1,s.maxTextureSize);Q=De(_,Q);let pe=r.convert(_.format,_.colorSpace),He=r.convert(_.type),P=T(_.internalFormat,pe,He,_.normalized,_.colorSpace,_.isVideoTexture);k(q,_);let K,oe=_.mipmaps,de=_.isVideoTexture!==!0,xe=ue.__version===void 0||J===!0,be=le.dataReady,Ae=y(_,Q);if(_.isDepthTexture){if(P=d(_.format===Pn,_.type),xe)if(de)n.texStorage2D(e.TEXTURE_2D,1,P,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,P,Q.width,Q.height,0,pe,He,null)}else if(_.isDataTexture)if(oe.length>0){if(de&&xe)n.texStorage2D(e.TEXTURE_2D,Ae,P,oe[0].width,oe[0].height);for(let fe=0,Qe=oe.length;fe<Qe;fe++)if(K=oe[fe],de){if(be)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,K.width,K.height,pe,He,K.data)}else n.texImage2D(e.TEXTURE_2D,fe,P,K.width,K.height,0,pe,He,K.data);_.generateMipmaps=!1}else if(de){if(xe)n.texStorage2D(e.TEXTURE_2D,Ae,P,Q.width,Q.height);if(be)ie(_,Q,pe,He)}else n.texImage2D(e.TEXTURE_2D,0,P,Q.width,Q.height,0,pe,He,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(de&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,P,oe[0].width,oe[0].height,Q.depth);for(let fe=0,Qe=oe.length;fe<Qe;fe++)if(K=oe[fe],_.format!==fn)if(pe!==null)if(de){if(be)if(_.layerUpdates.size>0){let Ue=xl(K.width,K.height,_.format,_.type);for(let ve of _.layerUpdates){let tt=K.data.subarray(ve*Ue/K.data.BYTES_PER_ELEMENT,(ve+1)*Ue/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,ve,K.width,K.height,1,pe,tt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,Q.depth,pe,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,P,K.width,K.height,Q.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(be)n.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,Q.depth,pe,He,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,fe,P,K.width,K.height,Q.depth,0,pe,He,K.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(de&&xe)n.texStorage2D(e.TEXTURE_2D,Ae,P,oe[0].width,oe[0].height);for(let fe=0,Qe=oe.length;fe<Qe;fe++)if(K=oe[fe],_.format!==fn)if(pe!==null)if(de){if(be)n.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,K.width,K.height,pe,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,fe,P,K.width,K.height,0,K.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(be)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,K.width,K.height,pe,He,K.data)}else n.texImage2D(e.TEXTURE_2D,fe,P,K.width,K.height,0,pe,He,K.data)}else if(_.isDataArrayTexture)if(de){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,P,Q.width,Q.height,Q.depth);if(be)if(_.layerUpdates.size>0){let fe=xl(Q.width,Q.height,_.format,_.type);for(let Qe of _.layerUpdates){let Ue=Q.data.subarray(Qe*fe/Q.data.BYTES_PER_ELEMENT,(Qe+1)*fe/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,Q.width,Q.height,1,pe,He,Ue)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,He,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,pe,He,Q.data);else if(_.isData3DTexture)if(de){if(xe)n.texStorage3D(e.TEXTURE_3D,Ae,P,Q.width,Q.height,Q.depth);if(be)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,He,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,pe,He,Q.data);else if(_.isFramebufferTexture){if(xe)if(de)n.texStorage2D(e.TEXTURE_2D,Ae,P,Q.width,Q.height);else{let fe=Q.width,Qe=Q.height;for(let Ue=0;Ue<Ae;Ue++)n.texImage2D(e.TEXTURE_2D,Ue,P,fe,Qe,0,pe,He,null),fe>>=1,Qe>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let fe=e.canvas;if(fe.getAttribute("content")!=="drawable")fe.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==fe){fe.appendChild(Q),p.add(_),fe.onpaint=(tt)=>{let Et=tt.changedElements;for(let jt of p)if(Et.includes(jt.image))jt.needsUpdate=!0},fe.requestPaint();return}let Qe;try{Qe=fe.getElementImageDefaultSize(Q)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;fe.requestPaint();return}let Ue=Math.ceil(Qe.width),ve=Math.ceil(Qe.height);if(Ue===0||ve===0)return;if(xe||E.__width!==Ue||E.__height!==ve)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ue,ve,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=Ue,E.__height=ve;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:Ue,height:ve}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&xe){let fe=ae(oe[0]);n.texStorage2D(e.TEXTURE_2D,Ae,P,fe.width,fe.height)}for(let fe=0,Qe=oe.length;fe<Qe;fe++)if(K=oe[fe],de){if(be)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,pe,He,K)}else n.texImage2D(e.TEXTURE_2D,fe,P,pe,He,K);_.generateMipmaps=!1}else if(de){if(xe){let fe=ae(Q);n.texStorage2D(e.TEXTURE_2D,Ae,P,fe.width,fe.height)}if(be)n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,He,Q)}else n.texImage2D(e.TEXTURE_2D,0,P,pe,He,Q);if(w(_)&&_.mipmapsAutoUpdate===!0)x(q);if(ue.__version=le.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function Ie(E,_,N){if(_.image.length!==6)return;let q=Z(E,_),J=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+N);let le=i.get(J);if(J.version!==le.__version||q===!0){n.activeTexture(e.TEXTURE0+N);let ue=at.getPrimaries(at.workingColorSpace),Y=_.colorSpace===vi?null:at.getPrimaries(_.colorSpace),Q=_.colorSpace===vi||ue===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,He=_.image[0]&&_.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++){if(!pe&&!He)P[ve]=S(_.image[ve],!0,s.maxCubemapSize);else P[ve]=He?_.image[ve].image:_.image[ve];P[ve]=De(_,P[ve])}let K=P[0],oe=r.convert(_.format,_.colorSpace),de=r.convert(_.type),xe=T(_.internalFormat,oe,de,_.normalized,_.colorSpace),be=_.isVideoTexture!==!0,Ae=le.__version===void 0||q===!0,fe=J.dataReady,Qe=y(_,K);k(e.TEXTURE_CUBE_MAP,_);let Ue;if(_.isDepthTexture){if(xe=d(_.format===Pn,_.type),Ae)if(be)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let ve=0;ve<6;ve++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,K.width,K.height,0,oe,de,null)}else if(pe){if(be&&Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,xe,K.width,K.height);for(let ve=0;ve<6;ve++){Ue=P[ve].mipmaps;for(let tt=0;tt<Ue.length;tt++){let Et=Ue[tt];if(_.format!==fn)if(oe!==null)if(be){if(fe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt,0,0,Et.width,Et.height,oe,Et.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt,xe,Et.width,Et.height,0,Et.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(be){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt,0,0,Et.width,Et.height,oe,de,Et.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt,xe,Et.width,Et.height,0,oe,de,Et.data)}}}else{if(Ue=_.mipmaps,be&&Ae){if(Ue.length>0)Qe++;let ve=ae(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,xe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(He){if(be){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,oe,de,P[ve].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,P[ve].width,P[ve].height,0,oe,de,P[ve].data);for(let tt=0;tt<Ue.length;tt++){let jt=Ue[tt].image[ve].image;if(be){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt+1,0,0,jt.width,jt.height,oe,de,jt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt+1,xe,jt.width,jt.height,0,oe,de,jt.data)}}else{if(be){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,oe,de,P[ve])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,oe,de,P[ve]);for(let tt=0;tt<Ue.length;tt++){let Et=Ue[tt];if(be){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt+1,0,0,oe,de,Et.image[ve])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,tt+1,xe,oe,de,Et.image[ve])}}}if(w(_)&&_.mipmapsAutoUpdate===!0)x(e.TEXTURE_CUBE_MAP);if(le.__version=J.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function Ee(E,_,N,q,J,le){let ue=r.convert(N.format,N.colorSpace),Y=r.convert(N.type),Q=T(N.internalFormat,ue,Y,N.normalized,N.colorSpace),pe=i.get(_),He=i.get(N);if(He.__renderTarget=_,!pe.__hasExternalTextures){let P=Math.max(1,_.width>>le),K=Math.max(1,_.height>>le);if(J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY)n.texImage3D(J,le,Q,P,K,_.depth,0,ue,Y,null);else n.texImage2D(J,le,Q,P,K,0,ue,Y,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),ke(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,J,He.__webglTexture,0,ce(_));else if(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,q,J,He.__webglTexture,le);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(E,_,N){if(e.bindRenderbuffer(e.RENDERBUFFER,E),_.depthBuffer){let q=_.depthTexture,J=q&&q.isDepthTexture?q.type:null,le=d(_.stencilBuffer,J),ue=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ke(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(_),le,_.width,_.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(_),le,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,le,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,E)}else{let q=_.textures;for(let J=0;J<q.length;J++){let le=q[J],ue=r.convert(le.format,le.colorSpace),Y=r.convert(le.type),Q=T(le.internalFormat,ue,Y,le.normalized,le.colorSpace);if(ke(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(_),Q,_.width,_.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(_),Q,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ye(E,_,N){let q=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(_.depthTexture);J.__renderTarget=_;let le=q?_.depthTexture.image[0]:_.depthTexture.image;if(!J.__webglTexture||le.width!==_.width||le.height!==_.height)le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0;if(q)Re(_.depthTexture,0);else Ce(_.depthTexture,0);let ue=J.__webglTexture,Y=ce(_),Q=q?e.TEXTURE_CUBE_MAP_POSITIVE_X+N:e.TEXTURE_2D,pe=_.depthTexture.format===Pn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===_i)if(ke(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,Q,ue,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,Q,ue,0);else if(_.depthTexture.format===Pn)if(ke(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,Q,ue,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,Q,ue,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(E){let _=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(q){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=q}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let q=0;q<6;q++)Ye(_.__webglFramebuffer[q],E,q);else if(E.texture.mipmaps.length>0)Ye(_.__webglFramebuffer[0],E,0);else Ye(_.__webglFramebuffer,E,0);else if(N){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=e.createRenderbuffer(),Oe(_.__webglDepthbuffer[q],E,!1);else{let J=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,le)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Oe(_.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,le)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function st(E,_,N){let q=i.get(E);if(_!==void 0)Ee(q.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(N!==void 0)we(E)}function L(E){let _=E.texture,N=i.get(E),q=i.get(_);E.addEventListener("dispose",D),I(E);let J=E.textures,le=E.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(!ue){if(q.__webglTexture===void 0)q.__webglTexture=e.createTexture();q.__version=_.version,a.memory.textures++}if(le){N.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0){N.__webglFramebuffer[Y]=[];for(let Q=0;Q<_.mipmaps.length;Q++)N.__webglFramebuffer[Y][Q]=e.createFramebuffer()}else N.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let Y=0;Y<_.mipmaps.length;Y++)N.__webglFramebuffer[Y]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(ue)for(let Y=0,Q=J.length;Y<Q;Y++){let pe=i.get(J[Y]);if(pe.__webglTexture===void 0)pe.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&ke(E)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Q=J[Y];N.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[Y]);let pe=r.convert(Q.format,Q.colorSpace),He=r.convert(Q.type),P=T(Q.internalFormat,pe,He,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),K=ce(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,P,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,N.__webglColorRenderbuffer[Y])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)N.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(N.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),k(e.TEXTURE_CUBE_MAP,_);for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Ee(N.__webglFramebuffer[Y][Q],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else Ee(N.__webglFramebuffer[Y],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(w(_))x(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(ue){for(let Y=0,Q=J.length;Y<Q;Y++){let pe=J[Y],He=i.get(pe),P=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)P=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,He.__webglTexture),k(P,pe),Ee(N.__webglFramebuffer,E,pe,e.COLOR_ATTACHMENT0+Y,P,0),w(pe))x(P)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)Y=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,q.__webglTexture),k(Y,_),_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Ee(N.__webglFramebuffer[Q],E,_,e.COLOR_ATTACHMENT0,Y,Q);else Ee(N.__webglFramebuffer,E,_,e.COLOR_ATTACHMENT0,Y,0);if(w(_))x(Y);else if(_.mipmaps.length>0)e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)we(E)}function pt(E){let _=E.textures;for(let N=0,q=_.length;N<q;N++){let J=_[N];if(w(J)&&J.mipmapsAutoUpdate===!0){let le=b(E),ue=i.get(J).__webglTexture;n.bindTexture(le,ue),x(le),n.unbindTexture()}}}let je=[];function ot(E){if(E.samples>0){if(ke(E)===!1){let{textures:_,width:N,height:q}=E,J=e.COLOR_BUFFER_BIT,le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(E),Y=_.length>1;if(Y)for(let pe=0;pe<_.length;pe++)n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(E.resolveDepthBuffer){if(E.depthBuffer)J|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)J|=e.STENCIL_BUFFER_BIT}if(Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let He=i.get(_[pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,N,q,0,0,N,q,J,e.NEAREST),l===!0){if(je.length=0,je.push(e.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)je.push(le);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let pe=0;pe<_.length;pe++){n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let He=i.get(_[pe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function ce(E){return Math.min(s.maxSamples,E.samples)}function ke(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Te(E){let _=a.render.frame;if(u.get(E)!==_)u.set(E,_),E.update()}function De(E,_){let{colorSpace:N,format:q,type:J}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return _;if(N!==ko&&N!==vi)if(at.getTransfer(N)===xt){if(q!==fn||J!==dn)We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",N);return _}function ae(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=se,this.resetTextureUnits=te,this.getTextureUnits=_e,this.setTextureUnits=Me,this.setTexture2D=Ce,this.setTexture2DArray=ze,this.setTexture3D=Fe,this.setTextureCube=Re,this.rebindTextures=st,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ke,this.dispose=W}function U0(e,t){function n(i,s=vi){let r,a=at.getTransfer(s);if(i===dn)return e.UNSIGNED_BYTE;if(i===io)return e.UNSIGNED_SHORT_4_4_4_4;if(i===so)return e.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return e.BYTE;if(i===dh)return e.SHORT;if(i===bs)return e.UNSIGNED_SHORT;if(i===no)return e.INT;if(i===qn)return e.UNSIGNED_INT;if(i===yn)return e.FLOAT;if(i===nn)return e.HALF_FLOAT;if(i===mh)return e.ALPHA;if(i===gh)return e.RGB;if(i===fn)return e.RGBA;if(i===_i)return e.DEPTH_COMPONENT;if(i===Pn)return e.DEPTH_STENCIL;if(i===Ss)return e.RED;if(i===ro)return e.RED_INTEGER;if(i===xi)return e.RG;if(i===ao)return e.RG_INTEGER;if(i===oo)return e.RGBA_INTEGER;if(i===Pr||i===Lr||i===Dr||i===Nr)if(a===xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===ho||i===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo||i===go||i===_o||i===Ur||i===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fo||i===po)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===go)return r.COMPRESSED_R11_EAC;if(i===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ur)return r.COMPRESSED_RG11_EAC;if(i===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vo||i===yo||i===Mo||i===bo||i===So||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===No||i===Uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fo||i===Oo||i===Fr||i===Bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===gi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O0=`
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

}`;class yu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:F0,fragmentShader:O0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Ls(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mu extends Ln{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,p=null,h=null,g=null,v=typeof XRWebGLBinding<"u",A=new yu,m={},f=t.getContextAttributes(),S=null,w=null,x=[],b=[],T=new Ze,d=null,y=null,I=new Ht;I.viewport=new _t;let R=new Ht;R.viewport=new _t;let C=[I,R],D=new ml,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let he=x[se];if(he===void 0)he=new Ts,x[se]=he;return he.getTargetRaySpace()},this.getControllerGrip=function(se){let he=x[se];if(he===void 0)he=new Ts,x[se]=he;return he.getGripSpace()},this.getHand=function(se){let he=x[se];if(he===void 0)he=new Ts,x[se]=he;return he.getHandSpace()};function W(se){let he=b.indexOf(se.inputSource);if(he===-1)return;let Ce=x[he];if(Ce!==void 0)Ce.update(se.inputSource,se.frame,l||r),Ce.dispatchEvent({type:se.type,data:se.inputSource})}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",z);for(let se=0;se<x.length;se++){let he=b[se];if(he===null)continue;b[se]=null,x[se].disconnect(he)}U=null,O=null,A.reset();for(let se in m)delete m[se];if(e.setRenderTarget(S),h=null,p=null,u=null,i=null,w=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(T.width,T.height,!1),y!==null){let se=y.camera;se.fov=y.fov,se.zoom=y.zoom,se.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){if(s=se,n.isPresenting===!0)We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){if(a=se,n.isPresenting===!0)We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){if(u===null&&v)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(T),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ce={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Ce),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new sn(h.framebufferWidth,h.framebufferHeight,{format:fn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce=null,ze=null,Fe=null;if(f.depth)Fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=f.stencil?Pn:_i,ze=f.stencil?gi:qn;let Re={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Re),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new sn(p.textureWidth,p.textureHeight,{format:fn,type:dn,depthTexture:new $n(p.textureWidth,p.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(se){for(let he=0;he<se.removed.length;he++){let Ce=se.removed[he],ze=b.indexOf(Ce);if(ze>=0)b[ze]=null,x[ze].disconnect(Ce)}for(let he=0;he<se.added.length;he++){let Ce=se.added[he],ze=b.indexOf(Ce);if(ze===-1){for(let Re=0;Re<x.length;Re++)if(Re>=b.length){b.push(Ce),ze=Re;break}else if(b[Re]===null){b[Re]=Ce,ze=Re;break}if(ze===-1)break}let Fe=x[ze];if(Fe)Fe.connect(Ce)}}function re(se,he){if(he===null)se.matrixWorld.copy(se.matrix);else se.matrixWorld.multiplyMatrices(he.matrixWorld,se.matrix);se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let{near:he,far:Ce}=se;if(A.texture!==null){if(A.depthNear>0)he=A.depthNear;if(A.depthFar>0)Ce=A.depthFar}if(D.near=R.near=I.near=he,D.far=R.far=I.far=Ce,U!==D.near||O!==D.far)i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far;D.layers.mask=se.layers.mask|6,I.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let ze=se.parent,Fe=D.cameras;re(D,ze);for(let Re=0;Re<Fe.length;Re++)re(Fe[Re],ze);if(D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),y===null&&se.isPerspectiveCamera)y={camera:se,fov:se.fov,zoom:se.zoom};V(se,D,ze)};function V(se,he,Ce){if(Ce===null)se.matrix.copy(he.matrixWorld);else se.matrix.copy(Ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(he.matrixWorld);if(se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(he.projectionMatrix),se.projectionMatrixInverse.copy(he.projectionMatrixInverse),se.isPerspectiveCamera)se.fov=Vi*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1}this.getCamera=function(){return D},this.getFoveation=function(){if(p===null&&h===null)return;return o},this.setFoveation=function(se){if(o=se,p!==null)p.fixedFoveation=se;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=se},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(D)},this.getCameraTexture=function(se){return m[se]};let te=null;function _e(se,he){if(c=he.getViewerPose(l||r),g=he,c!==null){let Ce=c.views;if(h!==null)e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w);let ze=!1;if(Ce.length!==D.cameras.length)D.cameras.length=0,ze=!0;for(let Ke=0;Ke<Ce.length;Ke++){let Je=Ce[Ke],k=null;if(h!==null)k=h.getViewport(Je);else{let ne=u.getViewSubImage(p,Je);if(k=ne.viewport,Ke===0)e.setRenderTargetTextures(w,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(w)}let Z=C[Ke];if(Z===void 0)Z=new Ht,Z.layers.enable(Ke),Z.viewport=new _t,C[Ke]=Z;if(Z.matrix.fromArray(Je.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Je.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(k.x,k.y,k.width,k.height),Ke===0)D.matrix.copy(Z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);if(ze===!0)D.cameras.push(Z)}let Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ke=u.getDepthInformation(Ce[0]);if(Ke&&Ke.isValid&&Ke.texture)A.init(Ke,i.renderState)}if(Fe&&Fe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ke=0;Ke<Ce.length;Ke++){let Je=Ce[Ke].camera;if(Je){let k=m[Je];if(!k)k=new Xr,m[Je]=k;let Z=u.getCameraImage(Je);k.sourceTexture=Z}}}}for(let Ce=0;Ce<x.length;Ce++){let ze=b[Ce],Fe=x[Ce];if(ze!==null&&Fe!==void 0)Fe.update(ze,he,l||r)}if(te)te(se,he);if(he.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:he});g=null}let Me=new su;Me.setAnimationLoop(_e),this.setAnimationLoop=function(se){te=se},this.dispose=function(){}}}var B0=new dt,bu=new $e;bu.set(-1,0,0,0,1,0,0,0,1);function z0(e,t){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,nl(e)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,S,w,x){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),p(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),u(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),h(m,f),f.isMeshPhysicalMaterial)g(m,f,x)}else if(f.isMeshMatcapMaterial)r(m,f),v(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),A(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)l(m,f,S,w);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xt)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xt)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let S=t.get(f),{envMap:w,envMapRotation:x}=S;if(w){if(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(bu);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,w){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=w*0.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,0.0001)}function p(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function h(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function g(m,f,S){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function v(m,f){if(f.matcap)m.matcap.value=f.matcap}function A(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k0(e,t,n,i){let s={},r={};function a(S,w){let x=w.program;i.uniformBlockBinding(S,x,s[S.id])}function o(S,w){let x=s[S.id];if(x===void 0)v(S),x=l(S),s[S.id]=x,S.addEventListener("dispose",m);let b=w.program;i.updateUBOMapping(S,b);let T=t.render.frame;if(r[S.id]!==T)c(S),r[S.id]=T}function l(S){let w=e.createBuffer(),{__size:x,usage:b}=S;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,x,b),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],{uniforms:x,__cache:b}=S;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,d=x.length;T<d;T++){let y=x[T];if(Array.isArray(y))for(let I=0,R=y.length;I<R;I++)u(y[I],T,I,b);else u(y,T,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(S,w,x,b){if(h(S,w,x,b)===!0){let{__offset:T,value:d}=S;if(Array.isArray(d)){let y=0;for(let I=0;I<d.length;I++){let R=d[I],C=A(R,!0);p(R,S.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,S.__data)}}function p(S,w,x){if(typeof S==="number"||typeof S==="boolean")w[x]=S;else if(S.isMatrix3)w[x]=S.elements[0],w[x+1]=S.elements[1],w[x+2]=S.elements[2],w[x+3]=0,w[x+4]=S.elements[3],w[x+5]=S.elements[4],w[x+6]=S.elements[5],w[x+7]=0,w[x+8]=S.elements[6],w[x+9]=S.elements[7],w[x+10]=S.elements[8],w[x+11]=0;else if(ArrayBuffer.isView(S))w.set(S.subarray(0,w.length-x),x);else S.toArray(w,x)}function h(S,w,x,b){let T=S.value,d=w+"_"+x;if(Array.isArray(T)){if(b[d]===void 0)b[d]=[];let y=b[d],I=!1;for(let R=0;R<T.length;R++)if(g(T[R],y,R)===!0)I=!0;return I}return g(T,b,d)}function g(S,w,x){if(w[x]===void 0){if(typeof S==="number"||typeof S==="boolean")w[x]=S;else if(ArrayBuffer.isView(S))w[x]=S.slice();else w[x]=S.clone();return!0}else{let b=w[x];if(typeof S==="number"||typeof S==="boolean"){if(b!==S)return w[x]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(b.equals(S)===!1)return b.copy(S),!0}return!1}function v(S){let w=S.uniforms,x=0,b=16;for(let d=0,y=w.length;d<y;d++){let I=Array.isArray(w[d])?w[d]:[w[d]];for(let R=0,C=I.length;R<C;R++){let D=I[R],U=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(w[d])||Array.isArray(D.value),W=x;for(let z=0,re=U.length;z<re;z++){let V=U[z],te=A(V,O),_e=x%b,Me=_e%te.boundary,se=_e+Me;if(x+=Me,se!==0&&b-se<te.storage)x+=b-se;if(z===0)W=x;x+=te.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((x-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let T=x%b;if(T>0)x+=b-T;return S.__size=x,S.__cache={},this}function A(S,w){let x={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")x.boundary=4,x.storage=4;else if(S.isVector2)x.boundary=8,x.storage=8;else if(S.isVector3||S.isColor)x.boundary=16,x.storage=12;else if(S.isVector4)x.boundary=16,x.storage=16;else if(S.isMatrix3)x.boundary=16,x.storage=48;else if(S.isMatrix4)x.boundary=16,x.storage=64;else if(S.isTexture)We("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))x.boundary=16,x.storage=S.byteLength;else We("WebGLRenderer: Unsupported uniform value type.",S);if(w===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function m(S){let w=S.target;w.removeEventListener("dispose",m),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var H0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function G0(){if(Mn===null)Mn=new Un(H0,16,16,xi,nn),Mn.name="DFG_LUT",Mn.minFilter=Pt,Mn.magFilter=Pt,Mn.wrapS=Cr,Mn.wrapT=Cr,Mn.generateMipmaps=!1,Mn.needsUpdate=!0;return Mn}class Sl{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:h=dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let v=h,A=new Set([oo,ao,ro]),m=new Set([dn,qn,bs,gi,io,so]),f=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,b=null,T=[],d=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,C=null,D=null,U=null,O=null;this._outputColorSpace=$i;let W=0,j=0,z=null,re=-1,V=null,te=new _t,_e=new _t,Me=null,se=new Ve(0),he=0,{width:Ce,height:ze}=t,Fe=1,Re=null,ht=null,Ke=new _t(0,0,Ce,ze),Je=new _t(0,0,Ce,ze),k=!1,Z=new ui,ne=new Gr,ie=!1,ee=!1,Ie=new dt,Ee=new B,Oe=new _t,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function st(){return z===null?Fe:1}let L=n;function pt(M,F){return t.getContext(M,F)}let je,ot,ce,ke,Te,De,ae,E,_,N,q,J,le,ue,Y,Q,pe,He,P,K,oe,de,xe;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Cc}`);if(t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),L===null){if(L=pt("webgl2",M),L===null)if(pt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(M){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Xe("WebGLRenderer: "+M.message),M}function be(){if(je=new Qm(L),je.init(),oe=new U0(L,je),ot=new Gm(L,je,e,oe),ce=new D0(L,je),ot.reversedDepthBuffer&&p)ce.buffers.depth.setReversed(!0);D=L.createFramebuffer(),U=L.createFramebuffer(),O=L.createFramebuffer(),ke=new ng(L),Te=new v0,De=new N0(L,je,ce,Te,ot,oe,ke),ae=new jm(I),E=new ef(L),de=new km(L,E),_=new eg(L,E,ke,de),N=new sg(L,_,E,de,ke),He=new ig(L,ot,De),Y=new Wm(Te),q=new x0(I,ae,je,ot,de,Y),J=new z0(I,Te),le=new M0,ue=new A0(je),pe=new zm(I,ae,ce,N,g,o),Q=new L0(I,N,ot),xe=new k0(L,ke,ot,ce),P=new Hm(L,je,ke),K=new tg(L,je,ke),ke.programs=q.programs,I.capabilities=ot,I.extensions=je,I.properties=Te,I.renderLists=le,I.shadowMap=Q,I.state=ce,I.info=ke}if(v!==dn)y=new ag(v,t.width,t.height,a,i,s);let Ae=new Mu(I,L);this.xr=Ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=je.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=je.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(M){if(M===void 0||M===Fe)return;Fe=M,this.setSize(Ce,ze,!1)},this.getSize=function(M){return M.set(Ce,ze)},this.setSize=function(M,F,X=!0){if(Ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ce=M,ze=F,t.width=Math.floor(M*Fe),t.height=Math.floor(F*Fe),X===!0)t.style.width=M+"px",t.style.height=F+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Ce*Fe,ze*Fe).floor()},this.setDrawingBufferSize=function(M,F,X){if(Ce=M,ze=F,Fe=X,t.width=Math.floor(M*X),t.height=Math.floor(F*X),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,M,F)},this.setEffects=function(M){if(v===dn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(Ke)},this.setViewport=function(M,F,X,H){if(M.isVector4)Ke.set(M.x,M.y,M.z,M.w);else Ke.set(M,F,X,H);ce.viewport(te.copy(Ke).multiplyScalar(st()).round())},this.getScissor=function(M){return M.copy(Je)},this.setScissor=function(M,F,X,H){if(M.isVector4)Je.set(M.x,M.y,M.z,M.w);else Je.set(M,F,X,H);ce.scissor(_e.copy(Je).multiplyScalar(st()).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(M){ce.setScissorTest(k=M)},this.setOpaqueSort=function(M){Re=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,X=!0){let H=0;if(M){let G=!1;if(z!==null){let me=z.texture.format;G=A.has(me)}if(G){let me=z.texture.type,Pe=m.has(me),ge=pe.getClearColor(),Se=pe.getClearAlpha(),{r:Ge,g:qe,b:rt}=ge;if(Pe)f[0]=Ge,f[1]=qe,f[2]=rt,f[3]=Se,L.clearBufferuiv(L.COLOR,0,f);else S[0]=Ge,S[1]=qe,S[2]=rt,S[3]=Se,L.clearBufferiv(L.COLOR,0,S)}else H|=L.COLOR_BUFFER_BIT}if(F)H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),C=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),y!==null)y.dispose();pe.dispose(),le.dispose(),ue.dispose(),De.dispose(),Te.dispose(),ae.dispose(),N.dispose(),_.dispose(),de.dispose(),xe.dispose(),q.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Bl),Ae.removeEventListener("sessionend",zl),jn.stop()};function fe(M){M.preventDefault(),$o("WebGLRenderer: Context Lost."),R=!0}function Qe(){$o("WebGLRenderer: Context Restored."),R=!1;let M=ke.autoReset,F=Q.enabled,X=Q.autoUpdate,H=Q.needsUpdate,G=Q.type;be(),ke.autoReset=M,Q.enabled=F,Q.autoUpdate=X,Q.needsUpdate=H,Q.type=G}function Ue(M){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ve(M){let F=M.target;F.removeEventListener("dispose",ve),tt(F)}function tt(M){Et(M),Te.remove(M)}function Et(M){let F=Te.get(M).programs;if(F!==void 0){if(F.forEach(function(X){q.releaseProgram(X)}),M.isShaderMaterial||M.isNodeMaterial)q.releaseShaderCache(M)}}this.renderBufferDirect=function(M,F,X,H,G,me){if(F===null)F=Ye;let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=Yu(M,F,X,H,G);ce.setMaterial(H,Pe);let Se=X.index,Ge=1;if(H.wireframe===!0){if(Se=_.getWireframeAttribute(X),Se===void 0)return;Ge=2}let qe=X.drawRange,rt=X.attributes.position,Ne=qe.start*Ge,nt=(qe.start+qe.count)*Ge;if(me!==null)Ne=Math.max(Ne,me.start*Ge),nt=Math.min(nt,(me.start+me.count)*Ge);if(Se!==null)Ne=Math.max(Ne,0),nt=Math.min(nt,Se.count);else if(rt!==void 0&&rt!==null)Ne=Math.max(Ne,0),nt=Math.min(nt,rt.count);let bt=nt-Ne;if(bt<0||bt===1/0)return;de.setup(G,H,ge,X,Se);let vt,gt=P;if(Se!==null)vt=E.get(Se),gt=K,gt.setIndex(vt);if(G.isMesh)if(H.wireframe===!0)ce.setLineWidth(H.wireframeLinewidth*st()),gt.setMode(L.LINES);else gt.setMode(L.TRIANGLES);else if(G.isLine){let Lt=H.linewidth;if(Lt===void 0)Lt=1;if(ce.setLineWidth(Lt*st()),G.isLineSegments)gt.setMode(L.LINES);else if(G.isLineLoop)gt.setMode(L.LINE_LOOP);else gt.setMode(L.LINE_STRIP)}else if(G.isPoints)gt.setMode(L.POINTS);else if(G.isSprite)gt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(!je.get("WEBGL_multi_draw")){let{_multiDrawStarts:Lt,_multiDrawCounts:Le,_multiDrawCount:kt}=G,ft=Se?E.get(Se).bytesPerElement:1,Qn=Te.get(H).currentProgram.getUniforms();for(let Dt=0;Dt<kt;Dt++)Qn.setValue(L,"_gl_DrawID",Dt),gt.render(Lt[Dt]/ft,Le[Dt])}else gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)gt.renderInstances(Ne,bt,G.count);else if(X.isInstancedBufferGeometry){let Lt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,Lt);gt.renderInstances(Ne,bt,Le)}else gt.render(Ne,bt)};function jt(M,F,X,H){if(C!==null&&M.isNodeMaterial)C.setObject(H,M);if(ie===!0)Y.setState(M,X,!1);if(M.transparent===!0&&M.side===qt&&M.forceSinglePass===!1)M.side=Xt,M.needsUpdate=!0,rs(M,F,H),M.side=qi,M.needsUpdate=!0,rs(M,F,H),M.side=qt;else rs(M,F,H)}this.compile=function(M,F,X=null){if(X===null)X=M;if(C!==null)C.renderStart(M,F,X);if(b=ue.get(X),b.init(F),d.push(b),X.traverseVisible(function(G){if(G.isLight&&G.layers.test(F.layers)){if(b.pushLight(G),G.castShadow)b.pushShadow(G)}}),M!==X)M.traverseVisible(function(G){if(G.isLight&&G.layers.test(F.layers)){if(b.pushLight(G),G.castShadow)b.pushShadow(G)}});if(b.setupLights(),C!==null)C.updateLights(b.state.lightsArray);if(ee=this.localClippingEnabled,ie=Y.init(this.clippingPlanes,ee),ie===!0)Y.setGlobalState(this.clippingPlanes,F);if(C!==null)Q.render(b.state.shadowsArray,X,F);let H=new Set;if(M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let me=G.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let ge=me[Pe];jt(ge,X,F,G),H.add(ge)}else jt(me,X,F,G),H.add(me)}),b=d.pop(),C!==null)C.renderEnd();return H},this.compileAsync=function(M,F,X=null){let H=this.compile(M,F,X);return new Promise((G)=>{function me(){if(H.forEach(function(Pe){let Se=Te.get(Pe).currentProgram;if(Se===void 0||Se.isReady())H.delete(Pe)}),H.size===0){G(M);return}setTimeout(me,10)}if(je.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let ma=null;function Xu(M){if(ma)ma(M)}function Bl(){jn.stop()}function zl(){jn.start()}let jn=new su;if(jn.setAnimationLoop(Xu),typeof self<"u")jn.setContext(self);this.setAnimationLoop=function(M){ma=M,Ae.setAnimationLoop(M),M===null?jn.stop():jn.start()},Ae.addEventListener("sessionstart",Bl),Ae.addEventListener("sessionend",zl),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C!==null)C.renderStart(M,F);let X=Ae.enabled===!0&&Ae.isPresenting===!0,H=y!==null&&(z===null||X)&&y.begin(I,z);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(F);F=Ae.getCamera()}if(M.isScene===!0)M.onBeforeRender(I,M,F,z);if(b=ue.get(M,d.length),b.init(F),b.state.textureUnits=De.getTextureUnits(),d.push(b),Ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)ne.setFromArrayCamera(F);else Z.setFromProjectionMatrix(Ie,Yo,F.reversedDepth);if(ee=this.localClippingEnabled,ie=Y.init(this.clippingPlanes,ee),x=le.get(M,T.length),x.init(),T.push(x),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();if(Pe!==null)ga(Pe,F,-1/0,I.sortObjects)}if(ga(M,F,0,I.sortObjects),x.finish(),C!==null)C.updateLights(b.state.lightsArray);if(I.sortObjects===!0)x.sort(Re,ht);if(we=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,we)pe.addToRenderList(x,M);if(this.info.autoReset===!0)this.info.reset();if(ie===!0)Y.beginShadows();let G=b.state.shadowsArray;if(Q.render(G,M,F),ie===!0)Y.endShadows();if((H&&y.hasRenderPass())===!1){let Pe=x.opaque,ge=x.transmissive;if(b.setupLights(),F.isArrayCamera){let Se=F.cameras;if(ge.length>0)for(let Ge=0,qe=Se.length;Ge<qe;Ge++){let rt=Se[Ge];Hl(Pe,ge,M,rt)}if(we)pe.render(M);for(let Ge=0,qe=Se.length;Ge<qe;Ge++){let rt=Se[Ge];kl(x,M,rt,rt.viewport)}}else{if(ge.length>0)Hl(Pe,ge,M,F);if(we)pe.render(M);kl(x,M,F)}}if(z!==null&&j===0)De.updateMultisampleRenderTarget(z),De.updateRenderTargetMipmap(z);if(H)y.end(I);if(M.isScene===!0)M.onAfterRender(I,M,F);if(de.resetDefaultState(),re=-1,V=null,d.pop(),d.length>0){if(b=d[d.length-1],De.setTextureUnits(b.state.textureUnits),ie===!0)Y.setGlobalState(I.clippingPlanes,b.state.camera)}else b=null;if(T.pop(),T.length>0)x=T[T.length-1];else x=null;if(C!==null)C.renderEnd()};function ga(M,F,X,H){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(F)}else if(M.isLight){if(b.pushLight(M),M.castShadow)b.pushShadow(M)}else if(M.isSprite){let Pe=F.isArrayCamera?ne:Z;if(!M.frustumCulled||M.intersectsFrustum(Pe)){if(H)Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ie);let ge=N.update(M),Se=M.material;if(Se.visible)x.push(M,ge,Se,X,Oe.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Pe=F.isArrayCamera?ne:Z;if(!M.frustumCulled||M.intersectsFrustum(Pe)){let ge=N.update(M),Se=M.material;if(H){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Oe.copy(M.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Oe.copy(ge.boundingSphere.center)}Oe.applyMatrix4(M.matrixWorld).applyMatrix4(Ie)}if(Array.isArray(Se)){let Ge=ge.groups;for(let qe=0,rt=Ge.length;qe<rt;qe++){let Ne=Ge[qe],nt=Se[Ne.materialIndex];if(nt&&nt.visible)x.push(M,ge,nt,X,Oe.z,Ne,F)}}else if(Se.visible)x.push(M,ge,Se,X,Oe.z,null,F)}}}let me=M.children;for(let Pe=0,ge=me.length;Pe<ge;Pe++)ga(me[Pe],F,X,H)}function kl(M,F,X,H){let{opaque:G,transmissive:me,transparent:Pe}=M;if(b.setupLightsView(X),ie===!0)Y.setGlobalState(I.clippingPlanes,X);if(H)ce.viewport(te.copy(H));if(G.length>0)Vs(G,F,X);if(me.length>0)Vs(me,F,X);if(Pe.length>0)Vs(Pe,F,X);ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Hl(M,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ne=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Ne?nn:dn,minFilter:Xn,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let me=b.state.transmissionRenderTarget[H.id],Pe=H.viewport||te;me.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),Se=I.getActiveCubeFace(),Ge=I.getActiveMipmapLevel();if(I.setRenderTarget(me),I.getClearColor(se),he=I.getClearAlpha(),he<1)I.setClearColor(16777215,0.5);if(I.clear(),we)pe.render(X);let qe=I.toneMapping;I.toneMapping=vn;let rt=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(b.setupLightsView(H),ie===!0)Y.setGlobalState(I.clippingPlanes,H);if(Vs(M,X,H),De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let nt=0,bt=F.length;nt<bt;nt++){let vt=F[nt],{object:gt,geometry:Lt,material:Le,group:kt}=vt;if(Le.side===qt&&gt.layers.test(H.layers)){let ft=Le.side;Le.side=Xt,Le.needsUpdate=!0,Gl(gt,X,H,Lt,Le,kt),Le.side=ft,Le.needsUpdate=!0,Ne=!0}}if(Ne===!0)De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me)}if(I.setRenderTarget(ge,Se,Ge),I.setClearColor(se,he),rt!==void 0)H.viewport=rt;I.toneMapping=qe}function Vs(M,F,X){let H=F.isScene===!0?F.overrideMaterial:null;for(let G=0,me=M.length;G<me;G++){let Pe=M[G],{object:ge,geometry:Se,group:Ge}=Pe,qe=Pe.material;if(qe.allowOverride===!0&&H!==null)qe=H;if(ge.layers.test(X.layers))Gl(ge,F,X,Se,qe,Ge)}}function Gl(M,F,X,H,G,me){if(C!==null&&G.isNodeMaterial)C.setObject(M,G);if(M.onBeforeRender(I,F,X,H,G,me),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(I,F,X,H,M,me),G.transparent===!0&&G.side===qt&&G.forceSinglePass===!1)G.side=Xt,G.needsUpdate=!0,I.renderBufferDirect(X,F,H,G,M,me),G.side=qi,G.needsUpdate=!0,I.renderBufferDirect(X,F,H,G,M,me),G.side=qt;else I.renderBufferDirect(X,F,H,G,M,me);M.onAfterRender(I,F,X,H,G,me)}function Wl(M){let F=0;for(let X of M)if(X.texture!==null)F++;return F}function rs(M,F,X){if(F.isScene!==!0)F=Ye;let H=Te.get(M),G=b.state.lights,me=b.state.shadowsArray,Pe=G.state.version,ge=q.getParameters(M,G.state,me,F,X,b.state.lightProbeGridArray),Se=q.getProgramCacheKey(ge),Ge=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(H.envMap=ae.get(M.envMap||H.environment,qe),H.envMapRotation=H.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ge===void 0)M.addEventListener("dispose",ve),Ge=new Map,H.programs=Ge,H.programVariants=new Map;let rt=Ge.get(Se);if(rt!==void 0){if(H.currentProgram===rt&&H.lightsStateVersion===Pe)return Xl(M,ge),rt}else{if(ge.uniforms=q.getUniforms(M),C!==null&&M.isNodeMaterial)C.build(M,X,ge);M.onBeforeCompile(ge,I),rt=q.acquireProgram(ge,Se),Ge.set(Se,rt),H.uniforms=ge.uniforms}let Ne=H.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Ne.clippingPlanes=Y.uniform;if(Xl(M,ge),H.needsLights=Zu(M),H.lightsStateVersion=Pe,H.needsLights)Ne.ambientLightColor.value=G.state.ambient,Ne.sunLights.value=G.state.sun,Ne.sunLightShadows.value=G.state.sunShadow,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.sunShadowMatrix.value=G.state.sunShadowMatrix,Ne.sunShadowCascade.value=G.state.sunShadowCascade,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix;return H.numLightProbeGrids=Wl(b.state.lightProbeGridArray),H.currentProgram=rt,H.uniformsList=null,rt}function qu(M,F,X,H,G){let me=Te.get(M),Pe=me.currentProgram.id+","+H+","+G,ge=me.programVariants.get(Pe);if(ge===void 0)ge=rs(M,F,X),me.programVariants.set(Pe,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=G;return ge}function Vl(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Gs.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Xl(M,F){let X=Te.get(M);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Yu(M,F,X,H,G){if(F.isScene!==!0)F=Ye;De.resetTextureUnits();let me=F.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ge=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:at.workingColorSpace,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ge=ae.get(H.envMap||Pe,Se),qe=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,rt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color,vt=vn;if(H.toneMapped){if(z===null||z.isXRRenderTarget===!0)vt=I.toneMapping}let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Lt=gt!==void 0?gt.length:0,Le=Te.get(H),kt=b.state.lights;if(ie===!0){if(ee===!0||M!==V){let yt=M===V&&H.id===re;Y.setState(H,M,yt)}}let ft=!1,Qn=!1;if(H.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==kt.state.version)ft=!0;else if(G.isBatchedMesh&&Le.batching===!1)ft=!0;else if(!G.isBatchedMesh&&Le.batching===!0)ft=!0;else if(G.isBatchedMesh&&Le.batchingColor===!0&&G._colorsTexture===null)ft=!0;else if(G.isBatchedMesh&&Le.batchingColor===!1&&G._colorsTexture!==null)ft=!0;else if(G.isInstancedMesh&&Le.instancing===!1)ft=!0;else if(!G.isInstancedMesh&&Le.instancing===!0)ft=!0;else if(G.isSkinnedMesh&&Le.skinning===!1)ft=!0;else if(!G.isSkinnedMesh&&Le.skinning===!0)ft=!0;else if(G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null)ft=!0;else if(G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null)ft=!0;else if(G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null)ft=!0;else if(G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null)ft=!0;else if(Le.envMap!==Ge)ft=!0;else if(H.fog===!0&&Le.fog!==me)ft=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Y.numPlanes||Le.numIntersection!==Y.numIntersection))ft=!0;else if(Le.vertexAlphas!==qe)ft=!0;else if(Le.vertexTangents!==rt)ft=!0;else if(Le.morphTargets!==Ne)ft=!0;else if(Le.morphNormals!==nt)ft=!0;else if(Le.morphColors!==bt)ft=!0;else if(Le.morphTargetsCount!==Lt)ft=!0;else if(Le.numLightProbeGrids!==Wl(b.state.lightProbeGridArray))ft=!0;else if(Le.outputColorSpace!==ge||Le.toneMapping!==vt)Qn=!0}else ft=!0,Le.__version=H.version;let Dt=Le.currentProgram;if(ft===!0||Qn===!0){if(Dt=Qn===!0?qu(H,F,G,ge,vt):rs(H,F,G),C&&H.isNodeMaterial)C.onUpdateProgram(H,Dt,Le)}let Xs=!1,On=!1,ei=!1,ut=Dt.getUniforms(),Ct=Le.uniforms;if(ce.useProgram(Dt.program))Xs=!0,On=!0,ei=!0;if(H.id!==re)re=H.id,On=!0;if(Xs||V!==M){if(ce.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();ut.setValue(L,"projectionMatrix",M.projectionMatrix),ut.setValue(L,"viewMatrix",M.matrixWorldInverse);let Tt=ut.map.cameraPosition;if(Tt!==void 0)Tt.setValue(L,Ee.setFromMatrixPosition(M.matrixWorld));if(ot.logarithmicDepthBuffer)ut.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)ut.setValue(L,"isOrthographic",M.isOrthographicCamera===!0);if(V!==M)V=M,On=!0,ei=!0}if(Le.needsLights){if(kt.state.sunShadowMap.length>0)ut.setValue(L,"sunShadowMap",kt.state.sunShadowMap,De);if(kt.state.directionalShadowMap.length>0)ut.setValue(L,"directionalShadowMap",kt.state.directionalShadowMap,De);if(kt.state.spotShadowMap.length>0)ut.setValue(L,"spotShadowMap",kt.state.spotShadowMap,De);if(kt.state.pointShadowMap.length>0)ut.setValue(L,"pointShadowMap",kt.state.pointShadowMap,De)}if(G.isSkinnedMesh){ut.setOptional(L,G,"bindMatrix"),ut.setOptional(L,G,"bindMatrixInverse");let yt=G.skeleton;if(yt){if(yt.boneTexture===null)yt.computeBoneTexture();ut.setValue(L,"boneTexture",yt.boneTexture,De)}}if(G.isBatchedMesh){if(ut.setOptional(L,G,"batchingTexture"),ut.setValue(L,"batchingTexture",G._matricesTexture,De),ut.setOptional(L,G,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",G._indirectTexture,De),ut.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null)ut.setValue(L,"batchingColorTexture",G._colorsTexture,De)}let an=X.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)He.update(G,X,Dt);if(On||Le.receiveShadow!==G.receiveShadow)Le.receiveShadow=G.receiveShadow,ut.setValue(L,"receiveShadow",G.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null)Ct.envMapIntensity.value=F.environmentIntensity;if(Ct.dfgLUT!==void 0)Ct.dfgLUT.value=G0();if(On){if(ut.setValue(L,"toneMappingExposure",I.toneMappingExposure),Le.needsLights)$u(Ct,ei);if(me&&H.fog===!0)J.refreshFogUniforms(Ct,me);if(J.refreshMaterialUniforms(Ct,H,Fe,ze,b.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let yt=w,Tt=0;for(let pn of b.state.lightProbeGridArray){if(pn.texture===null)continue;yt.textures[Tt]=pn.texture,yt.min[Tt]=pn.boundingBox.min,yt.max[Tt]=pn.boundingBox.max,yt.resolution[Tt]=pn.resolution,yt.intensity[Tt]=pn.intensity,Tt++}for(let pn in yt)yt[pn].length=Tt;Ct.probesSH.value=yt.textures,Ct.probesMin.value=yt.min,Ct.probesMax.value=yt.max,Ct.probesResolution.value=yt.resolution,Ct.probesIntensity.value=yt.intensity}Gs.upload(L,Vl(Le),Ct,De)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Gs.upload(L,Vl(Le),Ct,De),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)ut.setValue(L,"center",G.center);if(ut.setValue(L,"modelViewMatrix",G.modelViewMatrix),ut.setValue(L,"normalMatrix",G.normalMatrix),ut.setValue(L,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let yt=H.uniformsGroups;for(let Tt=0,pn=yt.length;Tt<pn;Tt++){let Yl=yt[Tt];xe.update(Yl,Dt),xe.bind(Yl,Dt)}}return Dt}function $u(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Zu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,F,X){let H=Te.get(M);if(H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;Te.get(M.texture).__webglTexture=F,Te.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let X=Te.get(M);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,X=0){z=M,W=F,j=X;let H=null,G=!1,me=!1;if(M){let ge=Te.get(M);if(ge.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(L.FRAMEBUFFER,ge.__webglFramebuffer),te.copy(M.viewport),_e.copy(M.scissor),Me=M.scissorTest,ce.viewport(te),ce.scissor(_e),ce.setScissorTest(Me),re=-1;return}else if(ge.__webglFramebuffer===void 0)De.setupRenderTarget(M);else if(ge.__hasExternalTextures)De.rebindTextures(M,Te.get(M.texture).__webglTexture,Te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(ge.__boundDepthTexture!==qe){if(qe!==null&&Te.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(M)}}let Se=M.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)me=!0;let Ge=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(Ge[F]))H=Ge[F][X];else H=Ge[F];G=!0}else if(M.samples>0&&De.useMultisampledRTT(M)===!1)H=Te.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))H=Ge[X];else H=Ge;te.copy(M.viewport),_e.copy(M.scissor),Me=M.scissorTest}else te.copy(Ke).multiplyScalar(Fe).round(),_e.copy(Je).multiplyScalar(Fe).round(),Me=k;if(X!==0)H=D;if(ce.bindFramebuffer(L.FRAMEBUFFER,H))ce.drawBuffers(M,H);if(ce.viewport(te),ce.scissor(_e),ce.setScissorTest(Me),G){let ge=Te.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,X)}else if(me){let ge=F;for(let Se=0;Se<M.textures.length;Se++){let Ge=Te.get(M.textures[Se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Se,Ge.__webglTexture,X,ge)}}else if(M!==null&&X!==0){let ge=Te.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,X)}re=-1};function ql(M){let F=Te.get(M);if(F.__readFormat!==M.format||F.__readType!==M.type)F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=ot.textureFormatReadable(M.format),F.__typeReadable=ot.textureTypeReadable(M.type);return F}if(this.readRenderTargetPixels=function(M,F,X,H,G,me,Pe,ge=0){if(!(M&&M.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se){let Ge=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,Se);try{let qe=M.textures[ge],{format:rt,type:Ne}=qe;if(M.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+ge);let nt=ql(qe);if(nt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=M.width-H&&(X>=0&&X<=M.height-G))L.readPixels(F,X,H,G,oe.convert(rt),oe.convert(Ne),me)}finally{ce.bindFramebuffer(L.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(M,F,X,H,G,me,Pe,ge=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se)if(F>=0&&F<=M.width-H&&(X>=0&&X<=M.height-G)){let Ge=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,Se);let qe=M.textures[ge],{format:rt,type:Ne}=qe;if(M.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+ge);let nt=ql(qe);if(nt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,bt),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),L.readPixels(F,X,H,G,oe.convert(rt),oe.convert(Ne),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(L.READ_FRAMEBUFFER,Ge);let vt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wh(L,vt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(bt),L.deleteSync(vt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,X=0){let H=Math.pow(2,-X),G=Math.floor(M.image.width*H),me=Math.floor(M.image.height*H),Pe=F!==null?F.x:0,ge=F!==null?F.y:0;De.setTexture2D(M,0),ce.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Pe,ge,G,me),ce.unbindTexture()},this.copyTextureToTexture=function(M,F,X=null,H=null,G=0,me=0){let Pe,ge,Se,Ge,qe,rt,Ne,nt,bt,vt=M.isCompressedTexture?M.mipmaps[me]:M.image;if(X!==null)Pe=X.max.x-X.min.x,ge=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,qe=X.min.y,rt=X.isBox3?X.min.z:0;else{let ut=Math.pow(2,-G);if(Pe=Math.floor(M.width*ut),ge=Math.floor(M.height*ut),M.isDataArrayTexture)Se=vt.depth;else if(M.isData3DTexture)Se=Math.floor(vt.depth*ut);else Se=1;Ge=0,qe=0,rt=0}if(H!==null)Ne=H.x,nt=H.y,bt=H.z;else Ne=0,nt=0,bt=0;let gt=oe.convert(F.format),Lt=oe.convert(F.type),Le;if(F.isData3DTexture)De.setTexture3D(F,0),Le=L.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)De.setTexture2DArray(F,0),Le=L.TEXTURE_2D_ARRAY;else De.setTexture2D(F,0),Le=L.TEXTURE_2D;ce.activeTexture(L.TEXTURE0),ce.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),ce.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ce.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let kt=ce.getParameter(L.UNPACK_ROW_LENGTH),ft=ce.getParameter(L.UNPACK_IMAGE_HEIGHT),Qn=ce.getParameter(L.UNPACK_SKIP_PIXELS),Dt=ce.getParameter(L.UNPACK_SKIP_ROWS),Xs=ce.getParameter(L.UNPACK_SKIP_IMAGES);ce.pixelStorei(L.UNPACK_ROW_LENGTH,vt.width),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt.height),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),ce.pixelStorei(L.UNPACK_SKIP_ROWS,qe),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,rt);let On=M.isDataArrayTexture||M.isData3DTexture,ei=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let ut=Te.get(M),Ct=Te.get(F),an=Te.get(ut.__renderTarget),yt=Te.get(Ct.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Tt=0;Tt<Se;Tt++){if(On)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(M).__webglTexture,G,rt+Tt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,me,bt+Tt);L.blitFramebuffer(Ge,qe,Ge+Pe,qe+ge,Ne,nt,Ne+Pe,nt+ge,L.DEPTH_BUFFER_BIT,L.NEAREST)}ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Te.has(M)){let ut=Te.get(M),Ct=Te.get(F);ce.bindFramebuffer(L.READ_FRAMEBUFFER,U),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let an=0;an<Se;an++){if(On)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,G,rt+an);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,G);if(ei)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,me,bt+an);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,me);if(G!==0)L.blitFramebuffer(Ge,qe,Ge+Pe,qe+ge,Ne,nt,Ne+Pe,nt+ge,L.COLOR_BUFFER_BIT,L.NEAREST);else if(ei)L.copyTexSubImage3D(Le,me,Ne,nt,bt+an,Ge,qe,Pe,ge);else L.copyTexSubImage2D(Le,me,Ne,nt,Ge,qe,Pe,ge)}ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ei)if(M.isDataTexture||M.isData3DTexture)L.texSubImage3D(Le,me,Ne,nt,bt,Pe,ge,Se,gt,Lt,vt.data);else if(F.isCompressedArrayTexture)L.compressedTexSubImage3D(Le,me,Ne,nt,bt,vt.width,vt.height,Se,gt,vt.data);else L.texSubImage3D(Le,me,Ne,nt,bt,Pe,ge,Se,gt,Lt,vt);else if(M.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,me,Ne,nt,Pe,ge,gt,Lt,vt.data);else if(M.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,me,Ne,nt,vt.width,vt.height,gt,vt.data);else L.texSubImage2D(L.TEXTURE_2D,me,Ne,nt,Pe,ge,gt,Lt,vt);if(ce.pixelStorei(L.UNPACK_ROW_LENGTH,kt),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Qn),ce.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,Xs),me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)L.generateMipmap(Le);ce.unbindTexture()},this.initRenderTarget=function(M){if(Te.get(M).__webglFramebuffer===void 0)De.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)De.setTextureCube(M,0);else if(M.isData3DTexture)De.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)De.setTexture2DArray(M,0);else De.setTexture2D(M,0);ce.unbindTexture()},this.resetState=function(){W=0,j=0,z=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}async function W0(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let p=(c*a.width+u)*4,h=s+(c*t+u)*4;i[h]=l[p],i[h+1]=l[p+1],i[h+2]=l[p+2],i[h+3]=n?l[p+t*4]:255}}async function Su(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:w,value:x}=await o.read();if(w)break;if(l+x.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(x,l),l+=x.length,i(l/s.size*0.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let c=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,p=0,h=()=>i(0.7+ ++p/u*0.3),g={},v=[];for(let w of["ground","big","small"]){let x=s.tex[w],b=w==="big"&&t?x.size/2:x.size,T=new Uint8Array(b*b*4*x.files.length),d=new Ji(T,b,b,x.files.length);d.colorSpace=$i,d.wrapS=d.wrapT=Rr,d.magFilter=Pt,d.minFilter=Xn,d.generateMipmaps=!0,d.anisotropy=n,g[w]=d,x.files.forEach((y,I)=>v.push(()=>W0(new Blob([a.subarray(y[0],y[0]+y[1])],{type:"image/webp"}),b,w!=="ground",T,b*b*4*I).then(h)))}await Promise.all(Array.from({length:6},async()=>{for(let w=v.shift();w;w=v.shift())await w()}));for(let w of["ground","big","small"])g[w].needsUpdate=!0;let A={},m={},f=new DataView(c),S=s.stride;for(let[w,x]of Object.entries(s.models))if(A[w]=x.parts.map((b)=>{let T=b.v[1],d=new Uint16Array(T*4),y=new Int8Array(T*4),I=new Float32Array(T*2),R=new Uint8Array(T*4);for(let D=0;D<T;D++){let U=(b.v[0]+D)*S;for(let O=0;O<3;O++)d[D*4+O]=f.getUint16(U+O*2,!0),y[D*4+O]=f.getInt8(U+8+O);I[D*2]=zs.fromHalfFloat(f.getUint16(U+12,!0)),I[D*2+1]=zs.fromHalfFloat(f.getUint16(U+14,!0)),R[D*4]=f.getUint8(U+7),R[D*4+1]=f.getUint8(U+11),R[D*4+2]=f.getUint8(U+16),R[D*4+3]=f.getUint8(U+17)+4*Math.round(f.getUint8(U+6)/255*63)}let C=new Mt;return C.setAttribute("position",new St(d,4,!0)),C.setAttribute("normal",new St(y,4,!0)),C.setAttribute("aUv",new St(I,2)),C.setAttribute("aInf",new St(R,4)),C.setIndex(new St(new Uint16Array(c,s.off[1]+b.i[0]*2,b.i[1]).slice(),1)),{g:C,arr:b.arr}}),x.a&&x.bones){let b=x.a[1],T=x.bones*3,d=new Un(new Uint16Array(c,s.off[2]+x.a[0]*2,T*b*4).slice(),T,b,fn,nn);d.needsUpdate=!0,m[w]=d}return{models:s.models,geo:A,bones:m,tex:g}}var lt=null,Fn,la,ca,Ws,Ei=!1;try{Ei=localStorage.getItem("gw-mute")==="1"}catch{}var Eu={};function ha(){if(lt){if(lt.state==="suspended")lt.resume();return}try{lt=new AudioContext,Fn=lt.createGain(),Fn.gain.value=Ei?0:0.55,Fn.connect(lt.destination),la=lt.createBuffer(1,lt.sampleRate*2,lt.sampleRate);let e=la.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=lt.createBufferSource(),n=lt.createBiquadFilter(),i=lt.createOscillator(),s=lt.createGain();t.buffer=la,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=0.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),ca=lt.createGain(),ca.gain.value=0,t.connect(n).connect(ca).connect(Fn),t.start(),Ws=lt.createGain(),Ws.gain.value=0,Ws.connect(Fn)}catch{lt=null}}var wu=()=>lt?.state==="running";function Tu(){if(Ei=!Ei,lt)Fn.gain.value=Ei?0:0.55;try{localStorage.setItem("gw-mute",Ei?"1":"0")}catch{}}function Au(e,t){if(!lt||lt.state!=="running")return;if(ca.gain.setTargetAtTime(e*0.5,lt.currentTime,0.8),Ws.gain.setTargetAtTime(t,lt.currentTime,0.3),t>0.1&&Math.random()<0.16)It(lt.currentTime,0.02+Math.random()*0.03,0.12+Math.random()*0.12,1800+Math.random()*2600,4,Ws)}function zt(e,t,n,i,s="sine",r=e){let a=lt.createOscillator(),o=lt.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.01),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Fn),a.start(t),a.stop(t+n+0.02)}function It(e,t,n,i,s=1,r=Fn){let a=lt.createBufferSource(),o=lt.createBiquadFilter(),l=lt.createGain();a.buffer=la,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(0.0008,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+0.02)}function wl(e,t,n){let i=lt.createOscillator(),s=lt.createGain(),r=lt.createOscillator(),a=lt.createGain();i.type="triangle",i.frequency.setValueAtTime(t*0.62,e),i.frequency.exponentialRampToValueAtTime(t,e+0.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*0.7,e+2),r.frequency.value=5.5,a.gain.value=t*0.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+0.4),s.gain.linearRampToValueAtTime(n*0.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Fn),i.start(e),i.stop(e+2.2)}var Jn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>zt(a,e+o*n,s,i,r)),V0={chop:0.1,pick:0.12,mine:0.1,hit:0.08,swing:0.1,bite:0.1,shot:0.08,eat:0.6};function Tl(e){if(!lt||Ei||lt.state!=="running")return;let t=lt.currentTime+0.005,n=0.9+Math.random()*0.2;if(t-(Eu[e]??-9)<(V0[e]??0.04))return;switch(Eu[e]=t,e){case"chop":It(t,0.07,0.35,900*n,2),zt(170*n,t,0.08,0.22,"triangle",90);break;case"pick":It(t,0.12,0.2,2600*n,1.5);break;case"mine":zt(1500*n,t,0.12,0.09,"triangle",1350),It(t,0.04,0.2,3200,3);break;case"swing":It(t,0.12,0.12,1500*n,1.2);break;case"hit":It(t,0.08,0.4,600*n,1.5),zt(130*n,t,0.1,0.3,"triangle",70);break;case"bite":zt(190*n,t,0.16,0.13,"sawtooth",95),It(t,0.1,0.18,800,1);break;case"hurt":zt(240*n,t,0.16,0.2,"square",120);break;case"kill":zt(280*n,t,0.3,0.16,"sawtooth",80);break;case"shot":It(t,0.16,0.22,2600*n,1.4),zt(420,t,0.06,0.1,"triangle",210);break;case"gone":It(t,0.5,0.35,380,0.7);break;case"eat":zt(330,t,0.05,0.06,"triangle");break;case"feed":case"build":zt(240*n,t,0.08,0.24,"square",130),It(t,0.05,0.22,1500,2);break;case"crack":It(t,0.1,0.35,700*n,2);break;case"crash":It(t,0.5,0.6,420,0.7),zt(100,t,0.4,0.4,"sine",38);break;case"out":It(t,0.9,0.3,3200,0.8);break;case"open":Jn(t,[523,659,784],0.08,0.14,0.5);break;case"upgrade":Jn(t,[392,523,659,784],0.09,0.15,0.6),It(t,0.06,0.2,3000,3);break;case"up":Jn(t,[330,440,587],0.09,0.15,0.5);break;case"down":Jn(t,[294,247,196],0.16,0.2,0.5,"sawtooth");break;case"dawn":Jn(t,[294,370,440,587],0.22,0.12,1.4);break;case"lit":It(t,1.2,0.5,700,0.6),Jn(t+0.1,[262,330,392,523,659],0.14,0.2,1.5);break;case"storm":It(t,2.4,0.5,500,0.6);break;case"howl":wl(t,520,0.13),wl(t+0.7,610,0.09),wl(t+1.3,450,0.08);break;case"roar":zt(110,t,1.3,0.5,"sawtooth",46),zt(83,t,1.4,0.4,"square",38),It(t,1.3,0.5,320,0.7);break;case"charge":zt(150,t,0.4,0.2,"sawtooth",230);break;case"warn":zt(196,t,0.9,0.2,"sawtooth",392);break;case"stomp":zt(70,t,0.6,0.8,"sine",28),It(t,0.5,0.7,240,0.7);break;case"won":Jn(t,[392,494,587,784,587,784,988],0.17,0.2,1.2);break;case"lost":Jn(t,[330,294,247,196],0.35,0.2,0.9);break}}var ua=new Ve,Al=new dt,q0=new Jt,Ru=new Vt;class ns{pos=[];col=[];mat=[];part=[];nrm=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),c=new $e;Ru.set(...r.rot??[0,0,0]),Al.compose(new B(n,i,s),q0.setFromEuler(Ru),new B(...r.s??[1,1,1])),c.getNormalMatrix(Al);let u=new B;ua.set(t);let p=1;for(let h=0;h<o.count;h++){if(u.fromBufferAttribute(o,h).applyMatrix4(Al),r.jitter&&h%3===0)p=1+Math.sin(h*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(ua.r*p,ua.g*p,ua.b*p),this.mat.push(r.team??0,r.glow??0),u.fromBufferAttribute(l,h).applyMatrix3(c).normalize(),this.nrm.push(u.x,u.y,u.z);let g=r.pivot??[0,0,0];this.part.push(g[0],g[1],g[2],r.part??0)}return this}box(e,t,n,i,s,r,a,o){return this.add(new Zn(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new ji(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Is(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Ns(e,14,10),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Ps(e,0),t,n,i,s,r)}build(){let e=new Mt;return e.setAttribute("position",new ct(this.pos,3)),e.setAttribute("color",new ct(this.col,3)),e.setAttribute("aMat",new ct(this.mat,2)),e.setAttribute("aPart",new ct(this.part,4)),e.setAttribute("normal",new ct(this.nrm,3)),e}}var Pu="#5e4128",Y0="#6f747c",Lu="#e8eef7";function is(e){let t=new ns,n=e.leg,i=n+e.high*0.42,s=e.len/2;t.ball(0.5,e.fur,0,i,0,{s:[e.len*1.05,e.high,e.fat],jitter:0.22}),t.ball(0.5,e.fur,s*0.62,i+e.high*0.06,0,{s:[e.len*0.52,e.high*1.16,e.fat*1.1],jitter:0.25}),t.ball(0.5,e.fur,-s*0.62,i-e.high*0.02,0,{s:[e.len*0.5,e.high*1.04,e.fat*1.05],jitter:0.25}),t.ball(0.5,e.belly,0,i-e.high*0.17,0,{s:[e.len*0.95,e.high*0.8,e.fat*0.88]}),t.ball(0.5,e.back??e.dark,-s*0.05,i+e.high*0.2,0,{s:[e.len*1.1,e.high*0.78,e.fat*0.72],jitter:0.3});for(let[l,c]of[[s*0.72,0],[-s*0.72,1]])for(let u of[-1,1]){let p={part:u>0===!!c?1:2,pivot:[l,n,0]},h=u*e.fat*0.3;t.cyl(e.thick,e.thick*0.7,n*1.1,8,e.fur,l,n*0.62,h,p),t.cyl(e.thick*0.68,e.thick*0.55,n*0.5,8,e.dark,l+0.01,n*0.25,h,p),t.ball(e.thick*0.85,e.dark,l+e.thick*0.4,e.thick*0.35,h,{...p,s:[1.3,0.55,1]})}let r=s+e.neck*0.7+e.head*0.2,a=i+e.high*0.3+e.neck*0.7,o={part:3,pivot:[s*0.6,i+e.high*0.2,0]};t.ball(0.5,e.fur,(s*0.7+r)/2,(i+e.high*0.15+a)/2,0,{...o,s:[e.neck+e.head*1.3,e.high*0.62,e.fat*0.62],rot:[0,0,Math.atan2(a-i,r-s*0.6)*0.8],jitter:0.2}),t.ball(e.head,e.fur,r,a,0,{...o,s:[1.1,0.95,0.95],jitter:0.15}),t.cyl(e.head*0.38,e.head*0.6,e.snout,9,e.belly,r+e.head*0.6+e.snout*0.3,a-e.head*0.22,0,{...o,rot:[0,0,-Math.PI/2-0.12]}),t.ball(e.head*0.24,"#15120f",r+e.head*0.62+e.snout*0.8,a-e.head*0.22,0,o);for(let l of[-1,1])t.ball(e.head*0.13,"#ffcf6b",r+e.head*0.78,a+e.head*0.22,l*e.head*0.45,{...o,glow:1.2});if(e.tail)t.ball(0.5,e.dark,-s-e.tail*0.38,i-e.tail*0.12,0,{part:4,pivot:[-s,i,0],s:[e.tail,e.high*0.3,e.fat*0.34],rot:[0,0,0.55]});return t}var Pl=(e)=>({x:e.len/2+e.neck*0.7+e.head*0.2,y:e.leg+e.high*0.72+e.neck*0.7,o:{part:3,pivot:[e.len*0.3,e.leg+e.high*0.62,0]}}),Cu={fur:"#6d7078",dark:"#3b3d45",belly:"#a8a69f",len:0.98,high:0.42,fat:0.38,leg:0.44,thick:0.068,head:0.17,snout:0.22,neck:0.2,tail:0.5},Rl={fur:"#4c3a2e",dark:"#2a201a",belly:"#5d4838",len:1.12,high:0.62,fat:0.52,leg:0.34,thick:0.075,head:0.24,snout:0.3,neck:0.04,tail:0.14},Cl={fur:"#54392a",dark:"#38261c",belly:"#644735",len:1.55,high:0.86,fat:0.8,leg:0.5,thick:0.17,head:0.29,snout:0.26,neck:0.12,tail:0},da={...Cl,fur:"#c3ccd8",dark:"#8492a6",belly:"#97a3b4",back:"#e6edf6"},Il={fur:"#8a6240",dark:"#5a3e29",belly:"#c4a582",len:1.05,high:0.46,fat:0.36,leg:0.68,thick:0.05,head:0.15,snout:0.2,neck:0.42,tail:0.14},Iu={fur:"#c9c2b6",dark:"#8d8579",belly:"#efece6",len:0.4,high:0.26,fat:0.24,leg:0.12,thick:0.035,head:0.1,snout:0.05,neck:0.06,tail:0.09};function ss(e,t,n,i,s){let r=Pl(t);for(let a of[-1,1])if(s)e.cone(i,n,6,t.dark,r.x-t.head*0.2,r.y+t.head*0.75+n*0.3,a*t.head*0.55,{...r.o,rot:[a*0.25,0,0.1]});else e.ball(i,t.dark,r.x-t.head*0.15,r.y+t.head*0.8,a*t.head*0.7,{...r.o,s:[0.7,n/i,1]});return e}function $0(e,t){let n=Pl(t);for(let i of[-1,1])e.cone(0.03,0.17,6,"#efe6cf",n.x+t.head+0.08,n.y-0.03,i*0.11,{...n.o,rot:[i*0.4,0,-0.2]});for(let i=0;i<9;i++)e.cone(0.05,0.2,4,t.dark,0.5-i*0.11,t.leg+t.high*0.96-(i-3)**2*0.004,0,{rot:[0,0,0.5]});return e}function Z0(e){let t=Pl(Il);for(let i of[-1,1]){e.cyl(0.018,0.026,0.5,5,"#cdb891",t.x-0.12,t.y+0.34,i*0.16,{...t.o,rot:[i*0.5,0,0.35]});for(let[s,r]of[[0.28,-0.7],[0.42,-0.5],[0.52,0.9]])e.cyl(0.01,0.016,0.22,4,"#cdb891",t.x-0.1-s*0.12-Math.sin(r)*0.09,t.y+s,i*(0.09+s*0.3),{...t.o,rot:[i*0.3,0,r]})}return e}function J0(e){for(let t=0;t<16;t++){let n=t/15,i=0.75-n*1.5;e.cone(0.07,0.3+t%3*0.13,5,t%2?"#bfe6ff":"#8fd0ff",i,da.leg+da.high*0.98-(n-0.35)**2*0.35,(t%3-1)*0.17,{rot:[(t%3-1)*0.45,0,0.35],glow:0.5})}return e}var Du={hare:()=>ss(is(Iu),Iu,0.17,0.035,!1),deer:()=>Z0(ss(is(Il),Il,0.14,0.045,!0)),wolf:()=>ss(is(Cu),Cu,0.17,0.06,!0),boar:()=>$0(ss(is(Rl),Rl,0.15,0.07,!0),Rl),bear:()=>ss(is(Cl),Cl,0.09,0.09,!1),boss:()=>J0(ss(is(da),da,0.09,0.09,!1))};function Nu(){let e=new ns;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(0.13+t%3*0.02,Y0,Math.cos(n)*0.52,0.07,Math.sin(n)*0.52,{rot:[t,t*2,0],jitter:0.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(0.055,0.075,0.72,7,Pu,Math.cos(n)*0.17,0.27,Math.sin(n)*0.17,{rot:[Math.sin(n)*0.75,0,-Math.cos(n)*-0.75],jitter:0.25})}return e.ball(0.3,"#2a1a12",0,0.03,0,{s:[1.3,0.25,1.3]})}function Uu(){let e=new ns;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*0.5)/7*6.283,s=0.48-t*0.045;e.box(0.44-t*0.03,0.27,0.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,0.14+t*0.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:0.35})}e.cyl(0.36,0.5,1.4,12,"#50555d",0,0.7,0),e.cyl(0.62,0.36,0.34,10,"#3c332c",0,1.52,0).cyl(0.66,0.66,0.07,10,"#8a6a3a",0,1.7,0).ball(0.5,"#1c1512",0,1.66,0,{s:[1,0.25,1]});for(let t=0;t<6;t++)e.cyl(0.05,0.06,0.8,6,Pu,Math.cos(t*1.05)*0.2,1.8,Math.sin(t*1.05)*0.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:0.2});for(let t=0;t<4;t++)e.ball(0.16,Lu,Math.cos(t*1.57+0.4)*0.62,0.05,Math.sin(t*1.57+0.4)*0.62,{s:[1.6,0.6,1.6]});return e}function Ll(e){let t=new ns().box(0.74,0.36,0.48,"#6b4526",0,0.2,0,{jitter:0.2});for(let i of[-0.27,0.27])t.box(0.08,0.38,0.5,"#8b8f97",i,0.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(0.76,0.13,0.5,"#7d5330",0,e?0.56:0.44,e?-0.3:0,{...n,jitter:0.2}),e)return t.box(0.64,0.02,0.38,"#1b120b",0,0.385,0);return t.box(0.1,0.14,0.05,"#d9a94a",0,0.36,0.26,{glow:0.5}).box(0.7,0.05,0.42,Lu,0,0.525,-0.02)}var K0=`
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Zubeißen, Aufblitzen bei Treffern
varying vec2 vMat;
varying float vBuild;
varying vec3 vWorld;
uniform float uBuilding;
float partAngle(float k) {
  float s = sin(iAnim.x), w = iAnim.y;
  if (k == 1.) return s * .7 * w;
  if (k == 2.) return -s * .7 * w;
  if (k == 3.) return iAnim.z > 0. ? .55 * sin(iAnim.z * 6.) + .1 : sin(iAnim.x * .5) * .06;
  if (k == 4.) return sin(iAnim.x * .7) * .15;
  return 0.;
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
`,j0=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,Q0=`
vBuild = 1.;
if (uBuilding < .5) {
  float k = floor(aPart.w + .5);
  transformed.xy = aPart.xy + rot2(transformed.xy - aPart.xy, partAngle(k));
  transformed.y += abs(sin(iAnim.x)) * .05 * iAnim.y;
} else if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .15;
`,Nl=`
{
  vec2 cp = vWorld.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  gl_FragColor.rgb *= mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs));
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze.rgb, min(1., hz * .6 + uHaze.a));
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.42, .48, .62), c, lit);
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    gl_FragColor.rgb = mix(uHaze.rgb * mix(.05, .16, cloud), c, seen);
  }
}`,ku=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function Fu(e,t,n,i,s,r){let a=r?new Qi({side:qt}):new Us({color:"#ffffff",specular:new Ve(s.shine,s.shine,s.shine),shininess:34,side:qt}),o=e.models[t],l={uLo:{value:new B(...o.lo)},uExt:{value:new B(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      mat4 bone(float b, float f) {
        int x = int(b + .5) * 3, y = int(f + .5);
        vec4 r0 = texelFetch(uBones, ivec2(x, y), 0), r1 = texelFetch(uBones, ivec2(x + 1, y), 0), r2 = texelFetch(uBones, ivec2(x + 2, y), 0);
        return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
      }
      mat4 gM;`).replace("void main() {",s.skin?`void main() {
        float wt = floor(aInf.w / 4.) / 63.;
        gM = (bone(aInf.x, iAnim.x) * wt + bone(aInf.y, iAnim.x) * (1. - wt)) * (1. - iAnim.z) + (bone(aInf.x, iAnim.y) * wt + bone(aInf.y, iAnim.y) * (1. - wt)) * iAnim.z;`:"void main() { gM = mat4(1.);").replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(mat3(gM) * normal.xyz + vec3(0., 1e-5, 0.));").replace("#include <begin_vertex>",`vec3 transformed = (gM * vec4(uLo + position.xyz * uExt, 1.)).xyz;
        vUvw = vec3(aUv, aInf.z); vFlag = mod(aInf.w, 4.); vTeam = iTeam; vBuild = 1.;
        ${s.leaf?"transformed.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .012 * transformed.y;":""}
        ${s.build?"if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .12;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz;
        vUpN = ${r?"vec3(0., 1., 0.)":"mat3(instanceMatrix) * objectNormal"};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      uniform sampler2DArray uArr; uniform sampler2D uFog; uniform float uSize, uFogOn, uTime, uSnow; uniform vec4 uHaze;
      ${r?"":ku}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${s.leaf?".34":".45"}) discard;`),r)return;c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`
        vec3 alb = tx.rgb;
        if (vFlag > .5 && vFlag < 1.5) alb *= mix(vTeam * 1.25, vec3(1.), tx.a);
        else if (vFlag > 2.5) alb *= mix(vec3(.30, .16, .07), vec3(1.), tx.a);
        ${s.ore?"float vein = smoothstep(.035, .13, tx.r - tx.b); alb = mix(alb * .8, vec3(1.15, .66, .13), vein);":""}
        float lum = dot(alb, vec3(.33));
        float up = normalize(vUpN).y * (gl_FrontFacing ? 1. : -1.);
        float drift = smoothstep(.42, .74, up + (lum - .16) * .8) * uSnow;
        alb = mix(alb, vec3(.80, .85, .93) * (.86 + lum * .4), drift);
        ${s.leaf?"alb = pow(alb, vec3(1.25)) * (.42 + .62 * smoothstep(.3, 3.4, vWorld.y));":""}
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${s.relief?`normal = relief(-vViewPosition, normal, lum, ${s.relief.toFixed(3)});`:""}
        ${s.leaf?"normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .62));":""}`).replace("#include <specularmap_fragment>","float specularStrength = .25 + lum;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Nl)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class Hu{name;cap;n=0;meshes=[];mat4;team;anim;constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new tn(new Float32Array(n*3),3),this.anim=new tn(new Float32Array(n*4),4),this.mat4=new tn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o=new Ki(a,Fu(e,t,r.arr,i,s,!1),1);o.instanceMatrix=this.mat4,o.customDepthMaterial=Fu(e,t,r.arr,i,s,!0),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,this.meshes.push(o)}}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,u=s,p=s){if(this.n>=this.cap)return;let h=this.mat4.array,g=this.n*16,v=Math.cos(i)*s,A=Math.sin(i)*s;h[g]=v/s*p,h[g+1]=0,h[g+2]=-A/s*p,h[g+3]=0,h[g+4]=0,h[g+5]=u,h[g+6]=0,h[g+7]=0,h[g+8]=A,h[g+9]=0,h[g+10]=v,h[g+11]=0,h[g+12]=e,h[g+13]=t,h[g+14]=n,h[g+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}function Ou(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+K0).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":j0)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Q0).replace("#include <color_vertex>",`vColor.rgb = mix(mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x), vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Nl)},e.customProgramCacheKey=()=>JSON.stringify(n)}class Gu{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new tn(new Float32Array(t*3),3),this.anim=new tn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new Ki(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,p=0){if(this.n>=this.cap)return;let h=this.mesh.instanceMatrix.array,g=this.n*16,v=Math.cos(i),A=Math.sin(i),m=Math.cos(p),f=Math.sin(p);h[g]=v*m*s,h[g+1]=f*s,h[g+2]=-A*m*s,h[g+3]=0,h[g+4]=-v*f*u,h[g+5]=m*u,h[g+6]=A*f*u,h[g+7]=0,h[g+8]=A*s,h[g+9]=0,h[g+10]=v*s,h[g+11]=0,h[g+12]=e,h[g+13]=t,h[g+14]=n,h[g+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Dl=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],Bu=/^(tree|bush|mine|rock|arrow)/,zu=1100,e_=4;class Ul{canvas;renderer;scene=new Br;camera=new Ht(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new _t(0.36,0.43,0.55,0)}};a;models={};things={};teams=Qt.map((e)=>new Ve(e));white=new Ve("#ffffff");size=64;target=new B(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new B(-99,0,0);puffs=[];pGeo=new Mt;shots=[];snow;rings;ringN=0;bars;discs;yaw=Math.PI/4;shake=0;constructor(e){this.canvas=e;this.renderer=new Sl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$i,this.renderer.toneMapping=vs,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=di,this.scene.background=new Ve(0.03,0.04,0.055),this.scene.add(this.sky=new Zr("#9fbbe8","#565a68",1.35)),this.sun=new Qr("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target);for(let l=0;l<e_;l++){let c=new Os("#ff9a45",0,17,1.5);this.lamps.push(c),this.scene.add(c)}this.scene.add(this.glow=new Os("#ffc48a",0,20,1.2)),this.uMat=new Yr({vertexColors:!0}),this.uDepth=new Qi,Ou(this.uMat,this.u,{}),Ou(this.uDepth,this.u,{});for(let[l,c]of Object.entries(Du))this.things[l]=this.batch(c().build(),60);this.things.fire=this.batch(Nu().build(),40),this.things.beacon=this.batch(Uu().build(),8),this.things.chest=this.batch(Ll(!1).build(),30),this.things.chestOpen=this.batch(Ll(!0).build(),30);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new St(new Float32Array(zu*c),c).setUsage(Xo));let t=new Kt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),n=new Rs(this.pGeo,t);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new Mt,s=new Float32Array(7800);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new St(s,3));let r=new Kt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Rs(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let a=(l,c,u,p=!1)=>{let h=new Ki(l,new As({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:qt,blending:p?xs:pi}),u);return h.frustumCulled=!1,h.count=0,h.renderOrder=1,h.setColorAt(0,this.white),this.scene.add(h),h};this.rings=a(new Ds(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.discs=a(new Cs(1,40).rotateX(-Math.PI/2),0.3,8);let o=new ea;o.setAttribute("position",new ct([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new tn(new Float32Array(1200),4)),o.setAttribute("iBar",new tn(new Float32Array(600),2)),this.bars=new Wt(o,new Kt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e;let t=(a,o,l)=>{let c=new Hu(e,a,o,this.u,l);this.models[a]=c;for(let u of c.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of Dl)t(a,8,n);let i={skin:!1,snow:0.85,relief:0.05,build:!0,shine:0.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?0.4:0.85});t("w1_wall",180,{...i,snow:0.35});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new Gu(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((f)=>{if(f instanceof Wt)f.geometry.dispose()});this.root=new Wn,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(f,S)=>f>=0&&S>=0&&f<e&&S<e&&t[S*e+f]==="1";for(let f=0;f<o;f++)for(let S=0;S<o;S++){let w=S-a,x=f-a,b=on(w/10,x/10,s+40)*1.9+on(w/3.5,x/3.5,s+41)*0.32;for(let R of n){let C=Math.hypot(w-R.x,x-R.y);if(C<7)b=0.95+(b-0.95)*Math.max(0,Math.min(1,(C-3)/4))}let T=0;for(let[R,C]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(w+R,x+C))T++;if(T)b=T===4?0.02:0.3;let d=Math.max(0,-w,-x,w-e,x-e),y=Math.max(-w,-x,0)>=Math.max(w-e,x-e,0)?1.25:0.42,I=0.35+on(w/4.2,x/4.2,s+3)*1.1+Math.abs(on(w/1.7,x/1.7,s+4)-0.5)*0.7;this.h[f*o+S]=b+(d>1?Math.min(9,(d-1)*0.8)*I*y:0)}let c=new Float32Array(e*e);for(let[,f,S,w]of i)if(f===0){for(let x=-2;x<=2;x++)for(let b=-2;b<=2;b++)if(S+b>=0&&w+x>=0&&S+b<e&&w+x<e)c[(w+x)*e+S+b]+=0.16/(1+Math.hypot(b,x))}let u=new Float32Array(o*o*3),p=new Float32Array(o*o*4),h=new Float32Array(o*o*4),g=[];for(let f=0;f<o;f++)for(let S=0;S<o;S++){let w=S-a,x=f-a,b=f*o+S;u[b*3]=w,u[b*3+1]=this.h[b],u[b*3+2]=x;let T=this.h[f*o+Math.min(o-1,S+1)]-this.h[f*o+Math.max(0,S-1)],d=this.h[Math.min(o-1,f+1)*o+S]-this.h[Math.max(0,f-1)*o+S],y=Math.hypot(T,d)/2,I=0;for(let[U,O]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(w+U,x+O))I++;let R=on(w/5.5,x/5.5,s+22)*0.65+on(w/2,x/2,s+23)*0.35,C=[1,0,0,0,0,0,0,0];if(C[1]=Math.max(0,Math.min(1.2,(R-0.56)*6)),C[2]=Math.max(0,Math.min(2.5,(y-0.42)*5)),w>=0&&x>=0&&w<e&&x<e)C[4]=Math.min(1.1,Math.max(0,c[x*e+w]-0.42)*1.5);if(I===4)C[0]=0.12,C[1]=C[4]=0,C[5]=1.6;else if(I)C[5]=0.55,C[6]=0.35;if(p.set(C.slice(0,4),b*4),h.set(C.slice(4),b*4),S<o-1&&f<o-1)g.push(b,b+o,b+1,b+1,b+o,b+o+1)}let v=new Mt;v.setAttribute("position",new St(u,3)),v.setAttribute("wA",new St(p,4)),v.setAttribute("wB",new St(h,4)),v.setIndex(g),v.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let f of n)this.tread(f.x,f.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new Un(this.wear,e,e,Ss),this.wearTex.magFilter=this.wearTex.minFilter=Pt,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex;let A=new Wt(v,this.groundMaterial());A.receiveShadow=!0,this.root.add(A),this.stones=[];let m=new Set(i.map(([,,f,S])=>S*e+f));for(let f=0;f<e*1.6;f++){let S=(b)=>on(f*13.7+b*31.1,b*7.3+f*0.91,s+77),w=S(1)*e*1.3-e*0.15,x=S(2)*e*1.3-e*0.15;if(m.has((x|0)*e+(w|0))||l(w|0,x|0)||n.some((b)=>Math.hypot(b.x-w,b.y-x)<7))continue;this.stones.push({x:w,y:x,r:S(3)*6.3,k:f})}this.nodes.clear();for(let[f,S,w,x]of i)this.nodes.set(f,{t:S,x:w,y:x});this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new Un(new Uint8Array(e*e),e,e,Ss);for(let f=0;f<r.length;f++)if(r[f]==="1")this.fogCur[f]=0.5;this.fogTex.magFilter=this.fogTex.minFilter=Pt,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}wearChanged(){if(this.wearTex)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new Us({specular:new Ve(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${ku}
        vec3 sum; float wsum;
        void ground(float l, float w, vec2 uv, vec2 dx, vec2 dy) {
          if (w < .02) return;
          vec3 c = textureGrad(uGround, vec3(uv, l), dx, dy).rgb;
          // Hellere Körner setzen sich durch: natürliche Übergänge statt weicher Verläufe
          float k = pow(max(w * (.35 + dot(c, vec3(.33))), 0.), 3.5);
          sum += c * k; wsum += k;
        }`).replace("#include <color_fragment>",`
        vec2 uv = vWorld.xz * .19; vec2 uv2 = mat2(.8, -.6, .6, .8) * uv;
        vec2 dx = dFdx(uv), dy = dFdy(uv), ex = dFdx(uv2), ey = dFdy(uv2);
        float worn = texture2D(uWear, vWorld.xz / uSize).r;
        if (vWorld.x < 0. || vWorld.z < 0. || vWorld.x > uSize || vWorld.z > uSize) worn = 0.;
        sum = vec3(0.); wsum = 1e-5;
        ground(0., max(vA.x - worn * .85, 0.), uv, dx, dy); ground(1., vA.y * (1. - worn), uv2, ex, ey); ground(2., vA.z, uv2 * vec2(1., 1.), ex, ey);
        ground(3., vA.w + max(worn - .45, 0.) * 2.6, uv * 1.6, dx * 1.6, dy * 1.6); ground(4., vB.x, uv, dx, dy); ground(5., vB.y, uv * .8, dx * .8, dy * .8);
        ground(6., vB.z + smoothstep(.1, .5, worn) * 1.15, uv2, ex, ey);
        vec3 alb = sum / wsum;
        float macro = sin(vWorld.x * .31 + sin(vWorld.z * .23) * 2.) * sin(vWorld.z * .27 + sin(vWorld.x * .19) * 2.);
        alb *= .84 + .1 * macro;
        gLum = dot(alb, vec3(.33)); gIce = clamp(vB.y - .6, 0., 1.);
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>","normal = relief(-vViewPosition, normal, gLum, .03);").replace("#include <specularmap_fragment>","float specularStrength = .5 + gIce * 7.;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Nl)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;return this.nodes.delete(e),this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(u<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,p=this.height(o,l);if(a.t===0){let h=u<0.68?"tree0":u<0.78?"tree1":"tree2",g=0.72+c*0.42;n[h].add(o+(c-0.5)*0.5,p-0.05,l+(u-0.5)*0.5,c*6.28,g,s,1,1,0,r%7,g*(0.9+u*0.3))}else if(a.t===1)n.bush.add(o,p-0.03,l,c*6.28,1.05+u*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,p-0.04,l,c*6.28,0.95+u*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!Bu.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.discN=0,this.barN=0}discN=0;barN=0;mat4=new dt;inView(e,t,n=0){let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=Dl[e%Dl.length],c=this.a.models[l].clips,[u,p]=c[r]??c.idle,h=(a%1+1)%1*p,g=Math.floor(h),v=this.height(t,n);if(!o){this.models[l].add(t,v,n,-i,1.3,this.teams[s],u+g,u+(g+1)%p,h-g,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*0.6,v+0.22,n+Math.sin(i)*0.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1){this.things[e].add(t,this.height(t,n),n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){this.models[e].add(t,this.height(t,n)-0.06,n,i,s,this.white,1,9,0,0,s,r)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+0.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,new Ve(o))}bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=zu)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r=0.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*0.12,c=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,p=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(c,p,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(e.x/c)*c,p=Math.round(e.z/c)*c;o.target.position.set(u,0,p),o.position.set(u-17,25,p+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new B;qt=new Jt;upv=new B(0,1,0);one=new B(1.6,1.6,1.6);big=new B(1.3,1.3,1.3);eu=new Vt;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;if(this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=Ko.lerp;this.sun.intensity=i(i(3.7,0.75,e),0.7,n*0.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*0.6),this.sky.intensity=i(1.35,0.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(0.36,0.06,e),i(0.43,0.09,e),i(0.55,0.17,e),n*i(0.34,0.22,e)),this.snow.material.uniforms.uW.value=n>0.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n))),this.glow.intensity=e*9,this.dark=e}dark=0;tint=new Ve;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(0.9+Math.sin(this.time*11+s*2)*0.06+Math.sin(this.time*17.3+s)*0.05)})}render(e){this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.fillNodes();for(let n in this.models)if(!Bu.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var fa=(e,t,n)=>e+(t-e)*n,t_=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,n_=["idle","chop","pick","mine","attack","build","attack"],Fl=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Wu(e,t){document.body.className="tv",Be("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${_a.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let n=new Ul(Be("#view")),i=null,s=null,r=null,a=null,o=0,l=50,c=!1,u="",p="",h=!1,g=new Uint8Array(1),v=new Uint8Array(1),A=[],m=new Map,f=new Map,S=null,w=qs({room:e,pid:t,watch:"1"},(k)=>{if(k.t==="lobby"){if(i=k,!k.running){if(s=r=a=null,c&&!h)x()}T()}else if(k.t==="world"){if(s=k,r=a=null,c)b();T()}else if(k.t==="s"){let Z=performance.now();if(a)l=l*0.9+Math.min(200,Z-o)*0.1;r=a??k,a=k,o=Z,y(k)}});Ys(e).then((k)=>{p=k;let Z=window.qrcode(0,"M");Z.addData(k),Z.make(),u=Z.createSvgTag({cellSize:4,margin:2,scalable:!0}),T()}),Su("/g/glutwacht/world/",!0,4,(k)=>{Be("#load i").style.width=k*100+"%"}).then((k)=>{if(n.setAssets(k),c=!0,Be("#load").hidden=!0,n.setQuality(1),s)b();else x();requestAnimationFrame(se)}).catch((k)=>{console.error(k),Be("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function x(){h=!0;let k=Kl(ii.klein.tiles,3,11),Z=k.sites.map((ne)=>ne);n.loadMap(k.size,k.terrain.join(""),Z,k.nodes.map((ne,ie)=>[ie,ne.t,ne.x,ne.y]),k.seed,""),n.u.uFogOn.value=0,n.target.set(k.sites[0].x,0,k.sites[0].y)}function b(){let k=s;h=!1,n.u.uFogOn.value=1,n.loadMap(k.size,k.terrain,k.sites,k.nodes.map(([Z,ne])=>[Z,ne,Z%k.size,Math.floor(Z/k.size)]),k.seed,k.explored),g=new Uint8Array(k.size*k.size),v=Uint8Array.from(k.explored,(Z)=>Number(Z)),m.clear(),f.clear(),S=null,Be("#news").innerHTML="",n.target.set(k.sites[0].x,0,k.sites[0].y),O.reset(k)}function T(){let k=i,Z=a?.over;if(Be("#hud").hidden=!k?.running,Be("#lobby").hidden=!!k?.running&&!Z,document.body.classList.toggle("over",!!Z),!k)return;if(A=k.people,Z&&a?.result){let ne=(ee)=>Math.max(1,...a.result.map((Ie)=>Ie[ee])),ie=(ee,Ie)=>`<td class="${ee===ne(Ie)?"top":""}">${ee}</td>`;Be("#lobby").innerHTML=`<div class="end"><h1>${Z==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${Z==="won"?"Der Urbär ist besiegt und alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${a.day}, ${Math.round(a.k/$l/60)} Minuten, ${a.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${a.result.map((ee)=>`<tr><th><i style="background:${Qt[ee.color]}"></i>${Nt(ee.name)}</th>${ie(ee.wood,"wood")}${ie(ee.food,"food")}${ie(ee.stone,"stone")}${ie(ee.kills,"kills")}${ie(ee.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${Nt(k.people.find((ee)=>ee.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(k.running)return;Be("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, haltet die Glut am Leben und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${k.people.map((ne)=>`<li class="${ne.on?"":"off"}" style="--c:${Qt[ne.color]}"><i></i>${Nt(ne.name)}</li>`).join("")}${k.people.length<8?`<li class="free">${k.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${k.people.length?`Karte ${ii[k.size].label.split(",")[0].toLowerCase()}, Winter ${Ks[k.mood].label.toLowerCase()}. ${Nt(k.people.find((ne)=>ne.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${u}<b>${Nt(k.code)}</b><small>${Nt(p.replace(/^https?:\/\//,"").replace(/\?.*/,""))}</small></aside>
      ${wu()?"":'<button class="sound">Ton einschalten</button>'}`}window.addEventListener("pointerdown",()=>{ha(),setTimeout(T,200)}),window.addEventListener("keydown",(k)=>{if(ha(),k.code==="KeyM")Tu();if(k.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(k.code==="Enter"&&i&&(!i.running||a?.over))w({t:"start"})}),ha();let d={v:""};function y(k){if(!s||!c)return;for(let Z of k.tiles)v[Z]=1;for(let Z of k.gone)n.removeNode(Z);if(k.tiles.length||k.gone.length)O.touch(k.tiles,k.gone);for(let Z of k.ev)R(Z);for(let Z of k.news){let ne=document.createElement("p");ne.textContent=Z.text,ne.className=Z.tone,Be("#news").append(ne);while(Be("#news").children.length>2)Be("#news").firstElementChild.remove();setTimeout(()=>ne.classList.add("bye"),5200),setTimeout(()=>ne.remove(),6000)}if(k.over!==d.v)if(d.v=k.over,k.over)Tl(k.over),setTimeout(T,1800);else T();if(k.k%4===0||k.ev.length)U(k)}let I=(k,Z,ne,ie="")=>{let ee=n.screen(Z,1.6,ne),Ie=document.createElement("span");Ie.className="float "+ie,Ie.textContent=k,Ie.style.left=ee.x+"px",Ie.style.top=ee.y+"px",Be("#tags").append(Ie),setTimeout(()=>Ie.remove(),1700)};function R([k,Z,ne,ie,ee]){Tl(k);let Ie=(Ee,Oe)=>{let Ye=null,we=1.5;for(let[st,L]of Ee){let pt=Math.hypot(L.x-Z,L.y-ne);if(Oe(st)&&pt<we)we=pt,Ye=L}if(Ye)Ye.flash=1};switch(k){case"chop":n.burst(Z,ne,6,[0.75,0.55,0.33],0.8,0.8),n.burst(Z,ne,5,[0.95,0.97,1],0.6,2.2);break;case"pick":n.burst(Z,ne,4,[0.35,0.5,0.25],0.6);break;case"mine":n.burst(Z,ne,7,[0.62,0.66,0.72],0.9);break;case"gone":n.burst(Z,ne,ie===0?22:10,[0.93,0.96,1],1.5,1);break;case"hit":n.burst(Z,ne,7,[0.85,0.2,0.15],0.9,0.6),Ie(f,()=>!0);break;case"kill":n.burst(Z,ne,16,[0.9,0.93,1],1.3,0.4);break;case"hurt":Ie(m,(Ee)=>Ee===ie),n.burst(Z,ne,6,[0.9,0.25,0.18],0.9,0.9);break;case"shot":n.shoot(Z,ne,Number(ie),Number(ee),Math.max(0.12,Math.hypot(Number(ie)-Z,Number(ee)-ne)/22));break;case"loot":I(String(ie),Z,ne);break;case"upgrade":I(String(ie),Z,ne,"gut"),n.burst(Z,ne,24,[1,0.75,0.3],1.4,0.8);break;case"feed":n.burst(Z,ne,12,[1,0.6,0.2],1.1,0.4);break;case"build":case"crack":n.burst(Z,ne,8,[0.6,0.45,0.3],0.8);break;case"crash":n.burst(Z,ne,26,[0.5,0.38,0.26],1.7),n.shake=0.15;break;case"lit":n.burst(Z,ne,70,[1,0.62,0.2],3,1.8),n.shake=0.25;break;case"warn":S={x:Z,y:ne,r:Number(ie),t:0,dur:Number(ee)};break;case"stomp":S=null,n.shake=0.5;for(let Ee=0;Ee<40;Ee++){let Oe=Ee/40*6.283;n.puff(Z+Math.cos(Oe)*1.5,n.height(Z,ne)+0.2,ne+Math.sin(Oe)*1.5,{vx:Math.cos(Oe)*5,vz:Math.sin(Oe)*5,vy:1,max:0.7,size:0.45,r:0.9,g:0.94,b:1,a:0.8})}break;case"roar":n.shake=0.4;break;case"out":I("Feuer erloschen",Z,ne,"schlecht");for(let Ee=0;Ee<6;Ee++)n.smoke(Z,n.height(Z,ne)+0.4,ne);break}}let C={},D=(k,Z)=>{if(C[k]!==Z)C[k]=Z,Be(k).innerHTML=Z};function U(k){D("#hud .stock",k.stock.map((ee,Ie)=>`<span title="${Js[Ti[Ie]]}">${ni[Ie]}<b>${ee}</b></span>`).join("")+`<span class="ember" title="Glut">${ls}<b>${k.embers}</b></span>`);let Z=k.si.filter((ee,Ie)=>s.sites[Ie].kind===1&&ee[0]).length,ne=s.sites.filter((ee)=>ee.kind===1).length;D("#hud .time b",k.boss?"Die letzte Nacht":`Tag ${k.day}${k.storm?", Schneesturm":k.night?", Nacht":k.clock>Bn-20?", es dämmert":""}`),D("#hud .time p",k.boss?"Besiegt den Urbären":`Leuchtfeuer ${Z} von ${ne}`),Be("#hud .day").style.setProperty("--day",Bn/(Bn+js)*100+"%"),Be("#hud .day i").style.left=(k.boss?98:k.clock/(Bn+js)*100)+"%",D("#hud .party",k.pl.map(([ee,,,,Ie,Ee,Oe,,Ye])=>{let we=A[ee]??a?.result?.[ee];return`<li class="${Ye?"down":""}" style="--c:${Qt[we?.color??0]}"><b>${Nt(we?.name??"")}</b>${Ye?`<em>Am Boden, noch ${Ye} s</em>`:`<div class="mini ${Ie<30?"low":""}">${$s}<i style="--v:${Ie}%;--k:#ef5a4c"></i></div><div class="mini ${Ee<30?"low":""}">${Zs}<i style="--v:${Ee}%;--k:#ff9a4a"></i></div><div class="mini ${Oe<30?"low":""}">${ni[1]}<i style="--v:${Oe}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let ie=k.be.find((ee)=>xa[ee[1]]==="boss");if(Be("#hud .boss").hidden=!ie,Be("#hud").classList.toggle("fight",!!ie),ie)Be("#hud .boss i").style.width=ie[5]*100+"%";D(".map figcaption",`${k.seen} % entdeckt`)}let O=(()=>{let k=document.createElement("canvas"),Z=k.getContext("2d"),ne=Be(".map canvas"),ie=ne.getContext("2d"),ee=0,Ie="",Ee=new Map,Oe,Ye=(we)=>{let st=Ee.get(we),L=(we*2654435761>>>0)%14,pt=!v[we]?[30,41,46,255]:st===0?[62+L,92+L,80+L,255]:st===1?[176,84,74,255]:st===2?[116,124,134,255]:Ie[we]==="1"?[138+L,188+L,212,255]:[214+L,221+L,222+L,255];Oe.data.set(pt,we*4)};return{reset(we){ee=we.size,Ie=we.terrain,Ee=new Map(we.nodes),k.width=k.height=ee,Oe=Z.createImageData(ee,ee);for(let st=0;st<ee*ee;st++)Ye(st);Z.putImageData(Oe,0,0)},touch(we,st){for(let L of st)Ee.delete(L);for(let L of[...we,...st])Ye(L);Z.putImageData(Oe,0,0)},draw(we,st){let L=Math.round(ne.clientWidth*Math.min(2,devicePixelRatio||1));if(!L)return;if(ne.width!==L)ne.width=ne.height=L;let pt=L/(ee*Math.SQRT2);ie.setTransform(1,0,0,1,0,0),ie.clearRect(0,0,L,L),ie.translate(L/2,L/2),ie.scale(pt,pt),ie.rotate(Math.PI/4),ie.translate(-ee/2,-ee/2),ie.imageSmoothingEnabled=!1,ie.drawImage(k,0,0);let je=(ke,Te)=>({x:L/2+(ke-Te)*Math.SQRT1_2*pt,y:L/2+(ke+Te-ee)*Math.SQRT1_2*pt});ie.setTransform(1,0,0,1,0,0);let ot=L/100,ce=(ke,Te,De,ae,E="#10191c")=>{let _=je(ke,Te);ie.beginPath(),ie.arc(_.x,_.y,De*ot,0,7),ie.fillStyle=ae,ie.fill(),ie.lineWidth=0.9*ot,ie.strokeStyle=E,ie.stroke()};s.sites.forEach((ke,Te)=>{let[De,ae]=we.si[Te],E=ya[ke.kind];if(!ae||E==="camp"||E==="chest"&&De)return;if(E==="beacon"){if(!De){let q=je(ke.x,ke.y);ie.beginPath(),ie.arc(q.x,q.y,(3.4+st*0.9%1*5)*ot,0,7),ie.lineWidth=0.9*ot,ie.strokeStyle=`rgba(255,138,61,${1-st*0.9%1})`,ie.stroke()}let _=je(ke.x,ke.y),N=3.4*ot;ie.beginPath(),ie.moveTo(_.x,_.y-N*1.35),ie.lineTo(_.x+N,_.y),ie.lineTo(_.x,_.y+N*1.1),ie.lineTo(_.x-N,_.y),ie.closePath(),ie.fillStyle=De?"#ff8a3d":"#fff3dc",ie.fill(),ie.lineWidth=1.1*ot,ie.strokeStyle="#10191c",ie.stroke()}else if(E==="hut"){let _=je(ke.x,ke.y),N=2.6*ot;ie.beginPath(),ie.moveTo(_.x-N,_.y+N),ie.lineTo(_.x-N,_.y-N*0.2),ie.lineTo(_.x,_.y-N*1.3),ie.lineTo(_.x+N,_.y-N*0.2),ie.lineTo(_.x+N,_.y+N),ie.closePath(),ie.fillStyle=De?"#ffb066":"#8a5a31",ie.fill(),ie.lineWidth=0.9*ot,ie.strokeStyle="#10191c",ie.stroke()}else ce(ke.x,ke.y,1.4,"#d9a94a")});for(let[,ke,Te,De,,ae]of we.st)if(Ai[ke]==="fire")ce(Te,De,1.6,ae?"#ff8a3d":"#5b5552");for(let[ke,,,,,,,,Te]of we.pl){let De=m.get(ke);if(De)ce(De.x,De.y,2.3,Te?"#5b5552":Qt[A[ke]?.color??0],"#ffffff")}}}})(),W=(k,Z,ne,ie,ee,Ie,Ee,Oe,Ye)=>{let we=k.get(Z);if(!we||Math.hypot(we.x-ne,we.y-ie)>4)k.set(Z,we={x:ne,y:ie,dir:ee,phase:0,walk:0,act:Ie,since:Oe,flash:0,seen:Oe});let st=Math.hypot(ne-we.x,ie-we.y),L=Ee>0?st/Ee:0;if(we.walk+=(Math.min(1,L/1.6)-we.walk)*Math.min(1,Ee*10),we.phase+=st*Ye,we.x=ne,we.y=ie,we.dir=t_(we.dir,ee,Math.min(1,Ee*14)),we.act!==Ie)we.act=Ie,we.since=Oe;return we.flash=Math.max(0,we.flash-Ee*6),we.seen=Oe,we},j=performance.now(),z=0,re=0,V=0,te=0,_e=0,Me=(k,Z,ne,ie,ee)=>{let Ie=n.height(k,Z)+ne;for(let Ee=ee*34*ie;Ee>0;Ee--)if(Math.random()<Ee){let Oe=Math.random()*6.283,Ye=Math.random()*0.24*ie,we=Math.random();n.puff(k+Math.cos(Oe)*Ye,Ie,Z+Math.sin(Oe)*Ye,{vy:1.1+Math.random()*0.9*ie,vx:0.12,max:0.45+Math.random()*0.35,size:(0.32+Math.random()*0.2)*ie,grow:-0.32*ie,r:1,g:0.38+we*0.45,b:0.08+we*0.18,a:0.75})}if(Math.random()<ee*5)n.puff(k,Ie+0.4,Z,{vx:0.4+Math.random()*0.5,vz:(Math.random()-0.5)*0.6,vy:1.8,max:1.6,size:0.05,grow:0.001,r:1,g:0.7,b:0.25,a:1});if(Math.random()<ee*2.4)n.smoke(k,Ie+0.9*ie,Z,!0)};function se(k){requestAnimationFrame(se);let Z=Math.min(0.1,(k-j)/1000),ne=k/1000;if(j=k,innerWidth!==te||innerHeight!==_e)te=innerWidth,_e=innerHeight,n.resize();if(z+=Z,++re>=90){let ie=z/re*1000;if(ie>42&&n.quality>0)n.setQuality(n.quality-1);else if(ie<17.5&&n.quality<2&&re>600)n.setQuality(2);if(ie>20||re>700)z=re=0}if(n.beginFrame(),h)he(Z,ne);else if(s&&r&&a)ze(Z,k,ne);if(n.render(Z),s&&a&&!h)Je(a)}function he(k,Z){let ne=Ce;n.mood(0.78,0.5,0),n.dist=19,n.target.x+=(ne.x-4.5+Math.sin(Z*0.09)*1.2-n.target.x)*0.02,n.target.z+=(ne.y+3+Math.cos(Z*0.07)*1.2-n.target.z)*0.02,n.thing("fire",ne.x,ne.y,0),Me(ne.x,ne.y,0.25,1,k),n.fires([{x:ne.x,z:ne.y,y:1,power:1}]),n.model("a1_depot",ne.x+2.4,ne.y-2.6,0.5,1.2);let ie=i?.people.filter((ee)=>ee.on)??[];ie.forEach((ee,Ie)=>{let Ee=0.9+Ie/Math.max(4,ie.length)*6.283,Oe=ne.x+Math.cos(Ee)*1.7,Ye=ne.y+Math.sin(Ee)*1.7;n.person(Ie,Oe,Ye,Ee+Math.PI,ee.color,"idle",Z/4+Ie*0.3,!1),n.ring(Oe,Ye,0.42,Qt[ee.color])})}let Ce={x:ii.klein.tiles/2,y:ii.klein.tiles/2};function ze(k,Z,ne){let ie=r,ee=a,Ie=Math.min(1.1,(Z-o)/Math.max(20,l)),Ee=s,Oe=ee.boss?1:ee.night?1-Fl((ee.clock-(Bn+js-9))/9)*0.6:Math.max(Fl((ee.clock-(Bn-16))/16),0.4*(1-Fl(ee.clock/9))*(ee.day>1?1:0)),Ye=ee.boss?0:Math.max(0,1-Math.abs(ee.clock-(Bn-9))/14,ee.day>1?1-ee.clock/14:0);Fe+=((ee.storm?1:0)-Fe)*Math.min(1,k*0.8),n.mood(Oe,Ye,Fe);let we=ee.pl.filter((ae)=>!ae[8]),st=we.length?we:ee.pl,L=1e9,pt=-1e9,je=1e9,ot=-1e9;for(let[,ae,E]of st){let _=ae-E,N=ae+E;L=Math.min(L,_),pt=Math.max(pt,_),je=Math.min(je,N),ot=Math.max(ot,N)}if(st.length){let ae=(L+pt)/2,E=(je+ot)/2,_=Math.min(1,k*2.6);n.target.x+=((ae+E)/2-n.target.x)*_,n.target.z+=((E-ae)/2+0.6-n.target.z)*_;let N=Math.max(17,12+(pt-L)*Math.SQRT1_2*1.15/Math.max(1,n.camera.aspect/1.4),12+(ot-je)*Math.SQRT1_2*1.75,ee.boss?25:0);n.dist+=(N-n.dist)*Math.min(1,k*1.4)}if(Z-V>90){let ae=Ee.size,E=(_,N,q)=>{for(let J=Math.max(0,Math.floor(N-q));J<=Math.min(ae-1,N+q);J++)for(let le=Math.max(0,Math.floor(_-q));le<=Math.min(ae-1,_+q);le++)if(Math.hypot(le+0.5-_,J+0.5-N)<q)g[J*ae+le]=1};g.fill(0);for(let[,_,N,,,,,,q]of ee.pl)E(_,N,q?3:ee.sight);ee.si.forEach((_,N)=>{if(_[0]&&Ee.sites[N].kind===1)E(Ee.sites[N].x,Ee.sites[N].y,7)}),n.updateFog(g,v,V?(Z-V)/1000:0.1),V=Z}for(let ae of ee.pl){let E=ie.pl.find((Q)=>Q[0]===ae[0])??ae,_=Math.hypot(E[1]-ae[1],E[2]-ae[2])>3,N=_?ae[1]:fa(E[1],ae[1],Ie),q=_?ae[2]:fa(E[2],ae[2],Ie),J=W(m,ae[0],N,q,ae[3],ae[7],k,Z,0.42),le=A[ae[0]]?.color??0,ue=ae[7],Y=ue?n_[ue]:J.walk>0.25?"walk":"idle";if(n.person(ae[0],N,q,J.dir,le,Y,ue===5?ne*1.6:ue?(Z-J.since)/500:J.walk>0.25?J.phase:ne/4+ae[0]*0.3,ae[8]>0),n.ring(N,q,0.46,J.flash>0.4?"#ffffff":Qt[le]),ae[8]&&ae[9]>0)n.bar(N,1.2,q,1.2,ae[9],2);if(J.walk>0.4){if(n.tread(N,q,0.75,9),Math.random()<k*5)n.puff(N,n.height(N,q)+0.08,q,{vy:0.7,max:0.4,size:0.12,r:0.95,g:0.97,b:1,a:0.6})}if(Oe>0.5&&Math.random()<k*0.6)n.puff(N,n.height(N,q)+1.25,q,{vy:0.2,vx:0.15,max:1.1,size:0.1,grow:0.16,a:0.28})}if(ee.k%10===0)n.wearChanged();for(let ae of ee.be){let E=ie.be.find((Y)=>Y[0]===ae[0])??ae,_=fa(E[2],ae[2],Ie),N=fa(E[3],ae[3],Ie),q=xa[ae[1]],J=q==="boss",le=W(f,ae[0],_,N,ae[4],ae[6],k,Z,q==="bear"?3.6:J?2.2:q==="hare"?9:5.2),ue=ae[6]===1?Math.min(1,(Z-le.since)/450):0;if(n.beast(q,_,N,le.dir,le.phase+(le.walk<0.05?ne*0.8:0),le.walk,ue,le.flash*0.75,J?1.75:1.12),ae[5]<1&&!J)n.bar(_,q==="bear"?1.9:1.25,N,q==="bear"?1.4:0.9,ae[5],1);if(ae[6]===2&&Math.random()<k*30)n.puff(_,n.height(_,N)+0.2,N,{vy:1,max:0.6,size:0.3,r:0.95,g:0.97,b:1,a:0.7})}for(let ae of[m,f])for(let[E,_]of ae)if(Z-_.seen>1500)ae.delete(E);if(S){S.t+=k;let ae=Math.min(1,S.t/S.dur);if(n.disc(S.x,S.y,S.r*ae,"#ff3b20"),n.ring(S.x,S.y,S.r,"#ff3b20"),S.t>S.dur+0.3)S=null}let ce=[],ke=0,Te=(ae,E)=>n.inView(ae,E,0.25),De=new Set(ee.st.filter((ae)=>Ai[ae[1]]==="wall").map((ae)=>`${Math.floor(ae[2])},${Math.floor(ae[3])}`));for(let[,ae,E,_,N,q]of ee.st){let J=Ai[ae];if(J==="fire"){let le=q>0?0.55+Math.min(1,q/90)*0.5:0;if(ce.push({x:E,z:_,y:1.1,power:le}),!Te(E,_))continue;if(n.thing("fire",E,_,E),le){if(Me(E,_,0.25,le,k),ke=Math.max(ke,le),q<25)n.bar(E,1.5,_,0.9,q/25,2)}}else if(Te(E,_)){if(J==="tower")n.model("tower",E,_,0);else{n.model("w1_post",E,_,0,0.72);let le=Math.floor(E),ue=Math.floor(_);if(De.has(`${le+1},${ue}`))n.model("w1_wall",E+0.5,_,0,0.95,1);if(De.has(`${le},${ue+1}`))n.model("w1_wall",E,_+0.5,Math.PI/2,0.95,1)}if(N<1)n.bar(E,J==="tower"?4.2:1.7,_,1,N,0)}}if(Ee.sites.forEach((ae,E)=>{let[_,,N]=ee.si[E],q=ya[ae.kind];if(q==="camp"){if(Te(ae.x,ae.y))n.model("a1_depot",ae.x+3.1,ae.y-2.2,0.5,1.1);return}if(q==="beacon"&&_)ce.push({x:ae.x,z:ae.y,y:3.6,power:2});if(q==="hut"&&_)ce.push({x:ae.x+1.2,z:ae.y+1.4,y:1,power:0.5});if(!v[Math.floor(ae.y)*Ee.size+Math.floor(ae.x)]||!Te(ae.x,ae.y))return;if(q==="beacon"){if(n.thing("beacon",ae.x,ae.y,E),_||N>0)Me(ae.x,ae.y,1.75,_?1.7:0.3+N*0.7,k);if(N>0&&!_)n.bar(ae.x,3,ae.y,1.8,N,2)}else if(q==="hut"){if(n.model(E%2?"a1_house":"a1_house2",ae.x,ae.y,0,1.15),_&&Math.random()<k*2)n.smoke(ae.x,n.height(ae.x,ae.y)+1.9,ae.y)}else n.thing(_?"chestOpen":"chest",ae.x,ae.y,Math.PI/4+E%3*0.3)}),n.fires(ce),Au(0.12+Oe*0.12+Fe*0.7,ke*0.8),Math.floor(Z/120)!==Math.floor((Z-k*1000)/120))O.draw(ee,ne)}let Fe=0,Re=(k,Z)=>{let ne=[],ie=0;return{begin(){ie=0},next(){let ee=ne[ie];if(!ee)ee=document.createElement("div"),ee.className=Z,k.append(ee),ne.push(ee);return ie++,ee.hidden=!1,ee},end(){for(let ee=ie;ee<ne.length;ee++)ne[ee].hidden=!0}}},ht=Re(Be("#tags"),"tag"),Ke=Re(Be("#arrows"),"arrow");function Je(k){ht.begin(),Ke.begin();let Z=innerWidth,ne=innerHeight,ie=(ee,Ie,Ee,Oe)=>{let Ye=n.screen(ee,1,Ie),we=Z*0.07,st=ne*0.13;if(Ye.x>we*0.6&&Ye.x<Z-we*0.6&&Ye.y>st*0.6&&Ye.y<ne-st*0.6)return;let L={x:Z/2,y:ne/2},pt=Ye.x-L.x,je=Ye.y-L.y,ot=Math.min((Z/2-we)/Math.abs(pt||1),(ne/2-st*1.35)/Math.abs(je||1)),ce=Ke.next(),ke=L.x+pt*ot,Te=L.y+je*ot;if(ke>Z-ne*0.42&&Te>ne*0.58)ke=Z-ne*0.45;if(ce.style.translate=`${ke}px ${Te}px`,ce.style.setProperty("--c",Oe),ce.style.setProperty("--w",Math.atan2(je,pt)+"rad"),ce.dataset.h!==Ee)ce.dataset.h=Ee,ce.innerHTML=`<i></i>${Ee}`};for(let ee of k.pl){let Ie=m.get(ee[0]),Ee=A[ee[0]];if(!Ie||!Ee)continue;let Oe=n.screen(Ie.x,ee[8]?0.9:1.75,Ie.y),Ye=ht.next(),we=ee[8]?`${Ee.name}: Hilfe!`:Ee.name;if(Ye.style.translate=`${Oe.x}px ${Oe.y}px`,Ye.style.setProperty("--c",Qt[Ee.color]),Ye.classList.toggle("down",!!ee[8]),Ye.textContent!==we)Ye.textContent=we;if(ee[8])ie(Ie.x,Ie.y,Nt(Ee.name),"#ef5a4c")}k.si.forEach(([ee,Ie],Ee)=>{let Oe=s.sites[Ee];if(Oe.kind===1&&Ie&&!ee)ie(Oe.x,Oe.y,ls,"#ff8a3d")}),ht.end(),Ke.end()}window.glut={scene:n,get s(){return a}}}var wi=new URLSearchParams(location.search),Kn=(wi.get("room")??"").toUpperCase();if(!/^[A-Z0-9]{4}$/.test(Kn))Kn="";var Ol=(wi.get("name")??as.get("gw-name")??"").trim().slice(0,14),Vu=wi.get("pid")??wi.get("partyPid")??as.get("gw-pid")??os(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!wi.has("pid")&&!wi.has("partyPid"))as.set("gw-pid",Vu);function pa(e,t,n=Ol){let i=new URL(location.href);if(i.searchParams.set("room",e),t)i.searchParams.set("watch","1");if(n&&!t)i.searchParams.set("name",n),as.set("gw-name",n);if(history.replaceState(null,"",i),t)Wu(e,"tv"+os(10,"abcdefghijkmnpqrstuvwxyz"));else Jl(e,Vu,n)}if(wi.get("watch")==="1")pa(Kn||os(4),!0);else if(Kn&&Ol)pa(Kn,!1);else document.body.className="pad",Be("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    ${Kn?"":`<button type="button" class="go" id="tv">Dieses Gerät ist der Fernseher</button><p class="or">oder mit dem Handy mitspielen</p>
    <label>Raumcode vom Fernseher<input name="code" maxlength="4" autocapitalize="characters" autocomplete="off" required pattern="[A-Za-z0-9]{4}"></label>`}
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${Nt(Ol)}" required></label>
    <button class="${Kn?"go":""}">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Be("#tv")?.addEventListener("click",()=>pa(os(4),!0)),Be("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)pa(Kn||String(t.get("code")).toUpperCase(),!1,n)});
