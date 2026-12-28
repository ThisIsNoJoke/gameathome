var Ft=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Ne=(e)=>document.querySelector(e),ps={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},ms=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function Qs(e,t){let n,i=()=>{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),n.onopen=()=>{Ne("#net").hidden=!0},n.onmessage=(s)=>t(JSON.parse(s.data)),n.onclose=()=>{Ne("#net").hidden=!1,setTimeout(i,1000)}};return i(),(s)=>{if(n.readyState===1)n.send(JSON.stringify(s))}}async function er(e,t=""){let n=await fetch("/api/info").then((s)=>s.json()).catch(()=>null),i=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${i&&n?.advertisedHost?n.advertisedHost:location.host}/g/glutwacht/?room=${e}${t}`}var ii=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,si=[ii('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),ii('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),ii('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),ii('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>')],gs=ii('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),tr=ii('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),nr=ii('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var ic=20;var en=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Li=["wood","food","stone","fur"],ir={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell"},ri={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},sr={mild:{label:"Mild",beasts:0.65,damage:0.65,cold:0.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},kn=105,rr=65;var ai={tree:0,bush:1,mine:2};var ar={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:0.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:0.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:0.3,rest:0.9,radius:0.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:0.5,rest:1.2,radius:0.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:0.65,rest:1.3,radius:0.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:850,speed:2.7,damage:26,reach:2.3,windup:0.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"},dragon:{hp:1400,speed:1.9,damage:24,reach:2.9,windup:0.75,rest:1.1,radius:1.3,shy:!1,notice:99,loot:{},name:"Rauhgrimm, der Frostdrache"}},Di=Object.keys(ar);var oi={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{wood:12,stone:8},hp:260}},Ni=Object.keys(oi);var wa={blade:{name:"Klingen",text:"Alle schlagen härter zu.",costs:[{stone:6,wood:4},{stone:12,fur:3},{stone:20,fur:6}]},coat:{name:"Pelzmäntel",text:"Alle frieren langsamer.",costs:[{fur:7},{fur:16}]},bow:{name:"Bögen",text:"Alle können schießen.",costs:[{wood:10,fur:2},{wood:14,stone:10}]}},sc=Object.keys(wa),Ta=["camp","beacon","hut","chest"];var Aa=(e,t)=>Li.every((n)=>e[n]>=(t[n]??0));var or=(e)=>{try{navigator.vibrate?.(e)}catch{}};function rc(e,t,n){let i=null,s=null,r="",a="",o=null,l={x:0,y:0,a:!1,b:!1},c=new Set;document.body.className="pad";let u=Qs({room:e,pid:t,name:n},(S)=>{if(S.t==="lobby"){if(i=S,!S.running)s=null;h()}else if(S.t==="hand"){let C=s?.over;if(s=S,S.buzz)or(S.buzz===3?[200,80,300]:S.buzz===2?[40,40,40]:55);if(r!=="play"||S.over!==(C??""))h();else v()}else if(S.t==="say")if(S.ok){if(or(30),m(!1),o&&Ne("#again"))Ne("#again").textContent="+ "+oi[o].name,Ne("#again").dataset.build=o,Ne("#again").hidden=!1}else w(S.text)});er(e,"&watch=1").then((S)=>{if(a=S,r==="lobby")h()});let f=(S,C)=>`<span class="cost">${Li.map((P,L)=>S[P]?`<i class="${C[P]<S[P]?"short":""}" title="${ir[P]}">${si[L]}${S[P]}</i>`:"").join("")}</span>`;function h(){let S=i;if(!S)return;let C=S.you<0,P=!!s?.over;if(S.running&&!C&&!P){if(r!=="play")p();v();return}r="lobby",x();let L=(N,z,V)=>`<div class="pick">${Object.keys(z).map((O)=>`<button data-set="${N}" data-v="${O}" aria-pressed="${O===V}">${z[O].label}</button>`).join("")}</div>`;Ne("#ui").innerHTML=`<section class="wait"><header><h1>${P?s.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1><span>Raum <b>${Ft(S.code)}</b></span></header>
      ${C?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!S.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${Ft(a.replace(/^https?:\/\//,""))}</b></p>`:P?`<p>${s.over==="won"?"Der Drache ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${S.people.map((N,z)=>`<li class="${N.on?"":"off"}" style="--c:${en[N.color]}">${z===S.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${Ft(N.name)}</li>`).join("")}</ul>
      ${S.boss?`<h2>Karte</h2>${L("size",ri,S.size)}<h2>Winter</h2>${L("mood",sr,S.mood)}<button class="go" data-do="start" ${S.screens?"":"disabled"}>${P?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${Ft(S.people.find((N)=>N.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function p(){r="play",Ne("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${tr}<i></i></div><div class="bar warm" aria-label="Wärme">${nr}<i></i></div><div class="bar food" aria-label="Sättigung">${si[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,y(Ne("#stick")),T(Ne("#a"),"a"),T(Ne("#b"),"b")}function v(){if(r!=="play"||!s)return;let S=s;for(let[N,z]of[["hp",S.hp],["warm",S.warm],["food",S.food]]){let V=Ne(`.bar.${N}`);V.style.setProperty("--v",z+"%"),V.classList.toggle("low",z<30)}let C=S.stock.map((N,z)=>`<span>${si[z]}${N}</span>`).join("")+`<span>${gs}${S.embers}</span>`;if(Ne(".stock").innerHTML!==C)Ne(".stock").innerHTML=C;let P=Ne("#a span");if(P.textContent!==S.verb)P.textContent=S.verb;Ne("#a").classList.toggle("ready",S.verb!=="Schlagen"&&!S.verb.startsWith("Braucht")),Ne("#b").hidden=!S.up[2],Ne("#ui").classList.toggle("fallen",S.down>0);let L=Ne(".lying");if(L.hidden=S.down<=0,L.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${S.down} Sekunden.`,S.down>0)m(!1);if(!Ne("#sheet").hidden)g()}let R="";function g(){let S=s,C=Object.fromEntries(Li.map((L,N)=>[L,S.stock[N]])),P=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Ni.map((L)=>`<button data-build="${L}" class="${Aa(C,oi[L].cost)?"":"poor"}"><b>${oi[L].name}</b><small>${oi[L].text}</small>${f(oi[L].cost,C)}</button>`).join("")}</div>
      <h2>Für alle verbessern${S.fire?"":" <small>nur an einem Feuer</small>"}</h2>
      <div class="cards">${sc.map((L,N)=>{let z=wa[L],V=z.costs[S.up[N]];return`<button data-up="${L}" class="${V&&S.fire&&Aa(C,V)?"":"poor"}" ${V?"":"disabled"}><b>${z.name} ${"●".repeat(S.up[N])}${"○".repeat(z.costs.length-S.up[N])}</b><small>${z.text}</small>${V?f(V,C):'<span class="cost">Höchste Stufe</span>'}</button>`}).join("")}</div>`;if(P!==R||!Ne("#sheet").innerHTML)R=P,Ne("#sheet").innerHTML=P}function m(S){let C=Ne("#sheet");if(!C||C.hidden===!S)return;if(S)x(),g();C.hidden=!S}let M=0;function w(S){let C=Ne("#say");if(!C)return;C.textContent=S,C.hidden=!1,or(20),clearTimeout(M),M=window.setTimeout(()=>{C.hidden=!0},1900)}document.addEventListener("click",(S)=>{let C=S.target.closest("[data-do],[data-set],[data-build],[data-up]");if(!C)return;let P=C.dataset;if(P.set)return u({t:P.set,v:P.v});if(P.build)return o=P.build,u({t:"build",kind:P.build});if(P.up)return o=null,u({t:"upgrade",kind:P.up});if(P.do==="sheet")return m(Ne("#sheet").hidden);if(P.do==="menu"){let L=Ne("#menu");return L.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${i?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,L.showModal()}if(P.do==="close"||P.do==="full"||P.do==="stop")Ne("#menu").close();if(P.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(P.do==="close")return;u({t:P.do})});function x(){l.x=l.y=0,l.a=l.b=!1,I(!0)}function y(S){let C=-1,P=0,L=0,N=S.querySelector("i"),z=S.querySelector("b"),V=54,O=(q,ie)=>{let _e=S.getBoundingClientRect();N.style.transform=`translate(${P-_e.left}px, ${L-_e.top}px)`,z.style.transform=`translate(${q-_e.left}px, ${ie-_e.top}px)`};S.addEventListener("pointerdown",(q)=>{if(C>=0)return;C=q.pointerId;try{S.setPointerCapture(C)}catch{}P=q.clientX,L=q.clientY,S.classList.add("on"),O(P,L)}),S.addEventListener("pointermove",(q)=>{if(q.pointerId!==C)return;let ie=q.clientX-P,_e=q.clientY-L,pe=Math.hypot(ie,_e);if(pe>V)P+=ie*(1-V/pe),L+=_e*(1-V/pe),ie*=V/pe,_e*=V/pe;O(q.clientX,q.clientY);let ae=Math.hypot(ie,_e)<9;l.x=ae?0:ie/V,l.y=ae?0:_e/V,I()});let se=(q)=>{if(q.pointerId!==C)return;C=-1,S.classList.remove("on"),N.style.transform=z.style.transform="",l.x=l.y=0,I(!0)};S.addEventListener("pointerup",se),S.addEventListener("pointercancel",se)}function T(S,C){S.addEventListener("pointerdown",(L)=>{L.preventDefault();try{S.setPointerCapture(L.pointerId)}catch{}l[C]=!0,S.classList.add("on"),or(12),I(!0)});let P=()=>{l[C]=!1,S.classList.remove("on"),I(!0)};S.addEventListener("pointerup",P),S.addEventListener("pointercancel",P)}window.addEventListener("keydown",(S)=>{if(r!=="play"||S.repeat)return;if(S.code==="Space"||S.code.startsWith("Arrow"))S.preventDefault();c.add(S.code),I(!0)}),window.addEventListener("keyup",(S)=>{if(c.delete(S.code),r==="play")I(!0)}),window.addEventListener("blur",()=>c.clear()),window.addEventListener("contextmenu",(S)=>{if(r==="play")S.preventDefault()}),document.addEventListener("touchmove",(S)=>{if(r==="play"&&!S.target.closest("#sheet, dialog"))S.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(S)=>S.preventDefault());let d=0,b=0;function I(S=!1){let C=performance.now();if(!S&&C-d<45){b||=window.setTimeout(()=>{b=0,I(!0)},45);return}d=C;let P=(...z)=>Number(z.some((V)=>c.has(V))),L=P("KeyD","ArrowRight")-P("KeyA","ArrowLeft"),N=P("KeyS","ArrowDown")-P("KeyW","ArrowUp");u({t:"in",x:Math.round((L||l.x)*100)/100,y:Math.round((N||l.y)*100)/100,a:l.a||!!P("Space"),b:l.b||!!P("KeyE")})}}function md(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ln(e,t,n){let i=(h,p)=>{let v=Math.imul(h,374761393)+Math.imul(p,668265263)+Math.imul(n|0,1274126177);return v=Math.imul(v^v>>>13,1274126177),((v^v>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,f=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(f-u)*c}function gd(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function _d(e,t,n){let i=md(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(x,y)=>y*e+x,c=(x,y)=>x>=1&&y>=1&&x<e-1&&y<e-1,u=(x,y,T)=>{let d=Math.floor(y),b=Math.floor(T);if(!c(d,b)||r[l(d,b)]||s[l(d,b)])return;r[l(d,b)]=1,a.push({t:x,x:d,y:b})},f=[{kind:"camp",x:o,y:o}],h=i()*Math.PI*2;for(let x=0;x<t;x++){let y=h+(x+(i()-0.5)*0.35)/t*Math.PI*2,T=e*(0.33+i()*0.08);f.push({kind:"beacon",x:Math.floor(o+Math.cos(y)*T)+0.5,y:Math.floor(o+Math.sin(y)*T)+0.5})}let p=(x,y,T)=>{for(let d=0,b=0;d<y&&b<400;b++){let I=Math.floor(5+i()*(e-10)),S=Math.floor(5+i()*(e-10));if(f.some((C)=>Math.hypot(C.x-I,C.y-S)<T))continue;f.push(x==="hut"?{kind:x,x:I,y:S}:{kind:x,x:I+0.5,y:S+0.5}),d++}};p("hut",Math.round(e/26),13),p("chest",Math.round(e/9),8);for(let x=0;x<t+1;x++){let y=h+(x+0.5)/t*Math.PI*2+i()*0.3,T=e*(0.17+i()*0.22),d=o+Math.cos(y)*T,b=o+Math.sin(y)*T,I=4+i()*3;for(let S=1;S<e-1;S++)for(let C=1;C<e-1;C++)if(Math.hypot(C-d,S-b)+(ln(C/3,S/3,n+5)-0.5)*3.5<I&&!f.some((P)=>Math.hypot(P.x-C-0.5,P.y-S-0.5)<4))s[l(C,S)]=1}for(let x of f)for(let[y,T]of gd(x))r[l(y,T)]=1;let v=(x,y,T,d)=>{let b=i()*6;for(let I=0;I<d;I++)u(x,y+Math.cos(b+I*2.4)*Math.sqrt(I)*0.8,T+Math.sin(b+I*2.4)*Math.sqrt(I)*0.8)},R=(x,y)=>[o+Math.cos(y)*x,o+Math.sin(y)*x];v(ai.bush,...R(6,h+1),4),v(ai.mine,...R(7,h+3),2),v(ai.tree,...R(8,h+5),14);let g=[];for(let x=0;x<e/5;x++){let y=4+i()*(e-8),T=4+i()*(e-8);if(Math.hypot(y-o,T-o)<10||[...g,...f].some((d)=>Math.hypot(d.x-y,d.y-T)<6))continue;g.push({x:y,y:T}),v(x%2?ai.bush:ai.mine,y,T,3+x%3)}for(let x=1;x<e-1;x++)for(let y=1;y<e-1;y++){if(Math.hypot(y-o,x-o)<7.5||g.some((b)=>Math.hypot(y-b.x,x-b.y)<3.5))continue;if(f.some((b)=>Math.hypot(y+0.5-b.x,x+0.5-b.y)<(b.kind==="beacon"?5:2.6)))continue;let T=ln(y/6.5,x/6.5,n)*0.7+ln(y/2.5,x/2.5,n+9)*0.3,d=Math.min(y,x,e-1-y,e-1-x)<3?0.14:0;if(T+d>0.62?i()<0.82:i()<0.02)u(ai.tree,y,x)}let m=new Uint8Array(e*e),M=[l(Math.floor(o),Math.floor(o))];m[M[0]]=1;while(M.length){let x=M.pop(),y=x%e,T=x/e|0;for(let[d,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=y+d,S=T+b,C=l(I,S);if(!c(I,S)||m[C]||r[C])continue;m[C]=1,M.push(C)}}let w=(x)=>{for(let y=-2;y<=2;y++)for(let T=-2;T<=2;T++)if(m[l(Math.floor(x.x)+y,Math.floor(x.y)+T)])return!0;return!1};return f.every((x)=>x.kind!=="beacon"||w(x))?{size:e,seed:n,terrain:s,nodes:a,sites:f.filter((x)=>x.kind==="camp"||w(x))}:null}function ac(e,t,n){for(let i=0;i<50;i++){let s=_d(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Bc="188";var zc=0,Ka=1,kc=2;var pi=1,Hc=2,ji=3,Qi=0,$t=1,kt=2,mi=0,gi=1,Ts=2,ja=3,Qa=4,Gc=5;var es=100,Wc=101,Vc=102,Xc=103,qc=104,Yc=200,$c=201,Zc=202,Jc=203,Kc=204,jc=205,Qc=206,eh=207,th=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,lh=0,ch=1,hh=2,eo=3,uh=4,dh=5,fh=6,ph=7,mh=0,gh=1,_h=2,yn=0,to=1,no=2,io=3,As=4,so=5,ro=6,ao=7;var _i=301,qn=302,Rs=303,Cs=304,ts=1000,Fr=1001,xh=1002,Qt=1003,Or=1004;var oo=1005;var Tt=1006,vh=1007;var Mn=1008;var fn=1009,yh=1010,Mh=1011,Is=1012,lo=1013,Yn=1014,bn=1015,sn=1016,co=1017,ho=1018,xi=1020,bh=35902,Sh=35899,Eh=1021,wh=1022,qt=1023,vi=1026,Nn=1027,Br=1028,uo=1029,yi=1030,fo=1031;var po=1033,zr=33776,kr=33777,Hr=33778,Gr=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,Mo=37496,bo=37488,So=37489,Wr=37490,Eo=37491,wo=37808,To=37809,Ao=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Ho=36495,Go=36283,Wo=36284,Vr=36285,Vo=36286;var Xo=0,Th=1,Mi="",$n="srgb",qo="srgb-linear",Yo="linear",ft="srgb";var Ah=512,Rh=513,Ch=514,$o=515,Ih=516,Ph=517,Zo=518,Jo=519;var Ko=35048;var jo="300 es",Qo=2000;function xd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")vd.Float16Array=Float16Array;function yd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ws(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Lh(){let e=ws("canvas");return e.style.display="block",e}var oc={},Ji=null;function el(...e){let t="THREE."+e.shift();if(Ji)Ji("log",t,...e);else console.log(t,...e)}function Dh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=Dh(e);let t="THREE."+e.shift();if(Ji)Ji("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Be(...e){e=Dh(e);let t="THREE."+e.shift();if(Ji)Ji("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function vn(...e){let t=e.join(" ");if(t in oc)return;oc[t]=!0,Oe(...e)}function Nh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Uh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Un{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lc=1234567,Ss=Math.PI/180,Ki=180/Math.PI;function ns(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[e&255]+Ot[e>>8&255]+Ot[e>>16&255]+Ot[e>>24&255]+"-"+Ot[t&255]+Ot[t>>8&255]+"-"+Ot[t>>16&15|64]+Ot[t>>24&255]+"-"+Ot[n&63|128]+Ot[n>>8&255]+"-"+Ot[n>>16&255]+Ot[n>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function tl(e,t){return(e%t+t)%t}function Md(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function bd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Es(e,t,n){return(1-n)*e+n*t}function Sd(e,t,n,i){return Es(e,t,1-Math.exp(-n*i))}function Ed(e,t=1){return t-Math.abs(tl(e,t*2)-t)}function wd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Td(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Ad(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Rd(e,t){return e+Math.random()*(t-e)}function Cd(e){return e*(0.5-Math.random())}function Id(e){if(e!==void 0)lc=e;let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pd(e){return e*Ss}function Ld(e){return e*Ki}function Dd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Nd(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Ps(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Ud(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),p=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*f,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*f,o*c);break;case"ZXZ":e.set(l*f,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*v,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*v,o*c);break;case"ZYZ":e.set(l*v,l*p,o*u,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Oh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=nl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var il={DEG2RAD:Ss,RAD2DEG:Ki,generateUUID:ns,clamp:$e,euclideanModulo:tl,mapLinear:Md,inverseLerp:bd,lerp:Es,damp:Sd,pingpong:Ed,smoothstep:wd,smootherstep:Td,randInt:Ad,randFloat:Rd,randFloatSpread:Cd,seededRandom:Id,degToRad:Pd,radToDeg:Ld,isPowerOfTwo:Dd,ceilPowerOfTwo:Nd,floorPowerOfTwo:Ps,setQuaternionFromProperEuler:Ud,normalize:Oh,denormalize:Fh};class Ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],f=s[r+0],h=s[r+1],p=s[r+2],v=s[r+3];if(u!==v||o!==f||l!==h||c!==p){let R=o*f+l*h+c*p+u*v;if(R<0)f=-f,h=-h,p=-p,v=-v,R=-R;let g=1-a;if(R<0.9995){let m=Math.acos(R),M=Math.sin(m);g=Math.sin(g*m)/M,a=Math.sin(a*m)/M,o=o*g+f*a,l=l*g+h*a,c=c*g+p*a,u=u*g+v*a}else{o=o*g+f*a,l=l*g+h*a,c=c*g+p*a,u=u*g+v*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],f=s[r+1],h=s[r+2],p=s[r+3];return e[t]=a*p+c*u+o*h-l*f,e[t+1]=o*p+c*f+l*u-a*h,e[t+2]=l*p+c*h+a*f-o*u,e[t+3]=c*p-a*u-o*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),f=o(n/2),h=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=f*c*u+l*h*p,this._y=l*h*u-f*c*p,this._z=l*c*p+f*h*u,this._w=l*c*u-f*h*p;break;case"YXZ":this._x=f*c*u+l*h*p,this._y=l*h*u-f*c*p,this._z=l*c*p-f*h*u,this._w=l*c*u+f*h*p;break;case"ZXY":this._x=f*c*u-l*h*p,this._y=l*h*u+f*c*p,this._z=l*c*p+f*h*u,this._w=l*c*u-f*h*p;break;case"ZYX":this._x=f*c*u-l*h*p,this._y=l*h*u+f*c*p,this._z=l*c*p-f*h*u,this._w=l*c*u+f*h*p;break;case"YZX":this._x=f*c*u+l*h*p,this._y=l*h*u+f*c*p,this._z=l*c*p-f*h*u,this._w=l*c*u-f*h*p;break;case"XZY":this._x=f*c*u-l*h*p,this._y=l*h*u-f*c*p,this._z=l*c*p+f*h*u,this._w=l*c*u+f*h*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],f=n+a+u;if(f>0){let h=0.5/Math.sqrt(f+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ra=new W,cc=new Zt;class He{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],f=n[2],h=n[5],p=n[8],v=i[0],R=i[3],g=i[6],m=i[1],M=i[4],w=i[7],x=i[2],y=i[5],T=i[8];return s[0]=r*v+a*m+o*x,s[3]=r*R+a*M+o*y,s[6]=r*g+a*w+o*T,s[1]=l*v+c*m+u*x,s[4]=l*R+c*M+u*y,s[7]=l*g+c*w+u*T,s[2]=f*v+h*m+p*x,s[5]=f*R+h*M+p*y,s[8]=f*g+h*w+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,f=a*o-c*s,h=l*s-r*o,p=t*u+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*l-c*n)*v,e[2]=(a*n-i*r)*v,e[3]=f*v,e[4]=(c*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=h*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ca=new He,hc=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),uc=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Fd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:hc,fromXYZ:uc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:hc,fromXYZ:uc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ke=Fd();function Dn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Zi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ui;class sl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ui===void 0)Ui=ws("canvas");Ui.width=e.width,Ui.height=e.height;let i=Ui.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Dn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Dn(t[n]/255)*255);else t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Od=0;class Ls{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ia(i[r].image));else s.push(Ia(i[r]))}else s=Ia(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ia(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return sl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Oe("Texture: Unable to serialize Texture."),{}}var Bd=0,Pa=new W;class zt extends Un{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=zt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ns(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=300;zt.DEFAULT_ANISOTROPY=1;class ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],f=o[1],h=o[5],p=o[9],v=o[2],R=o[6],g=o[10];if(Math.abs(c-f)<0.01&&Math.abs(u-v)<0.01&&Math.abs(p-R)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(u+v)<0.1&&Math.abs(p+R)<0.1&&Math.abs(l+h+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,w=(h+1)/2,x=(g+1)/2,y=(c+f)/4,T=(u+v)/4,d=(p+R)/4;if(M>w&&M>x)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=y/n,s=T/n;else if(w>x)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=y/i,s=d/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=T/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((R-p)*(R-p)+(u-v)*(u-v)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(R-p)/m,this.y=(u-v)/m,this.z=(f-c)/m,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rl extends Un{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends rl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class is extends zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class al extends zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class it{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,f,h,p,v,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,f,h,p,v,R)}set(e,t,n,i,s,r,a,o,l,c,u,f,h,p,v,R){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=u,g[14]=f,g[3]=h,g[7]=p,g[11]=v,g[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),r=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*c,h=r*u,p=a*c,v=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+p*l,t[5]=f-v*l,t[9]=-a*o,t[2]=v-f*l,t[6]=p+h*l,t[10]=r*o}else if(e.order==="YXZ"){let f=o*c,h=o*u,p=l*c,v=l*u;t[0]=f+v*a,t[4]=p*a-h,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=r*o}else if(e.order==="ZXY"){let f=o*c,h=o*u,p=l*c,v=l*u;t[0]=f-v*a,t[4]=-r*u,t[8]=p+h*a,t[1]=h+p*a,t[5]=r*c,t[9]=v-f*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let f=r*c,h=r*u,p=a*c,v=a*u;t[0]=o*c,t[4]=p*l-h,t[8]=f*l+v,t[1]=o*u,t[5]=v*l+f,t[9]=h*l-p,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let f=r*o,h=r*l,p=a*o,v=a*l;t[0]=o*c,t[4]=v-f*u,t[8]=p*u+h,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=r*o,h=r*l,p=a*o,v=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=f*u+v,t[5]=r*c,t[9]=h*u-p,t[2]=p*u-h,t[6]=a*c,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,n){let i=this.elements;if(Kt.subVectors(e,t),Kt.lengthSq()===0)Kt.z=1;if(Kt.normalize(),Hn.crossVectors(n,Kt),Hn.lengthSq()===0){if(Math.abs(n.z)===1)Kt.x+=0.0001;else Kt.z+=0.0001;Kt.normalize(),Hn.crossVectors(n,Kt)}return Hn.normalize(),lr.crossVectors(Kt,Hn),i[0]=Hn.x,i[4]=lr.x,i[8]=Kt.x,i[1]=Hn.y,i[5]=lr.y,i[9]=Kt.y,i[2]=Hn.z,i[6]=lr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],f=n[9],h=n[13],p=n[2],v=n[6],R=n[10],g=n[14],m=n[3],M=n[7],w=n[11],x=n[15],y=i[0],T=i[4],d=i[8],b=i[12],I=i[1],S=i[5],C=i[9],P=i[13],L=i[2],N=i[6],z=i[10],V=i[14],O=i[3],se=i[7],q=i[11],ie=i[15];return s[0]=r*y+a*I+o*L+l*O,s[4]=r*T+a*S+o*N+l*se,s[8]=r*d+a*C+o*z+l*q,s[12]=r*b+a*P+o*V+l*ie,s[1]=c*y+u*I+f*L+h*O,s[5]=c*T+u*S+f*N+h*se,s[9]=c*d+u*C+f*z+h*q,s[13]=c*b+u*P+f*V+h*ie,s[2]=p*y+v*I+R*L+g*O,s[6]=p*T+v*S+R*N+g*se,s[10]=p*d+v*C+R*z+g*q,s[14]=p*b+v*P+R*V+g*ie,s[3]=m*y+M*I+w*L+x*O,s[7]=m*T+M*S+w*N+x*se,s[11]=m*d+M*C+w*z+x*q,s[15]=m*b+M*P+w*V+x*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],f=e[10],h=e[14],p=e[3],v=e[7],R=e[11],g=e[15],m=o*h-l*f,M=a*h-l*u,w=a*f-o*u,x=r*h-l*c,y=r*f-o*c,T=r*u-a*c;return t*(v*m-R*M+g*w)-n*(p*m-R*x+g*y)+i*(p*M-v*x+g*T)-s*(p*w-v*y+R*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],f=e[10],h=e[11],p=e[12],v=e[13],R=e[14],g=e[15],m=t*a-n*r,M=t*o-i*r,w=t*l-s*r,x=n*o-i*a,y=n*l-s*a,T=i*l-s*o,d=c*v-u*p,b=c*R-f*p,I=c*g-h*p,S=u*R-f*v,C=u*g-h*v,P=f*g-h*R,L=m*P-M*C+w*S+x*I-y*b+T*d;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=(a*P-o*C+l*S)*N,e[1]=(i*C-n*P-s*S)*N,e[2]=(v*T-R*y+g*x)*N,e[3]=(f*y-u*T-h*x)*N,e[4]=(o*I-r*P-l*b)*N,e[5]=(t*P-i*I+s*b)*N,e[6]=(R*w-p*T-g*M)*N,e[7]=(c*T-f*w+h*M)*N,e[8]=(r*C-a*I+l*d)*N,e[9]=(n*I-t*C-s*d)*N,e[10]=(p*y-v*w+g*m)*N,e[11]=(u*w-c*y-h*m)*N,e[12]=(a*b-r*S-o*d)*N,e[13]=(t*S-n*b+i*d)*N,e[14]=(v*M-p*x-R*m)*N,e[15]=(c*x-u*M+f*m)*N,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,f=s*l,h=s*c,p=s*u,v=r*c,R=r*u,g=a*u,m=o*l,M=o*c,w=o*u,{x,y,z:T}=n;return i[0]=(1-(v+g))*x,i[1]=(h+w)*x,i[2]=(p-M)*x,i[3]=0,i[4]=(h-w)*y,i[5]=(1-(f+g))*y,i[6]=(R+m)*y,i[7]=0,i[8]=(p+M)*T,i[9]=(R-m)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Fi.set(i[0],i[1],i[2]).length(),a=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;cn.copy(this);let l=1/r,c=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),p,v;if(o)p=s/(r-s),v=r*s/(r-s);else if(a===2000)p=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),p,v;if(o)p=1/(r-s),v=r/(r-s);else if(a===2000)p=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Fi=new W,cn=new it,zd=new W(0,0,0),kd=new W(1,1,1),Hn=new W,lr=new W,Kt=new W,dc=new it,fc=new Zt;class Vt{constructor(e=0,t=0,n=0,i=Vt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],f=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(f,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vt.DEFAULT_ORDER="XYZ";class Xr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Hd=0,pc=new W,Oi=new Zt,Tn=new it,cr=new W,_s=new W,Gd=new W,Wd=new Zt,mc=new W(1,0,0),gc=new W(0,1,0),_c=new W(0,0,1),xc={type:"added"},Vd={type:"removed"},Bi={type:"childadded",child:null},La={type:"childremoved",child:null},Da=!0,Na=!0;class Xt extends Un{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();let e=new W,t=new Vt,n=new Zt,i=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new He}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Da,this.matrixWorldAutoUpdate=Na,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(mc,e)}rotateY(e){return this.rotateOnAxis(gc,e)}rotateZ(e){return this.rotateOnAxis(_c,e)}translateOnAxis(e,t){return pc.copy(e).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mc,e)}translateY(e){return this.translateOnAxis(gc,e)}translateZ(e){return this.translateOnAxis(_c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)cr.copy(e);else cr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(_s,cr,this.up);else Tn.lookAt(cr,_s,this.up);if(this.quaternion.setFromRotationMatrix(Tn),i)Tn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Oi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Be("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null;else Be("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vd),La.child=e,this.dispatchEvent(La),La.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),f=r(e.skeletons),h=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(f.length>0)n.skeletons=f;if(h.length>0)n.animations=h;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Da}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Da=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na=e}}Xt.DEFAULT_UP=new W(0,1,0);class Xn extends Xt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Xd={type:"move"};class Ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let R=t.getJointPose(v,n),g=this._getHandJoint(l,v);if(R!==null)g.matrix.fromArray(R.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=R.radius;g.visible=R!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),h=0.02,p=0.005;if(l.inputState.pinching&&f>h+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=h-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Xd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},li={h:0,s:0,l:0};function Ua(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=tl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ua(r,s,e+0.3333333333333333),this.g=Ua(r,s,e),this.b=Ua(r,s,e-0.3333333333333333)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Bh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Oe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Bt.copy(this),t);let{r:n,g:i,b:s}=Bt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(Bt.copy(this),e);let{r:t,g:n,b:i}=Bt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(hn),e.getHSL(li),hn.s===0)hn.h=li.h;if(li.s===0)li.h=hn.h;let n=Es(hn.h,li.h,t),i=Es(hn.s,li.s,t),s=Es(hn.l,li.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Bt=new Pe;Pe.NAMES=Bh;class qr extends Xt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var un=new W,An=new W,Fa=new W,Rn=new W,zi=new W,ki=new W,vc=new W,Oa=new W,Ba=new W,za=new W,ka=new ht,Ha=new ht,Ga=new ht;class Pn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),An.subVectors(n,t),Fa.subVectors(e,t);let r=un.dot(un),a=un.dot(An),o=un.dot(Fa),l=An.dot(An),c=An.dot(Fa),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,h=(l*o-a*c)*f,p=(r*c-a*o)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Rn)===null)return!1;return Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Rn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Rn.x),o.addScaledVector(r,Rn.y),o.addScaledVector(a,Rn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return ka.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),ka.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ka,s.x),r.addScaledVector(Ha,s.y),r.addScaledVector(Ga,s.z),r}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),An.subVectors(e,t),un.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),An.subVectors(this.a,this.b),un.cross(An).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;zi.subVectors(i,n),ki.subVectors(s,n),Oa.subVectors(e,n);let o=zi.dot(Oa),l=ki.dot(Oa);if(o<=0&&l<=0)return t.copy(n);Ba.subVectors(e,i);let c=zi.dot(Ba),u=ki.dot(Ba);if(c>=0&&u<=c)return t.copy(i);let f=o*u-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(zi,r);za.subVectors(e,s);let h=zi.dot(za),p=ki.dot(za);if(p>=0&&h<=p)return t.copy(s);let v=h*l-o*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ki,a);let R=c*p-h*u;if(R<=0&&u-c>=0&&h-p>=0)return vc.subVectors(s,i),a=(u-c)/(u-c+(h-p)),t.copy(i).addScaledVector(vc,a);let g=1/(R+v+f);return r=v*g,a=f*g,t.copy(n).addScaledVector(zi,r).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fn{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();hr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();hr.copy(n.boundingBox)}hr.applyMatrix4(e.matrixWorld),this.union(hr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(xs),ur.subVectors(this.max,xs),Hi.subVectors(e.a,xs),Gi.subVectors(e.b,xs),Wi.subVectors(e.c,xs),!Wa(qd,Hi,Gi,Wi,ur))return!1;Gn.subVectors(Gi,Hi),Wn.subVectors(Wi,Gi),ci.subVectors(Hi,Wi);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ci.z,ci.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ci.z,0,-ci.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ci.y,ci.x,0];if(!Wa(t,Hi,Gi,Wi,ur))return!1;return dr.crossVectors(Gn,Wn),t=[dr.x,dr.y,dr.z],Wa(t,Hi,Gi,Wi,ur)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Cn=[new W,new W,new W,new W,new W,new W,new W,new W],dn=new W,hr=new Fn,Hi=new W,Gi=new W,Wi=new W,Gn=new W,Wn=new W,ci=new W,xs=new W,ur=new W,dr=new W,hi=new W,qd=[1,0,0,0,1,0,0,0,1];function Wa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){hi.fromArray(e,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=n.dot(hi),u=i.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var St=new W,fr=new Ge,Yd=0;class vt extends Un{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?nl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oh(e,this.array)}}class Yr extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $r extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var $d=new Fn,vs=new W,Va=new W;class Sn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else $d.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Va)),this.expandByPoint(vs.copy(e.center).sub(Va));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Zd=0,tn=new it,Xa=new Xt,Vi=new W,jt=new Fn,ys=new Fn,gn=new W,pr=new W,mr=new W;class _t extends Un{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((xd(e))?$r:Yr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(jt.setFromBufferAttribute(s),this.morphTargetsRelative)pr.addVectors(this.boundingBox.min,jt.min),mr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr);else this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Sn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ys.setFromBufferAttribute(a),this.morphTargetsRelative)pr.addVectors(jt.min,ys.min),mr.addVectors(jt.max,ys.max),jt.expandByPoint(pr),jt.expandByPoint(mr);else jt.expandByPoint(ys.min),jt.expandByPoint(ys.max)}jt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(gn.fromBufferAttribute(a,l),o)Vi.fromBufferAttribute(e,l),gn.add(Vi);i=Math.max(i,n.distanceToSquared(gn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new W,o[b]=new W;let c=new W,u=new W,f=new W,h=new Ge,p=new Ge,v=new Ge,R=new W,g=new W;function m(b,I,S){l[b]=l[I]=l[S]=1,c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,S),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,I),v.fromBufferAttribute(s,S),u.sub(c),f.sub(c),p.sub(h),v.sub(h);let C=1/(p.x*v.y-v.x*p.y);if(!isFinite(C))return;R.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(C),a[b].add(R),a[I].add(R),a[S].add(R),o[b].add(g),o[I].add(g),o[S].add(g)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let b=0,I=M.length;b<I;++b){let S=M[b],{start:C,count:P}=S;for(let L=C,N=Math.min(e.count,C+P);L<N;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new W,x=new W,y=new W,T=new W;function d(b){y.fromBufferAttribute(i,b),T.copy(y);let I=a[b];if(w.copy(I),w.sub(y.multiplyScalar(y.dot(I))).normalize(),w.lengthSq()===0){if(Math.abs(T.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(T,w).normalize()}x.crossVectors(T,I);let C=x.dot(o[b])<0?-1:1;r.setXYZW(b,w.x,w.y,w.z,C)}for(let b=0,I=n.count;b<I;++b)if(l[b])d(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new W,s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),v=e.getX(f+1),R=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,R),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,R),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,f=new l.constructor(o.length*c),h=0,p=0;for(let v=0,R=o.length;v<R;v++){if(a.isInterleavedBufferAttribute)h=o[v]*a.data.stride+a.offset;else h=o[v]*c;for(let g=0;g<c;g++)f[p++]=l[h++]}return new vt(f,c,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new _t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let f=l[c],h=e(f,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,f=l.length;u<f;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,h=u.length;f<h;f++)c.push(u[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var qa=new W,Jd=new W,Kd=new He;class xn{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qa.subVectors(n,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qa),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kd.getNormalMatrix(e),i=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var jd=0;class On extends Un{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Pe().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new xn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ge().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var In=new W,Ya=new W,gr=new W,_r=new W;class Zr{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ya.copy(e).add(t).multiplyScalar(0.5),gr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Ya);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(gr),a=_r.dot(this.direction),o=-_r.dot(gr),l=_r.lengthSq(),c=Math.abs(1-r*r),u,f,h,p;if(c>0)if(u=r*o-a,f=r*a-o,p=s*c,u>=0)if(f>=-p)if(f<=p){let v=1/c;u*=v,f*=v,h=u*(u+r*f+2*a)+f*(r*u+f+2*o)+l}else f=s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*o)+l;else f=-s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*o)+l;else if(f<=-p)u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+f*(f+2*o)+l;else if(f<=p)u=0,f=Math.min(Math.max(-s,-o),s),h=f*(f+2*o)+l;else u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+f*(f+2*o)+l;else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Ya).addScaledVector(gr,f);return h}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u;else a=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,f=e.y-r.y,h=e.z-r.z,p=t.x-r.x,v=t.y-r.y,R=t.z-r.z,g=n.x-r.x,m=n.y-r.y,M=n.z-r.z,w=Math.abs(o),x=Math.abs(l),y=Math.abs(c),T,d,b,I,S,C,P,L,N,z,V,O;if(w>=x&&w>=y)if(b=o,C=u,N=p,O=g,o>=0)T=l,d=c,I=f,S=h,P=v,L=R,z=m,V=M;else T=c,d=l,I=h,S=f,P=R,L=v,z=M,V=m;else if(x>=y)if(b=l,C=f,N=v,O=m,l>=0)T=c,d=o,I=h,S=u,P=R,L=p,z=M,V=g;else T=o,d=c,I=u,S=h,P=p,L=R,z=g,V=M;else if(b=c,C=h,N=R,O=M,c>=0)T=o,d=l,I=u,S=f,P=p,L=v,z=g,V=m;else T=l,d=o,I=f,S=u,P=v,L=p,z=m,V=g;if(b===0)return null;let se=T/b,q=d/b,ie=1/b,_e=I-se*C,pe=S-q*C,ae=P-se*N,de=L-q*N,we=z-se*O,Re=V-q*O,De=we*de-Re*ae,Te=_e*Re-pe*we,Ve=ae*pe-de*_e;if(i){if(De<0||Te<0||Ve<0)return null}else if((De<0||Te<0||Ve<0)&&(De>0||Te>0||Ve>0))return null;let We=De+Te+Ve;if(We===0)return null;let ke=ie*(De*C+Te*N+Ve*O);if(We>0?ke<0:ke>0)return null;return this.at(ke/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ns extends On{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var yc=new it,ui=new Zr,xr=new Sn,Mc=new W,vr=new W,yr=new W,Mr=new W,bc=new W,Sc=new W,Ec=new W,br=new Ge,Sr=new Ge,Er=new Ge,$a=new ht,wr=new ht,wc=new W,Tr=new W;class Yt extends Xt{constructor(e=new _t,t=new Ns){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if($a.fromBufferAttribute(r[l],t),a)wr.addScaledVector($a,u);else wr.addScaledVector($a.sub(n),u)}n.add(wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(xr.copy(n.boundingSphere),xr.applyMatrix4(s),ui.copy(e.ray).recast(e.near),xr.containsPoint(ui.origin)===!1){if(ui.intersectSphere(xr,Mc)===null)return;if(ui.origin.distanceToSquared(Mc)>(e.far-e.near)**2)return}if(yc.copy(s).invert(),ui.copy(e.ray).applyMatrix4(yc),n.boundingBox!==null){if(ui.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ui)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:f,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){let R=f[p],g=r[R.materialIndex],m=Math.max(R.start,h.start),M=Math.min(a.count,Math.min(R.start+R.count,h.start+h.count));for(let w=m,x=M;w<x;w+=3){let y=a.getX(w),T=a.getX(w+1),d=a.getX(w+2);if(i=Ar(this,g,e,n,l,c,u,y,T,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let R=p,g=v;R<g;R+=3){let m=a.getX(R),M=a.getX(R+1),w=a.getX(R+2);if(i=Ar(this,r,e,n,l,c,u,m,M,w),i)i.faceIndex=Math.floor(R/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){let R=f[p],g=r[R.materialIndex],m=Math.max(R.start,h.start),M=Math.min(o.count,Math.min(R.start+R.count,h.start+h.count));for(let w=m,x=M;w<x;w+=3){let y=w,T=w+1,d=w+2;if(i=Ar(this,g,e,n,l,c,u,y,T,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let p=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let R=p,g=v;R<g;R+=3){let m=R,M=R+1,w=R+2;if(i=Ar(this,r,e,n,l,c,u,m,M,w),i)i.faceIndex=Math.floor(R/3),t.push(i)}}}}function Qd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Tr.copy(o),Tr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tr);if(c<n.near||c>n.far)return null;return{distance:c,point:Tr.clone(),object:e}}function Ar(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,vr),e.getVertexAttribute("position",l,yr),e.getVertexAttribute("position",c,Mr);let u=Qd(e,t,n,i,vr,yr,Mr,wc);if(u){let f=new W;if(Pn.getBarycoord(wc,vr,yr,Mr,f),s)e.getVertexAttribute("uv",o,br),e.getVertexAttribute("uv",l,Sr),e.getVertexAttribute("uv",c,Er),u.uv=new Ge().addScaledVector(br,f.x).addScaledVector(Sr,f.y).addScaledVector(Er,f.z);if(r)e.getVertexAttribute("uv1",o,br),e.getVertexAttribute("uv1",l,Sr),e.getVertexAttribute("uv1",c,Er),u.uv1=new Ge().addScaledVector(br,f.x).addScaledVector(Sr,f.y).addScaledVector(Er,f.z);if(a){if(e.getVertexAttribute("normal",o,bc),e.getVertexAttribute("normal",l,Sc),e.getVertexAttribute("normal",c,Ec),u.normal=new W().addScaledVector(bc,f.x).addScaledVector(Sc,f.y).addScaledVector(Ec,f.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new W,materialIndex:0};Pn.getNormal(vr,yr,Mr,h.normal),u.face=h,u.barycoord=f}return u}class pn extends zt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,f){super(null,r,a,o,l,c,i,s,u,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn extends vt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Xi=new it,Tc=new it,Rr=[],Ac=new Fn,ef=new it,Ms=new Yt,bs=new Sn;class ss extends Yt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ef)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Fn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Ac.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Ac)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Sn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),bs.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Xi),Tc.multiplyMatrices(n,Xi),Ms.matrixWorld=Tc,Ms.raycast(e,Rr);for(let r=0,a=Rr.length;r<a;r++){let o=Rr[r];o.instanceId=s,o.object=this,t.push(o)}Rr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new pn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var di=new Sn,tf=new Ge(0.5,0.5),Cr=new W;class fi{constructor(e=new xn,t=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],p=s[8],v=s[9],R=s[10],g=s[11],m=s[12],M=s[13],w=s[14],x=s[15];if(i[0].setComponents(l-r,h-c,g-p,x-m).normalize(),i[1].setComponents(l+r,h+c,g+p,x+m).normalize(),i[2].setComponents(l+a,h+u,g+v,x+M).normalize(),i[3].setComponents(l-a,h-u,g-v,x-M).normalize(),n)i[4].setComponents(o,f,R,w).normalize(),i[5].setComponents(l-o,h-f,g-R,x-w).normalize();else if(i[4].setComponents(l-o,h-f,g-R,x-w).normalize(),t===2000)i[5].setComponents(l+o,h+f,g+R,x+w).normalize();else if(t===2001)i[5].setComponents(o,f,R,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=tf.distanceTo(e.center);return di.radius=0.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cr.x=i.normal.x>0?e.max.x:e.min.x,Cr.y=i.normal.y>0?e.max.y:e.min.y,Cr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Rc=new it;class Jr{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Rc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new fi;n[i].setFromProjectionMatrix(Rc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new fi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Jr().copy(this)}}class ol extends On{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Cc=new it,Ja=new Zr,Ir=new Sn,Pr=new W;class Us extends Xt{constructor(e=new _t,t=new ol){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Ir.radius+=s,e.ray.intersectsSphere(Ir)===!1)return;Cc.copy(i).invert(),Ja.copy(e.ray).applyMatrix4(Cc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let p=f,v=h;p<v;p++){let R=l.getX(p);Pr.fromBufferAttribute(u,R),Ic(Pr,R,o,i,e,t,this)}}else{let f=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let p=f,v=h;p<v;p++)Pr.fromBufferAttribute(u,p),Ic(Pr,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ic(e,t,n,i,s,r,a){let o=Ja.distanceSqToPoint(e);if(o<n){let l=new W;Ja.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Kr extends zt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zn extends zt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jr extends Zn{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qr extends zt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jn extends _t{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2));function p(v,R,g,m,M,w,x,y,T,d,b){let I=w/T,S=x/d,C=w/2,P=x/2,L=y/2,N=T+1,z=d+1,V=0,O=0,se=new W;for(let q=0;q<z;q++){let ie=q*S-P;for(let _e=0;_e<N;_e++){let pe=_e*I-C;se[v]=pe*m,se[R]=ie*M,se[g]=L,l.push(se.x,se.y,se.z),se[v]=0,se[R]=0,se[g]=y>0?1:-1,c.push(se.x,se.y,se.z),u.push(_e/T),u.push(1-q/d),V+=1}}for(let q=0;q<d;q++)for(let ie=0;ie<T;ie++){let _e=f+ie+N*q,pe=f+ie+N*(q+1),ae=f+(ie+1)+N*(q+1),de=f+(ie+1)+N*q;o.push(_e,pe,de),o.push(pe,ae,de),O+=6}a.addGroup(h,O,b),h+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rs extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new W,c=new Ge;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,f=3;u<=t;u++,f+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bi extends _t{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],f=[],h=[],p=0,v=[],R=n/2,g=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(h,2));function m(){let w=new W,x=new W,y=0,T=(t-e)/n;for(let d=0;d<=s;d++){let b=[],I=d/s,S=I*(t-e)+e;for(let C=0;C<=i;C++){let P=C/i,L=P*o+a,N=Math.sin(L),z=Math.cos(L);x.x=S*N,x.y=-I*n+R,x.z=S*z,u.push(x.x,x.y,x.z),w.set(N,T,z).normalize(),f.push(w.x,w.y,w.z),h.push(P,1-I),b.push(p++)}v.push(b)}for(let d=0;d<i;d++)for(let b=0;b<s;b++){let I=v[b][d],S=v[b+1][d],C=v[b+1][d+1],P=v[b][d+1];if(e>0||b!==0)c.push(I,S,P),y+=3;if(t>0||b!==s-1)c.push(S,C,P),y+=3}l.addGroup(g,y,0),g+=y}function M(w){let x=p,y=new Ge,T=new W,d=0,b=w===!0?e:t,I=w===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,R*I,0),f.push(0,I,0),h.push(0.5,0.5),p++;let S=p;for(let C=0;C<=i;C++){let L=C/i*o+a,N=Math.cos(L),z=Math.sin(L);T.x=b*z,T.y=R*I,T.z=b*N,u.push(T.x,T.y,T.z),f.push(0,I,0),y.x=N*0.5+0.5,y.y=z*0.5*I+0.5,h.push(y.x,y.y),p++}for(let C=0;C<i;C++){let P=x+C,L=S+C;if(w===!0)c.push(L,L+1,P);else c.push(L+1,L,P);d+=3}l.addGroup(g,d,w===!0?1:2),g+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kn extends bi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Kn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ea extends _t{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let M=new W,w=new W,x=new W;for(let y=0;y<t.length;y+=3)h(t[y+0],M),h(t[y+1],w),h(t[y+2],x),o(M,w,x,m)}function o(m,M,w,x){let y=x+1,T=[];for(let d=0;d<=y;d++){T[d]=[];let b=m.clone().lerp(w,d/y),I=M.clone().lerp(w,d/y),S=y-d;for(let C=0;C<=S;C++)if(C===0&&d===y)T[d][C]=b;else T[d][C]=b.clone().lerp(I,C/S)}for(let d=0;d<y;d++)for(let b=0;b<2*(y-d)-1;b++){let I=Math.floor(b/2);if(b%2===0)f(T[d][I+1]),f(T[d+1][I]),f(T[d][I]);else f(T[d][I+1]),f(T[d+1][I+1]),f(T[d+1][I])}}function l(m){let M=new W;for(let w=0;w<s.length;w+=3)M.x=s[w+0],M.y=s[w+1],M.z=s[w+2],M.normalize().multiplyScalar(m),s[w+0]=M.x,s[w+1]=M.y,s[w+2]=M.z}function c(){let m=new W;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];let w=R(m)/2/Math.PI+0.5,x=g(m)/Math.PI+0.5;r.push(w,1-x)}p(),u()}function u(){for(let m=0;m<r.length;m+=6){let M=r[m+0],w=r[m+2],x=r[m+4],y=Math.max(M,w,x),T=Math.min(M,w,x);if(y>0.9&&T<0.1){if(M<0.2)r[m+0]+=1;if(w<0.2)r[m+2]+=1;if(x<0.2)r[m+4]+=1}}}function f(m){s.push(m.x,m.y,m.z)}function h(m,M){let w=m*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function p(){let m=new W,M=new W,w=new W,x=new W,y=new Ge,T=new Ge,d=new Ge;for(let b=0,I=0;b<s.length;b+=9,I+=6){m.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),w.set(s[b+6],s[b+7],s[b+8]),y.set(r[I+0],r[I+1]),T.set(r[I+2],r[I+3]),d.set(r[I+4],r[I+5]),x.copy(m).add(M).add(w).divideScalar(3);let S=R(x);v(y,I+0,m,S),v(T,I+2,M,S),v(d,I+4,w,S)}}function v(m,M,w,x){if(x<0&&m.x===1)r[M]=m.x-1;if(w.x===0&&w.z===0)r[M]=x/2/Math.PI+0.5}function R(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.vertices,e.indices,e.radius,e.detail)}}class Fs extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class Os extends _t{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,f=t/o,h=[],p=[],v=[],R=[];for(let g=0;g<c;g++){let m=g*f-r;for(let M=0;M<l;M++){let w=M*u-s;p.push(w,-m,0),v.push(0,0,1),R.push(M/a),R.push(1-g/o)}}for(let g=0;g<o;g++)for(let m=0;m<a;m++){let M=m+l*g,w=m+l*(g+1),x=m+1+l*(g+1),y=m+1+l*g;h.push(M,w,y),h.push(w,x,y)}this.setIndex(h),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class as extends _t{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,f=(t-e)/i,h=new W,p=new Ge;for(let v=0;v<=i;v++){for(let R=0;R<=n;R++){let g=s+R/n*r;h.x=u*Math.cos(g),h.y=u*Math.sin(g),o.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,c.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){let R=v*(n+1);for(let g=0;g<n;g++){let m=g+R,M=m,w=m+n+1,x=m+n+2,y=m+1;a.push(M,w,y),a.push(w,x,y)}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Si extends _t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new W,f=new W,h=[],p=[],v=[],R=[];for(let g=0;g<=n;g++){let m=[],M=g/n,w=r+M*a,x=e*Math.cos(w),y=Math.sqrt(e*e-x*x),T=0;if(g===0&&r===0)T=0.5/t;else if(g===n&&o===Math.PI)T=-0.5/t;for(let d=0;d<=t;d++){let b=d/t,I=i+b*s;u.x=-y*Math.cos(I),u.y=x,u.z=y*Math.sin(I),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),R.push(b+T,1-M),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){let M=c[g][m+1],w=c[g][m],x=c[g+1][m],y=c[g+1][m+1];if(g!==0||r>0)h.push(M,w,y);if(g!==n-1||o<Math.PI)h.push(w,x,y)}this.setIndex(h),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ei(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Pc(s))if(s.isRenderTargetTexture)Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Ht(e){let t={};for(let n=0;n<e.length;n++){let i=Ei(e[n]);for(let s in i)t[s]=i[s]}return t}function Pc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ll(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ke.workingColorSpace}var zh={clone:Ei,merge:Ht},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends On{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class cl extends Pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bs extends On{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ta extends On{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class os extends On{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hl extends On{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function qi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Lr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class wi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ul extends wi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),v=p*p,R=v*p,g=-f*R+2*f*v-f*p,m=(1+f)*R+(-1.5-2*f)*v+(-0.5+f)*p+1,M=(-1-h)*R+(1.5+h)*v+0.5*p,w=h*R-h*v;for(let x=0;x!==a;++x)s[x]=g*r[c+x]+m*r[l+x]+M*r[o+x]+w*r[u+x];return s}}class dl extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*u+r[o+f]*c;return s}}class fl extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class pl extends wi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(i-t),v=1-p;for(let R=0;R!==a;++R)s[R]=r[l+R]*v+r[o+R]*p;return s}let f=a*2,h=e-1;for(let p=0;p!==a;++p){let v=r[l+p],R=r[o+p],g=h*f+p*2,m=u[g],M=u[g+1],w=e*f+p*2,x=c[w],y=c[w+1],T=of(n,t,m,x,i);s[p]=kh(T,v,M,y,R)}return s}}function kh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function af(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function of(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=kh(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=af(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Lr(e.settings))n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Lr(this.settings))Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Lr(this.settings))Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Be("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Be("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Be("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Be("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(yd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,f=u-n,h=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[h+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,f=r*n;for(let h=0;h!==n;++h)t[f+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Lr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Dc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ti extends an{constructor(e,t,n){super(e,t,n)}}Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=2300;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class ml extends an{constructor(e,t,n,i){super(e,t,n,i)}}ml.prototype.ValueTypeName="color";class gl extends an{constructor(e,t,n,i){super(e,t,n,i)}}gl.prototype.ValueTypeName="number";class _l extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Zt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class na extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}}na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;class Ai extends an{constructor(e,t,n){super(e,t,n)}}Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=2300;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;class xl extends an{constructor(e,t,n,i){super(e,t,n,i)}}xl.prototype.ValueTypeName="vector";class vl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let h=l[u],p=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Hh=new vl;class yl{constructor(e){if(this.manager=e!==void 0?e:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}yl.DEFAULT_MATERIAL_NAME="__DEFAULT";class zs extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ia extends zs{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Za=new it,Nc=new W,Uc=new W;class sa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Za,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Dr=new W,Nr=new Zt,_n=new W;class ra extends Xt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Dr,Nr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Dr,Nr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Dr,Nr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Dr,Nr,_n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Vn=new W,Fc=new Ge,Oc=new Ge;class Wt extends ra{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Ss*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Fc,Oc),t.subVectors(Oc,Fc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Gh extends sa{constructor(){super(new Wt(90,1,0.5,500));this.isPointLightShadow=!0}}class ks extends zs{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class aa extends ra{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Wh extends sa{constructor(){super(new aa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class oa extends zs{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class la extends _t{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Yi=-90,$i=1;class Hs extends Xt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Yi,$i,e,t);i.layers=this.layers,this.add(i);let s=new Wt(Yi,$i,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Yi,$i,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Yi,$i,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Yi,$i,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Yi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let R=!1;if(e.isWebGLRenderer===!0)R=e.state.buffers.depth.getReversed();else R=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),R&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ml extends Wt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var bl="\\[\\]\\.:\\/",lf=new RegExp("["+bl+"]","g"),Sl="[^"+bl+"]",cf="[^"+bl.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",Sl),uf=/(WCOD+)?/.source.replace("WCOD",cf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),pf=new RegExp("^"+hf+uf+df+ff+"$"),mf=["material","materials","bones","map"],Ur=["__proto__","constructor","prototype"];class Vh{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new lt(e,t,n);else return new lt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=pf.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(mf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=lt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ur.includes(n)||Ur.includes(t.objectIndex)||Ur.includes(i)||Ur.includes(s)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=Vh;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);class Xh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Ln=gf();function gf(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function _f(e){if(Math.abs(e)>65504)Oe("DataUtils.toHalfFloat(): Value out of range.");e=$e(e,-65504,65504),Ln.floatView[0]=e;let t=Ln.uint32View[0],n=t>>23&511;return Ln.baseTable[n]+((t&8388607)>>Ln.shiftTable[n])}function xf(e){let t=e>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(e&1023)]+Ln.exponentTable[t],Ln.floatView[0]}class Gs{static toHalfFloat(e){return _f(e)}static fromHalfFloat(e){return xf(e)}}function El(e,t,n,i){let s=vf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Oe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function fu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function yf(e){let t=new WeakMap;function n(l,c){let{array:u,usage:f}=l,h=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:f,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let v=1;v<h.length;v++){let R=h[p],g=h[v];if(g.start<=R.start+R.count+1)R.count=Math.max(R.count,g.start+g.count-R.start);else++p,h[p]=g}h.length=p+1;for(let v=0,R=h.length;v<R;v++){let g=h[v];e.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ANISOTROPY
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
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
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Mf,alphahash_pars_fragment:bf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:wf,alphatest_pars_fragment:Tf,aomap_fragment:Af,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:If,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:Nf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:zf,color_fragment:kf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Wf,common:Vf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:$f,emissivemap_pars_fragment:Zf,colorspace_fragment:Jf,colorspace_pars_fragment:Kf,envmap_fragment:jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:Mp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Np,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:$p,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:_m,uv_vertex:xm,worldpos_vertex:vm,background_vert:ym,background_frag:Mm,backgroundCube_vert:bm,backgroundCube_frag:Sm,cube_vert:Em,cube_frag:wm,depth_vert:Tm,depth_frag:Am,distance_vert:Rm,distance_frag:Cm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Nm,meshbasic_frag:Um,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Hm,meshphong_vert:Gm,meshphong_frag:Wm,meshphysical_vert:Vm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:$m,points_frag:Zm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm};class fa extends rn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Kr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:mi});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),a=t.minFilter;if(t.minFilter===Mn)t.minFilter=Tt;return new Hs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Rl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Yt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===_i||e.mapping===qn){if(this._cubemapMaterial===null)this._cubemapMaterial=Yh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=qh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Yh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ua(e,t,n){return new fa(e,{minFilter:Mn,generateMipmaps:t,type:sn,colorSpace:qo,depthBuffer:n})}function ls(e,t,n){return new Pt({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:n,side:$t,blending:mi,depthTest:!1,depthWrite:!1})}function qh(e){return ls(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yh(e){return ls(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e0=256,$h=256,t0=512;class pu{constructor(e){this._cubeMapGenerator=new Rl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ps(6/s),16),e0),a=Math.min(2*r,$h),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ua(r,!1,!1),n.texture.minFilter=Tt;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=n0();let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===_i||e.mapping===qn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ps(i),$h),t0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ua(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function n0(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},wn={basic:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ht([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ht([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ht([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ht([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ht([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ht([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Ht([be.common,be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Ht([be.lights,be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};wn.physical={uniforms:Ht([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var ca={r:0,b:0,g:0},i0=new it,mu=new He;mu.set(-1,0,0,0,1,0,0,0,1);function s0(e,t,n,i,s,r){let a=new Pe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,v=null;function R(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let d=T.mapping;if((d===_i||d===qn||d===Rs||d===Cs)&&y.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=g(y);else T=t.get(T)}return T}function g(y){let T=y.background,d=p.get(y);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(y,d);let b=y.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==b){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(v===null)v=new pu(e);if(d.renderTarget=v.fromTexture(T,b,d.renderTarget),d.texture!==T){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);T.addEventListener("dispose",d.onTextureDispose),d.texture=T}d.version=T.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function m(y){let T=!1,d=R(y);if(d===null)w(a,o);else if(d&&d.isColor)w(d,1),T=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(y,T){let d=R(T);if(d&&d.isCubeTexture){if(c===void 0)c=new Yt(new Jn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ei(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(mu);if(c.material.toneMapped=Ke.getTransfer(d.colorSpace)!==ft,u!==d||f!==d.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=d,f=d.version,h=e.toneMapping;c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Yt(new Os(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ei(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(d.colorSpace)!==ft,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),u!==d||f!==d.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=d,f=d.version,h=e.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}}function w(y,T){y.getRGB(ca,ll(e)),n.buffers.color.setClear(ca.r,ca.g,ca.b,T,r)}function x(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,v!==null)v.dispose(),v=null}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,w(a,o)},render:m,addToRenderList:M,dispose:x}}function r0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(C,P,L,N,z){let V=!1,O=f(C,N,L,P);if(r!==O)r=O,c(r.object);if(V=p(C,N,L,z),V)v(C,N,L,z);if(z!==null)t.update(z,e.ELEMENT_ARRAY_BUFFER);if(V||a){if(a=!1,x(C,P,L,N),z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function u(C){return e.deleteVertexArray(C)}function f(C,P,L,N){let z=N.wireframe===!0,V=i[P.id];if(V===void 0)V={},i[P.id]=V;let O=C.isInstancedMesh===!0?C.id:0,se=V[O];if(se===void 0)se={},V[O]=se;let q=se[L.id];if(q===void 0)q={},se[L.id]=q;let ie=q[z];if(ie===void 0)ie=h(l()),q[z]=ie;return ie}function h(C){let P=[],L=[],N=[];for(let z=0;z<n;z++)P[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,P,L,N){let z=r.attributes,V=P.attributes,O=0,se=L.getAttributes();for(let q in se)if(se[q].location>=0){let _e=z[q],pe=V[q];if(pe===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)pe=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)pe=C.instanceColor}if(_e===void 0)return!0;if(_e.attribute!==pe)return!0;if(pe&&_e.data!==pe.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==N)return!0;return!1}function v(C,P,L,N){let z={},V=P.attributes,O=0,se=L.getAttributes();for(let q in se)if(se[q].location>=0){let _e=V[q];if(_e===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)_e=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)_e=C.instanceColor}let pe={};if(pe.attribute=_e,_e&&_e.data)pe.data=_e.data;z[q]=pe,O++}r.attributes=z,r.attributesNum=O,r.index=N}function R(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function g(C){m(C,0)}function m(C,P){let L=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;if(L[C]=1,N[C]===0)e.enableVertexAttribArray(C),N[C]=1;if(z[C]!==P)e.vertexAttribDivisor(C,P),z[C]=P}function M(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)if(P[L]!==C[L])e.disableVertexAttribArray(L),P[L]=0}function w(C,P,L,N,z,V,O){if(O===!0)e.vertexAttribIPointer(C,P,L,z,V);else e.vertexAttribPointer(C,P,L,N,z,V)}function x(C,P,L,N){R();let z=N.attributes,V=L.getAttributes(),O=P.defaultAttributeValues;for(let se in V){let q=V[se];if(q.location>=0){let ie=z[se];if(ie===void 0){if(se==="instanceMatrix"&&C.instanceMatrix)ie=C.instanceMatrix;if(se==="instanceColor"&&C.instanceColor)ie=C.instanceColor}if(ie!==void 0){let _e=ie.normalized,pe=ie.itemSize,ae=t.get(ie);if(ae===void 0)continue;let{buffer:de,type:we,bytesPerElement:Re}=ae,De=we===e.INT||we===e.UNSIGNED_INT||ie.gpuType===lo;if(ie.isInterleavedBufferAttribute){let Te=ie.data,Ve=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,We=ie.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke,Te.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke);e.bindBuffer(e.ARRAY_BUFFER,de);for(let ke=0;ke<q.locationSize;ke++)w(q.location+ke,pe/q.locationSize,we,_e,Ve*Re,(We+pe/q.locationSize*ke)*Re,De)}else{if(ie.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te,ie.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=ie.meshPerAttribute*ie.count}else for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te);e.bindBuffer(e.ARRAY_BUFFER,de);for(let Te=0;Te<q.locationSize;Te++)w(q.location+Te,pe/q.locationSize,we,_e,pe*Re,pe/q.locationSize*Te*Re,De)}}else if(O!==void 0){let _e=O[se];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(q.location,_e);break;case 3:e.vertexAttrib3fv(q.location,_e);break;case 4:e.vertexAttrib4fv(q.location,_e);break;default:e.vertexAttrib1fv(q.location,_e)}}}}M()}function y(){I();for(let C in i){let P=i[C];for(let L in P){let N=P[L];for(let z in N){let V=N[z];for(let O in V)u(V[O].object),delete V[O];delete N[z]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let L in P){let N=P[L];for(let z in N){let V=N[z];for(let O in V)u(V[O].object),delete V[O];delete N[z]}}delete i[C.id]}function d(C){for(let P in i){let L=i[P];for(let N in L){let z=L[N];if(z[C.id]===void 0)continue;let V=z[C.id];for(let O in V)u(V[O].object),delete V[O];delete z[C.id]}}}function b(C){for(let P in i){let L=i[P],N=C.isInstancedMesh===!0?C.id:0,z=L[N];if(z===void 0)continue;for(let V in z){let O=z[V];for(let se in O)u(O[se].object),delete O[se];delete z[V]}if(delete L[N],Object.keys(L).length===0)delete i[P]}}function I(){if(S(),a=!0,r===s)return;r=s,c(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:R,enableAttribute:g,disableUnusedAttributes:M}}function a0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){if(d!==qt&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(d){let b=d===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==fn&&d!==bn&&!b&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:R,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,maxSamples:y,samples:T}}function l0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new xn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){let{clippingPlanes:v,clipIntersection:R,clipShadows:g}=f,m=e.get(f);if(!s||v===null||v.length===0||r&&!g)if(r)u(null);else c();else{let M=r?0:i,w=M*4,x=m.clippingState||null;l.value=x,x=u(v,h,w,p);for(let y=0;y!==w;++y)x[y]=n[y];m.clippingState=x,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(f,h,p,v){let R=f!==null?f.length:0,g=null;if(R!==0){if(g=l.value,v!==!0||g===null){let m=p+R*4,M=h.matrixWorldInverse;if(o.getNormalMatrix(M),g===null||g.length<m)g=new Float32Array(m);for(let w=0,x=p;w!==R;++w,x+=4)a.copy(f[w]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,g}}var Zh=256,c0=3,h0=20,gu=256,_u=16,u0=3,d0=new W,f0=new Pe;class da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=d0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:f,autoClearDepth:h,autoClearStencil:p}=o,v=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null)e.background=o.getClearColor(f0);let R=new Hs(n,i,c);if(R.position.copy(a),R.update(o,e),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=h,o.autoClearStencil=p,e.background=v,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zh,Ps(e))}_fromTexture(e,t){if(e.mapping===_i||e.mapping===qn)this._setSize(e.image.length===0?Zh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ua(e,!1,!1),n=Math.log2(e)-c0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ua(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=p0(),this._integrationMaterial=m0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_u);for(let r=0;r<=n;r++){let a=da.lodToRoughness(r,n);if(r>n-u0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(gu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=g0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function p0(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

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
	`)}function m0(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function g0(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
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
	`)}function _0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,p=!1){if(h===null||h===void 0)return null;if(p)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Rs||p===Cs)if(t.has(h)){let v=t.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let R=new fa(v.height);return R.fromEquirectangularTexture(e,h),t.set(h,R),h.addEventListener("dispose",c),o(R.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,v=p===Rs||p===Cs,R=p===_i||p===qn;if(v||R){let g=n.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new da(e);return g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture}else if(g!==void 0)return g.texture;else{let M=h.image;if(v&&M&&M.height>0||R&&M&&l(M)){if(i===null)i=new da(e);return g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",u),g.texture}else return null}}}return h}function o(h,p){if(p===Rs)h.mapping=_i;else if(p===Cs)h.mapping=qn;return h}function l(h){let p=0,v=6;for(let R=0;R<v;R++)if(h[R]!==void 0)p++;return p===v}function c(h){let p=h.target;p.removeEventListener("dispose",c);let v=t.get(p);if(v!==void 0)t.delete(p),v.dispose()}function u(h){let p=h.target;p.removeEventListener("dispose",u);let v=n.get(p);if(v!==void 0)n.delete(p),v.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function x0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)vn("WebGLRenderer: "+i+" extension not supported.");return s}}}function v0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((v)=>delete s[v]);function o(v){l(v.target)}function l(v){if(v.index!==null)t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let R=r.get(v);if(R)t.remove(R),r.delete(v);if(i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;n.memory.geometries--}function c(v,R){if(s[R.id]!==void 0)return R;return R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),n.memory.geometries++,R}function u(v){let R=v.attributes;for(let g in R)t.update(R[g],e.ARRAY_BUFFER)}function f(v){let R=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let M=R!==null?R.count:g.count-1,x=new(g.count>=65535?$r:Yr)(Math.ceil(M/3)*6,1),y=x.array;if(R!==null){let d=R.array;m=R.version;for(let b=0,I=0;b<M;b+=3){let S=d[b+0],C=d[b+1],P=d[b+2];y[I++]=S,y[I++]=C,y[I++]=C,y[I++]=P,y[I++]=P,y[I++]=S}}else{m=g.version;for(let d=0,b=0;d<M;d+=3){let I=d+0,S=d+1,C=d+2;y[b++]=I,y[b++]=S,y[b++]=S,y[b++]=C,y[b++]=C,y[b++]=I}}x.version=m;let T=r.get(v);if(T)t.remove(T);r.set(v,x)}function h(v){let R=r.get(v);if(R){let g=v.index;if(g!==null){if(R.version<g.version)f(v)}}else f(v);return r.get(v)}function p(){for(let v in s){let R=s[v].deref();if(R!==void 0)l(R)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function y0(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){e.drawElements(i,h,r,f*a),n.update(h,i,1)}function c(f,h,p){if(p===0)return;e.drawElementsInstanced(i,h,r,f*a,p),n.update(h,i,p)}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let R=0;for(let g=0;g<p;g++)R+=h[g];n.update(R,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function M0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function b0(e,t,n){let i=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let I=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(h!==void 0)h.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;if(p===!0)w=1;if(v===!0)w=2;if(R===!0)w=3;let x=o.attributes.position.count*w,y=1;if(x>t.maxTextureSize)y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize;let T=new Float32Array(x*y*4*f),d=new is(T,x,y,f);d.type=bn,d.needsUpdate=!0;let b=w*4;for(let S=0;S<f;S++){let C=g[S],P=m[S],L=M[S],N=x*y*4*S;for(let z=0;z<C.count;z++){let V=z*b;if(p===!0)s.fromBufferAttribute(C,z),T[N+V+0]=s.x,T[N+V+1]=s.y,T[N+V+2]=s.z,T[N+V+3]=0;if(v===!0)s.fromBufferAttribute(P,z),T[N+V+4]=s.x,T[N+V+5]=s.y,T[N+V+6]=s.z,T[N+V+7]=0;if(R===!0)s.fromBufferAttribute(L,z),T[N+V+8]=s.x,T[N+V+9]=s.y,T[N+V+10]=s.z,T[N+V+11]=L.itemSize===4?s.w:1}}h={count:f,texture:d,size:new Ge(x,y)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let R=0;R<c.length;R++)p+=c[R];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function S0(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u)t.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var E0={[to]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[ro]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[so]:"CUSTOM_TONE_MAPPING"};function w0(e,t,n,i,s,r){let a=new rn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Yt(u,f),p=new aa(-1,1,1,-1,0,1),v=null,R=null,g=!1,m,M=null,w=[],x=!1,y=performance.now();this.setSize=function(T,d){if(a.setSize(T,d),o!==null)o.setSize(T,d);if(l!==null)l.setSize(T,d);for(let b=0;b<w.length;b++){let I=w[b];if(I.setSize)I.setSize(T,d)}},this.setEffects=function(T){w=T,x=w.length>0&&w[0].isRenderPass===!0;let{width:d,height:b}=a;if(w.length>0&&o===null)o=new rn(d,b,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(d,b,{type:sn,depthBuffer:!1,stencilBuffer:!1});let I=s===!0&&w.some((S)=>S.needsDepthTexture===!0);if(I!==(a.depthTexture!==null)){if(I===!0&&c===null){if(c=new Zn(d,b),r===!0)c.format=Nn,c.type=xi}a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I}for(let S=0;S<w.length;S++){let C=w[S];if(C.setSize)C.setSize(d,b);if(I&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(T,d){if(g)return!1;if(T.toneMapping===yn&&w.length===0)return!1;if(M=d,d!==null){let{width:b,height:I}=d;if(a.width!==b||a.height!==I)this.setSize(b,I)}if(x===!1)T.setRenderTarget(a);return m=T.toneMapping,T.toneMapping=yn,!0},this.hasRenderPass=function(){return x},this.end=function(T){T.toneMapping=m,g=!0;let d=performance.now(),b=(d-y)/1000;y=d;let I=a,S=o;for(let C=0;C<w.length;C++){let P=w[C];if(P.enabled===!1)continue;if(P.render(T,S,I,b),P.needsSwap!==!1)I=S,S=S===o?l:o}if(v!==T.outputColorSpace||R!==T.toneMapping){if(v=T.outputColorSpace,R=T.toneMapping,f.defines={},Ke.getTransfer(v)===ft)f.defines.SRGB_TRANSFER="";let C=E0[R];if(C)f.defines[C]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(M),T.render(h,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),f.dispose()}}var xu=new zt,vu=new Zn(1,1),yu=new jr(1),Mu=new is,bu=new al,Su=new Kr,Jh=[],Kh=[],jh=new Float32Array(16),Qh=new Float32Array(9),eu=new Float32Array(4);function cs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Jh[s];if(r===void 0)r=new Float32Array(s),Jh[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function At(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function pa(e,t){let n=Kh[t];if(n===void 0)n=new Int32Array(t),Kh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function T0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function A0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2fv(this.addr,t),Rt(n,t)}}function R0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(At(n,t))return;e.uniform3fv(this.addr,t),Rt(n,t)}}function C0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4fv(this.addr,t),Rt(n,t)}}function I0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;eu.set(i),e.uniformMatrix2fv(this.addr,!1,eu),Rt(n,i)}}function P0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Qh.set(i),e.uniformMatrix3fv(this.addr,!1,Qh),Rt(n,i)}}function L0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;jh.set(i),e.uniformMatrix4fv(this.addr,!1,jh),Rt(n,i)}}function D0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function N0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2iv(this.addr,t),Rt(n,t)}}function U0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3iv(this.addr,t),Rt(n,t)}}function F0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4iv(this.addr,t),Rt(n,t)}}function O0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function B0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2uiv(this.addr,t),Rt(n,t)}}function z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3uiv(this.addr,t),Rt(n,t)}}function k0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4uiv(this.addr,t),Rt(n,t)}}function ma(e){if(e.version===0)e.compareFunction=Jo,e.needsUpdate=!0;return e}function H0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ma(vu);else r=xu;n.setTexture2D(t||r,s)}function G0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||bu,s)}function W0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ma(yu);else r=Su;n.setTextureCube(t||r,s)}function V0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Mu,s)}function X0(e){switch(e){case 5126:return T0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return V0}}function q0(e,t){e.uniform1fv(this.addr,t)}function Y0(e,t){let n=cs(t,this.size,2);e.uniform2fv(this.addr,n)}function $0(e,t){let n=cs(t,this.size,3);e.uniform3fv(this.addr,n)}function Z0(e,t){let n=cs(t,this.size,4);e.uniform4fv(this.addr,n)}function J0(e,t){let n=cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function K0(e,t){let n=cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function j0(e,t){let n=cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Q0(e,t){e.uniform1iv(this.addr,t)}function eg(e,t){e.uniform2iv(this.addr,t)}function tg(e,t){e.uniform3iv(this.addr,t)}function ng(e,t){e.uniform4iv(this.addr,t)}function ig(e,t){e.uniform1uiv(this.addr,t)}function sg(e,t){e.uniform2uiv(this.addr,t)}function rg(e,t){e.uniform3uiv(this.addr,t)}function ag(e,t){e.uniform4uiv(this.addr,t)}function og(e,t,n){let i=this.cache,s=t.length,r=pa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=ma(vu);else a=xu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function lg(e,t,n){let i=this.cache,s=t.length,r=pa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||bu,r[a])}function cg(e,t,n){let i=this.cache,s=t.length,r=pa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=ma(yu);else a=Su;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function hg(e,t,n){let i=this.cache,s=t.length,r=pa(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Mu,r[a])}function ug(e){switch(e){case 5126:return q0;case 35664:return Y0;case 35665:return $0;case 35666:return Z0;case 35674:return J0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}class Eu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X0(t.type)}}class wu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}}class Tu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var wl=/(\w+)(\])?(\[|\.)?/g;function tu(e,t){e.seq.push(t),e.map[t.id]=t}function dg(e,t,n){let i=e.name,s=i.length;wl.lastIndex=0;while(!0){let r=wl.exec(i),a=wl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){tu(n,c===void 0?new Eu(o,e,t):new wu(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new Tu(o),tu(n,f);n=f}}}class Xs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);dg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function nu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var fg=37297,pg=0;function mg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var iu=new He;function gg(e){Ke._getMatrix(iu,Ke.workingColorSpace,e);let t=`mat3( ${iu.elements.map((n)=>n.toFixed(4))} )`;switch(Ke.getTransfer(e)){case Yo:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function su(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+mg(e.getShaderSource(t),o)}else return r}function _g(e,t){let n=gg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xg={[to]:"Linear",[no]:"Reinhard",[io]:"Cineon",[As]:"ACESFilmic",[ro]:"AgX",[ao]:"Neutral",[so]:"Custom"};function vg(e,t){let n=xg[t];if(n===void 0)return Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ha=new W;function yg(){Ke.getLuminanceCoefficients(ha);let e=ha.x.toFixed(4),t=ha.y.toFixed(4),n=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Mg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function bg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Sg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vs(e){return e!==""}function ru(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function au(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(e){return e.replace(Eg,wg)}function wg(e,t){let n=Xe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Al(n)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(e){return e.replace(Tg,Ag)}function Ag(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Rg={[pi]:"SHADOWMAP_TYPE_PCF",[ji]:"SHADOWMAP_TYPE_VSM"};function Cg(e){return Rg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ig={[qn]:"ENVMAP_MODE_REFRACTION"};function Pg(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Ig[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lg={[mh]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function Dg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Lg[e.combine]||"ENVMAP_BLENDING_NONE"}function Ng(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Cg(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pg(n),f=Dg(n),h=Mg(n),p=bg(r),v=s.createProgram(),R,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Vs).join(`
`),R.length>0)R+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Vs).join(`
`),g.length>0)g+=`
`}else R=[lu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),g=[lu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yn?"#define TONE_MAPPING":"",n.toneMapping!==yn?Xe.tonemapping_pars_fragment:"",n.toneMapping!==yn?vg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,_g("linearToOutputTexel",n.outputColorSpace),yg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vs).join(`
`);if(a=Al(a),a=ru(a,n),a=au(a,n),o=Al(o),o=ru(o,n),o=au(o,n),a=ou(a),o=ou(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,R=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",n.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let M=m+R+a,w=m+g+o,x=nu(s,s.VERTEX_SHADER,M),y=nu(s,s.FRAGMENT_SHADER,w);if(s.attachShader(v,x),s.attachShader(v,y),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function T(S){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(y)||"",N=C.trim(),z=P.trim(),V=L.trim(),O=!0,se=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,x,y);else{let q=su(s,x,"vertex"),ie=su(s,y,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+q+`
`+ie)}else if(N!=="")Oe("WebGLProgram: Program Info Log:",N);else if(z===""||V==="")se=!1;if(se)S.diagnostics={runnable:O,programLog:N,vertexShader:{log:z,prefix:R},fragmentShader:{log:V,prefix:g}}}s.deleteShader(x),s.deleteShader(y),d=new Xs(s,v),b=Sg(s,v)}let d;this.getUniforms=function(){if(d===void 0)T(this);return d};let b;this.getAttributes=function(){if(b===void 0)T(this);return b};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(v,fg);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=y,this}var Ug=0;class Au{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Ru(e),t.set(e,n);return n}}class Ru{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}}function Fg(e){return e===yi||e===Wr||e===Vr}function Og(e,t,n,i,s,r){let a=new Xr,o=new Au,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function v(d,b,I,S,C,P){let L=S.fog,N=C.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?S.environment:null,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,O=t.get(d.envMap||z,V),se=h[d.type],q=i.precision;if(d.precision!==null){if(q=i.getMaxPrecision(d.precision),q!==d.precision)Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead.")}let ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,_e=ie!==void 0?ie.length:0,pe=0;if(N.morphAttributes.position!==void 0)pe=1;if(N.morphAttributes.normal!==void 0)pe=2;if(N.morphAttributes.color!==void 0)pe=3;let ae,de,we,Re;if(se){let ge=wn[se];ae=ge.vertexShader,de=ge.fragmentShader}else{ae=d.vertexShader,de=d.fragmentShader;let ge=o.getVertexShaderStage(d),Ae=o.getFragmentShaderStage(d);o.update(d,ge,Ae),we=ge.id,Re=Ae.id}let De=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Ve=C.isInstancedMesh===!0,We=C.isBatchedMesh===!0,ke=!!d.map,tt=!!d.matcap,qe=!!O,at=qe&&O.isPMREMTexture===!0,ut=!!d.aoMap,Fe=!!d.lightMap,Ze=!!d.bumpMap&&d.wireframe===!1,nt=!!d.normalMap,mt=!!d.displacementMap,xt=!!d.emissiveMap,Lt=!!d.metalnessMap,Dt=!!d.roughnessMap,k=d.anisotropy>0,Jt=d.clearcoat>0,st=d.diffuseRoughness>0,yt=d.dispersion>0,ve=d.retroreflectivity>0,ct=d.iridescence>0,F=d.sheen>0,Y=d.transmission>0,oe=k&&!!d.anisotropyMap,E=Jt&&!!d.clearcoatMap,_=Jt&&!!d.clearcoatNormalMap,U=Jt&&!!d.clearcoatRoughnessMap,Z=st&&!!d.diffuseRoughnessMap,K=ct&&!!d.iridescenceMap,le=ct&&!!d.iridescenceThicknessMap,ee=F&&!!d.sheenColorMap,G=F&&!!d.sheenRoughnessMap,X=!!d.specularMap,ue=!!d.specularColorMap,Ee=!!d.specularIntensityMap,D=Y&&!!d.transmissionMap,te=Y&&!!d.thicknessMap,re=!!d.gradientMap,he=!!d.alphaMap,xe=d.alphaTest>0,H=!!d.alphaHash,ce=!!d.extensions,Q=yn;if(d.toneMapped){if(De===null||De.isXRRenderTarget===!0)Q=e.toneMapping}let me=at?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,fe={shaderID:se,shaderType:d.type,shaderName:d.name,vertexShader:ae,fragmentShader:de,defines:d.defines,customVertexShaderID:we,customFragmentShaderID:Re,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:We,batchingColor:We&&C._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&C.instanceColor!==null,instancingMorph:Ve&&C.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ke,matcap:tt,envMap:qe,envMapMode:qe&&O.mapping,envMapPMREM:at,envMapMaxLod:at?me.length-1:null,envMapSize:at?me[0].width:null,aoMap:ut,lightMap:Fe,bumpMap:Ze,normalMap:nt,displacementMap:mt,emissiveMap:xt,normalMapObjectSpace:nt&&d.normalMapType===Th,normalMapTangentSpace:nt&&d.normalMapType===Xo,packedNormalMap:nt&&d.normalMapType===Xo&&Fg(d.normalMap.format),metalnessMap:Lt,roughnessMap:Dt,anisotropy:k,anisotropyMap:oe,clearcoat:Jt,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:st,diffuseRoughnessMap:Z,dispersion:yt,retroreflection:ve,iridescence:ct,iridescenceMap:K,iridescenceThicknessMap:le,sheen:F,sheenColorMap:ee,sheenRoughnessMap:G,specularMap:X,specularColorMap:ue,specularIntensityMap:Ee,transmission:Y,transmissionMap:D,thicknessMap:te,gradientMap:re,opaque:d.transparent===!1&&d.blending===gi&&d.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:H,combine:d.combine,mapUv:ke&&p(d.map.channel),aoMapUv:ut&&p(d.aoMap.channel),lightMapUv:Fe&&p(d.lightMap.channel),bumpMapUv:Ze&&p(d.bumpMap.channel),normalMapUv:nt&&p(d.normalMap.channel),displacementMapUv:mt&&p(d.displacementMap.channel),emissiveMapUv:xt&&p(d.emissiveMap.channel),metalnessMapUv:Lt&&p(d.metalnessMap.channel),roughnessMapUv:Dt&&p(d.roughnessMap.channel),anisotropyMapUv:oe&&p(d.anisotropyMap.channel),clearcoatMapUv:E&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:G&&p(d.sheenRoughnessMap.channel),specularMapUv:X&&p(d.specularMap.channel),specularColorMapUv:ue&&p(d.specularColorMap.channel),specularIntensityMapUv:Ee&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:te&&p(d.thicknessMap.channel),alphaMapUv:he&&p(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(nt||k),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(ke||he),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&nt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((ge)=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Q,decodeVideoTexture:ke&&d.map.isVideoTexture===!0&&Ke.getTransfer(d.map.colorSpace)===ft,decodeVideoTextureEmissive:xt&&d.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(d.emissiveMap.colorSpace)===ft,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===kt,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ce&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&d.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function R(d){let b=[];if(d.shaderID)b.push(d.shaderID);else b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let I in d.defines)b.push(I),b.push(d.defines[I]);if(d.isRawShaderMaterial===!1)g(b,d),m(b,d);return b.push(d.customProgramCacheKey),b.join()}function g(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function m(d,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(d.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);d.push(a.mask)}function M(d){let b=h[d.type],I;if(b){let S=wn[b];I=zh.clone(S.uniforms)}else I=d.uniforms;return I}function w(d,b){let I=u.get(b);if(I!==void 0)++I.usedTimes;else I=new Ng(e,b,d,s),c.push(I),u.set(b,I);return I}function x(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function y(d){o.remove(d)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:R,getUniforms:M,acquireProgram:w,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:T}}function Bg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function zg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function cu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function hu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let p=0;if(h.isInstancedMesh)p+=2;if(h.isSkinnedMesh)p+=1;return p}function o(h,p,v,R,g,m){let M=e[t];if(M===void 0)M={id:h.id,object:h,geometry:p,material:v,materialVariant:a(h),groupOrder:R,renderOrder:h.renderOrder,z:g,group:m},e[t]=M;else M.id=h.id,M.object=h,M.geometry=p,M.material=v,M.materialVariant=a(h),M.groupOrder=R,M.renderOrder=h.renderOrder,M.z=g,M.group=m;return t++,M}function l(h,p,v,R,g,m,M){if(M.reversedDepth===!0)g=-g;let w=o(h,p,v,R,g,m);if(v.transmission>0)i.push(w);else if(v.transparent===!0)s.push(w);else n.push(w)}function c(h,p,v,R,g,m){let M=o(h,p,v,R,g,m);if(v.transmission>0)i.unshift(M);else if(v.transparent===!0)s.unshift(M);else n.unshift(M)}function u(h,p){if(n.length>1)n.sort(h||zg);if(i.length>1)i.sort(p||cu);if(s.length>1)s.sort(p||cu)}function f(){for(let h=t,p=e.length;h<p;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function kg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new hu,e.set(i,[a]);else if(s>=r.length)a=new hu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new W,color:new Pe};break;case"SpotLight":n={position:new W,direction:new W,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":n={color:new Pe,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=n,n}}}function Gg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Wg=0;function Vg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Xg(e){let t=new Hg,n=Gg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new it,a=new it;function o(c){let u=0,f=0,h=0,p=0,v=0,R=0,g=0,m=0,M=0,w=0,x=0,y=0,T=0,d=0,b=0,I=0;c.sort(Vg);for(let C=0,P=c.length;C<P;C++){let L=c[C],{color:N,intensity:z,distance:V}=L,O=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===yi)O=L.shadow.map.texture;else O=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)u+=N.r*z,f+=N.g*z,h+=N.b*z;else if(L.isSunLight){let se=t.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ie=n.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[v]=ie,i.sunShadowMap[v]=O;let _e=q.getViewportCount();for(let pe=0;pe<_e;pe++)i.sunShadowMatrix[R+pe]=q.getMatrix(pe),i.sunShadowCascade[R+pe]=q._cascadeData[pe];R+=_e,v++}i.sun[p]=se,p++}else if(L.isDirectionalLight){let se=t.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ie=n.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=L.shadow.matrix,y++}i.directional[g]=se,g++}else if(L.isSpotLight){let se=t.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(N).multiplyScalar(z),se.distance=V,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,i.spot[M]=se;let q=L.shadow;if(L.map){if(i.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow)I++}if(i.spotLightMatrix[M]=q.matrix,L.castShadow){let ie=n.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=O,d++}M++}else if(L.isRectAreaLight){let se=t.get(L);se.color.copy(N).multiplyScalar(z),se.halfWidth.set(L.width*0.5,0,0),se.halfHeight.set(0,L.height*0.5,0),i.rectArea[w]=se,w++}else if(L.isPointLight){let se=t.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let q=L.shadow,ie=n.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=se,m++}else if(L.isHemisphereLight){let se=t.get(L);se.skyColor.copy(L.color).multiplyScalar(z),se.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[x]=se,x++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2;else i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let S=i.hash;if(S.sunLength!==p||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==M||S.rectAreaLength!==w||S.hemiLength!==x||S.numSunShadows!==v||S.numDirectionalShadows!==y||S.numPointShadows!==T||S.numSpotShadows!==d||S.numSpotMaps!==b)i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=w,i.point.length=m,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,S.sunLength=p,S.directionalLength=g,S.pointLength=m,S.spotLength=M,S.rectAreaLength=w,S.hemiLength=x,S.numSunShadows=v,S.numDirectionalShadows=y,S.numPointShadows=T,S.numSpotShadows=d,S.numSpotMaps=b,i.version=Wg++}function l(c,u){let f=0,h=0,p=0,v=0,R=0,g=0,m=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let x=c[M];if(x.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(x.isSpotLight){let y=i.spot[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),v++}else if(x.isRectAreaLight){let y=i.rectArea[R];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*0.5,0,0),y.halfHeight.set(0,x.height*0.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),R++}else if(x.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function uu(e){let t=new Xg(e),n=[],i=[],s=[];function r(f){u.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qg(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new uu(e),t.set(s,[o]);else if(r>=a.length)o=new uu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Zg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Jg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],du=new it,Ws=new W,Tl=new W;function Kg(e,t,n){let i=new fi,s=new Ge,r=new Ge,a=new ht,o=new os,l=new hl,c={},u=n.maxTextureSize,f={[Qi]:$t,[$t]:Qi,[kt]:kt},h=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Yg,fragmentShader:$g}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new _t;v.setAttribute("position",new vt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new Yt(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pi;let m=this.type;this.render=function(T,d,b){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Hc)Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pi;let I=e.getRenderTarget(),S=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),P=e.state;if(P.setBlending(mi),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;if(L)d.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((z)=>z.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,z=T.length;N<z;N++){let V=T[N],O=V.shadow;if(O===void 0){Oe("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let se=O.getFrameExtents();if(s.multiply(se),r.copy(O.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/se.x),s.x=r.x*se.x,O.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/se.y),s.y=r.y*se.y,O.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||L===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===ji){if(V.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new rn(s.x,s.y,{format:yi,type:sn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Zn(s.x,s.y,bn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=vi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt}else{if(V.isPointLight)O.map=new fa(s.x),O.map.depthTexture=new jr(s.x,Yn);else O.map=new rn(s.x,s.y),O.map.depthTexture=new Zn(s.x,s.y,Yn);if(O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=vi,this.type===pi)O.map.depthTexture.compareFunction=q?Zo:$o,O.map.depthTexture.minFilter=Tt,O.map.depthTexture.magFilter=Tt;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let ie=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(V.isPointLight!==!0)O.updateMatrices(V,b);let _e=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let pe=0;pe<ie;pe++){let ae=O.getCamera(pe);if(V.isPointLight){let{camera:de,matrix:we}=O,Re=V.distance||de.far;if(Re!==de.far)de.far=Re,de.updateProjectionMatrix();Ws.setFromMatrixPosition(V.matrixWorld),de.position.copy(Ws),Tl.copy(de.position),Tl.add(Zg[pe]),de.up.copy(Jg[pe]),de.lookAt(Tl),de.updateMatrixWorld(),we.makeTranslation(-Ws.x,-Ws.y,-Ws.z),du.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(du,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,pe),e.clear();else{if(pe===0)e.setRenderTarget(O.map),e.clear();let de=O.getViewport(pe);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),P.viewport(a)}i=O.getFrustum(pe),x(d,b,ae,V,_e,this.type)}if(O.isPointLightShadow!==!0&&this.type===ji)M(O,b);O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(I,S,C)};function M(T,d){let b=t.update(R);if(h.defines.VSM_SAMPLES!==T.blurSamples)h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new rn(s.x,s.y,{format:yi,type:sn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(d,null,b,h,R,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(d,null,b,p,R,null)}function w(T,d,b,I){let S=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=b.isPointLight===!0?l:o,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=S.uuid,L=d.uuid,N=c[P];if(N===void 0)N={},c[P]=N;let z=N[L];if(z===void 0)z=S.clone(),N[L]=z,d.addEventListener("dispose",y);S=z}if(S.visible=d.visible,S.wireframe=d.wireframe,I===ji)S.side=d.shadowSide!==null?d.shadowSide:d.side;else S.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(S.alphaMap=d.alphaMap,S.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,S.map=d.map,S.clipShadows=d.clipShadows,S.clippingPlanes=d.clippingPlanes,S.clipIntersection=d.clipIntersection,S.displacementMap=d.displacementMap,S.displacementScale=d.displacementScale,S.displacementBias=d.displacementBias,S.wireframeLinewidth=d.wireframeLinewidth,S.linewidth=d.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=e.properties.get(S);P.light=b}return S}function x(T,d,b,I,S,C){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&C===ji)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let N=t.update(T),z=T.material;if(Array.isArray(z)){let V=N.groups;for(let O=0,se=V.length;O<se;O++){let q=V[O],ie=z[q.materialIndex];if(ie&&ie.visible){let _e=w(T,ie,I,C);T.onBeforeShadow(e,T,d,b,N,_e,q),e.renderBufferDirect(b,null,N,_e,T,q),T.onAfterShadow(e,T,d,b,N,_e,q)}}}else if(z.visible){let V=w(T,z,I,C);T.onBeforeShadow(e,T,d,b,N,V,null),e.renderBufferDirect(b,null,N,V,T,null),T.onAfterShadow(e,T,d,b,N,V,null)}}}let L=T.children;for(let N=0,z=L.length;N<z;N++)x(L[N],d,b,I,S,C)}function y(T){T.target.removeEventListener("dispose",y);for(let b in c){let I=c[b],S=T.target.uuid;if(S in I)I[S].dispose(),delete I[S]}}}function jg(e,t){function n(){let D=!1,te=new ht,re=null,he=new ht(0,0,0,0);return{setMask:function(xe){if(re!==xe&&!D)e.colorMask(xe,xe,xe,xe),re=xe},setLocked:function(xe){D=xe},setClear:function(xe,H,ce,Q,me){if(me===!0)xe*=Q,H*=Q,ce*=Q;if(te.set(xe,H,ce,Q),he.equals(te)===!1)e.clearColor(xe,H,ce,Q),he.copy(te)},reset:function(){D=!1,re=null,he.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,re=null,he=null,xe=null;return{setReversed:function(H){if(te!==H){let ce=t.get("EXT_clip_control");if(H)ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT);else ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);te=H;let Q=xe;xe=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(H){if(H)Te(e.DEPTH_TEST);else Ve(e.DEPTH_TEST)},setMask:function(H){if(re!==H&&!D)e.depthMask(H),re=H},setFunc:function(H){if(te)H=Uh[H];if(he!==H){switch(H){case lh:e.depthFunc(e.NEVER);break;case ch:e.depthFunc(e.ALWAYS);break;case hh:e.depthFunc(e.LESS);break;case eo:e.depthFunc(e.LEQUAL);break;case uh:e.depthFunc(e.EQUAL);break;case dh:e.depthFunc(e.GEQUAL);break;case fh:e.depthFunc(e.GREATER);break;case ph:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=H}},setLocked:function(H){D=H},setClear:function(H){if(xe!==H){if(xe=H,te)H=1-H;e.clearDepth(H)}},reset:function(){D=!1,re=null,he=null,xe=null,te=!1}}}function s(){let D=!1,te=null,re=null,he=null,xe=null,H=null,ce=null,Q=null,me=null;return{setTest:function(fe){if(!D)if(fe)Te(e.STENCIL_TEST);else Ve(e.STENCIL_TEST)},setMask:function(fe){if(te!==fe&&!D)e.stencilMask(fe),te=fe},setFunc:function(fe,ge,Ae){if(re!==fe||he!==ge||xe!==Ae)e.stencilFunc(fe,ge,Ae),re=fe,he=ge,xe=Ae},setOp:function(fe,ge,Ae){if(H!==fe||ce!==ge||Q!==Ae)e.stencilOp(fe,ge,Ae),H=fe,ce=ge,Q=Ae},setLocked:function(fe){D=fe},setClear:function(fe){if(me!==fe)e.clearStencil(fe),me=fe},reset:function(){D=!1,te=null,re=null,he=null,xe=null,H=null,ce=null,Q=null,me=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,v=[],R=null,g=!1,m=null,M=null,w=null,x=null,y=null,T=null,d=null,b=new Pe(0,0,0),I=0,S=!1,C=null,P=null,L=null,N=null,z=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,se=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=se>=1;else if(q.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=se>=2;let ie=null,_e={},pe=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),de=new ht().fromArray(pe),we=new ht().fromArray(ae);function Re(D,te,re,he){let xe=new Uint8Array(4),H=e.createTexture();e.bindTexture(D,H),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<re;ce++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(te+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return H}let De={};De[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(eo),nt(!1),mt(Ka),Te(e.CULL_FACE),Fe(mi);function Te(D){if(u[D]!==!0)e.enable(D),u[D]=!0}function Ve(D){if(u[D]!==!1)e.disable(D),u[D]=!1}function We(D,te){if(D===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===te&&h[e.READ_FRAMEBUFFER]===te)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,te),h[e.DRAW_FRAMEBUFFER]=te,h[e.READ_FRAMEBUFFER]=te,!0}if(h[D]===te)return!1;return e.bindFramebuffer(D,te),h[D]=te,!0}function ke(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return h[D]||null}function tt(D,te){let re=v,he=!1;if(D){if(re=p.get(te),re===void 0)re=[],p.set(te,re);let xe=D.textures;if(re.length!==xe.length||re[0]!==e.COLOR_ATTACHMENT0){for(let H=0,ce=xe.length;H<ce;H++)re[H]=e.COLOR_ATTACHMENT0+H;re.length=xe.length,he=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,he=!0;if(he)e.drawBuffers(re)}function qe(D){if(R!==D)return e.useProgram(D),R=D,!0;return!1}let at={[es]:e.FUNC_ADD,[Wc]:e.FUNC_SUBTRACT,[Vc]:e.FUNC_REVERSE_SUBTRACT};at[Xc]=e.MIN,at[qc]=e.MAX;let ut={[Yc]:e.ZERO,[$c]:e.ONE,[Zc]:e.SRC_COLOR,[Kc]:e.SRC_ALPHA,[ih]:e.SRC_ALPHA_SATURATE,[th]:e.DST_COLOR,[Qc]:e.DST_ALPHA,[Jc]:e.ONE_MINUS_SRC_COLOR,[jc]:e.ONE_MINUS_SRC_ALPHA,[nh]:e.ONE_MINUS_DST_COLOR,[eh]:e.ONE_MINUS_DST_ALPHA,[sh]:e.CONSTANT_COLOR,[rh]:e.ONE_MINUS_CONSTANT_COLOR,[ah]:e.CONSTANT_ALPHA,[oh]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(D,te,re,he,xe,H,ce,Q,me,fe){if(D===mi){if(g===!0)Ve(e.BLEND),g=!1;return}if(g===!1)Te(e.BLEND),g=!0;if(D!==Gc){if(D!==m||fe!==S){if(M!==es||y!==es)e.blendEquation(e.FUNC_ADD),M=es,y=es;if(fe)switch(D){case gi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ts:e.blendFunc(e.ONE,e.ONE);break;case ja:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ts:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ja:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qa:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}w=null,x=null,T=null,d=null,b.set(0,0,0),I=0,m=D,S=fe}return}if(xe=xe||te,H=H||re,ce=ce||he,te!==M||xe!==y)e.blendEquationSeparate(at[te],at[xe]),M=te,y=xe;if(re!==w||he!==x||H!==T||ce!==d)e.blendFuncSeparate(ut[re],ut[he],ut[H],ut[ce]),w=re,x=he,T=H,d=ce;if(Q.equals(b)===!1||me!==I)e.blendColor(Q.r,Q.g,Q.b,me),b.copy(Q),I=me;m=D,S=!1}function Ze(D,te){D.side===kt?Ve(e.CULL_FACE):Te(e.CULL_FACE);let re=D.side===$t;if(te)re=!re;nt(re),D.blending===gi&&D.transparent===!1?Fe(mi):Fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;if(o.setTest(he),he)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function nt(D){if(C!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);C=D}}function mt(D){if(D!==zc){if(Te(e.CULL_FACE),D!==P)if(D===Ka)e.cullFace(e.BACK);else if(D===kc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ve(e.CULL_FACE);P=D}function xt(D){if(D!==L){if(O)e.lineWidth(D);L=D}}function Lt(D,te,re){if(D){if(Te(e.POLYGON_OFFSET_FILL),N!==te||z!==re){if(N=te,z=re,a.getReversed())te=-te,re=-re;e.polygonOffset(te,re)}}else Ve(e.POLYGON_OFFSET_FILL)}function Dt(D){if(D)Te(e.SCISSOR_TEST);else Ve(e.SCISSOR_TEST)}function k(D){if(D===void 0)D=e.TEXTURE0+V-1;if(ie!==D)e.activeTexture(D),ie=D}function Jt(D,te,re){if(re===void 0)if(ie===null)re=e.TEXTURE0+V-1;else re=ie;let he=_e[re];if(he===void 0)he={type:void 0,texture:void 0},_e[re]=he;if(he.type!==D||he.texture!==te){if(ie!==re)e.activeTexture(re),ie=re;e.bindTexture(D,te||De[D]),he.type=D,he.texture=te}}function st(){let D=_e[ie];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function yt(){try{e.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ct(){try{e.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function F(){try{e.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function oe(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function E(){try{e.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function _(){try{e.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function U(){try{e.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Z(){try{e.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function K(D){if(f[D]!==void 0)return f[D];else return e.getParameter(D)}function le(D,te){if(f[D]!==te)e.pixelStorei(D,te),f[D]=te}function ee(D){if(de.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),de.copy(D)}function G(D){if(we.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),we.copy(D)}function X(D,te){let re=c.get(te);if(re===void 0)re=new WeakMap,c.set(te,re);let he=re.get(D);if(he===void 0)he=e.getUniformBlockIndex(te,D.name),e.uniformBlockBinding(te,he,he),re.set(D,he)}function ue(D,te,re){let xe=c.get(te).get(D);if(l[xe]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,xe,re),l[xe]=re}function Ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},ie=null,_e={},h={},l={},p=new WeakMap,v=[],R=null,g=!1,m=null,M=null,w=null,x=null,y=null,T=null,d=null,b=new Pe(0,0,0),I=0,S=!1,C=null,P=null,L=null,N=null,z=null,de.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ve,bindFramebuffer:We,getBoundFramebuffer:ke,drawBuffers:tt,useProgram:qe,setBlending:Fe,setMaterial:Ze,setFlipSided:nt,setCullFace:mt,setLineWidth:xt,setPolygonOffset:Lt,setScissorTest:Dt,activeTexture:k,bindTexture:Jt,unbindTexture:st,compressedTexImage2D:yt,compressedTexImage3D:ve,texImage2D:U,texImage3D:Z,pixelStorei:le,getParameter:K,updateUBOMapping:X,uniformBlockBinding:ue,texStorage2D:E,texStorage3D:_,texSubImage2D:ct,texSubImage3D:F,compressedTexSubImage2D:Y,compressedTexSubImage3D:oe,scissor:ee,viewport:G,reset:Ee}}function Qg(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,f=new Set,h,p=new WeakMap,v=new Set,R=new FinalizationRegistry((E)=>v.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function m(E,_){return g?new OffscreenCanvas(E,_):ws("canvas")}function M(E,_,U){let Z=1,K=oe(E);if(K.width>U||K.height>U)Z=U/Math.max(K.width,K.height);if(Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(Z*K.width),ee=Math.floor(Z*K.height);if(h===void 0)h=m(le,ee);let G=_?m(le,ee):h;return G.width=le,G.height=ee,G.getContext("2d").drawImage(E,0,0,le,ee),Oe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+ee+")."),G}else{if("data"in E)Oe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+").");return E}return E}function w(E){if(E.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function x(E){e.generateMipmap(E)}function y(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(E,_,U,Z,K,le=!1){if(E!==null){if(e[E]!==void 0)return e[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee;if(Z){if(ee=t.get("EXT_texture_norm16"),!ee)Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let G=_;if(_===e.RED){if(U===e.FLOAT)G=e.R32F;if(U===e.HALF_FLOAT)G=e.R16F;if(U===e.UNSIGNED_BYTE)G=e.R8;if(U===e.UNSIGNED_SHORT&&ee)G=ee.R16_EXT;if(U===e.SHORT&&ee)G=ee.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)G=e.R8UI;if(U===e.UNSIGNED_SHORT)G=e.R16UI;if(U===e.UNSIGNED_INT)G=e.R32UI;if(U===e.BYTE)G=e.R8I;if(U===e.SHORT)G=e.R16I;if(U===e.INT)G=e.R32I}if(_===e.RG){if(U===e.FLOAT)G=e.RG32F;if(U===e.HALF_FLOAT)G=e.RG16F;if(U===e.UNSIGNED_BYTE)G=e.RG8;if(U===e.UNSIGNED_SHORT&&ee)G=ee.RG16_EXT;if(U===e.SHORT&&ee)G=ee.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)G=e.RG8UI;if(U===e.UNSIGNED_SHORT)G=e.RG16UI;if(U===e.UNSIGNED_INT)G=e.RG32UI;if(U===e.BYTE)G=e.RG8I;if(U===e.SHORT)G=e.RG16I;if(U===e.INT)G=e.RG32I}if(_===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)G=e.RGB8UI;if(U===e.UNSIGNED_SHORT)G=e.RGB16UI;if(U===e.UNSIGNED_INT)G=e.RGB32UI;if(U===e.BYTE)G=e.RGB8I;if(U===e.SHORT)G=e.RGB16I;if(U===e.INT)G=e.RGB32I}if(_===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)G=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)G=e.RGBA16UI;if(U===e.UNSIGNED_INT)G=e.RGBA32UI;if(U===e.BYTE)G=e.RGBA8I;if(U===e.SHORT)G=e.RGBA16I;if(U===e.INT)G=e.RGBA32I}if(_===e.RGB){if(U===e.UNSIGNED_SHORT&&ee)G=ee.RGB16_EXT;if(U===e.SHORT&&ee)G=ee.RGB16_SNORM_EXT;if(U===e.UNSIGNED_INT_5_9_9_9_REV)G=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)G=e.R11F_G11F_B10F}if(_===e.RGBA){let X=le?Yo:Ke.getTransfer(K);if(U===e.FLOAT)G=e.RGBA32F;if(U===e.HALF_FLOAT)G=e.RGBA16F;if(U===e.UNSIGNED_BYTE)G=X===ft?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT&&ee)G=ee.RGBA16_EXT;if(U===e.SHORT&&ee)G=ee.RGBA16_SNORM_EXT;if(U===e.UNSIGNED_SHORT_4_4_4_4)G=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)G=e.RGB5_A1}if(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)t.get("EXT_color_buffer_float");return G}function d(E,_){let U;if(E){if(_===null||_===Yn||_===xi)U=e.DEPTH24_STENCIL8;else if(_===bn)U=e.DEPTH32F_STENCIL8;else if(_===Is)U=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===Yn||_===xi)U=e.DEPTH_COMPONENT24;else if(_===bn)U=e.DEPTH_COMPONENT32F;else if(_===Is)U=e.DEPTH_COMPONENT16;return U}function b(E,_){if(w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==Tt)return Math.log2(Math.max(_.width,_.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return _.mipmaps.length;else return 1}function I(E){let _=new WeakRef(E);i.get(E).__ref=_,v.add(_),R.register(E,_,_)}function S(E){let _=i.get(E).__ref;if(_===void 0)return;v.delete(_),R.unregister(_)}function C(E){L(E.target)}function P(E){N(E.target)}function L(E){if(E.removeEventListener("dispose",C),S(E),V(E),E.isVideoTexture)u.delete(E);if(E.isHTMLTexture)f.delete(E)}function N(E){E.removeEventListener("dispose",P),S(E),se(E)}function z(){for(let E of v){let _=E.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)N(_);else L(_)}v.clear(),f.clear()}function V(E){let _=i.get(E);if(_.__webglInit===void 0)return;let U=E.source,Z=p.get(U);if(Z){let K=Z[_.__cacheKey];if(K.usedTimes--,K.usedTimes===0)O(E);if(Object.keys(Z).length===0)p.delete(U)}i.remove(E)}function O(E){let _=i.get(E);e.deleteTexture(_.__webglTexture);let U=E.source,Z=p.get(U);delete Z[_.__cacheKey],a.memory.textures--}function se(E){let _=i.get(E);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E)L(U);if(E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let le=0;le<_.__webglFramebuffer[K].length;le++)e.deleteFramebuffer(_.__webglFramebuffer[K][le]);else e.deleteFramebuffer(_.__webglFramebuffer[K]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)e.deleteFramebuffer(_.__webglFramebuffer[K]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let K=0;K<_.__webglColorRenderbuffer.length;K++)if(_.__webglColorRenderbuffer[K])e.deleteRenderbuffer(_.__webglColorRenderbuffer[K])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Z=E.textures;for(let K=0,le=Z.length;K<le;K++){let ee=i.get(Z[K]);if(ee.__webglTexture)e.deleteTexture(ee.__webglTexture),a.memory.textures--;i.remove(Z[K])}i.remove(E)}let q=0;function ie(){q=0}function _e(){return q}function pe(E){q=E}function ae(){let E=q;if(E>=s.maxTextures)Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,E}function de(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function we(E,_){let U=i.get(E);if(E.isVideoTexture)F(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let Z=E.image;if(Z===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(U,E,_);return}}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+_)}function Re(E,_){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Fe(U,E,_);return}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+_)}function De(E,_){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Fe(U,E,_);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+_)}function Te(E,_){let U=i.get(E);if(E.version>0&&U.__version!==E.version){Ze(U,E,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+_)}let Ve={[ts]:e.REPEAT,[Fr]:e.CLAMP_TO_EDGE,[xh]:e.MIRRORED_REPEAT},We={[Qt]:e.NEAREST,[Or]:e.NEAREST_MIPMAP_NEAREST,[oo]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[vh]:e.LINEAR_MIPMAP_NEAREST,[Mn]:e.LINEAR_MIPMAP_LINEAR},ke={[Ah]:e.NEVER,[Jo]:e.ALWAYS,[Rh]:e.LESS,[$o]:e.LEQUAL,[Ch]:e.EQUAL,[Zo]:e.GEQUAL,[Ih]:e.GREATER,[Ph]:e.NOTEQUAL};function tt(E,_){let{magFilter:U,minFilter:Z}=_;if(_.type===bn&&_.format!==vi&&_.format!==Nn&&t.has("OES_texture_float_linear")===!1){if(U!==Qt||Z!==Qt&&Z!==Or)vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");U=Qt,Z=Z!==Qt&&Z!==Tt&&_.mipmaps.length>0?Or:Qt}if(e.texParameteri(E,e.TEXTURE_WRAP_S,Ve[_.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ve[_.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,Ve[_.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,We[U]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,We[Z]),_.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,ke[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qt)return;if(_.minFilter!==oo&&_.minFilter!==Mn)return;if(_.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function qe(E,_){let U=!1;if(E.__webglInit===void 0)E.__webglInit=!0,_.addEventListener("dispose",C),I(_);let Z=_.source,K=p.get(Z);if(K===void 0)K={},p.set(Z,K);let le=de(_);if(le!==E.__cacheKey){if(K[le]===void 0)K[le]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;K[le].usedTimes++;let ee=K[E.__cacheKey];if(ee!==void 0){if(K[E.__cacheKey].usedTimes--,ee.usedTimes===0)O(_)}E.__cacheKey=le,E.__webglTexture=K[le].texture}return U}function at(E,_,U){return Math.floor(Math.floor(E/U)/_)}function ut(E,_,U,Z){let le=E.updateRanges;if(le.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,U,Z,_.data);else{le.sort((Ee,D)=>Ee.start-D.start);let ee=0;for(let Ee=1;Ee<le.length;Ee++){let D=le[ee],te=le[Ee],re=D.start+D.count,he=at(te.start,_.width,4),xe=at(D.start,_.width,4);if(te.start<=re+1&&he===xe&&at(te.start+te.count-1,_.width,4)===he)D.count=Math.max(D.count,te.start+te.count-D.start);else++ee,le[ee]=te}le.length=ee+1;let G=n.getParameter(e.UNPACK_ROW_LENGTH),X=n.getParameter(e.UNPACK_SKIP_PIXELS),ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let Ee=0,D=le.length;Ee<D;Ee++){let te=le[Ee],re=Math.floor(te.start/4),he=Math.ceil(te.count/4),xe=re%_.width,H=Math.floor(re/_.width),ce=he,Q=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,H),n.texSubImage2D(e.TEXTURE_2D,0,xe,H,ce,1,U,Z,_.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,G),n.pixelStorei(e.UNPACK_SKIP_PIXELS,X),n.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Fe(E,_,U){let Z=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)Z=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)Z=e.TEXTURE_3D;let K=qe(E,_),le=_.source;n.bindTexture(Z,E.__webglTexture,e.TEXTURE0+U);let ee=i.get(le);if(le.version!==ee.__version||K===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Q=Ke.getPrimaries(Ke.workingColorSpace),me=_.colorSpace===Mi?null:Ke.getPrimaries(_.colorSpace),fe=_.colorSpace===Mi||Q===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let X=M(_.image,!1,s.maxTextureSize);X=Y(_,X);let ue=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),D=T(_.internalFormat,ue,Ee,_.normalized,_.colorSpace,_.isVideoTexture);tt(Z,_);let te,re=_.mipmaps,he=_.isVideoTexture!==!0,xe=ee.__version===void 0||K===!0,H=le.dataReady,ce=b(_,X);if(_.isDepthTexture){if(D=d(_.format===Nn,_.type),xe)if(he)n.texStorage2D(e.TEXTURE_2D,1,D,X.width,X.height);else n.texImage2D(e.TEXTURE_2D,0,D,X.width,X.height,0,ue,Ee,null)}else if(_.isDataTexture)if(re.length>0){if(he&&xe)n.texStorage2D(e.TEXTURE_2D,ce,D,re[0].width,re[0].height);for(let Q=0,me=re.length;Q<me;Q++)if(te=re[Q],he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,Ee,te.data)}else n.texImage2D(e.TEXTURE_2D,Q,D,te.width,te.height,0,ue,Ee,te.data);_.generateMipmaps=!1}else if(he){if(xe)n.texStorage2D(e.TEXTURE_2D,ce,D,X.width,X.height);if(H)ut(_,X,ue,Ee)}else n.texImage2D(e.TEXTURE_2D,0,D,X.width,X.height,0,ue,Ee,X.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(he&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,ce,D,re[0].width,re[0].height,X.depth);for(let Q=0,me=re.length;Q<me;Q++)if(te=re[Q],_.format!==qt)if(ue!==null)if(he){if(H)if(_.layerUpdates.size>0){let fe=El(te.width,te.height,_.format,_.type);for(let ge of _.layerUpdates){let Ae=te.data.subarray(ge*fe/te.data.BYTES_PER_ELEMENT,(ge+1)*fe/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,ge,te.width,te.height,1,ue,Ae)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,te.width,te.height,X.depth,ue,te.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,D,te.width,te.height,X.depth,0,te.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(H)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,te.width,te.height,X.depth,ue,Ee,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Q,D,te.width,te.height,X.depth,0,ue,Ee,te.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(he&&xe)n.texStorage2D(e.TEXTURE_2D,ce,D,re[0].width,re[0].height);for(let Q=0,me=re.length;Q<me;Q++)if(te=re[Q],_.format!==qt)if(ue!==null)if(he){if(H)n.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,te.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Q,D,te.width,te.height,0,te.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,Ee,te.data)}else n.texImage2D(e.TEXTURE_2D,Q,D,te.width,te.height,0,ue,Ee,te.data)}else if(_.isDataArrayTexture)if(he){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,ce,D,X.width,X.height,X.depth);if(H)if(_.layerUpdates.size>0){let Q=El(X.width,X.height,_.format,_.type);for(let me of _.layerUpdates){let fe=X.data.subarray(me*Q/X.data.BYTES_PER_ELEMENT,(me+1)*Q/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,me,X.width,X.height,1,ue,Ee,fe)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ue,Ee,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,X.width,X.height,X.depth,0,ue,Ee,X.data);else if(_.isData3DTexture)if(he){if(xe)n.texStorage3D(e.TEXTURE_3D,ce,D,X.width,X.height,X.depth);if(H)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ue,Ee,X.data)}else n.texImage3D(e.TEXTURE_3D,0,D,X.width,X.height,X.depth,0,ue,Ee,X.data);else if(_.isFramebufferTexture){if(xe)if(he)n.texStorage2D(e.TEXTURE_2D,ce,D,X.width,X.height);else{let Q=X.width,me=X.height;for(let fe=0;fe<ce;fe++)n.texImage2D(e.TEXTURE_2D,fe,D,Q,me,0,ue,Ee,null),Q>>=1,me>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Q=e.canvas;if(Q.getAttribute("content")!=="drawable")Q.setAttribute("content","drawable");if(!X.hasAttribute("drawable"))X.setAttribute("drawable","");if(X.parentNode!==Q){Q.appendChild(X),f.add(_),Q.onpaint=(Ae)=>{let ot=Ae.changedElements;for(let Ct of f)if(ot.includes(Ct.image))Ct.needsUpdate=!0},Q.requestPaint();return}let me;try{me=Q.getElementImageDefaultSize(X)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;Q.requestPaint();return}let fe=Math.ceil(me.width),ge=Math.ceil(me.height);if(fe===0||ge===0)return;if(xe||E.__width!==fe||E.__height!==ge)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,fe,ge,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=fe,E.__height=ge;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,X,{width:fe,height:ge}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&xe){let Q=oe(re[0]);n.texStorage2D(e.TEXTURE_2D,ce,D,Q.width,Q.height)}for(let Q=0,me=re.length;Q<me;Q++)if(te=re[Q],he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,ue,Ee,te)}else n.texImage2D(e.TEXTURE_2D,Q,D,ue,Ee,te);_.generateMipmaps=!1}else if(he){if(xe){let Q=oe(X);n.texStorage2D(e.TEXTURE_2D,ce,D,Q.width,Q.height)}if(H)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Ee,X)}else n.texImage2D(e.TEXTURE_2D,0,D,ue,Ee,X);if(w(_)&&_.mipmapsAutoUpdate===!0)x(Z);if(ee.__version=le.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function Ze(E,_,U){if(_.image.length!==6)return;let Z=qe(E,_),K=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+U);let le=i.get(K);if(K.version!==le.__version||Z===!0){n.activeTexture(e.TEXTURE0+U);let ee=Ke.getPrimaries(Ke.workingColorSpace),G=_.colorSpace===Mi?null:Ke.getPrimaries(_.colorSpace),X=_.colorSpace===Mi||ee===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,Ee=_.image[0]&&_.image[0].isDataTexture,D=[];for(let ge=0;ge<6;ge++){if(!ue&&!Ee)D[ge]=M(_.image[ge],!0,s.maxCubemapSize);else D[ge]=Ee?_.image[ge].image:_.image[ge];D[ge]=Y(_,D[ge])}let te=D[0],re=r.convert(_.format,_.colorSpace),he=r.convert(_.type),xe=T(_.internalFormat,re,he,_.normalized,_.colorSpace),H=_.isVideoTexture!==!0,ce=le.__version===void 0||Z===!0,Q=K.dataReady,me=b(_,te);tt(e.TEXTURE_CUBE_MAP,_);let fe;if(_.isDepthTexture){if(xe=d(_.format===Nn,_.type),ce)if(H)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let ge=0;ge<6;ge++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,te.width,te.height,0,re,he,null)}else if(ue){if(H&&ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,me,xe,te.width,te.height);for(let ge=0;ge<6;ge++){fe=D[ge].mipmaps;for(let Ae=0;Ae<fe.length;Ae++){let ot=fe[Ae];if(_.format!==qt)if(re!==null)if(H){if(Q)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae,0,0,ot.width,ot.height,re,ot.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae,xe,ot.width,ot.height,0,ot.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae,0,0,ot.width,ot.height,re,he,ot.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae,xe,ot.width,ot.height,0,re,he,ot.data)}}}else{if(fe=_.mipmaps,H&&ce){if(fe.length>0)me++;let ge=oe(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,me,xe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ee){if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,D[ge].width,D[ge].height,re,he,D[ge].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,D[ge].width,D[ge].height,0,re,he,D[ge].data);for(let Ae=0;Ae<fe.length;Ae++){let Ct=fe[Ae].image[ge].image;if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae+1,0,0,Ct.width,Ct.height,re,he,Ct.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae+1,xe,Ct.width,Ct.height,0,re,he,Ct.data)}}else{if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,re,he,D[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,re,he,D[ge]);for(let Ae=0;Ae<fe.length;Ae++){let ot=fe[Ae];if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae+1,0,0,re,he,ot.image[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae+1,xe,re,he,ot.image[ge])}}}if(w(_)&&_.mipmapsAutoUpdate===!0)x(e.TEXTURE_CUBE_MAP);if(le.__version=K.version,_.onUpdate)_.onUpdate(_)}E.__version=_.version}function nt(E,_,U,Z,K,le){let ee=r.convert(U.format,U.colorSpace),G=r.convert(U.type),X=T(U.internalFormat,ee,G,U.normalized,U.colorSpace),ue=i.get(_),Ee=i.get(U);if(Ee.__renderTarget=_,!ue.__hasExternalTextures){let D=Math.max(1,_.width>>le),te=Math.max(1,_.height>>le);if(K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY)n.texImage3D(K,le,X,D,te,_.depth,0,ee,G,null);else n.texImage2D(K,le,X,D,te,0,ee,G,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,K,Ee.__webglTexture,0,ve(_));else if(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Z,K,Ee.__webglTexture,le);n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(E,_,U){if(e.bindRenderbuffer(e.RENDERBUFFER,E),_.depthBuffer){let Z=_.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,le=d(_.stencilBuffer,K),ee=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ct(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),le,_.width,_.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),le,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,le,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,E)}else{let Z=_.textures;for(let K=0;K<Z.length;K++){let le=Z[K],ee=r.convert(le.format,le.colorSpace),G=r.convert(le.type),X=T(le.internalFormat,ee,G,le.normalized,le.colorSpace);if(ct(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),X,_.width,_.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),X,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,X,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(E,_,U){let Z=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(_.depthTexture);K.__renderTarget=_;let le=Z?_.depthTexture.image[0]:_.depthTexture.image;if(!K.__webglTexture||le.width!==_.width||le.height!==_.height)le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0;if(Z)Te(_.depthTexture,0);else we(_.depthTexture,0);let ee=K.__webglTexture,G=ve(_),X=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,ue=_.depthTexture.format===Nn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===vi)if(ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,X,ee,0,G);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,X,ee,0);else if(_.depthTexture.format===Nn)if(ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,X,ee,0,G);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,X,ee,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(E){let _=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(Z){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Z}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)xt(_.__webglFramebuffer[Z],E,Z);else if(E.texture.mipmaps.length>0)xt(_.__webglFramebuffer[0],E,0);else xt(_.__webglFramebuffer,E,0);else if(U){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=e.createRenderbuffer(),mt(_.__webglDepthbuffer[Z],E,!1);else{let K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,le)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),mt(_.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,le)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(E,_,U){let Z=i.get(E);if(_!==void 0)nt(Z.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)Lt(E)}function k(E){let _=E.texture,U=i.get(E),Z=i.get(_);E.addEventListener("dispose",P),I(E);let K=E.textures,le=E.isWebGLCubeRenderTarget===!0,ee=K.length>1;if(!ee){if(Z.__webglTexture===void 0)Z.__webglTexture=e.createTexture();Z.__version=_.version,a.memory.textures++}if(le){U.__webglFramebuffer=[];for(let G=0;G<6;G++)if(_.mipmaps.length>0){U.__webglFramebuffer[G]=[];for(let X=0;X<_.mipmaps.length;X++)U.__webglFramebuffer[G][X]=e.createFramebuffer()}else U.__webglFramebuffer[G]=e.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let G=0;G<_.mipmaps.length;G++)U.__webglFramebuffer[G]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ee)for(let G=0,X=K.length;G<X;G++){let ue=i.get(K[G]);if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&ct(E)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let G=0;G<K.length;G++){let X=K[G];U.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[G]);let ue=r.convert(X.format,X.colorSpace),Ee=r.convert(X.type),D=T(X.internalFormat,ue,Ee,X.normalized,X.colorSpace,E.isXRRenderTarget===!0),te=ve(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,D,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,U.__webglColorRenderbuffer[G])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),mt(U.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),tt(e.TEXTURE_CUBE_MAP,_);for(let G=0;G<6;G++)if(_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)nt(U.__webglFramebuffer[G][X],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,X);else nt(U.__webglFramebuffer[G],E,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);if(w(_))x(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(ee){for(let G=0,X=K.length;G<X;G++){let ue=K[G],Ee=i.get(ue),D=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)D=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,Ee.__webglTexture),tt(D,ue),nt(U.__webglFramebuffer,E,ue,e.COLOR_ATTACHMENT0+G,D,0),w(ue))x(D)}n.unbindTexture()}else{let G=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)G=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(G,Z.__webglTexture),tt(G,_),_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)nt(U.__webglFramebuffer[X],E,_,e.COLOR_ATTACHMENT0,G,X);else nt(U.__webglFramebuffer,E,_,e.COLOR_ATTACHMENT0,G,0);if(w(_))x(G);else if(_.mipmaps.length>0)e.texParameteri(G,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)Lt(E)}function Jt(E){let _=E.textures;for(let U=0,Z=_.length;U<Z;U++){let K=_[U];if(w(K)&&K.mipmapsAutoUpdate===!0){let le=y(E),ee=i.get(K).__webglTexture;n.bindTexture(le,ee),x(le),n.unbindTexture()}}}let st=[];function yt(E){if(E.samples>0){if(ct(E)===!1){let{textures:_,width:U,height:Z}=E,K=e.COLOR_BUFFER_BIT,le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=i.get(E),G=_.length>1;if(G)for(let ue=0;ue<_.length;ue++)n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(E.resolveDepthBuffer){if(E.depthBuffer)K|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)K|=e.STENCIL_BUFFER_BIT}if(G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Ee=i.get(_[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0)}if(e.blitFramebuffer(0,0,U,Z,0,0,U,Z,K,e.NEAREST),l===!0){if(st.length=0,st.push(e.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)st.push(le);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let ue=0;ue<_.length;ue++){n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Ee=i.get(_[ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Ee,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function ve(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function F(E){let _=a.render.frame;if(u.get(E)!==_)u.set(E,_),E.update()}function Y(E,_){let{colorSpace:U,format:Z,type:K}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return _;if(U!==qo&&U!==Mi)if(Ke.getTransfer(U)===ft){if(Z!==qt||K!==fn)Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Be("WebGLTextures: Unsupported texture color space:",U);return _}function oe(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=ae,this.resetTextureUnits=ie,this.getTextureUnits=_e,this.setTextureUnits=pe,this.setTexture2D=we,this.setTexture2DArray=Re,this.setTexture3D=De,this.setTextureCube=Te,this.rebindTextures=Dt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ct,this.dispose=z}function e_(e,t){function n(i,s=Mi){let r,a=Ke.getTransfer(s);if(i===fn)return e.UNSIGNED_BYTE;if(i===co)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return e.BYTE;if(i===Mh)return e.SHORT;if(i===Is)return e.UNSIGNED_SHORT;if(i===lo)return e.INT;if(i===Yn)return e.UNSIGNED_INT;if(i===bn)return e.FLOAT;if(i===sn)return e.HALF_FLOAT;if(i===Eh)return e.ALPHA;if(i===wh)return e.RGB;if(i===qt)return e.RGBA;if(i===vi)return e.DEPTH_COMPONENT;if(i===Nn)return e.DEPTH_STENCIL;if(i===Br)return e.RED;if(i===uo)return e.RED_INTEGER;if(i===yi)return e.RG;if(i===fo)return e.RG_INTEGER;if(i===po)return e.RGBA_INTEGER;if(i===zr||i===kr||i===Hr||i===Gr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===_o||i===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vo||i===yo||i===Mo||i===bo||i===So||i===Wr||i===Eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vo||i===yo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return r.COMPRESSED_R11_EAC;if(i===So)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===To)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===ko||i===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===Wo||i===Vr||i===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===xi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class Cu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Os(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iu extends Un{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,f=null,h=null,p=null,v=typeof XRWebGLBinding<"u",R=new Cu,g={},m=t.getContextAttributes(),M=null,w=null,x=[],y=[],T=new Ge,d=null,b=null,I=new Wt;I.viewport=new ht;let S=new Wt;S.viewport=new ht;let C=[I,S],P=new Ml,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let de=x[ae];if(de===void 0)de=new Ds,x[ae]=de;return de.getTargetRaySpace()},this.getControllerGrip=function(ae){let de=x[ae];if(de===void 0)de=new Ds,x[ae]=de;return de.getGripSpace()},this.getHand=function(ae){let de=x[ae];if(de===void 0)de=new Ds,x[ae]=de;return de.getHandSpace()};function z(ae){let de=y.indexOf(ae.inputSource);if(de===-1)return;let we=x[de];if(we!==void 0)we.update(ae.inputSource,ae.frame,l||r),we.dispatchEvent({type:ae.type,data:ae.inputSource})}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",O);for(let ae=0;ae<x.length;ae++){let de=y[ae];if(de===null)continue;y[ae]=null,x[ae].disconnect(de)}L=null,N=null,R.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(M),h=null,f=null,u=null,i=null,w=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(T.width,T.height,!1),b!==null){let ae=b.camera;ae.fov=b.fov,ae.zoom=b.zoom,ae.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){if(s=ae,n.isPresenting===!0)Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){if(a=ae,n.isPresenting===!0)Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){if(u===null&&v)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(T),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let we={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new rn(h.framebufferWidth,h.framebufferHeight,{format:qt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we=null,Re=null,De=null;if(m.depth)De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=m.stencil?Nn:vi,Re=m.stencil?xi:Yn;let Te={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Te),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new rn(f.textureWidth,f.textureHeight,{format:qt,type:fn,depthTexture:new Zn(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function O(ae){for(let de=0;de<ae.removed.length;de++){let we=ae.removed[de],Re=y.indexOf(we);if(Re>=0)y[Re]=null,x[Re].disconnect(we)}for(let de=0;de<ae.added.length;de++){let we=ae.added[de],Re=y.indexOf(we);if(Re===-1){for(let Te=0;Te<x.length;Te++)if(Te>=y.length){y.push(we),Re=Te;break}else if(y[Te]===null){y[Te]=we,Re=Te;break}if(Re===-1)break}let De=x[Re];if(De)De.connect(we)}}function se(ae,de){if(de===null)ae.matrixWorld.copy(ae.matrix);else ae.matrixWorld.multiplyMatrices(de.matrixWorld,ae.matrix);ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let{near:de,far:we}=ae;if(R.texture!==null){if(R.depthNear>0)de=R.depthNear;if(R.depthFar>0)we=R.depthFar}if(P.near=S.near=I.near=de,P.far=S.far=I.far=we,L!==P.near||N!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far;P.layers.mask=ae.layers.mask|6,I.layers.mask=P.layers.mask&-5,S.layers.mask=P.layers.mask&-3;let Re=ae.parent,De=P.cameras;se(P,Re);for(let Te=0;Te<De.length;Te++)se(De[Te],Re);if(P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),b===null&&ae.isPerspectiveCamera)b={camera:ae,fov:ae.fov,zoom:ae.zoom};q(ae,P,Re)};function q(ae,de,we){if(we===null)ae.matrix.copy(de.matrixWorld);else ae.matrix.copy(we.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(de.matrixWorld);if(ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse),ae.isPerspectiveCamera)ae.fov=Ki*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(f===null&&h===null)return;return o},this.setFoveation=function(ae){if(o=ae,f!==null)f.fixedFoveation=ae;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=ae},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(P)},this.getCameraTexture=function(ae){return g[ae]};let ie=null;function _e(ae,de){if(c=de.getViewerPose(l||r),p=de,c!==null){let we=c.views;if(h!==null)e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w);let Re=!1;if(we.length!==P.cameras.length)P.cameras.length=0,Re=!0;for(let We=0;We<we.length;We++){let ke=we[We],tt=null;if(h!==null)tt=h.getViewport(ke);else{let at=u.getViewSubImage(f,ke);if(tt=at.viewport,We===0)e.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(w)}let qe=C[We];if(qe===void 0)qe=new Wt,qe.layers.enable(We),qe.viewport=new ht,C[We]=qe;if(qe.matrix.fromArray(ke.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ke.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),We===0)P.matrix.copy(qe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Re===!0)P.cameras.push(qe)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let We=u.getDepthInformation(we[0]);if(We&&We.isValid&&We.texture)R.init(We,i.renderState)}if(De&&De.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<we.length;We++){let ke=we[We].camera;if(ke){let tt=g[ke];if(!tt)tt=new Qr,g[ke]=tt;let qe=u.getCameraImage(ke);tt.sourceTexture=qe}}}}for(let we=0;we<x.length;we++){let Re=y[we],De=x[we];if(Re!==null&&De!==void 0)De.update(Re,de,l||r)}if(ie)ie(ae,de);if(de.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:de});p=null}let pe=new fu;pe.setAnimationLoop(_e),this.setAnimationLoop=function(ae){ie=ae},this.dispose=function(){}}}var i_=new it,Pu=new He;Pu.set(-1,0,0,0,1,0,0,0,1);function s_(e,t){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,ll(e)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,M,w,x){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),f(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),u(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),h(g,m),m.isMeshPhysicalMaterial)p(g,m,x)}else if(m.isMeshMatcapMaterial)r(g,m),v(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),R(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(a(g,m),m.isLineDashedMaterial)o(g,m)}else if(m.isPointsMaterial)l(g,m,M,w);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$t)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$t)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:w,envMapRotation:x}=M;if(w){if(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Pu);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function a(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,w){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=w*0.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,0.0001)}function f(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function h(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function p(g,m,M){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function v(g,m){if(m.matcap)g.matcap.value=m.matcap}function R(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(e,t,n,i){let s={},r={};function a(M,w){let x=w.program;i.uniformBlockBinding(M,x,s[M.id])}function o(M,w){let x=s[M.id];if(x===void 0)v(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",g);let y=w.program;i.updateUBOMapping(M,y);let T=t.render.frame;if(r[M.id]!==T)c(M),r[M.id]=T}function l(M){let w=e.createBuffer(),{__size:x,usage:y}=M;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,x,y),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],{uniforms:x,__cache:y}=M;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,d=x.length;T<d;T++){let b=x[T];if(Array.isArray(b))for(let I=0,S=b.length;I<S;I++)u(b[I],T,I,y);else u(b,T,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(M,w,x,y){if(h(M,w,x,y)===!0){let{__offset:T,value:d}=M;if(Array.isArray(d)){let b=0;for(let I=0;I<d.length;I++){let S=d[I],C=R(S,!0);f(S,M.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,M.__data)}}function f(M,w,x){if(typeof M==="number"||typeof M==="boolean")w[x]=M;else if(M.isMatrix3)w[x]=M.elements[0],w[x+1]=M.elements[1],w[x+2]=M.elements[2],w[x+3]=0,w[x+4]=M.elements[3],w[x+5]=M.elements[4],w[x+6]=M.elements[5],w[x+7]=0,w[x+8]=M.elements[6],w[x+9]=M.elements[7],w[x+10]=M.elements[8],w[x+11]=0;else if(ArrayBuffer.isView(M))w.set(M.subarray(0,w.length-x),x);else M.toArray(w,x)}function h(M,w,x,y){let T=M.value,d=w+"_"+x;if(Array.isArray(T)){if(y[d]===void 0)y[d]=[];let b=y[d],I=!1;for(let S=0;S<T.length;S++)if(p(T[S],b,S)===!0)I=!0;return I}return p(T,y,d)}function p(M,w,x){if(w[x]===void 0){if(typeof M==="number"||typeof M==="boolean")w[x]=M;else if(ArrayBuffer.isView(M))w[x]=M.slice();else w[x]=M.clone();return!0}else{let y=w[x];if(typeof M==="number"||typeof M==="boolean"){if(y!==M)return w[x]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(y.equals(M)===!1)return y.copy(M),!0}return!1}function v(M){let w=M.uniforms,x=0,y=16;for(let d=0,b=w.length;d<b;d++){let I=Array.isArray(w[d])?w[d]:[w[d]];for(let S=0,C=I.length;S<C;S++){let P=I[S],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(w[d])||Array.isArray(P.value),z=x;for(let O=0,se=L.length;O<se;O++){let q=L[O],ie=R(q,N),_e=x%y,pe=_e%ie.boundary,ae=_e+pe;if(x+=pe,ae!==0&&y-ae<ie.storage)x+=y-ae;if(O===0)z=x;x+=ie.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((x-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let T=x%y;if(T>0)x+=y-T;return M.__size=x,M.__cache={},this}function R(M,w){let x={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")x.boundary=4,x.storage=4;else if(M.isVector2)x.boundary=8,x.storage=8;else if(M.isVector3||M.isColor)x.boundary=16,x.storage=12;else if(M.isVector4)x.boundary=16,x.storage=16;else if(M.isMatrix3)x.boundary=16,x.storage=48;else if(M.isMatrix4)x.boundary=16,x.storage=64;else if(M.isTexture)Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))x.boundary=16,x.storage=M.byteLength;else Oe("WebGLRenderer: Unsupported uniform value type.",M);if(w===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(M){let w=M.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function o_(){if(En===null)En=new pn(a_,16,16,yi,sn),En.name="DFG_LUT",En.minFilter=Tt,En.magFilter=Tt,En.wrapS=Fr,En.wrapT=Fr,En.generateMipmaps=!1,En.needsUpdate=!0;return En}class Cl{constructor(e={}){let{canvas:t=Lh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let v=h,R=new Set([po,fo,uo]),g=new Set([fn,Yn,Is,xi,co,ho]),m=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,y=null,T=[],d=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,S=!1,C=null,P=null,L=null,N=null;this._outputColorSpace=$n;let z=0,V=0,O=null,se=-1,q=null,ie=new ht,_e=new ht,pe=null,ae=new Pe(0),de=0,{width:we,height:Re}=t,De=1,Te=null,Ve=null,We=new ht(0,0,we,Re),ke=new ht(0,0,we,Re),tt=!1,qe=new fi,at=new Jr,ut=!1,Fe=!1,Ze=new it,nt=new W,mt=new ht,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Dt(){return O===null?De:1}let k=n;function Jt(A,B){return t.getContext(A,B)}let st,yt,ve,ct,F,Y,oe,E,_,U,Z,K,le,ee,G,X,ue,Ee,D,te,re,he,xe;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Bc}`);if(t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),k===null){if(k=Jt("webgl2",A),k===null)if(Jt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(A){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Be("WebGLRenderer: "+A.message),A}function H(){if(st=new x0(k),st.init(),re=new e_(k,st),yt=new o0(k,st,e,re),ve=new jg(k,st),yt.reversedDepthBuffer&&f)ve.buffers.depth.setReversed(!0);P=k.createFramebuffer(),L=k.createFramebuffer(),N=k.createFramebuffer(),ct=new M0(k),F=new Bg,Y=new Qg(k,st,ve,F,yt,re,ct),oe=new _0(I),E=new yf(k),he=new r0(k,E),_=new v0(k,E,ct,he),U=new S0(k,_,E,he,ct),Ee=new b0(k,yt,Y),G=new l0(F),Z=new Og(I,oe,st,yt,he,G),K=new s_(I,F),le=new kg,ee=new qg(st),ue=new s0(I,oe,ve,U,p,o),X=new Kg(I,U,yt),xe=new r_(k,ct,yt,ve),D=new a0(k,st,ct),te=new y0(k,st,ct),ct.programs=Z.programs,I.capabilities=yt,I.extensions=st,I.properties=F,I.renderLists=le,I.shadowMap=X,I.state=ve,I.info=ct}if(v!==fn)b=new w0(v,t.width,t.height,a,i,s);let ce=new Iu(I,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(A){if(A===void 0||A===De)return;De=A,this.setSize(we,Re,!1)},this.getSize=function(A){return A.set(we,Re)},this.setSize=function(A,B,ne=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(we=A,Re=B,t.width=Math.floor(A*De),t.height=Math.floor(B*De),ne===!0)t.style.width=A+"px",t.style.height=B+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(we*De,Re*De).floor()},this.setDrawingBufferSize=function(A,B,ne){if(we=A,Re=B,De=ne,t.width=Math.floor(A*ne),t.height=Math.floor(B*ne),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===fn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,B,ne,J){if(A.isVector4)We.set(A.x,A.y,A.z,A.w);else We.set(A,B,ne,J);ve.viewport(ie.copy(We).multiplyScalar(Dt()).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,B,ne,J){if(A.isVector4)ke.set(A.x,A.y,A.z,A.w);else ke.set(A,B,ne,J);ve.scissor(_e.copy(ke).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){ve.setScissorTest(tt=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){Ve=A},this.getClearColor=function(A){return A.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,ne=!0){let J=0;if(A){let j=!1;if(O!==null){let ye=O.texture.format;j=R.has(ye)}if(j){let ye=O.texture.type,Ce=g.has(ye),Me=ue.getClearColor(),Se=ue.getClearAlpha(),{r:Ue,g:ze,b:Je}=Me;if(Ce)m[0]=Ue,m[1]=ze,m[2]=Je,m[3]=Se,k.clearBufferuiv(k.COLOR,0,m);else M[0]=Ue,M[1]=ze,M[2]=Je,M[3]=Se,k.clearBufferiv(k.COLOR,0,M)}else J|=k.COLOR_BUFFER_BIT}if(B)J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(ne)J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(J!==0)k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),b!==null)b.dispose();ue.dispose(),le.dispose(),ee.dispose(),Y.dispose(),F.dispose(),oe.dispose(),U.dispose(),_.dispose(),he.dispose(),xe.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Yl),ce.removeEventListener("sessionend",$l),ei.stop()};function Q(A){A.preventDefault(),el("WebGLRenderer: Context Lost."),S=!0}function me(){el("WebGLRenderer: Context Restored."),S=!1;let A=ct.autoReset,B=X.enabled,ne=X.autoUpdate,J=X.needsUpdate,j=X.type;H(),ct.autoReset=A,X.enabled=B,X.autoUpdate=ne,X.needsUpdate=J,X.type=j}function fe(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let B=A.target;B.removeEventListener("dispose",ge),Ae(B)}function Ae(A){ot(A),F.remove(A)}function ot(A){let B=F.get(A).programs;if(B!==void 0){if(B.forEach(function(ne){Z.releaseProgram(ne)}),A.isShaderMaterial||A.isNodeMaterial)Z.releaseShaderCache(A)}}this.renderBufferDirect=function(A,B,ne,J,j,ye){if(B===null)B=xt;let Ce=j.isMesh&&j.matrixWorld.determinantAffine()<0,Me=dd(A,B,ne,J,j);ve.setMaterial(J,Ce);let Se=ne.index,Ue=1;if(J.wireframe===!0){if(Se=_.getWireframeAttribute(ne),Se===void 0)return;Ue=2}let ze=ne.drawRange,Je=ne.attributes.position,Le=ze.start*Ue,Ye=(ze.start+ze.count)*Ue;if(ye!==null)Le=Math.max(Le,ye.start*Ue),Ye=Math.min(Ye,(ye.start+ye.count)*Ue);if(Se!==null)Le=Math.max(Le,0),Ye=Math.min(Ye,Se.count);else if(Je!==void 0&&Je!==null)Le=Math.max(Le,0),Ye=Math.min(Ye,Je.count);let Mt=Ye-Le;if(Mt<0||Mt===1/0)return;he.setup(j,J,Me,ne,Se);let pt,dt=D;if(Se!==null)pt=E.get(Se),dt=te,dt.setIndex(pt);if(j.isMesh)if(J.wireframe===!0)ve.setLineWidth(J.wireframeLinewidth*Dt()),dt.setMode(k.LINES);else dt.setMode(k.TRIANGLES);else if(j.isLine){let Nt=J.linewidth;if(Nt===void 0)Nt=1;if(ve.setLineWidth(Nt*Dt()),j.isLineSegments)dt.setMode(k.LINES);else if(j.isLineLoop)dt.setMode(k.LINE_LOOP);else dt.setMode(k.LINE_STRIP)}else if(j.isPoints)dt.setMode(k.POINTS);else if(j.isSprite)dt.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(!st.get("WEBGL_multi_draw")){let{_multiDrawStarts:Nt,_multiDrawCounts:Ie,_multiDrawCount:Gt}=j,rt=Se?E.get(Se).bytesPerElement:1,ti=F.get(J).currentProgram.getUniforms();for(let Ut=0;Ut<Gt;Ut++)ti.setValue(k,"_gl_DrawID",Ut),dt.render(Nt[Ut]/rt,Ie[Ut])}else dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)dt.renderInstances(Le,Mt,j.count);else if(ne.isInstancedBufferGeometry){let Nt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ie=Math.min(ne.instanceCount,Nt);dt.renderInstances(Le,Mt,Ie)}else dt.render(Le,Mt)};function Ct(A,B,ne,J){if(C!==null&&A.isNodeMaterial)C.setObject(J,A);if(ut===!0)G.setState(A,ne,!1);if(A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1)A.side=$t,A.needsUpdate=!0,fs(A,B,J),A.side=Qi,A.needsUpdate=!0,fs(A,B,J),A.side=kt;else fs(A,B,J)}this.compile=function(A,B,ne=null){if(ne===null)ne=A;if(C!==null)C.renderStart(A,B,ne);if(y=ee.get(ne),y.init(B),d.push(y),ne.traverseVisible(function(j){if(j.isLight&&j.layers.test(B.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}}),A!==ne)A.traverseVisible(function(j){if(j.isLight&&j.layers.test(B.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}});if(y.setupLights(),C!==null)C.updateLights(y.state.lightsArray);if(Fe=this.localClippingEnabled,ut=G.init(this.clippingPlanes,Fe),ut===!0)G.setGlobalState(this.clippingPlanes,B);if(C!==null)X.render(y.state.shadowsArray,ne,B);let J=new Set;if(A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let Me=ye[Ce];Ct(Me,ne,B,j),J.add(Me)}else Ct(ye,ne,B,j),J.add(ye)}),y=d.pop(),C!==null)C.renderEnd();return J},this.compileAsync=function(A,B,ne=null){let J=this.compile(A,B,ne);return new Promise((j)=>{function ye(){if(J.forEach(function(Ce){let Se=F.get(Ce).currentProgram;if(Se===void 0||Se.isReady())J.delete(Ce)}),J.size===0){j(A);return}setTimeout(ye,10)}if(st.get("KHR_parallel_shader_compile")!==null)ye();else setTimeout(ye,10)})};let ds=null;function hd(A){if(ds)ds(A)}function Yl(){ei.stop()}function $l(){ei.start()}let ei=new fu;if(ei.setAnimationLoop(hd),typeof self<"u")ei.setContext(self);this.setAnimationLoop=function(A){ds=A,ce.setAnimationLoop(A),A===null?ei.stop():ei.start()},ce.addEventListener("sessionstart",Yl),ce.addEventListener("sessionend",$l),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C!==null)C.renderStart(A,B);let ne=ce.enabled===!0&&ce.isPresenting===!0,J=b!==null&&(O===null||ne)&&b.begin(I,O);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(ce.enabled===!0&&ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(ce.cameraAutoUpdate===!0)ce.updateCamera(B);B=ce.getCamera()}if(A.isScene===!0)A.onBeforeRender(I,A,B,O);if(y=ee.get(A,d.length),y.init(B),y.state.textureUnits=Y.getTextureUnits(),d.push(y),Ze.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)at.setFromArrayCamera(B);else qe.setFromProjectionMatrix(Ze,Qo,B.reversedDepth);if(Fe=this.localClippingEnabled,ut=G.init(this.clippingPlanes,Fe),x=le.get(A,T.length),x.init(),T.push(x),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=I.xr.getDepthSensingMesh();if(Ce!==null)Ea(Ce,B,-1/0,I.sortObjects)}if(Ea(A,B,0,I.sortObjects),x.finish(),C!==null)C.updateLights(y.state.lightsArray);if(I.sortObjects===!0)x.sort(Te,Ve);if(Lt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Lt)ue.addToRenderList(x,A);if(this.info.autoReset===!0)this.info.reset();if(ut===!0)G.beginShadows();let j=y.state.shadowsArray;if(X.render(j,A,B),ut===!0)G.endShadows();if((J&&b.hasRenderPass())===!1){let Ce=x.opaque,Me=x.transmissive;if(y.setupLights(),B.isArrayCamera){let Se=B.cameras;if(Me.length>0)for(let Ue=0,ze=Se.length;Ue<ze;Ue++){let Je=Se[Ue];Jl(Ce,Me,A,Je)}if(Lt)ue.render(A);for(let Ue=0,ze=Se.length;Ue<ze;Ue++){let Je=Se[Ue];Zl(x,A,Je,Je.viewport)}}else{if(Me.length>0)Jl(Ce,Me,A,B);if(Lt)ue.render(A);Zl(x,A,B)}}if(O!==null&&V===0)Y.updateMultisampleRenderTarget(O),Y.updateRenderTargetMipmap(O);if(J)b.end(I);if(A.isScene===!0)A.onAfterRender(I,A,B);if(he.resetDefaultState(),se=-1,q=null,d.pop(),d.length>0){if(y=d[d.length-1],Y.setTextureUnits(y.state.textureUnits),ut===!0)G.setGlobalState(I.clippingPlanes,y.state.camera)}else y=null;if(T.pop(),T.length>0)x=T[T.length-1];else x=null;if(C!==null)C.renderEnd()};function Ea(A,B,ne,J){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(B)}else if(A.isLight){if(y.pushLight(A),A.castShadow)y.pushShadow(A)}else if(A.isSprite){let Ce=B.isArrayCamera?at:qe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){if(J)mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ze);let Me=U.update(A),Se=A.material;if(Se.visible)x.push(A,Me,Se,ne,mt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=B.isArrayCamera?at:qe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let Me=U.update(A),Se=A.material;if(J){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();mt.copy(A.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();mt.copy(Me.boundingSphere.center)}mt.applyMatrix4(A.matrixWorld).applyMatrix4(Ze)}if(Array.isArray(Se)){let Ue=Me.groups;for(let ze=0,Je=Ue.length;ze<Je;ze++){let Le=Ue[ze],Ye=Se[Le.materialIndex];if(Ye&&Ye.visible)x.push(A,Me,Ye,ne,mt.z,Le,B)}}else if(Se.visible)x.push(A,Me,Se,ne,mt.z,null,B)}}}let ye=A.children;for(let Ce=0,Me=ye.length;Ce<Me;Ce++)Ea(ye[Ce],B,ne,J)}function Zl(A,B,ne,J){let{opaque:j,transmissive:ye,transparent:Ce}=A;if(y.setupLightsView(ne),ut===!0)G.setGlobalState(I.clippingPlanes,ne);if(J)ve.viewport(ie.copy(J));if(j.length>0)Ks(j,B,ne);if(ye.length>0)Ks(ye,B,ne);if(Ce.length>0)Ks(Ce,B,ne);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Jl(A,B,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let Le=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new rn(1,1,{generateMipmaps:!0,type:Le?sn:fn,minFilter:Mn,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ye=y.state.transmissionRenderTarget[J.id],Ce=J.viewport||ie;ye.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);let Me=I.getRenderTarget(),Se=I.getActiveCubeFace(),Ue=I.getActiveMipmapLevel();if(I.setRenderTarget(ye),I.getClearColor(ae),de=I.getClearAlpha(),de<1)I.setClearColor(16777215,0.5);if(I.clear(),Lt)ue.render(ne);let ze=I.toneMapping;I.toneMapping=yn;let Je=J.viewport;if(J.viewport!==void 0)J.viewport=void 0;if(y.setupLightsView(J),ut===!0)G.setGlobalState(I.clippingPlanes,J);if(Ks(A,ne,J),Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye),st.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ye=0,Mt=B.length;Ye<Mt;Ye++){let pt=B[Ye],{object:dt,geometry:Nt,material:Ie,group:Gt}=pt;if(Ie.side===kt&&dt.layers.test(J.layers)){let rt=Ie.side;Ie.side=$t,Ie.needsUpdate=!0,Kl(dt,ne,J,Nt,Ie,Gt),Ie.side=rt,Ie.needsUpdate=!0,Le=!0}}if(Le===!0)Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye)}if(I.setRenderTarget(Me,Se,Ue),I.setClearColor(ae,de),Je!==void 0)J.viewport=Je;I.toneMapping=ze}function Ks(A,B,ne){let J=B.isScene===!0?B.overrideMaterial:null;for(let j=0,ye=A.length;j<ye;j++){let Ce=A[j],{object:Me,geometry:Se,group:Ue}=Ce,ze=Ce.material;if(ze.allowOverride===!0&&J!==null)ze=J;if(Me.layers.test(ne.layers))Kl(Me,B,ne,Se,ze,Ue)}}function Kl(A,B,ne,J,j,ye){if(C!==null&&j.isNodeMaterial)C.setObject(A,j);if(A.onBeforeRender(I,B,ne,J,j,ye),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(I,B,ne,J,A,ye),j.transparent===!0&&j.side===kt&&j.forceSinglePass===!1)j.side=$t,j.needsUpdate=!0,I.renderBufferDirect(ne,B,J,j,A,ye),j.side=Qi,j.needsUpdate=!0,I.renderBufferDirect(ne,B,J,j,A,ye),j.side=kt;else I.renderBufferDirect(ne,B,J,j,A,ye);A.onAfterRender(I,B,ne,J,j,ye)}function jl(A){let B=0;for(let ne of A)if(ne.texture!==null)B++;return B}function fs(A,B,ne){if(B.isScene!==!0)B=xt;let J=F.get(A),j=y.state.lights,ye=y.state.shadowsArray,Ce=j.state.version,Me=Z.getParameters(A,j.state,ye,B,ne,y.state.lightProbeGridArray),Se=Z.getProgramCacheKey(Me),Ue=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(J.envMap=oe.get(A.envMap||J.environment,ze),J.envMapRotation=J.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ue===void 0)A.addEventListener("dispose",ge),Ue=new Map,J.programs=Ue,J.programVariants=new Map;let Je=Ue.get(Se);if(Je!==void 0){if(J.currentProgram===Je&&J.lightsStateVersion===Ce)return ec(A,Me),Je}else{if(Me.uniforms=Z.getUniforms(A),C!==null&&A.isNodeMaterial)C.build(A,ne,Me);A.onBeforeCompile(Me,I),Je=Z.acquireProgram(Me,Se),Ue.set(Se,Je),J.uniforms=Me.uniforms}let Le=J.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Le.clippingPlanes=G.uniform;if(ec(A,Me),J.needsLights=pd(A),J.lightsStateVersion=Ce,J.needsLights)Le.ambientLightColor.value=j.state.ambient,Le.sunLights.value=j.state.sun,Le.sunLightShadows.value=j.state.sunShadow,Le.directionalLights.value=j.state.directional,Le.directionalLightShadows.value=j.state.directionalShadow,Le.spotLights.value=j.state.spot,Le.spotLightShadows.value=j.state.spotShadow,Le.rectAreaLights.value=j.state.rectArea,Le.ltc_1.value=j.state.rectAreaLTC1,Le.ltc_2.value=j.state.rectAreaLTC2,Le.pointLights.value=j.state.point,Le.pointLightShadows.value=j.state.pointShadow,Le.hemisphereLights.value=j.state.hemi,Le.sunShadowMatrix.value=j.state.sunShadowMatrix,Le.sunShadowCascade.value=j.state.sunShadowCascade,Le.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Le.spotLightMatrix.value=j.state.spotLightMatrix,Le.spotLightMap.value=j.state.spotLightMap,Le.pointShadowMatrix.value=j.state.pointShadowMatrix;return J.numLightProbeGrids=jl(y.state.lightProbeGridArray),J.currentProgram=Je,J.uniformsList=null,Je}function ud(A,B,ne,J,j){let ye=F.get(A),Ce=ye.currentProgram.id+","+J+","+j,Me=ye.programVariants.get(Ce);if(Me===void 0)Me=fs(A,B,ne),ye.programVariants.set(Ce,Me);else ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=J,ye.toneMapping=j;return Me}function Ql(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Xs.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function ec(A,B){let ne=F.get(A);ne.outputColorSpace=B.outputColorSpace,ne.batching=B.batching,ne.batchingColor=B.batchingColor,ne.instancing=B.instancing,ne.instancingColor=B.instancingColor,ne.instancingMorph=B.instancingMorph,ne.skinning=B.skinning,ne.morphTargets=B.morphTargets,ne.morphNormals=B.morphNormals,ne.morphColors=B.morphColors,ne.morphTargetsCount=B.morphTargetsCount,ne.numClippingPlanes=B.numClippingPlanes,ne.numIntersection=B.numClipIntersection,ne.vertexAlphas=B.vertexAlphas,ne.vertexTangents=B.vertexTangents,ne.toneMapping=B.toneMapping}function dd(A,B,ne,J,j){if(B.isScene!==!0)B=xt;Y.resetTextureUnits();let ye=B.fog,Ce=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Me=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ke.workingColorSpace,Se=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ue=oe.get(J.envMap||Ce,Se),ze=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Je=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Le=!!ne.morphAttributes.position,Ye=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,pt=yn;if(J.toneMapped){if(O===null||O.isXRRenderTarget===!0)pt=I.toneMapping}let dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Nt=dt!==void 0?dt.length:0,Ie=F.get(J),Gt=y.state.lights;if(ut===!0){if(Fe===!0||A!==q){let gt=A===q&&J.id===se;G.setState(J,A,gt)}}let rt=!1,ti=!1;if(J.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==Gt.state.version)rt=!0;else if(j.isBatchedMesh&&Ie.batching===!1)rt=!0;else if(!j.isBatchedMesh&&Ie.batching===!0)rt=!0;else if(j.isBatchedMesh&&Ie.batchingColor===!0&&j._colorsTexture===null)rt=!0;else if(j.isBatchedMesh&&Ie.batchingColor===!1&&j._colorsTexture!==null)rt=!0;else if(j.isInstancedMesh&&Ie.instancing===!1)rt=!0;else if(!j.isInstancedMesh&&Ie.instancing===!0)rt=!0;else if(j.isSkinnedMesh&&Ie.skinning===!1)rt=!0;else if(!j.isSkinnedMesh&&Ie.skinning===!0)rt=!0;else if(j.isInstancedMesh&&Ie.instancingColor===!0&&j.instanceColor===null)rt=!0;else if(j.isInstancedMesh&&Ie.instancingColor===!1&&j.instanceColor!==null)rt=!0;else if(j.isInstancedMesh&&Ie.instancingMorph===!0&&j.morphTexture===null)rt=!0;else if(j.isInstancedMesh&&Ie.instancingMorph===!1&&j.morphTexture!==null)rt=!0;else if(Ie.envMap!==Ue)rt=!0;else if(J.fog===!0&&Ie.fog!==ye)rt=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==G.numPlanes||Ie.numIntersection!==G.numIntersection))rt=!0;else if(Ie.vertexAlphas!==ze)rt=!0;else if(Ie.vertexTangents!==Je)rt=!0;else if(Ie.morphTargets!==Le)rt=!0;else if(Ie.morphNormals!==Ye)rt=!0;else if(Ie.morphColors!==Mt)rt=!0;else if(Ie.morphTargetsCount!==Nt)rt=!0;else if(Ie.numLightProbeGrids!==jl(y.state.lightProbeGridArray))rt=!0;else if(Ie.outputColorSpace!==Me||Ie.toneMapping!==pt)ti=!0}else rt=!0,Ie.__version=J.version;let Ut=Ie.currentProgram;if(rt===!0||ti===!0){if(Ut=ti===!0?ud(J,B,j,Me,pt):fs(J,B,j),C&&J.isNodeMaterial)C.onUpdateProgram(J,Ut,Ie)}let js=!1,zn=!1,ni=!1,et=Ut.getUniforms(),It=Ie.uniforms;if(ve.useProgram(Ut.program))js=!0,zn=!0,ni=!0;if(J.id!==se)se=J.id,zn=!0;if(js||q!==A){if(ve.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();et.setValue(k,"projectionMatrix",A.projectionMatrix),et.setValue(k,"viewMatrix",A.matrixWorldInverse);let wt=et.map.cameraPosition;if(wt!==void 0)wt.setValue(k,nt.setFromMatrixPosition(A.matrixWorld));if(yt.logarithmicDepthBuffer)et.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)et.setValue(k,"isOrthographic",A.isOrthographicCamera===!0);if(q!==A)q=A,zn=!0,ni=!0}if(Ie.needsLights){if(Gt.state.sunShadowMap.length>0)et.setValue(k,"sunShadowMap",Gt.state.sunShadowMap,Y);if(Gt.state.directionalShadowMap.length>0)et.setValue(k,"directionalShadowMap",Gt.state.directionalShadowMap,Y);if(Gt.state.spotShadowMap.length>0)et.setValue(k,"spotShadowMap",Gt.state.spotShadowMap,Y);if(Gt.state.pointShadowMap.length>0)et.setValue(k,"pointShadowMap",Gt.state.pointShadowMap,Y)}if(j.isSkinnedMesh){et.setOptional(k,j,"bindMatrix"),et.setOptional(k,j,"bindMatrixInverse");let gt=j.skeleton;if(gt){if(gt.boneTexture===null)gt.computeBoneTexture();et.setValue(k,"boneTexture",gt.boneTexture,Y)}}if(j.isBatchedMesh){if(et.setOptional(k,j,"batchingTexture"),et.setValue(k,"batchingTexture",j._matricesTexture,Y),et.setOptional(k,j,"batchingIdTexture"),et.setValue(k,"batchingIdTexture",j._indirectTexture,Y),et.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null)et.setValue(k,"batchingColorTexture",j._colorsTexture,Y)}let on=ne.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)Ee.update(j,ne,Ut);if(zn||Ie.receiveShadow!==j.receiveShadow)Ie.receiveShadow=j.receiveShadow,et.setValue(k,"receiveShadow",j.receiveShadow);if((J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null)It.envMapIntensity.value=B.environmentIntensity;if(It.dfgLUT!==void 0)It.dfgLUT.value=o_();if(zn){if(et.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights)fd(It,ni);if(ye&&J.fog===!0)K.refreshFogUniforms(It,ye);if(K.refreshMaterialUniforms(It,J,De,Re,y.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let gt=w,wt=0;for(let mn of y.state.lightProbeGridArray){if(mn.texture===null)continue;gt.textures[wt]=mn.texture,gt.min[wt]=mn.boundingBox.min,gt.max[wt]=mn.boundingBox.max,gt.resolution[wt]=mn.resolution,gt.intensity[wt]=mn.intensity,wt++}for(let mn in gt)gt[mn].length=wt;It.probesSH.value=gt.textures,It.probesMin.value=gt.min,It.probesMax.value=gt.max,It.probesResolution.value=gt.resolution,It.probesIntensity.value=gt.intensity}Xs.upload(k,Ql(Ie),It,Y)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0)Xs.upload(k,Ql(Ie),It,Y),J.uniformsNeedUpdate=!1;if(J.isSpriteMaterial)et.setValue(k,"center",j.center);if(et.setValue(k,"modelViewMatrix",j.modelViewMatrix),et.setValue(k,"normalMatrix",j.normalMatrix),et.setValue(k,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let gt=J.uniformsGroups;for(let wt=0,mn=gt.length;wt<mn;wt++){let nc=gt[wt];xe.update(nc,Ut),xe.bind(nc,Ut)}}return Ut}function fd(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function pd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,B,ne){let J=F.get(A);if(J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1)J.__useRenderToTexture=!1;F.get(A.texture).__webglTexture=B,F.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let ne=F.get(A);ne.__webglFramebuffer=B,ne.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,ne=0){O=A,z=B,V=ne;let J=null,j=!1,ye=!1;if(A){let Me=F.get(A);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),ie.copy(A.viewport),_e.copy(A.scissor),pe=A.scissorTest,ve.viewport(ie),ve.scissor(_e),ve.setScissorTest(pe),se=-1;return}else if(Me.__webglFramebuffer===void 0)Y.setupRenderTarget(A);else if(Me.__hasExternalTextures)Y.rebindTextures(A,F.get(A.texture).__webglTexture,F.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&F.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(A)}}let Se=A.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)ye=!0;let Ue=F.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Ue[B]))J=Ue[B][ne];else J=Ue[B];j=!0}else if(A.samples>0&&Y.useMultisampledRTT(A)===!1)J=F.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Ue))J=Ue[ne];else J=Ue;ie.copy(A.viewport),_e.copy(A.scissor),pe=A.scissorTest}else ie.copy(We).multiplyScalar(De).round(),_e.copy(ke).multiplyScalar(De).round(),pe=tt;if(ne!==0)J=P;if(ve.bindFramebuffer(k.FRAMEBUFFER,J))ve.drawBuffers(A,J);if(ve.viewport(ie),ve.scissor(_e),ve.setScissorTest(pe),j){let Me=F.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,ne)}else if(ye){let Me=B;for(let Se=0;Se<A.textures.length;Se++){let Ue=F.get(A.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,Ue.__webglTexture,ne,Me)}}else if(A!==null&&ne!==0){let Me=F.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,ne)}se=-1};function tc(A){let B=F.get(A);if(B.__readFormat!==A.format||B.__readType!==A.type)B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=yt.textureFormatReadable(A.format),B.__typeReadable=yt.textureTypeReadable(A.type);return B}if(this.readRenderTargetPixels=function(A,B,ne,J,j,ye,Ce,Me=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=F.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0)Se=Se[Ce];if(Array.isArray(Se))Se=Se[0];if(Se){let Ue=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Se);try{let ze=A.textures[Me],{format:Je,type:Le}=ze;if(A.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+Me);let Ye=tc(ze);if(Ye.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=A.width-J&&(ne>=0&&ne<=A.height-j))k.readPixels(B,ne,J,j,re.convert(Je),re.convert(Le),ye)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,B,ne,J,j,ye,Ce,Me=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=F.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0)Se=Se[Ce];if(Array.isArray(Se))Se=Se[0];if(Se)if(B>=0&&B<=A.width-J&&(ne>=0&&ne<=A.height-j)){let Ue=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Se);let ze=A.textures[Me],{format:Je,type:Le}=ze;if(A.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+Me);let Ye=tc(ze);if(Ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(B,ne,J,j,re.convert(Je),re.convert(Le),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ue);let pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Nh(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Mt),k.deleteSync(pt),ye}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,ne=0){let J=Math.pow(2,-ne),j=Math.floor(A.image.width*J),ye=Math.floor(A.image.height*J),Ce=B!==null?B.x:0,Me=B!==null?B.y:0;Y.setTexture2D(A,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ne,0,0,Ce,Me,j,ye),ve.unbindTexture()},this.copyTextureToTexture=function(A,B,ne=null,J=null,j=0,ye=0){let Ce,Me,Se,Ue,ze,Je,Le,Ye,Mt,pt=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(ne!==null)Ce=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Se=ne.isBox3?ne.max.z-ne.min.z:1,Ue=ne.min.x,ze=ne.min.y,Je=ne.isBox3?ne.min.z:0;else{let et=Math.pow(2,-j);if(Ce=Math.floor(A.width*et),Me=Math.floor(A.height*et),A.isDataArrayTexture)Se=pt.depth;else if(A.isData3DTexture)Se=Math.floor(pt.depth*et);else Se=1;Ue=0,ze=0,Je=0}if(J!==null)Le=J.x,Ye=J.y,Mt=J.z;else Le=0,Ye=0,Mt=0;let dt=re.convert(B.format),Nt=re.convert(B.type),Ie;if(B.isData3DTexture)Y.setTexture3D(B,0),Ie=k.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Y.setTexture2DArray(B,0),Ie=k.TEXTURE_2D_ARRAY;else Y.setTexture2D(B,0),Ie=k.TEXTURE_2D;ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Gt=ve.getParameter(k.UNPACK_ROW_LENGTH),rt=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),ti=ve.getParameter(k.UNPACK_SKIP_PIXELS),Ut=ve.getParameter(k.UNPACK_SKIP_ROWS),js=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),ve.pixelStorei(k.UNPACK_SKIP_ROWS,ze),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);let zn=A.isDataArrayTexture||A.isData3DTexture,ni=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let et=F.get(A),It=F.get(B),on=F.get(et.__renderTarget),gt=F.get(It.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let wt=0;wt<Se;wt++){if(zn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(A).__webglTexture,j,Je+wt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(B).__webglTexture,ye,Mt+wt);k.blitFramebuffer(Ue,ze,Ue+Ce,ze+Me,Le,Ye,Le+Ce,Ye+Me,k.DEPTH_BUFFER_BIT,k.NEAREST)}ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||F.has(A)){let et=F.get(A),It=F.get(B);ve.bindFramebuffer(k.READ_FRAMEBUFFER,L),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let on=0;on<Se;on++){if(zn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.__webglTexture,j,Je+on);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,et.__webglTexture,j);if(ni)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,ye,Mt+on);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,ye);if(j!==0)k.blitFramebuffer(Ue,ze,Ue+Ce,ze+Me,Le,Ye,Le+Ce,Ye+Me,k.COLOR_BUFFER_BIT,k.NEAREST);else if(ni)k.copyTexSubImage3D(Ie,ye,Le,Ye,Mt+on,Ue,ze,Ce,Me);else k.copyTexSubImage2D(Ie,ye,Le,Ye,Ue,ze,Ce,Me)}ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ni)if(A.isDataTexture||A.isData3DTexture)k.texSubImage3D(Ie,ye,Le,Ye,Mt,Ce,Me,Se,dt,Nt,pt.data);else if(B.isCompressedArrayTexture)k.compressedTexSubImage3D(Ie,ye,Le,Ye,Mt,pt.width,pt.height,Se,dt,pt.data);else k.texSubImage3D(Ie,ye,Le,Ye,Mt,Ce,Me,Se,dt,Nt,pt);else if(A.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,ye,Le,Ye,Ce,Me,dt,Nt,pt.data);else if(A.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Le,Ye,pt.width,pt.height,dt,pt.data);else k.texSubImage2D(k.TEXTURE_2D,ye,Le,Ye,Ce,Me,dt,Nt,pt);if(ve.pixelStorei(k.UNPACK_ROW_LENGTH,Gt),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,rt),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,ti),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,js),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)k.generateMipmap(Ie);ve.unbindTexture()},this.initRenderTarget=function(A){if(F.get(A).__webglFramebuffer===void 0)Y.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Y.setTextureCube(A,0);else if(A.isData3DTexture)Y.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Y.setTexture2DArray(A,0);else Y.setTexture2D(A,0);ve.unbindTexture()},this.resetState=function(){z=0,V=0,O=null,ve.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}async function l_(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let f=(c*a.width+u)*4,h=s+(c*t+u)*4;i[h]=l[f],i[h+1]=l[f+1],i[h+2]=l[f+2],i[h+3]=n?l[f+t*4]:255}}async function Lu(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:w,value:x}=await o.read();if(w)break;if(l+x.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(x,l),l+=x.length,i(l/s.size*0.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let c=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,f=0,h=()=>i(0.7+ ++f/u*0.3),p={},v=[];for(let w of["ground","big","small"]){let x=s.tex[w],y=w==="big"&&t?x.size/2:x.size,T=new Uint8Array(y*y*4*x.files.length),d=new is(T,y,y,x.files.length);d.colorSpace=$n,d.wrapS=d.wrapT=ts,d.magFilter=Tt,d.minFilter=Mn,d.generateMipmaps=!0,d.anisotropy=n,p[w]=d,x.files.forEach((b,I)=>v.push(()=>l_(new Blob([a.subarray(b[0],b[0]+b[1])],{type:"image/webp"}),y,w!=="ground",T,y*y*4*I).then(h)))}await Promise.all(Array.from({length:6},async()=>{for(let w=v.shift();w;w=v.shift())await w()}));for(let w of["ground","big","small"])p[w].needsUpdate=!0;let R={},g={},m=new DataView(c),M=s.stride;for(let[w,x]of Object.entries(s.models))if(R[w]=x.parts.map((y)=>{let T=y.v[1],d=new Uint16Array(T*4),b=new Int8Array(T*4),I=new Float32Array(T*2),S=new Uint8Array(T*4);for(let P=0;P<T;P++){let L=(y.v[0]+P)*M;for(let N=0;N<3;N++)d[P*4+N]=m.getUint16(L+N*2,!0),b[P*4+N]=m.getInt8(L+8+N);I[P*2]=Gs.fromHalfFloat(m.getUint16(L+12,!0)),I[P*2+1]=Gs.fromHalfFloat(m.getUint16(L+14,!0)),S[P*4]=m.getUint8(L+7),S[P*4+1]=m.getUint8(L+11),S[P*4+2]=m.getUint8(L+16),S[P*4+3]=m.getUint8(L+17)+4*Math.round(m.getUint8(L+6)/255*63)}let C=new _t;return C.setAttribute("position",new vt(d,4,!0)),C.setAttribute("normal",new vt(b,4,!0)),C.setAttribute("aUv",new vt(I,2)),C.setAttribute("aInf",new vt(S,4)),C.setIndex(new vt(new Uint16Array(c,s.off[1]+y.i[0]*2,y.i[1]).slice(),1)),{g:C,arr:y.arr}}),x.a&&x.bones){let y=x.a[1],T=x.bones*3,d=new pn(new Uint16Array(c,s.off[2]+x.a[0]*2,T*y*4).slice(),T,y,qt,sn);d.needsUpdate=!0,g[w]=d}return{models:s.models,geo:R,bones:g,tex:p}}var Qe=null,Bn,ga,_a,qs,Ri=!1;try{Ri=localStorage.getItem("gw-mute")==="1"}catch{}var Du={};function xa(){if(Qe){if(Qe.state==="suspended")Qe.resume();return}try{Qe=new AudioContext,Bn=Qe.createGain(),Bn.gain.value=Ri?0:0.55,Bn.connect(Qe.destination),ga=Qe.createBuffer(1,Qe.sampleRate*2,Qe.sampleRate);let e=ga.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=Qe.createBufferSource(),n=Qe.createBiquadFilter(),i=Qe.createOscillator(),s=Qe.createGain();t.buffer=ga,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=0.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),_a=Qe.createGain(),_a.gain.value=0,t.connect(n).connect(_a).connect(Bn),t.start(),qs=Qe.createGain(),qs.gain.value=0,qs.connect(Bn)}catch{Qe=null}}var Nu=()=>Qe?.state==="running";function Uu(){if(Ri=!Ri,Qe)Bn.gain.value=Ri?0:0.55;try{localStorage.setItem("gw-mute",Ri?"1":"0")}catch{}}function Fu(e,t){if(!Qe||Qe.state!=="running")return;if(_a.gain.setTargetAtTime(e*0.5,Qe.currentTime,0.8),qs.gain.setTargetAtTime(t,Qe.currentTime,0.3),t>0.1&&Math.random()<0.16)bt(Qe.currentTime,0.02+Math.random()*0.03,0.12+Math.random()*0.12,1800+Math.random()*2600,4,qs)}function Et(e,t,n,i,s="sine",r=e){let a=Qe.createOscillator(),o=Qe.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.01),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Bn),a.start(t),a.stop(t+n+0.02)}function bt(e,t,n,i,s=1,r=Bn){let a=Qe.createBufferSource(),o=Qe.createBiquadFilter(),l=Qe.createGain();a.buffer=ga,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(0.0008,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+0.02)}function Il(e,t,n){let i=Qe.createOscillator(),s=Qe.createGain(),r=Qe.createOscillator(),a=Qe.createGain();i.type="triangle",i.frequency.setValueAtTime(t*0.62,e),i.frequency.exponentialRampToValueAtTime(t,e+0.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*0.7,e+2),r.frequency.value=5.5,a.gain.value=t*0.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+0.4),s.gain.linearRampToValueAtTime(n*0.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Bn),i.start(e),i.stop(e+2.2)}var jn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>Et(a,e+o*n,s,i,r)),c_={chop:0.1,pick:0.12,mine:0.1,hit:0.08,swing:0.1,bite:0.1,shot:0.08,eat:0.6};function Pl(e){if(!Qe||Ri||Qe.state!=="running")return;let t=Qe.currentTime+0.005,n=0.9+Math.random()*0.2;if(t-(Du[e]??-9)<(c_[e]??0.04))return;switch(Du[e]=t,e){case"chop":bt(t,0.07,0.35,900*n,2),Et(170*n,t,0.08,0.22,"triangle",90);break;case"pick":bt(t,0.12,0.2,2600*n,1.5);break;case"mine":Et(1500*n,t,0.12,0.09,"triangle",1350),bt(t,0.04,0.2,3200,3);break;case"swing":bt(t,0.12,0.12,1500*n,1.2);break;case"hit":bt(t,0.08,0.4,600*n,1.5),Et(130*n,t,0.1,0.3,"triangle",70);break;case"bite":Et(190*n,t,0.16,0.13,"sawtooth",95),bt(t,0.1,0.18,800,1);break;case"hurt":Et(240*n,t,0.16,0.2,"square",120);break;case"kill":Et(280*n,t,0.3,0.16,"sawtooth",80);break;case"shot":bt(t,0.16,0.22,2600*n,1.4),Et(420,t,0.06,0.1,"triangle",210);break;case"gone":bt(t,0.5,0.35,380,0.7);break;case"eat":Et(330,t,0.05,0.06,"triangle");break;case"feed":case"build":Et(240*n,t,0.08,0.24,"square",130),bt(t,0.05,0.22,1500,2);break;case"crack":bt(t,0.1,0.35,700*n,2);break;case"crash":bt(t,0.5,0.6,420,0.7),Et(100,t,0.4,0.4,"sine",38);break;case"out":bt(t,0.9,0.3,3200,0.8);break;case"open":jn(t,[523,659,784],0.08,0.14,0.5);break;case"upgrade":jn(t,[392,523,659,784],0.09,0.15,0.6),bt(t,0.06,0.2,3000,3);break;case"up":jn(t,[330,440,587],0.09,0.15,0.5);break;case"down":jn(t,[294,247,196],0.16,0.2,0.5,"sawtooth");break;case"dawn":jn(t,[294,370,440,587],0.22,0.12,1.4);break;case"lit":bt(t,1.2,0.5,700,0.6),jn(t+0.1,[262,330,392,523,659],0.14,0.2,1.5);break;case"storm":bt(t,2.4,0.5,500,0.6);break;case"howl":Il(t,520,0.13),Il(t+0.7,610,0.09),Il(t+1.3,450,0.08);break;case"roar":Et(110,t,1.3,0.5,"sawtooth",46),Et(83,t,1.4,0.4,"square",38),bt(t,1.3,0.5,320,0.7);break;case"charge":Et(150,t,0.4,0.2,"sawtooth",230);break;case"warn":Et(196,t,0.9,0.2,"sawtooth",392);break;case"frost":bt(t,0.45,0.45,2600,1.2),Et(1250,t,0.3,0.12,"triangle",420),Et(90,t,0.35,0.4,"sine",40);break;case"spit":bt(t,0.6,0.35,900,0.8);break;case"inhale":bt(t,1.1,0.4,500,0.6),Et(120,t,1.1,0.25,"sawtooth",260);break;case"flyby":bt(t,2.4,0.55,260,0.5),Et(95,t+0.6,1.8,0.45,"sawtooth",52);break;case"stomp":Et(70,t,0.6,0.8,"sine",28),bt(t,0.5,0.7,240,0.7);break;case"won":jn(t,[392,494,587,784,587,784,988],0.17,0.2,1.2);break;case"lost":jn(t,[330,294,247,196],0.35,0.2,0.9);break}}var va=12,Ll=`
uniform mediump sampler2D uFog; uniform highp float uSize, uFogOn, uTime; uniform mediump float uFire; uniform mediump vec4 uHaze; uniform vec3 uSunC, uSkyC, uGndC, uGlow;
varying mediump vec3 vMul; varying mediump vec3 vAdd;
const vec3 SUN = vec3(-.4196, .6171, .6665);
vec3 daylight(vec3 p, vec3 n, float shade) {
  vec2 c = p.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(c.x * 2.1 + sin(c.y * 1.7)) * sin(c.y * 2.3 + sin(c.x * 1.3));
  float g = distance(p.xz, uGlow.xy) / 20.;
  return (mix(uGndC, uSkyC, n.y * .5 + .5) + uSunC * max(dot(n, SUN), 0.) * (1. - shade) + vec3(1., .57, .26) * uGlow.z * pow(max(0., 1. - g * g), 3.) * .045) * mix(vec3(.62, .68, .8), vec3(1.06, 1.04, 1.), smoothstep(-.7, .35, cs));
}
vec3 firelight(float g) { return vec3(1., .33, .06) * (g * g * uFire); }
/** Nebel des Krieges und Dunst als Faktor und Aufschlag, damit im Bildpunkt nur noch eine Rechnung bleibt */
void mist(vec3 p, float f) {
  float hz = min(1., smoothstep(26., 95., distance(p, cameraPosition)) * .6 + uHaze.a);
  vAdd = uHaze.rgb * hz; vMul *= 1. - hz;
  if (uFogOn > .5) {
    float seen = smoothstep(.04, .42, f), k = seen * mix(.5, 1., smoothstep(.5, .95, f));
    vMul *= k; vAdd = vAdd * k + uHaze.rgb * .1 * (1. - seen);
  }
}`,Dl=`
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;function Ou(e,t,n,i,s){let r=e.models[t];return new Pt({side:kt,uniforms:{...i,uLo:{value:new W(...r.lo)},uExt:{value:new W(r.hi[0]-r.lo[0],r.hi[1]-r.lo[1],r.hi[2]-r.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]}},vertexShader:`${Ll}
      attribute vec2 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying highp vec3 vUvw; varying mediump vec4 vTeam; varying mediump float vSnow; ${s.build?"varying mediump float vBuild;":""}
      ${s.skin?`vec3 bone(float b, float f, vec4 p) {
        int x = int(b + .5) * 3, y = int(f + .5);
        return vec3(dot(texelFetch(uBones, ivec2(x, y), 0), p), dot(texelFetch(uBones, ivec2(x + 1, y), 0), p), dot(texelFetch(uBones, ivec2(x + 2, y), 0), p));
      }
      vec3 pose(vec4 p) { float w = floor(aInf.w / 4.) / 63.; return mix(mix(bone(aInf.y, iAnim.x, p), bone(aInf.x, iAnim.x, p), w), mix(bone(aInf.y, iAnim.y, p), bone(aInf.x, iAnim.y, p), w), iAnim.z); }`:""}
      void main() {
        vec3 q = uLo + position.xyz * uExt, n = normal.xyz;
        ${s.skin?"q = pose(vec4(q, 1.)); n = pose(vec4(n, 0.));":""}
        ${s.leaf?"q.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + q.y) * .012 * q.y;":""}
        ${s.build?"vBuild = iAnim.x < 1. ? iAnim.x * iAnim.y - q.y + .12 : 1.;":""}
        vec3 p = (instanceMatrix * vec4(q, 1.)).xyz;
        n = normalize(mat3(instanceMatrix) * n + vec3(0., 1e-5, 0.));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        // Blattflächen: von beiden Seiten gleich hell
        if (dot(n, cameraPosition - p) < 0.) n = -n;
        vSnow = smoothstep(.3, .75, n.y) * ${s.snow.toFixed(2)};
        ${s.leaf?"n = normalize(mix(n, vec3(0., 1., 0.), .62));":""}
        vec4 t = textureLod(uFog, instanceMatrix[3].xz / uSize, 0.);
        vMul = daylight(p, n, 0.) + firelight(t.g) * 1.3;
        ${s.leaf?"vMul *= .3 + .44 * smoothstep(.3, 3.4, p.y);":""}
        mist(p, t.r);
        vUvw = vec3(aUv, floor(aInf.z + .5)); vTeam = vec4(iTeam, mod(aInf.w, 4.));
      }`,fragmentShader:`precision highp sampler2DArray;
      uniform mediump sampler2DArray uArr; varying highp vec3 vUvw; varying mediump vec4 vTeam; varying mediump float vSnow; varying mediump vec3 vMul; varying mediump vec3 vAdd; ${s.build?"varying mediump float vBuild;":""}
      ${Dl}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${s.build?"if (vBuild < 0.) discard;":""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${s.leaf?".34":".45"}) discard;
        mediump vec3 c = t.rgb;
        ${s.leaf?"c *= .45 + c;":"if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`})}function Bu(e,t,n,i,s){return new Pt({vertexColors:!0,uniforms:{...e,uHide:{value:t}},vertexShader:`${Ll}
${n}
      void main() {
        vec3 transformed = position, objectNormal = normal;
        ${s}
        ${i}
        vec3 p = (instanceMatrix * vec4(transformed, 1.)).xyz, n = normalize(mat3(instanceMatrix) * objectNormal);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        vec4 t = textureLod(uFog, instanceMatrix[3].xz / uSize, 0.);
        vec3 c = mix(color.rgb * iTeam, vec3(1.), max(iAnim.w, 0.));
        vMul = c * (daylight(p, n, 0.) + firelight(t.g) * 1.3 + aMat.y);
        mist(p, t.r);
      }`,fragmentShader:`varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${Dl}
void main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`})}function zu(){return new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60,vertexShader:"varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }"})}function ku(e){let{data:t,width:n,height:i,depth:s}=e.tex.ground.image,r=n*i;return Array.from({length:s},(a,o)=>{let l=0,c=0,u=0,f=0;for(let h=0;h<r;h+=37,f++){let p=(o*r+h)*4;l+=t[p],c+=t[p+1],u+=t[p+2]}return new Pe().setRGB(l/f/255,c/f/255,u/f/255,$n)})}function Hu(e,t,n){let i=(s)=>(s.r+s.g+s.b)/3;return new Pt({uniforms:{...t,uGround:{value:e.tex.ground},uSlush:{value:n[6]??n[0]},uLum:{value:new Ge(i(n[0]),i(n[4]))}},vertexShader:`${Ll}
      attribute vec4 aOther; uniform vec4 uBig[4]; varying mediump vec4 vOther; varying highp vec4 vUv4; varying highp vec2 vMap; varying mediump vec3 vSun;
      void main() {
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
        vMap = position.xz / uSize; vUv4 = vec4(position.xz * .19, mat2(.8, -.6, .6, .8) * position.xz * .19); vOther = aOther;
        vMul = daylight(position, normal, 1.); vSun = daylight(position, normal, 0.) - vMul;
        float big = 1.;
        for (int i = 0; i < 4; i++) big *= 1. - uBig[i].w * smoothstep(1.35, .3, distance(position.xz, uBig[i].xy) / max(uBig[i].z, .01));
        vMul *= big; vSun *= big * big;
        float hz = min(1., smoothstep(26., 95., distance(position, cameraPosition)) * .6 + uHaze.a);
        vAdd = uHaze.rgb * hz; vMul *= 1. - hz; vSun *= 1. - hz;
      }`,fragmentShader:`precision highp sampler2DArray;
      uniform mediump sampler2DArray uGround; uniform mediump sampler2D uFog; uniform mediump vec4 uHaze; uniform mediump vec3 uSlush; uniform mediump vec2 uLum; uniform mediump float uFire; uniform highp float uFogOn;
      varying mediump vec4 vOther; varying highp vec4 vUv4; varying highp vec2 vMap; varying mediump vec3 vMul, vAdd, vSun;
      ${Dl}
      void main() {
        mediump vec4 m = texture2D(uFog, vMap);
        mediump vec3 s = texture(uGround, vec3(vUv4.xy, 0.)).rgb;
        mediump float d = texture(uGround, vec3(vUv4.zw, 4.)).g / uLum.y, worn = m.b;
        mediump float k = smoothstep(.3, .7, max(vOther.a, worn * 1.2) + (min(d, 1.25) - 1.) * .3);
        mediump vec3 c = mix(s, mix(vOther.rgb, uSlush, smoothstep(.1, .5, worn)) * (.5 + .5 * d), k);
        c = c * (vMul + vSun * (1. - m.a) + vec3(1., .33, .06) * (m.g * m.g * uFire)) + vAdd;
        if (uFogOn > .5) {
          mediump float seen = smoothstep(.04, .42, m.r);
          c = mix(uHaze.rgb * .1, c * mix(vec3(.42, .48, .62), vec3(1.), smoothstep(.5, .95, m.r)), seen);
        }
        gl_FragColor = vec4(tone(c), 1.);
      }`})}function Gu(){if(/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent))return!0;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),/mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(n)}catch{return!0}}var Nl=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function Ul(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let I of e)for(let S of[I.a,I.b])for(let C=0;C<3;C++){let P=Math.max(...I.r)*(C===2?Math.max(1,I.wide??1):1)+s+i*2;o[C]=Math.min(o[C],S[C]-P),l[C]=Math.max(l[C],S[C]+P)}o[1]=Math.max(o[1],-i*2);let c=10,u=new Float64Array(n*c);e.forEach((I,S)=>{let C=I.wide??1,P=I.b[0]-I.a[0],L=I.b[1]-I.a[1],N=(I.b[2]-I.a[2])/C;u.set([...I.a,P,L,N,1/(P*P+L*L+N*N||1),I.r[0],I.r[1]-I.r[0],1/C],S*c)});let f=(I,S,C)=>{let P=1e9;for(let N=0;N<n;N++){let z=N*c,V=I-u[z],O=S-u[z+1],se=(C-u[z+2])*u[z+9],q=u[z+3],ie=u[z+4],_e=u[z+5],pe=(V*q+O*ie+se*_e)*u[z+6];pe=pe<0?0:pe>1?1:pe;let ae=V-q*pe,de=O-ie*pe,we=se-_e*pe,Re=Math.sqrt(ae*ae+de*de+we*we)-u[z+7]-u[z+8]*pe;if(a[N]=Re,Re<P)P=Re}let L=0;for(let N=0;N<n;N++)if(a[N]-P<s*6)L+=Math.exp((P-a[N])/s);return P-s*(Math.log(L)-0.2)+(r?r*Nl(I*1.4,S*2.6,C*2.6):0)},h=[0,1,2].map((I)=>Math.ceil((l[I]-o[I])/i/4)*4+1),[p,v,R]=h,g=new Float32Array(p*v*R),m=(I,S,C)=>(C*v+S)*p+I;for(let I=0;I<R;I+=4)for(let S=0;S<v;S+=4)for(let C=0;C<p;C+=4){let P=f(o[0]+(C+1.5)*i,o[1]+(S+1.5)*i,o[2]+(I+1.5)*i),L=Math.abs(P)<i*4.2+r;for(let N=I;N<Math.min(R,I+4);N++)for(let z=S;z<Math.min(v,S+4);z++)for(let V=C;V<Math.min(p,C+4);V++)g[m(V,z,N)]=L?f(o[0]+V*i,o[1]+z*i,o[2]+N*i):P}let M={pos:[],nrm:[],col:[],part:[],idx:[]},w=new Int32Array(p*v*R).fill(-1),x=e.map((I)=>new Pe(I.c)),y=new Pe(t.belly??"#888"),T=new Pe(t.back??"#888"),d=new Pe;for(let I=0;I<R-1;I++)for(let S=0;S<v-1;S++)for(let C=0;C<p-1;C++){let P=0,L=0,N=0,z=0,V=(Fe)=>g[m(C+(Fe&1),S+(Fe>>1&1),I+(Fe>>2))];for(let Fe=0;Fe<8;Fe++)for(let Ze of[1,2,4]){if(Fe&Ze)continue;let nt=V(Fe),mt=V(Fe|Ze);if(nt<0===mt<0)continue;let xt=nt/(nt-mt);P+=(Fe&1)+(Ze===1?xt:0),L+=(Fe>>1&1)+(Ze===2?xt:0),N+=(Fe>>2)+(Ze===4?xt:0),z++}if(!z)continue;let O=o[0]+(C+P/z)*i,se=o[1]+(S+L/z)*i,q=o[2]+(I+N/z)*i;w[m(C,S,I)]=M.pos.length/3,M.pos.push(O,Math.max(0,se),q);let ie=0,_e=0,pe=0;for(let Fe=0;Fe<8;Fe++){let Ze=V(Fe);ie+=Fe&1?Ze:-Ze,_e+=Fe&2?Ze:-Ze,pe+=Fe&4?Ze:-Ze}let ae=Math.hypot(ie,_e,pe)||1;ie/=ae,_e/=ae,pe/=ae,M.nrm.push(ie,_e,pe),f(O,se,q);let de=0,we=0,Re=0,De=0,Te=0,Ve=-1,We=0,ke=Math.min(...a),tt=new Map;for(let Fe=0;Fe<n;Fe++){let Ze=Math.exp((ke-a[Fe])/(s*0.8));if(Ze<0.01)continue;de+=Ze,we+=x[Fe].r*Ze,Re+=x[Fe].g*Ze,De+=x[Fe].b*Ze;let nt=e[Fe];if(!nt.part){Te+=Ze;continue}let mt=nt.part+"|"+nt.pivot.join(),xt=(tt.get(mt)??0)+Ze;if(tt.set(mt,xt),xt>We)We=xt,Ve=Fe}d.setRGB(we/de,Re/de,De/de);let qe=Math.min(1,Te/de+0.35);d.lerp(T,Math.max(0,_e-0.35)*0.85*qe).lerp(y,Math.max(0,-_e-0.1)*0.8*qe);let at=1+Nl(O*3.1+2,se*3.7,q*3.3)*0.16+Nl(O*0.9,se*1.3+1,q)*0.14,ut=1-Math.max(0,-_e)*0.22;if(M.col.push(d.r*at*ut,d.g*at*ut,d.b*at*ut),Ve<0)M.part.push(0,0,0,0);else{let Fe=e[Ve];M.part.push(...Fe.pivot,Fe.part+0.98*(We/(We+Te)))}}let b=(I,S,C,P,L)=>{if(I<0||S<0||C<0||P<0)return;if(L)M.idx.push(I,C,S,S,C,P);else M.idx.push(I,S,C,S,P,C)};for(let I=1;I<R-1;I++)for(let S=1;S<v-1;S++)for(let C=1;C<p-1;C++){let P=g[m(C,S,I)]<0;if(P!==g[m(C+1,S,I)]<0)b(w[m(C,S-1,I-1)],w[m(C,S,I-1)],w[m(C,S-1,I)],w[m(C,S,I)],!P);if(P!==g[m(C,S+1,I)]<0)b(w[m(C-1,S,I-1)],w[m(C,S,I-1)],w[m(C-1,S,I)],w[m(C,S,I)],P);if(P!==g[m(C,S,I+1)]<0)b(w[m(C-1,S-1,I)],w[m(C,S-1,I)],w[m(C-1,S,I)],w[m(C,S,I)],!P)}return M}function Ys(e,t,n){let i=Math.hypot(...n),s=n.map((u)=>u/i),r=[];for(let u=0;u<e.pos.length;u+=3){let f=[e.pos[u]-t[0],e.pos[u+1]-t[1],e.pos[u+2]-t[2]],h=f[0]*s[0]+f[1]*s[1]+f[2]*s[2];if(h<=0||e.nrm[u]*s[0]+e.nrm[u+1]*s[1]+e.nrm[u+2]*s[2]<0.1)continue;r.push({off:Math.hypot(f[0]-s[0]*h,f[1]-s[1]*h,f[2]-s[2]*h),i:u})}r.sort((u,f)=>u.off-f.off);let a=0,o=0,l=[0,0,0];for(let{off:u,i:f}of r.slice(0,5)){let h=1/(u+0.001),p=(e.pos[f]-t[0])*s[0]+(e.pos[f+1]-t[1])*s[1]+(e.pos[f+2]-t[2])*s[2];a+=p*h,o+=h;for(let v=0;v<3;v++)l[v]+=e.nrm[f+v]*h}let c=Math.hypot(...l)||1;return{p:[0,1,2].map((u)=>t[u]+s[u]*a/o),n:l.map((u)=>u/c)}}function Wu(){let t=new Float32Array(16384).fill(0.5),n=new Uint8Array(65536),i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<2600;a++){let o=s()*128,l=s()*128,c=7+s()*14,u=s(),f=(s()-0.5)*0.5;for(let h=0;h<c;h++){let p=((l+h*f|0)&127)*128+((o+h|0)&127);t[p]+=(u-t[p])*0.6*Math.sin(h/c*Math.PI)}}for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.floor(a/16),u=((o+c%2*8)%16-8)/8,f=a%16/16,h=Math.hypot(u,f*0.9);n[l*4]=t[l]*255,n[l*4+1]=Math.max(0,Math.min(1,h>0.98?0.12:0.35+(1-f)*0.5+(1-Math.abs(u))*0.12))*255,n[l*4+3]=255}let r=new pn(n,128,128,qt);return r.wrapS=r.wrapT=ts,r.magFilter=Tt,r.minFilter=Mn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var ya=new Pe,Fl=new it,u_=new Zt,Vu=new Vt;class Ci{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),c=new He;Vu.set(...r.rot??[0,0,0]),Fl.compose(new W(n,i,s),u_.setFromEuler(Vu),new W(...r.s??[1,1,1])),c.getNormalMatrix(Fl);let u=new W;ya.set(t);let f=1,h=this.pos.length/3;for(let p=0;p<o.count;p++)this.idx.push(h+p);for(let p=0;p<o.count;p++){if(u.fromBufferAttribute(o,p).applyMatrix4(Fl),r.jitter&&p%3===0)f=1+Math.sin(p*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(ya.r*f,ya.g*f,ya.b*f),this.mat.push(r.hide??0,r.glow??0),u.fromBufferAttribute(l,p).applyMatrix3(c).normalize(),this.nrm.push(u.x,u.y,u.z);let v=r.pivot??[0,0,0];this.part.push(v[0],v[1],v[2],r.part?r.part+0.98:0)}return this}skin(e,t){let n=this.pos.length/3,i=e.pos.length/3;for(let s of e.idx)this.idx.push(n+s);for(let[s,r]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let a of r)s.push(a);for(let s=0;s<i;s++)this.mat.push(t,0);return this}sheet(e,t,n,i={}){let s=[];for(let a=0;a<e.length;a+=3){let[o,l,c]=[e[a],e[a+1],e[a+2]],u=l.map((p,v)=>p-o[v]),f=c.map((p,v)=>p-o[v]),h=(u[1]*f[2]-u[2]*f[1])*n[0]+(u[2]*f[0]-u[0]*f[2])*n[1]+(u[0]*f[1]-u[1]*f[0])*n[2];s.push(...o,...h<0?c:l,...h<0?l:c)}let r=new _t;return r.setAttribute("position",new je(s,3)),r.computeVertexNormals(),this.add(r,t,0,0,0,i)}thorn(e,t,n,i,s,r,a,o,l,c={},u=0){let f=new Kn(r,s,6,4),h=f.getAttribute("position");for(let p=0;p<h.count;p++){let v=h.getY(p)/s+0.5;h.setX(p,h.getX(p)+o*v*v*s),h.setY(p,h.getY(p)+s/2)}return f.computeVertexNormals(),this.add(f,l,e,t,n,{...c,s:[1,1,a],rot:[u,0,i-Math.PI/2]})}rod(e,t,n,i,s,r={}){let a=new W(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=a.length(),l=new Vt().setFromQuaternion(new Zt().setFromUnitVectors(new W(0,1,0),a.divideScalar(o)));return this.add(new bi(i,n,o,7,5),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[l.x,l.y,l.z]})}box(e,t,n,i,s,r,a,o){return this.add(new Jn(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new bi(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Kn(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Si(e,e<0.07?8:12,e<0.07?6:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Fs(e,0),t,n,i,s,r)}build(){let e=new _t;return e.setAttribute("position",new je(this.pos,3)),e.setAttribute("color",new je(this.col,3)),e.setAttribute("aMat",new je(this.mat,2)),e.setAttribute("aPart",new je(this.part,4)),e.setAttribute("normal",new je(this.nrm,3)),e.setIndex(this.idx),e}}var Xu="#5e4128",d_="#6f747c",qu="#e8eef7";function f_(e){let t=e.len/2,n=[],i=e.top-e.chest,s=e.hip-e.rump,[r,a,o]=e.head,l=(h,p,v,R,g,m={})=>n.push({a:h,b:p,r:[v,R],c:g,...m});if(l([t*0.82,i,0],[t*0.1,i-0.01,0],e.chest,e.chest*0.95,e.fur,{wide:e.wide}),l([t*0.1,i,0],[-t*0.5,s+e.rump-e.waist,0],e.chest*0.92,e.waist,e.fur,{wide:e.wide}),l([-t*0.45,s,0],[-t*0.9,s-0.01,0],e.rump,e.rump*0.88,e.fur,{wide:e.wide}),e.hump)l([t*0.75,e.top-e.hump*0.4,0],[t*0.3,e.top-e.hump*0.7,0],e.hump,e.hump*0.8,e.back,{wide:0.9});let c=[t*0.8,i+e.chest*0.3,0],u={part:3,pivot:c};l([t*0.8,i+e.chest*0.25,0],[r-o*0.5,a-o*0.1,0],e.neck[0],e.neck[1],e.fur,{...u,wide:e.neck[2]}),l([r-o*0.2,a,0],[r+o*0.45,a-o*0.08,0],o,o*0.82,e.fur,u),l([r+o*0.6,a-o*0.2,0],[r+o+e.snout,a-o*0.42,0],o*0.62,e.muzzle,e.face,u),l([r+o*0.3,a-o*0.6,0],[r+o*0.8+e.snout*0.8,a-o*0.42-e.muzzle*0.8,0],o*0.45,e.muzzle*0.62,e.belly,u);for(let h of[-1,1]){l([r+o*0.15,a-o*0.35,h*o*0.55],[r+o*0.5,a-o*0.35,h*o*0.4],o*0.5,o*0.35,e.fur,u);let p=h*e.stance,v=e.leg,R={part:h>0?1:2,pivot:[t*0.72,i,e.top*0.3]},g={part:h>0?2:1,pivot:[-t*0.72,s,e.hip*0.3]},m=e.bold??1;l([t*0.68,i+e.chest*0.25,p*0.95],[t*0.6,e.top*0.5,p],v*2.5*m,v*1.5,e.fur,R),l([t*0.6,e.top*0.5,p],[t*0.7,e.top*0.25,p],v*1.4,v,e.legs,R),l([t*0.7,e.top*0.25,p],[t*0.71,v*0.9,p],v*0.95,v*0.9,e.legs,R),l([t*0.71,v*0.75,p],[t*0.71+e.foot,v*0.6,p],v*1.05,v*0.8,e.legs,{...R,wide:1.15}),l([-t*0.72,s+e.rump*0.1,p*0.9],[-t*0.55,e.hip*0.5,p],v*3.1*m,v*1.7,e.fur,g),l([-t*0.55,e.hip*0.5,p],[-t*0.92,e.hip*0.29,p],v*1.55,v*0.95,e.legs,g),l([-t*0.92,e.hip*0.29,p],[-t*0.84,v*0.9,p],v*0.95,v*0.85,e.legs,g),l([-t*0.84,v*0.75,p],[-t*0.84+e.foot,v*0.6,p],v*1.05,v*0.8,e.legs,{...g,wide:1.15})}let f={part:4,pivot:[-t*0.9,s+e.rump*0.5,0]};for(let h=1;h<e.tail.length;h++){let[p,v,R]=e.tail[h-1],[g,m,M]=e.tail[h];l([-t-p,v,0],[-t-g,m,0],R,M,h>1?e.dark:e.back,f)}return n}var Zs=(e)=>({x:e.head[0],y:e.head[1],r:e.head[2],o:{part:3,hide:e.hide*0.5,pivot:[e.len*0.4,e.top-e.chest*0.7,0]}});function Yu(e,t,n,i,s,r){let{p:a,n:o}=Ys(t,n,i),l=(d,b)=>d[0]*b[0]+d[1]*b[1]+d[2]*b[2],c=Math.cos(s.tilt??0),u=-Math.sin(s.tilt??0),f=[c,u,0],h=l(f,o),p=f.map((d,b)=>d-o[b]*h),v=Math.hypot(...p)||1,R=p.map((d)=>d/v),g=[o[1]*R[2]-o[2]*R[1],o[2]*R[0]-o[0]*R[2],o[0]*R[1]-o[1]*R[0]];if(g[1]<0)g=g.map((d)=>-d);let m=(d,b,I)=>[0,1,2].map((S)=>a[S]+R[S]*d+g[S]*b+o[S]*I),M=14,w=(d,b)=>[Math.cos(d)*s.long*b,Math.sign(Math.sin(d))*Math.abs(Math.sin(d))**1.25*s.high*b],x=(d,b,I,S,C=0,P=1,L=1,N=0,z=0,V=!1)=>{let O=[];for(let se=0;se<M;se++){let q=(ie)=>{let _e=ie/M*6.2832,[pe,ae]=V?[Math.cos(_e)*s.high*d,Math.sin(_e)*s.high*d]:w(_e,d);return m(pe*P+N,ae*L+z,I)};O.push(m(N,z,b),q(se),q(se+1))}e.sheet(O,S,o,{...r,hide:0,glow:C})},y=s.high;if(x(1.32,y*0.3,-y*0.25,"#0c0a09"),x(1,y*0.46,y*0.16,s.white??s.iris,s.glow??0),s.white)x(0.86,y*0.5,y*0.3,s.iris,s.glow??0,1,1,y*0.1,0,!0);x(0.52,y*0.56,y*0.44,"#060505",0,s.slit??1,1.25,y*0.1,0,!0),x(0.17,y*0.66,y*0.6,"#ffffff",0.8,1,1,y*0.42,y*0.34,!0);let T=[];for(let d=0;d<8;d++){let b=d/8*3.1416,I=(d+1)/8*3.1416,S=(z,V,O,se)=>{let[q,ie]=w(z,V);return m(q,ie-se*Math.sin(z),O)},[C,P,L,N]=[S(b,1.12,y*0.62,y*0.22),S(I,1.12,y*0.62,y*0.22),S(b,1.75,-y*0.2,0),S(I,1.75,-y*0.2,0)];T.push(C,P,L,P,N,L)}e.sheet(T,s.lid,[o[0]+g[0],o[1]+g[1],o[2]+g[2]],r)}function us(e,t){let n=Ul(f_(e),{cell:e.cell,blend:e.cell*0.72,shag:e.shag,belly:e.belly,back:e.back}),i=new Ci().skin(n,e.hide),{x:s,y:r,r:a,o}=Zs(e),l=Ys(n,[s+a*0.6,r-a*0.3,0],[1,0.04,0]).p,c=e.muzzle,u={...o,hide:0};i.ball(c*0.72,"#171312",l[0]-c*0.3,l[1]+c*0.22,0,{...u,s:[0.72,0.62,1]});for(let f of[-1,1])i.ball(c*0.17,"#000000",l[0]+c*0.16,l[1]+c*0.2,f*c*0.32,{...u,s:[0.6,1,0.8]}),Yu(i,n,[s+a*0.28,r+a*0.02,0],[0.5,0.42,f*(t.side??0.85)],{...t,long:a*t.long,high:a*t.high,lid:e.back},o);return i}function $s(e,t,n,i,s,r=0.1){let{x:a,y:o,r:l,o:c}=Zs(t);for(let u of[-1,1])if(s)e.cone(i,n,8,t.fur,a-l*0.3,o+l*0.75+n*0.32,u*l*0.55,{...c,s:[0.55,1,1],rot:[u*0.22,0,r]}),e.cone(i*0.62,n*0.75,6,t.belly,a-l*0.3+i*0.3,o+l*0.75+n*0.26,u*l*0.57,{...c,s:[0.5,1,1],rot:[u*0.22,0,r]});else e.ball(i,t.fur,a-l*0.25,o+l*0.85,u*l*0.72,{...c,s:[0.55,n/i,1]}),e.ball(i*0.6,t.dark,a-l*0.25+i*0.32,o+l*0.85,u*l*0.74,{...c,s:[0.5,n/i,1]});return e}function p_(e){let{x:t,y:n,r:i,o:s}=Zs(Hl);for(let r of[-1,1]){let a=(l,c=0)=>[t-i*0.35-l*0.42+c,n+i*0.8+l,r*(i*0.38+l*0.16)],o={...s,rot:[r*0.16,0,0.4]};e.ball(0.105,Hl.fur,...a(0.075),{...o,s:[0.2,1,0.36]}).ball(0.08,"#c79c8b",...a(0.075,0.013),{...o,s:[0.16,1,0.3]}).ball(0.028,"#2c2621",...a(0.165),{...o,s:[0.4,1,0.75]})}return e}function Ol(e,t,n,i="#1d1916"){let s=t.len/2,r=t.leg;for(let a of[-1,1])for(let[o,l,c]of[[s*0.71,a>0?1:2,[s*0.72,t.top-t.chest,t.top*0.3]],[-s*0.84,a>0?2:1,[-s*0.72,t.hip-t.rump,t.hip*0.3]]])for(let u of[-1,0,1])e.cone(n*0.3,n,5,i,o+t.foot+r*0.75,n*0.32,a*t.stance+u*r*0.62,{part:l,pivot:c,rot:[0,0,-1.9]});return e}var Bl={fur:"#7f7e7d",dark:"#2f2f34",belly:"#cfcac0",back:"#34353b",legs:"#b0a899",face:"#a39d93",len:1,top:0.84,hip:0.81,chest:0.2,waist:0.135,rump:0.155,wide:0.8,neck:[0.17,0.12,0.85],head:[0.8,0.98,0.125],snout:0.15,muzzle:0.045,leg:0.042,foot:0.07,stance:0.115,tail:[[-0.06,0.74,0.05],[0.14,0.6,0.085],[0.3,0.4,0.075],[0.36,0.27,0.025]],cell:0.0377,shag:0.016,hide:1},ba={fur:"#54493f",dark:"#1f1a17",belly:"#6b5d50",back:"#332b26",legs:"#2a2420",face:"#71635a",len:1.02,top:0.86,hip:0.74,chest:0.29,waist:0.24,rump:0.21,wide:0.72,neck:[0.24,0.17,0.8],head:[0.8,0.6,0.165],snout:0.22,muzzle:0.07,leg:0.044,foot:0.045,stance:0.13,tail:[[-0.05,0.6,0.025],[0.06,0.48,0.016],[0.08,0.36,0.024]],hump:0.13,cell:0.0416,shag:0.02,hide:1.2},Ma={fur:"#4f4036",dark:"#241c18",belly:"#3a2f28",back:"#7b6857",legs:"#2f2620",face:"#94806c",len:1.5,top:1.24,hip:1.12,chest:0.4,waist:0.38,rump:0.36,wide:0.86,neck:[0.32,0.23,0.9],head:[1.16,1.12,0.23],snout:0.17,muzzle:0.085,leg:0.105,foot:0.15,stance:0.24,tail:[[-0.08,0.86,0.07],[0.02,0.8,0.05]],hump:0.22,cell:0.065,shag:0.026,hide:1.1,bold:0.95},zl={...Ma,fur:"#b9c1cb",dark:"#5d6877",belly:"#8a95a5",back:"#e9eef4",legs:"#8b97a8",face:"#d3d9e0",shag:0.036,hump:0.27,chest:0.43},kl={fur:"#806a57",dark:"#43362c",belly:"#d8cbb8",back:"#5d4b3d",legs:"#6e5c4d",face:"#66564a",len:1,top:1.12,hip:1.1,chest:0.205,waist:0.17,rump:0.175,wide:0.78,neck:[0.15,0.085,0.8],head:[0.82,1.5,0.095],snout:0.15,muzzle:0.042,leg:0.033,foot:0.035,stance:0.105,tail:[[-0.05,1,0.04],[0.05,0.9,0.035]],cell:0.0351,shag:0.006,hide:0.7},Hl={fur:"#b9ad9b",dark:"#6d6153",belly:"#f1ece2",back:"#94876f",legs:"#cfc5b4",face:"#c4b8a5",len:0.36,top:0.29,hip:0.33,chest:0.085,waist:0.095,rump:0.12,wide:0.88,neck:[0.07,0.055,0.9],head:[0.27,0.37,0.068],snout:0.02,muzzle:0.03,leg:0.019,foot:0.05,stance:0.055,tail:[[-0.02,0.2,0.035],[0.02,0.24,0.045]],cell:0.01755,shag:0.004,hide:0.8};function m_(e){let{x:t,y:n,r:i,o:s}=Zs(ba),r={...s,hide:0};for(let a of[-1,1])e.cone(0.024,0.15,6,"#efe6cf",t+i+0.13,n-0.05,a*0.095,{...r,rot:[a*0.45,0,-0.15]});for(let a=0;a<17;a++){let o=a/16;e.cone(0.028,0.15-o*0.06,4,ba.dark,0.5-o*0.85,0.93-o*0.17,(a%2-0.5)*0.04,{rot:[(a%2-0.5)*0.5,0,0.75]})}return e}function g_(e){let{x:t,y:n,r:i,o:s}=Zs(kl),r={...s,hide:0};for(let l of[-1,1]){let c=(f,h,p)=>[t-i*0.3+f,n+i*0.8+h,l*(i*0.4+p)],u=[c(0,0,0),c(-0.1,0.17,0.12),c(-0.1,0.38,0.22),c(0.02,0.58,0.24)];for(let f=1;f<4;f++)e.rod(u[f-1],u[f],0.026-f*0.004,0.022-f*0.004,"#a98f68",r);for(let[f,h]of[[c(0,0.03,0.02),c(0.15,0.12,0.05)],[c(-0.1,0.18,0.12),c(0.08,0.3,0.16)],[c(-0.1,0.38,0.22),c(-0.17,0.56,0.27)]])e.rod(f,h,0.015,0.004,"#e0d0ae",r)}return e}function __(e){for(let t=0;t<22;t++){let n=t/21,i=0.72-n*1.4,s=t%3-1;e.cone(0.05,0.26+t*7%5*0.06,5,t%2?"#bfe6ff":"#8fd0ff",i,1.3-n*0.16-Math.abs(s)*0.07,s*0.2,{rot:[s*0.6,0,0.55],glow:0.35})}return e}function x_(){let o=[],l=(M,w,x={})=>{for(let y=1;y<M.length;y++)o.push({a:M[y-1].slice(0,3),b:M[y].slice(0,3),r:[M[y-1][3],M[y][3]],c:w,...x})},c={part:8,pivot:[0.8,2,0]},u={part:9,pivot:[-1.05,1.25,0]},f=[[0.72,1.78,0,0.55],[0.2,1.62,0,0.52],[-0.4,1.42,0,0.42],[-0.95,1.32,0,0.42]];l(f,"#b4c6d4",{wide:0.88}),o.push({a:[0.85,1.62,0],b:[0.45,1.36,0],r:[0.46,0.42],c:"#b4c6d4",wide:0.85});let h=[[0.82,2,0,0.44],[1.12,2.46,0,0.33],[1.16,2.92,0,0.265],[1.2,3.34,0,0.235],[1.42,3.62,0,0.22]],p=[[-1,1.26,0,0.38],[-1.6,0.86,0.06,0.3],[-2.2,0.48,0.26,0.225],[-2.8,0.26,0.66,0.17],[-3.2,0.2,1.22,0.125],[-3.25,0.22,1.85,0.085],[-2.9,0.3,2.35,0.04]];l(h,"#b4c6d4",c),l(p,"#b4c6d4",u),l([[1.42,3.62,0,0.23],[1.68,3.58,0,0.2]],"#b4c6d4",c),l([[1.72,3.56,0,0.165],[2.12,3.42,0,0.115]],"#b4c6d4",{...c,wide:1.15}),l([[1.6,3.4,0,0.14],[2.02,3.22,0,0.065]],"#b4c6d4",{...c,wide:1.2});for(let M of[-1,1]){l([[1.58,3.74,M*0.15,0.075],[1.86,3.62,M*0.14,0.05]],"#86a3b9",c),l([[1.45,3.5,M*0.16,0.11],[1.66,3.42,M*0.14,0.08]],"#b4c6d4",c),o.push({a:[2.1,3.48,M*0.075],b:[2.16,3.47,M*0.075],r:[0.055,0.045],c:"#b4c6d4",...c});let w={part:7,pivot:[0.6,1.6,0]},x={part:7,pivot:[-0.8,1.35,0]},y=(T,d,b="#b4c6d4")=>l(T.map(([I,S,C,P])=>[I,S,M*C,P]),b,d);y([[0.62,1.72,0.4,0.34],[0.5,1.2,0.54,0.235]],w),y([[0.5,1.2,0.54,0.215],[0.66,0.66,0.55,0.15],[0.7,0.2,0.55,0.135]],w),y([[-0.82,1.32,0.36,0.46],[-0.52,0.86,0.56,0.3]],x),y([[-0.5,0.82,0.57,0.26],[-0.98,0.46,0.57,0.15],[-0.86,0.17,0.57,0.13]],x);for(let[T,d]of[[0.7,w],[-0.84,x]])for(let b of[-1,0,1])y([[T,0.14,0.555,0.13],[T+0.32-Math.abs(b)*0.05,0.1,0.555+b*0.15,0.085]],d)}let v=Ul(o,{cell:0.078,blend:0.045,belly:"#e9f0f4",back:"#86a3b9"}),R=new Ci().skin(v,-1),g=(M,w)=>{let x=Math.min(0.9999,w)*(M.length-1),y=Math.floor(x),T=x-y,d=M[y],b=M[y+1];return{p:d.map((S,C)=>S+(b[C]-S)*T),a:Math.atan2(b[1]-d[1],b[0]-d[0]),yaw:Math.atan2(b[2]-d[2],b[0]-d[0])}},m=(M,w,x,y,T,d)=>{for(let b=0;b<w;b++){let I=(b+0.5)/w,{p:S,a:C}=g(M,I),P=d.part?C-Math.PI/2:x+(y-x)*I,L=Ys(v,[S[0],S[1],0],[Math.cos(P),Math.sin(P),0]).p,N=S[3]*T;if(d.part&&L[0]>S[0]+S[3]*1.35)continue;R.ball(N,b%2?"#d9e4eb":"#e9f0f4",L[0]-Math.cos(P)*N*0.2,L[1]-Math.sin(P)*N*0.2,0,{...d,s:[0.3,0.5,1],rot:[0,0,P+0.22]})}};m(h.slice(0,4),10,0,0,0.7,c),m([[0.7,2,0,0.44],[0.6,1.78,0,0.5],[0.3,1.62,0,0.5],[-0.2,1.5,0,0.44],[-0.6,1.42,0,0.36]],13,-0.05,-1.65,0.72,{});for(let M=0;M<9;M++){let{p:w,a:x}=g(h,(M+0.4)/9),y=x+Math.PI/2,T=0.3+Math.sin(M/9*3)*0.12;R.thorn(w[0]+Math.cos(y)*w[3]*0.85,w[1]+Math.sin(y)*w[3]*0.85,0,y+0.5,T,T*0.34,0.32,0.35,"#46708f",c)}for(let M=0;M<9;M++){let{p:w,a:x}=g(f,(M+0.3)/9),y=x-Math.PI/2;R.thorn(w[0]+Math.cos(y)*w[3]*0.9,w[1]+Math.sin(y)*w[3]*0.9,0,y+0.45,0.36,0.13,0.32,0.4,"#46708f")}for(let M=0;M<17;M++){let{p:w,yaw:x}=g(p,(M+0.3)/17),y=0.32-M*0.012;R.thorn(w[0],w[1]+w[3]*0.82,w[2],Math.PI/2+0.5*-Math.cos(x),y,y*0.36,0.34,0.3,"#46708f",u,-0.5*Math.sin(x))}for(let M of[-0.6,0,0.6])R.add(new Kn(0.1,0.55,4),"#46708f",-2.72+Math.abs(M)*-0.05,0.36+M*0.16,2.6,{...u,s:[0.35,1,1],rot:[1.35-M*0.7,0.5,0]});for(let M of[-1,1]){let w=(S,C,P)=>{for(let L=1;L<S.length;L++){let N=C*(1-(L-1)/(S.length-1))+0.004,z=[S[L-1][0],S[L-1][1],M*S[L-1][2]];R.rod(z,[S[L][0],S[L][1],M*S[L][2]],N,C*(1-L/(S.length-1))+0.004,P,c).add(new Si(N,7,5),P,z[0],z[1],z[2],c)}};w([[1.48,3.78,0.13],[1.24,3.94,0.2],[0.98,4,0.27],[0.76,4.14,0.3],[0.64,4.36,0.29]],0.085,"#e6e0cf"),w([[1.42,3.66,0.2],[1.2,3.72,0.32],[0.98,3.86,0.4]],0.05,"#e6e0cf"),[[1.4,3.6,0.42,0.1],[1.38,3.48,0.38,-0.25],[1.42,3.36,0.32,-0.6],[1.5,3.28,0.22,-0.95]].forEach(([S,C,P,L])=>{let N=Ys(v,[S+0.08,C,0],[-0.25,0,M]).p,z=[N[0]+0.05,N[1],N[2]-M*0.04],V=[S-Math.cos(L)*P,C+Math.sin(L)*P+0.08,z[2]+M*P*0.55],O=[(S+V[0])/2+0.03,(C+V[1])/2+0.11,(z[2]+V[2])/2],se=[(S+V[0])/2-0.02,(C+V[1])/2-0.09,(z[2]+V[2])/2];for(let q of[[0.4,0.3,M],[-0.4,-0.3,-M]])R.sheet([z,O,V,z,V,se],"#46708f",q,c)});for(let S=0;S<3;S++)R.thorn(1.9-S*0.13,3.58+S*0.045,M*0.05,1.9,0.11+S*0.03,0.035,0.6,0.3,"#e6e0cf",c);R.ball(0.022,"#16222c",2.2,3.485,M*0.085,{...c,s:[0.8,0.7,1]});for(let[S,C,P,L]of[[2.12,3.33,0.1,0.12],[1.98,3.35,0.125,0.08],[1.86,3.38,0.14,0.07],[1.75,3.4,0.145,0.06]])R.cone(0.022,L,5,"#fbf8ef",S,C-L*0.4,M*P,{...c,rot:[Math.PI,0,0.12]});R.cone(0.02,0.1,5,"#fbf8ef",2,3.31,M*0.075,c),Yu(R,v,[1.66,3.55,0],[0.42,0.2,M],{iris:"#8fe0ff",long:0.085,high:0.05,tilt:0.35,slit:0.35,glow:0.9,lid:"#4f7391"},{...c,hide:-1}),R.thorn(0.36,1.22,M*0.62,2.7,0.3,0.07,0.6,-0.2,"#46708f",{part:7,pivot:[0.6,1.6,0]}).thorn(-1.08,0.5,M*0.6,2.7,0.26,0.06,0.6,-0.2,"#46708f",{part:7,pivot:[-0.8,1.35,0]});for(let[S,C,P]of[[0.7,0.6,1.6],[-0.84,-0.8,1.35]])for(let L of[-1,0,1])R.thorn(S+0.37-Math.abs(L)*0.05,0.13,M*0.555+L*0.165,0.05,0.2,0.05,0.8,-0.35,"#2b3a46",{part:7,pivot:[C,P,0]});let x={part:M>0?5:6,pivot:[0.35,2.05,M*0.32]},y=(S,C,P)=>[0.35+S,2.05+C,M*(0.32+P)],T=y(-0.5,0.16,1.05),d=y(0.3,0.3,2.2),b=[y(-0.15,0.2,4.35),y(-1.05,0.12,4),y(-1.8,0.06,3.25),y(-2.2,0,2.3),y(-2.2,-0.05,1.25),y(-1.65,-0.2,0.05)];R.rod(y(0.05,-0.05,-0.12),T,0.19,0.1,"#b4c6d4",{...x,hide:-1}).rod(T,d,0.115,0.075,"#b4c6d4",{...x,hide:-1}).ball(0.115,"#b4c6d4",...T,{...x,hide:-1}).ball(0.095,"#b4c6d4",...d,{...x,hide:-1}),R.thorn(d[0]+0.03,d[1]+0.05,d[2],0.7,0.32,0.055,0.8,-0.4,"#e6e0cf",x),b.slice(0,5).forEach((S)=>{R.rod(d,S,0.055,0.014,"#86a3b9",x),R.cone(0.022,0.13,5,"#e6e0cf",S[0]-0.03,S[1],S[2]+M*0.03,{...x,rot:[M*1.1,0,0.8]})});let I=(S,C,P,L=1)=>{let V=(O,se)=>{let q=O/5,ie=se/6,_e=1-0.17*L*Math.sin(ie*Math.PI)*q;return[0,1,2].map((pe)=>S[pe]+(C[pe]+(P[pe]-C[pe])*ie-S[pe])*q*_e-(pe===1?Math.sin(ie*Math.PI)*q*0.13*L:0))};for(let O=0;O<5;O++){let se=[];for(let ie=0;ie<6;ie++){let[_e,pe,ae,de]=[V(O,ie),V(O+1,ie),V(O,ie+1),V(O+1,ie+1)];se.push(_e,pe,ae,pe,de,ae)}let q="#"+new Pe("#3f6885").lerp(new Pe("#8fb6cd"),L?O/4:0.25).getHexString();for(let ie of[1,-1])R.sheet(se,q,[0,ie,0],{...x,hide:0.35})}};for(let S=0;S<5;S++)I(d,b[S],b[S+1]);I(b[5],d,T,0),I(b[5],T,y(0,0,0),0)}return R}var $u={hare:()=>p_(us(Hl,{iris:"#2f1d12",long:0.27,high:0.2,side:1.3})),deer:()=>g_($s(us(kl,{iris:"#2b1a10",long:0.3,high:0.21,side:1.3}),kl,0.2,0.06,!0,0.5)),wolf:()=>Ol($s(us(Bl,{iris:"#c98a34",long:0.23,high:0.125,tilt:0.4,glow:0.25}),Bl,0.2,0.075,!0),Bl,0.05),boar:()=>m_($s(us(ba,{iris:"#4a3322",long:0.17,high:0.11,tilt:0.2,side:1.1}),ba,0.18,0.08,!0,0.5)),bear:()=>Ol($s(us(Ma,{iris:"#5c4028",long:0.16,high:0.105,tilt:0.25}),Ma,0.1,0.1,!1),Ma,0.1),boss:()=>__(Ol($s(us(zl,{iris:"#58c8ff",long:0.19,high:0.115,tilt:0.45,glow:0.8}),zl,0.1,0.1,!1),zl,0.13)),dragon:x_};function Zu(){let e=new Ci;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(0.13+t%3*0.02,d_,Math.cos(n)*0.52,0.07,Math.sin(n)*0.52,{rot:[t,t*2,0],jitter:0.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(0.055,0.075,0.72,7,Xu,Math.cos(n)*0.17,0.27,Math.sin(n)*0.17,{rot:[Math.sin(n)*0.75,0,-Math.cos(n)*-0.75],jitter:0.25})}return e.ball(0.3,"#2a1a12",0,0.03,0,{s:[1.3,0.25,1.3]})}function Ju(){let e=new Ci;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*0.5)/7*6.283,s=0.48-t*0.045;e.box(0.44-t*0.03,0.27,0.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,0.14+t*0.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:0.35})}e.cyl(0.36,0.5,1.4,12,"#50555d",0,0.7,0),e.cyl(0.62,0.36,0.34,10,"#3c332c",0,1.52,0).cyl(0.66,0.66,0.07,10,"#8a6a3a",0,1.7,0).ball(0.5,"#1c1512",0,1.66,0,{s:[1,0.25,1]});for(let t=0;t<6;t++)e.cyl(0.05,0.06,0.8,6,Xu,Math.cos(t*1.05)*0.2,1.8,Math.sin(t*1.05)*0.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:0.2});for(let t=0;t<4;t++)e.ball(0.16,qu,Math.cos(t*1.57+0.4)*0.62,0.05,Math.sin(t*1.57+0.4)*0.62,{s:[1.6,0.6,1.6]});return e}function Gl(e){let t=new Ci().box(0.74,0.36,0.48,"#6b4526",0,0.2,0,{jitter:0.2});for(let i of[-0.27,0.27])t.box(0.08,0.38,0.5,"#8b8f97",i,0.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(0.76,0.13,0.5,"#7d5330",0,e?0.56:0.44,e?-0.3:0,{...n,jitter:0.2}),e)return t.box(0.64,0.02,0.38,"#1b120b",0,0.385,0);return t.box(0.1,0.14,0.05,"#d9a94a",0,0.36,0.26,{glow:0.5}).box(0.7,0.05,0.42,qu,0,0.525,-0.02)}var td=`
attribute vec2 aMat; // Struktur der Haut, Leuchten
attribute vec4 aPart; // Drehpunkt (z: Kniehöhe oder Seite), Körperteil + Anteil
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke (Drache: Flug), Zubeißen, Aufblitzen bei Treffern
varying vec2 vMat;
varying vec3 vHide;
varying float vBuild;
varying vec3 vWorld;
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void animate(inout vec3 p, inout vec3 n) {
  float k = floor(aPart.w + .001), wt = min(1., (aPart.w - k) / .98), ph = iAnim.x, w = iAnim.y;
  vec3 q = p, m = n;
  if (k < .5) return;
  if (k < 2.5) { // Läufe: Schwung aus der Schulter, beim Vorsetzen knickt das Knie
    float t = ph + (k > 1.5 ? 3.1416 : 0.), knee = smoothstep(aPart.z * 1.25, aPart.z * .8, p.y), b = -max(0., cos(t)) * .95 * w * knee, a = sin(t) * .55 * w;
    q.xy = vec2(aPart.x, aPart.z) + rot2(q.xy - vec2(aPart.x, aPart.z), b);
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a + b);
  } else if (k < 3.5) {
    float a = iAnim.z > 0. ? .42 * sin(iAnim.z * 6.) + .06 : sin(ph * .5) * .05;
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  } else if (k < 4.5) {
    float far = aPart.x - p.x, a = sin(ph * .7 - far * 1.1) * .16;
    q.xz = aPart.xz + rot2(q.xz - aPart.xz, a * min(1.6, .4 + far)); m.xz = rot2(m.xz, a);
  } else if (k < 6.5) { // Flügel: biegen sich nach außen durch, am Boden halb angelegt
    float sd = k < 5.5 ? 1. : -1., far = abs(p.z - aPart.z), a = mix(1.0 + sin(ph * .4) * .04 - far * .09, sin(ph) * .5 + sin(ph - 1.1) * .13 * far + .1, w);
    vec2 r = vec2((p.z - aPart.z) * sd * mix(.72, 1., w), p.y - aPart.y);
    r = rot2(r, a); q.z = aPart.z + r.x * sd; q.y = aPart.y + r.y; q.x -= (1. - w) * far * .36;
    vec2 e = rot2(vec2(m.z * sd, m.y), a); m.z = e.x * sd; m.y = e.y;
  } else if (k > 7.5 && k < 8.5) { // Drachenhals: im Flug gestreckt, zum Beißen und Speien gesenkt
    float a = -.55 * w - .8 * sin(min(iAnim.z, 1.) * 3.1416) * step(0., iAnim.z) * (1. - .6 * w) + sin(ph * .5) * .04;
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  } else if (k > 8.5) { // Drachenschwanz: am Boden im Bogen, im Flug hebt und streckt er sich
    float far = max(0., aPart.x - p.x), a = sin(ph * .8 - far * .9) * .09 * min(1.5, far);
    q.z *= mix(1., .3, w); q.y += w * far * .32; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a);
  } else {
    float a = -.85 * w + sin(ph + aPart.x * 2. + sign(p.z) * 1.57) * .22 * (1. - w);
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}
vec3 hideUv() { return vec3(position.x * 1.15, (position.y + position.z) * 1.9, aMat.x); }
`,nd="{ vec3 pp = position; animate(pp, objectNormal); }",id="vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();",v_="{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }",Vl=`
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
}`,sd=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function Ku(e,t,n,i,s,r){let a=r?new os({side:kt}):new Bs({color:"#ffffff",specular:new Pe(s.shine,s.shine,s.shine),shininess:34,side:kt}),o=e.models[t],l={uLo:{value:new W(...o.lo)},uExt:{value:new W(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
      ${r?"":sd}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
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
`+Vl)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class rd{name;cap;n=0;meshes=[];mat4;team;anim;looks=[];constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new nn(new Float32Array(n*3),3),this.anim=new nn(new Float32Array(n*4),4),this.mat4=new nn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o={full:Ku(e,t,r.arr,i,s,!1),lite:Ou(e,t,r.arr,i,s)};this.looks.push(o);let l=new ss(a,o.full,1);l.instanceMatrix=this.mat4,l.customDepthMaterial=Ku(e,t,r.arr,i,s,!0),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.count=0,this.meshes.push(l)}}setLite(e){this.meshes.forEach((t,n)=>{t.material=this.looks[n][e?"lite":"full"]})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,u=s,f=s){if(this.n>=this.cap)return;let h=this.mat4.array,p=this.n*16,v=Math.cos(i)*s,R=Math.sin(i)*s;h[p]=v/s*f,h[p+1]=0,h[p+2]=-R/s*f,h[p+3]=0,h[p+4]=0,h[p+5]=u,h[p+6]=0,h[p+7]=0,h[p+8]=R,h[p+9]=0,h[p+10]=v,h[p+11]=0,h[p+12]=e,h[p+13]=t,h[p+14]=n,h[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var ad=Wu();function ju(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uHide:{value:ad}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+td).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":nd)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+id).replace("#include <color_vertex>",`vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <color_fragment>",`#include <color_fragment>
`+v_).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Vl)},e.customProgramCacheKey=()=>JSON.stringify(n)}class od{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new nn(new Float32Array(t*3),3),this.anim=new nn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new ss(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,f=0){if(this.n>=this.cap)return;let h=this.mesh.instanceMatrix.array,p=this.n*16,v=Math.cos(i),R=Math.sin(i),g=Math.cos(f),m=Math.sin(f);h[p]=v*g*s,h[p+1]=m*s,h[p+2]=-R*g*s,h[p+3]=0,h[p+4]=-v*m*u,h[p+5]=g*u,h[p+6]=R*m*u,h[p+7]=0,h[p+8]=R*s,h[p+9]=0,h[p+10]=v*s,h[p+11]=0,h[p+12]=e,h[p+13]=t,h[p+14]=n,h[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Wl=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],Qu=/^(tree|bush|mine|rock|arrow)/,ed=1100,y_=4;class Xl{canvas;renderer;scene=new qr;camera=new Wt(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new ht(0.36,0.43,0.55,0)},uSunC:{value:new Pe},uSkyC:{value:new Pe},uGndC:{value:new Pe},uFire:{value:va},uGlow:{value:new W},uBig:{value:[0,1,2,3].map(()=>new ht)}};bigN=0;a;models={};things={};teams=en.map((e)=>new Pe(e));white=new Pe("#ffffff");size=64;target=new W(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;liteMat;grounds=[];groundLook=null;tones=[];shade=new Float32Array(1);mapDirty=!1;litAt=-1;near=[];blobs;blobN=0;rows=720;get lite(){return this.quality===0}wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new W(-99,0,0);puffs=[];pGeo=new _t;shots=[];snow;rings;ringN=0;bars;discs;warns;warnN=0;yaw=Math.PI/4;shake=0;constructor(e,t=!1){this.canvas=e;this.renderer=new Cl({canvas:e,antialias:!t,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$n,this.renderer.toneMapping=As,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pi,this.scene.background=new Pe(0.03,0.04,0.055),this.scene.add(this.sky=new ia("#9fbbe8","#565a68",1.35)),this.sun=new oa("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target);for(let c=0;c<y_;c++){let u=new ks("#ff9a45",0,17,1.5);this.lamps.push(u),this.scene.add(u)}this.scene.add(this.glow=new ks("#ffc48a",0,20,1.2)),this.uMat=new ta({vertexColors:!0}),this.uDepth=new os,ju(this.uMat,this.u,{}),ju(this.uDepth,this.u,{}),this.liteMat=Bu(this.u,ad,td,id,nd);for(let[c,u]of Object.entries($u))this.things[c]=this.batch(u().build(),c==="dragon"?2:60);this.things.fire=this.batch(Zu().build(),40),this.things.beacon=this.batch(Ju().build(),8),this.things.chest=this.batch(Gl(!1).build(),30),this.things.chestOpen=this.batch(Gl(!0).build(),30);for(let[c,u]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(c,new vt(new Float32Array(ed*u),u).setUsage(Ko));let n=new Pt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),i=new Us(this.pGeo,n);i.frustumCulled=!1,i.renderOrder=3,i.name="puffs",this.scene.add(i);let s=new _t,r=new Float32Array(7800);for(let c=0;c<r.length;c++)r[c]=Math.random();s.setAttribute("position",new vt(r,3));let a=new Pt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Us(s,a),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let o=(c,u,f,h=!1)=>{let p=new ss(c,new Ns({transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,side:kt,blending:h?Ts:gi}),f);return p.frustumCulled=!1,p.count=0,p.renderOrder=1,p.setColorAt(0,this.white),this.scene.add(p),p};this.rings=o(new as(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.discs=o(new rs(1,40).rotateX(-Math.PI/2),0.3,24),this.warns=o(new as(0.93,1,44).rotateX(-Math.PI/2),0.95,24);for(let c of[this.discs,this.warns])c.material.depthTest=!1;this.blobs=o(new rs(1,14).rotateX(-Math.PI/2),0.34,160),this.blobs.material=zu(),this.blobs.renderOrder=0;let l=new la;l.setAttribute("position",new je([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",new nn(new Float32Array(1200),4)),l.setAttribute("iBar",new nn(new Float32Array(600),2)),this.bars=new Yt(l,new Pt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e,this.tones=ku(e);let t=(a,o,l)=>{let c=new rd(e,a,o,this.u,l);this.models[a]=c;for(let u of c.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of Wl)t(a,8,n);let i={skin:!1,snow:0.85,relief:0.05,build:!0,shine:0.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?0.4:0.85});t("w1_wall",180,{...i,snow:0.35});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new od(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((M)=>{if(M instanceof Yt)M.geometry.dispose()});this.root=new Xn,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(M,w)=>M>=0&&w>=0&&M<e&&w<e&&t[w*e+M]==="1";for(let M=0;M<o;M++)for(let w=0;w<o;w++){let x=w-a,y=M-a,T=ln(x/10,y/10,s+40)*1.9+ln(x/3.5,y/3.5,s+41)*0.32;for(let C of n){let P=Math.hypot(x-C.x,y-C.y);if(P<7)T=0.95+(T-0.95)*Math.max(0,Math.min(1,(P-3)/4))}let d=0;for(let[C,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(x+C,y+P))d++;if(d)T=d===4?0.02:0.3;let b=Math.max(0,-x,-y,x-e,y-e),I=Math.max(-x,-y,0)>=Math.max(x-e,y-e,0)?1.25:0.42,S=0.35+ln(x/4.2,y/4.2,s+3)*1.1+Math.abs(ln(x/1.7,y/1.7,s+4)-0.5)*0.7;this.h[M*o+w]=T+(b>1?Math.min(9,(b-1)*0.8)*S*I:0)}let c=new Float32Array(e*e);for(let[,M,w,x]of i)if(M===0){for(let y=-2;y<=2;y++)for(let T=-2;T<=2;T++)if(w+T>=0&&x+y>=0&&w+T<e&&x+y<e)c[(x+y)*e+w+T]+=0.16/(1+Math.hypot(T,y))}let u=new Float32Array(o*o*3),f=new Float32Array(o*o*4),h=new Float32Array(o*o*4),p=new Float32Array(o*o*4),v=this.tones.map((M)=>0.35+(M.r+M.g+M.b)/3);for(let M=0;M<o;M++)for(let w=0;w<o;w++){let x=w-a,y=M-a,T=M*o+w;u[T*3]=x,u[T*3+1]=this.h[T],u[T*3+2]=y;let d=this.h[M*o+Math.min(o-1,w+1)]-this.h[M*o+Math.max(0,w-1)],b=this.h[Math.min(o-1,M+1)*o+w]-this.h[Math.max(0,M-1)*o+w],I=Math.hypot(d,b)/2,S=0;for(let[V,O]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(x+V,y+O))S++;let C=ln(x/5.5,y/5.5,s+22)*0.65+ln(x/2,y/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(C-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(I-0.42)*5)),x>=0&&y>=0&&x<e&&y<e)P[4]=Math.min(1.1,Math.max(0,c[y*e+x]-0.42)*1.5);if(S===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(S)P[5]=0.55,P[6]=0.35;f.set(P.slice(0,4),T*4),h.set(P.slice(4),T*4);let N=v.map((V,O)=>Math.pow(P[O]*V,3.5)),z=N.reduce((V,O)=>V+O,0)-N[0]||0.000000001;for(let V=1;V<N.length;V++){let O=this.tones[V];p[T*4]+=O.r*N[V]/z,p[T*4+1]+=O.g*N[V]/z,p[T*4+2]+=O.b*N[V]/z}p[T*4+3]=z/(z+N[0])}let R=new _t;R.setAttribute("position",new vt(u,3)),R.setAttribute("wA",new vt(f,4)),R.setAttribute("wB",new vt(h,4)),R.setAttribute("aOther",new vt(p,4));let g=[];for(let M=0;M<o-1;M++)for(let w=0;w<o-1;w++){let x=M*o+w;g.push(x,x+o,x+1,x+1,x+o,x+o+1)}R.setIndex(g),R.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let M of n)this.tread(M.x,M.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new pn(this.wear,e,e,Br),this.wearTex.magFilter=this.wearTex.minFilter=Tt,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.groundLook?.full.dispose(),this.groundLook?.lite.dispose(),this.groundLook={full:this.groundMaterial(),lite:Hu(this.a,this.u,this.tones)},this.grounds=[];for(let M=0;M<o-1;M+=18)for(let w=0;w<o-1;w+=18){let x=[],y=Math.min(o-1,w+18),T=Math.min(o-1,M+18),d=0;for(let S=M;S<T;S++)for(let C=w;C<y;C++){let P=S*o+C;x.push(P,P+o,P+1,P+1,P+o,P+o+1),d=Math.max(d,this.h[P],this.h[P+o+1])}let b=new _t;for(let S in R.attributes)b.setAttribute(S,R.attributes[S]);b.setIndex(x),b.boundingSphere=new Sn(new W((w+y)/2-a,d/2,(M+T)/2-a),Math.hypot(y-w,T-M,d)/2+0.5);let I=new Yt(b,this.lite?this.groundLook.lite:this.groundLook.full);I.receiveShadow=!0,I.renderOrder=0.5,this.grounds.push(I),this.root.add(I)}this.stones=[];let m=new Set(i.map(([,,M,w])=>w*e+M));for(let M=0;M<e*1.6;M++){let w=(T)=>ln(M*13.7+T*31.1,T*7.3+M*0.91,s+77),x=w(1)*e*1.3-e*0.15,y=w(2)*e*1.3-e*0.15;if(m.has((y|0)*e+(x|0))||l(x|0,y|0)||n.some((T)=>Math.hypot(T.x-x,T.y-y)<7))continue;this.stones.push({x,y,r:w(3)*6.3,k:M})}this.nodes.clear(),this.shade=new Float32Array(e*e);for(let[M,w,x,y]of i)if(this.nodes.set(M,{t:w,x,y}),w===0)this.cast(x,y,1);this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new pn(new Uint8Array(e*e*4),e,e,qt);for(let M=0;M<r.length;M++)if(r[M]==="1")this.fogCur[M]=0.5;this.mapDirty=!0,this.litAt=-1,this.fogTex.magFilter=this.fogTex.minFilter=Tt,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}cast(e,t,n){let i=this.size;for(let[s,r,a]of[[0,0,0.34],[1,-1,0.3],[0,-1,0.24],[1,0,0.14],[1,-2,0.14]])if(e+s>=0&&t+r>=0&&e+s<i&&t+r<i)this.shade[(t+r)*i+e+s]+=a*n;this.mapDirty=!0}bakeMap(){if(this.time-this.litAt<0.1&&this.litAt>=0)return;this.litAt=this.time;let e=this.fogTex.image.data,t=this.size;for(let n=0,i=1;n<t*t;n++,i+=4)e[i]=0;if(this.mapDirty){for(let n=0;n<t*t;n++)e[n*4+3]=Math.min(0.8,this.shade[n])*255;this.mapDirty=!1}for(let n=0;n<t*t;n++)e[n*4+2]=this.wear[n];for(let n of this.near.slice(0,10)){let s=n.power*(3+this.dark*13);for(let r=Math.max(0,Math.floor(n.z-10));r<=Math.min(t-1,n.z+10);r++)for(let a=Math.max(0,Math.floor(n.x-10));a<=Math.min(t-1,n.x+10);a++){let o=Math.hypot(a+0.5-n.x,r+0.5-n.z),l=Math.hypot(o,1.3);if(o>10)continue;let c=(r*t+a)*4+1,u=e[c]/255,f=s*Math.pow(l,-1.5)*(0.1+0.9*(1.3/l))*(1-(o/10)**2)/Math.PI;e[c]=Math.min(1,Math.sqrt(u*u+f/va))*255}}this.fogTex.needsUpdate=!0}wearChanged(){if(this.wearTex&&!this.lite)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new Bs({specular:new Pe(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${sd}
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
`+Vl)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;if(this.nodes.delete(e),t.t===0)this.cast(t.x,t.y,-1);return this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(u<0.02&&s[l]>=0.02)o=!0;r[l*4]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,f=this.height(o,l);if(a.t===0){let h=u<0.68?"tree0":u<0.78?"tree1":"tree2",p=0.72+c*0.42;n[h].add(o+(c-0.5)*0.5,f-0.05,l+(u-0.5)*0.5,c*6.28,p,s,1,1,0,r%7,p*(0.9+u*0.3))}else if(a.t===1)n.bush.add(o,f-0.03,l,c*6.28,1.05+u*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,f-0.04,l,c*6.28,0.95+u*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!Qu.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.blobN=0,this.bigN=0;for(let e of this.u.uBig.value)e.w=0;this.discN=0,this.warnN=0,this.barN=0}discN=0;barN=0;mat4=new it;inView(e,t,n=0){let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=Wl[e%Wl.length],c=this.a.models[l].clips,[u,f]=c[r]??c.idle,h=(a%1+1)%1*f,p=Math.floor(h),v=this.height(t,n);if(this.blob(t,n,0.42),!o){this.models[l].add(t,v,n,-i,1.3,this.teams[s],u+p,u+(p+1)%f,h-p,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*0.6,v+0.22,n+Math.sin(i)*0.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1,c=0){let u=(e==="hare"?0.3:e==="bear"||e==="boss"?0.95:e==="dragon"?2.2:0.6)*l;if(u>0.9&&this.bigN<4)this.u.uBig.value[this.bigN++].set(t+c*0.6,n-c*0.9,u*1.1,0.55/(1+c*0.12));else this.blob(t,n,u);this.things[e].add(t,this.height(t,n)+c,n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){if(e!=="w1_wall")this.blob(t+0.2,n-0.2,e==="w1_post"?0.5:e==="tower"?1.2:1.9);this.models[e].add(t,this.height(t,n)-0.06,n,i,s,this.white,1,9,0,0,s,r)}blob(e,t,n){if(!this.lite||this.blobN>=this.blobs.instanceMatrix.count)return;let i=this.mat4.makeScale(n*1.25,1,n*1.25).setPosition(e,this.height(e,t)+0.1,t).elements;i[1]=(this.height(e+n,t)-this.height(e-n,t))*0.625,i[9]=(this.height(e,t+n)-this.height(e,t-n))*0.625,this.blobs.setMatrixAt(this.blobN++,this.mat4)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}warn(e,t,n,i){this.disc(e,t,n*i,"#ff3b20"),this.flat(this.warns,this.warnN++,e,this.height(e,t)+0.12,t,n,n,"#ff3b20")}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+0.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,this.paint.set(o))}paint=new Pe;bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=ed)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r=0.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*0.12,c=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,f=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(c,f,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(e.x/c)*c,f=Math.round(e.z/c)*c;o.target.position.set(u,0,f),o.position.set(u-17,25,f+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new W;qt=new Zt;upv=new W(0,1,0);one=new W(1.6,1.6,1.6);big=new W(1.3,1.3,1.3);eu=new Vt;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.lite?Math.min(devicePixelRatio||1,this.rows/t):Math.min(devicePixelRatio||1,this.quality>1?2:1.4);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;for(let i in this.models)this.models[i].setLite(!t);for(let i in this.things)this.things[i].mesh.material=t?this.uMat:this.liteMat;if(this.groundLook)for(let i of this.grounds)i.material=t?this.groundLook.full:this.groundLook.lite;if(this.mapDirty=!0,this.litAt=-1,this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=il.lerp;this.sun.intensity=i(i(3.7,0.75,e),0.7,n*0.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*0.6),this.sky.intensity=i(1.35,0.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(0.36,0.06,e),i(0.43,0.09,e),i(0.55,0.17,e),n*i(0.34,0.22,e)),this.snow.material.uniforms.uW.value=n>0.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n)*(this.lite?0.4:1))),this.glow.intensity=e*9,this.dark=e;let r=this.u,a=1/Math.PI;r.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*a),r.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity*a),r.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity*a)}dark=0;tint=new Pe;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));if(this.near=n,this.lite){this.u.uFire.value=va*(0.92+Math.sin(this.time*11)*0.05+Math.sin(this.time*17.3)*0.04);return}this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(0.9+Math.sin(this.time*11+s*2)*0.06+Math.sin(this.time*17.3+s)*0.05)})}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.u.uGlow.value.set(this.target.x,this.target.z,this.glow.intensity),this.lite&&this.fogTex)this.bakeMap();this.fillNodes();for(let n in this.models)if(!Qu.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN],[this.warns,this.warnN],[this.blobs,this.blobN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var Ii=(e,t,n)=>e+(t-e)*n,M_=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,b_=["idle","chop","pick","mine","attack","build","attack"],Js=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function ld(e,t){document.body.className="tv",Ne("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${ar.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let n=(F)=>{try{return localStorage.getItem(F)??""}catch{return""}},i=(F,Y)=>{try{localStorage.setItem(F,Y)}catch{}},s=["auto","flott","schoen"],r={auto:"automatisch",flott:"flüssig",schoen:"schön"},a=[432,540,648,720,900],o=[new URLSearchParams(location.search).get("bild")??"",n("glut.bild")].find((F)=>s.includes(F))??"auto",l=Gu()||n("glut.schwach")==="1",c=o==="flott"||o==="auto"&&l,u=Math.max(0,a.indexOf(Number(n("glut.zeilen"))||720)),f=a.length-1,h=new Xl(Ne("#view"),c);function p(F){h.rows=a[u],h.setQuality(F),document.body.classList.toggle("lite",F===0),R=g=0}function v(){if(o=s[(s.indexOf(o)+1)%s.length],i("glut.bild",o),I)p(o==="flott"||o==="auto"&&l?0:1);ae()}let R=0,g=0,m=2;function M(F){if(F>3){R=g=0;return}if(R+=F,g++,R<(g<4?2.5:1.5))return;let Y=R/g*1000,oe=R>12;if(Y>29)if(h.quality>0)if(o!=="schoen"){if(h.quality===1)i("glut.schwach","1");else m=1;p(h.quality-1)}else R=g=0;else if(u>0)f=u-1,u-=Y>55&&u>1?2:1,i("glut.zeilen",String(a[u])),p(0);else R=g=0;else if(oe)if(Y<18&&h.quality===0&&u<f)u++,i("glut.zeilen",String(a[u])),p(0);else if(Y<17.5&&h.quality<m&&h.quality===1)p(2);else R=g=0}let w=null,x=null,y=null,T=null,d=0,b=50,I=!1,S="",C="",P=!1,L=new Uint8Array(1),N=new Uint8Array(1),z=[],V=new Map,O=new Map,se=[],q=null,ie=Qs({room:e,pid:t,watch:"1"},(F)=>{if(F.t==="lobby"){if(w=F,!F.running){if(x=y=T=null,I&&!P)_e()}ae()}else if(F.t==="world"){if(x=F,y=T=null,I)pe();ae()}else if(F.t==="s"){let Y=performance.now();if(T)b=b*0.9+Math.min(200,Y-d)*0.1;y=T??F,T=F,d=Y,we(F)}});er(e).then((F)=>{C=F;let Y=window.qrcode(0,"M");Y.addData(F),Y.make(),S=Y.createSvgTag({cellSize:4,margin:2,scalable:!0}),ae()}),Lu("/g/glutwacht/world/",!0,4,(F)=>{Ne("#load i").style.width=F*100+"%"}).then((F)=>{if(h.setAssets(F),I=!0,Ne("#load").hidden=!0,p(c?0:1),x)pe();else _e();qe=performance.now(),requestAnimationFrame(nt)}).catch((F)=>{console.error(F),Ne("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function _e(){P=!0;let F=ac(ri.klein.tiles,3,11),Y=F.sites.map((oe)=>oe);h.loadMap(F.size,F.terrain.join(""),Y,F.nodes.map((oe,E)=>[E,oe.t,oe.x,oe.y]),F.seed,""),h.u.uFogOn.value=0,h.target.set(F.sites[0].x,0,F.sites[0].y)}function pe(){let F=x;P=!1,h.u.uFogOn.value=1,h.loadMap(F.size,F.terrain,F.sites,F.nodes.map(([Y,oe])=>[Y,oe,Y%F.size,Math.floor(Y/F.size)]),F.seed,F.explored),L=new Uint8Array(F.size*F.size),N=Uint8Array.from(F.explored,(Y)=>Number(Y)),V.clear(),O.clear(),se=[],q=null,Ne("#news").innerHTML="",h.target.set(F.sites[0].x,0,F.sites[0].y),ke.reset(F)}function ae(){let F=w,Y=T?.over;if(Ne("#hud").hidden=!F?.running,Ne("#lobby").hidden=!!F?.running&&!Y,document.body.classList.toggle("over",!!Y),!F)return;if(z=F.people,Y&&T?.result){let oe=(_)=>Math.max(1,...T.result.map((U)=>U[_])),E=(_,U)=>`<td class="${_===oe(U)?"top":""}">${_}</td>`;Ne("#lobby").innerHTML=`<div class="end"><h1>${Y==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${Y==="won"?"Urbär und Drache sind besiegt, alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${T.day}, ${Math.round(T.k/ic/60)} Minuten, ${T.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${T.result.map((_)=>`<tr><th><i style="background:${en[_.color]}"></i>${Ft(_.name)}</th>${E(_.wood,"wood")}${E(_.food,"food")}${E(_.stone,"stone")}${E(_.kills,"kills")}${E(_.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${Ft(F.people.find((_)=>_.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(F.running)return;Ne("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, haltet die Glut am Leben und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${F.people.map((oe)=>`<li class="${oe.on?"":"off"}" style="--c:${en[oe.color]}"><i></i>${Ft(oe.name)}</li>`).join("")}${F.people.length<8?`<li class="free">${F.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${F.people.length?`Karte ${ri[F.size].label.split(",")[0].toLowerCase()}, Winter ${sr[F.mood].label.toLowerCase()}. ${Ft(F.people.find((oe)=>oe.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${S}<b>${Ft(F.code)}</b><small>${Ft(C.replace(/^https?:\/\//,"").replace(/\?.*/,""))}</small></aside>
      ${Nu()?"":'<button class="sound">Ton einschalten</button>'}<button class="look">Bild: ${r[o]}</button>`}window.addEventListener("pointerdown",()=>{xa(),setTimeout(ae,200)}),Ne("#lobby").addEventListener("click",(F)=>{if(F.target.closest(".look"))v()}),window.addEventListener("keydown",(F)=>{if(xa(),F.code==="KeyM")Uu();if(F.code==="KeyB")v();if(F.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(F.code==="Enter"&&w&&(!w.running||T?.over))ie({t:"start"})}),xa();let de={v:""};function we(F){if(!x||!I)return;for(let Y of F.tiles)N[Y]=1;for(let Y of F.gone)h.removeNode(Y);if(F.tiles.length||F.gone.length)ke.touch(F.tiles,F.gone);for(let Y of F.ev)De(Y);for(let Y of F.news){let oe=document.createElement("p");oe.textContent=Y.text,oe.className=Y.tone,Ne("#news").append(oe);while(Ne("#news").children.length>2)Ne("#news").firstElementChild.remove();setTimeout(()=>oe.classList.add("bye"),5200),setTimeout(()=>oe.remove(),6000)}if(F.over!==de.v)if(de.v=F.over,F.over)Pl(F.over),setTimeout(ae,1800);else ae();if(F.k%4===0||F.ev.length)We(F)}let Re=(F,Y,oe,E="")=>{let _=h.screen(Y,1.6,oe),U=document.createElement("span");U.className="float "+E,U.textContent=F,U.style.left=_.x+"px",U.style.top=_.y+"px",Ne("#tags").append(U),setTimeout(()=>U.remove(),1700)};function De([F,Y,oe,E,_]){Pl(F);let U=(Z,K)=>{let le=null,ee=1.5;for(let[G,X]of Z){let ue=Math.hypot(X.x-Y,X.y-oe);if(K(G)&&ue<ee)ee=ue,le=X}if(le)le.flash=1};switch(F){case"chop":h.burst(Y,oe,6,[0.75,0.55,0.33],0.8,0.8),h.burst(Y,oe,5,[0.95,0.97,1],0.6,2.2);break;case"pick":h.burst(Y,oe,4,[0.35,0.5,0.25],0.6);break;case"mine":h.burst(Y,oe,7,[0.62,0.66,0.72],0.9);break;case"gone":h.burst(Y,oe,E===0?22:10,[0.93,0.96,1],1.5,1);break;case"hit":h.burst(Y,oe,7,[0.85,0.2,0.15],0.9,0.6),U(O,()=>!0);break;case"kill":h.burst(Y,oe,16,[0.9,0.93,1],1.3,0.4);break;case"hurt":U(V,(Z)=>Z===E),h.burst(Y,oe,6,[0.9,0.25,0.18],0.9,0.9);break;case"shot":h.shoot(Y,oe,Number(E),Number(_),Math.max(0.12,Math.hypot(Number(E)-Y,Number(_)-oe)/22));break;case"loot":Re(String(E),Y,oe);break;case"upgrade":Re(String(E),Y,oe,"gut"),h.burst(Y,oe,24,[1,0.75,0.3],1.4,0.8);break;case"feed":h.burst(Y,oe,12,[1,0.6,0.2],1.1,0.4);break;case"build":case"crack":h.burst(Y,oe,8,[0.6,0.45,0.3],0.8);break;case"crash":h.burst(Y,oe,26,[0.5,0.38,0.26],1.7),h.shake=0.15;break;case"lit":h.burst(Y,oe,70,[1,0.62,0.2],3,1.8),h.shake=0.25;break;case"warn":se.push({x:Y,y:oe,r:Number(E),t:0,dur:Number(_)});break;case"flyby":q={x:Y,y:oe,t:0};break;case"frost":{let Z=Number(E),K=h.height(Y,oe),le=h.lite?12:26;se=se.filter((ee)=>Math.hypot(ee.x-Y,ee.y-oe)>0.3),h.shake=Math.max(h.shake,0.18);for(let ee=0;ee<le;ee++){let G=Math.random()*6.283,X=Math.sqrt(Math.random())*Z;h.puff(Y+Math.cos(G)*X,K+0.15,oe+Math.sin(G)*X,{vx:Math.cos(G)*1.6,vz:Math.sin(G)*1.6,vy:1.6+Math.random()*2.6,max:0.5+Math.random()*0.5,size:0.3+Math.random()*0.5,r:0.62,g:0.86,b:1,a:0.75})}break}case"stomp":se=se.filter((Z)=>Math.hypot(Z.x-Y,Z.y-oe)>0.6),h.shake=0.5;for(let Z=0;Z<40;Z++){let K=Z/40*6.283;h.puff(Y+Math.cos(K)*1.5,h.height(Y,oe)+0.2,oe+Math.sin(K)*1.5,{vx:Math.cos(K)*5,vz:Math.sin(K)*5,vy:1,max:0.7,size:0.45,r:0.9,g:0.94,b:1,a:0.8})}break;case"roar":h.shake=0.4;break;case"out":Re("Feuer erloschen",Y,oe,"schlecht");for(let Z=0;Z<6;Z++)h.smoke(Y,h.height(Y,oe)+0.4,oe);break}}let Te={},Ve=(F,Y)=>{if(Te[F]!==Y)Te[F]=Y,Ne(F).innerHTML=Y};function We(F){Ve("#hud .stock",F.stock.map((_,U)=>`<span title="${ir[Li[U]]}">${si[U]}<b>${_}</b></span>`).join("")+`<span class="ember" title="Glut">${gs}<b>${F.embers}</b></span>`);let Y=F.si.filter((_,U)=>x.sites[U].kind===1&&_[0]).length,oe=x.sites.filter((_)=>_.kind===1).length;Ve("#hud .time b",F.boss?"Die letzte Nacht":`Tag ${F.day}${F.storm?", Schneesturm":F.night?", Nacht":F.clock>kn-20?", es dämmert":""}`),Ve("#hud .time p",F.boss?F.boss>1?"Besiegt den Frostdrachen":"Besiegt den Urbären":`Leuchtfeuer ${Y} von ${oe}`),Ne("#hud .day").style.setProperty("--day",kn/(kn+rr)*100+"%"),Ne("#hud .day i").style.left=(F.boss?98:F.clock/(kn+rr)*100)+"%",Ve("#hud .party",F.pl.map(([_,,,,U,Z,K,,le])=>{let ee=z[_]??T?.result?.[_];return`<li class="${le?"down":""}" style="--c:${en[ee?.color??0]}"><b>${Ft(ee?.name??"")}</b>${le?`<em>Am Boden, noch ${le} s</em>`:`<div class="mini ${U<30?"low":""}">${tr}<i style="--v:${U}%;--k:#ef5a4c"></i></div><div class="mini ${Z<30?"low":""}">${nr}<i style="--v:${Z}%;--k:#ff9a4a"></i></div><div class="mini ${K<30?"low":""}">${si[1]}<i style="--v:${K}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let E=F.be.find((_)=>Di[_[1]]==="boss"||Di[_[1]]==="dragon");if(Ne("#hud .boss").hidden=!E,Ne("#hud").classList.toggle("fight",!!E),E)Ne("#hud .boss i").style.width=E[5]*100+"%",Ve("#hud .boss b",ar[Di[E[1]]].name);Ve(".map figcaption",`${F.seen} % entdeckt`)}let ke=(()=>{let F=document.createElement("canvas"),Y=F.getContext("2d"),oe=Ne(".map canvas"),E=oe.getContext("2d"),_=0,U="",Z=new Map,K,le=(ee)=>{let G=Z.get(ee),X=(ee*2654435761>>>0)%14,ue=!N[ee]?[30,41,46,255]:G===0?[62+X,92+X,80+X,255]:G===1?[176,84,74,255]:G===2?[116,124,134,255]:U[ee]==="1"?[138+X,188+X,212,255]:[214+X,221+X,222+X,255];K.data.set(ue,ee*4)};return{reset(ee){_=ee.size,U=ee.terrain,Z=new Map(ee.nodes),F.width=F.height=_,K=Y.createImageData(_,_);for(let G=0;G<_*_;G++)le(G);Y.putImageData(K,0,0)},touch(ee,G){for(let X of G)Z.delete(X);for(let X of[...ee,...G])le(X);Y.putImageData(K,0,0)},draw(ee,G){let X=Math.round(oe.clientWidth*Math.min(2,devicePixelRatio||1));if(!X)return;if(oe.width!==X)oe.width=oe.height=X;let ue=X/(_*Math.SQRT2);E.setTransform(1,0,0,1,0,0),E.clearRect(0,0,X,X),E.translate(X/2,X/2),E.scale(ue,ue),E.rotate(Math.PI/4),E.translate(-_/2,-_/2),E.imageSmoothingEnabled=!1,E.drawImage(F,0,0);let Ee=(re,he)=>({x:X/2+(re-he)*Math.SQRT1_2*ue,y:X/2+(re+he-_)*Math.SQRT1_2*ue});E.setTransform(1,0,0,1,0,0);let D=X/100,te=(re,he,xe,H,ce="#10191c")=>{let Q=Ee(re,he);E.beginPath(),E.arc(Q.x,Q.y,xe*D,0,7),E.fillStyle=H,E.fill(),E.lineWidth=0.9*D,E.strokeStyle=ce,E.stroke()};x.sites.forEach((re,he)=>{let[xe,H]=ee.si[he],ce=Ta[re.kind];if(!H||ce==="camp"||ce==="chest"&&xe)return;if(ce==="beacon"){if(!xe){let fe=Ee(re.x,re.y);E.beginPath(),E.arc(fe.x,fe.y,(3.4+G*0.9%1*5)*D,0,7),E.lineWidth=0.9*D,E.strokeStyle=`rgba(255,138,61,${1-G*0.9%1})`,E.stroke()}let Q=Ee(re.x,re.y),me=3.4*D;E.beginPath(),E.moveTo(Q.x,Q.y-me*1.35),E.lineTo(Q.x+me,Q.y),E.lineTo(Q.x,Q.y+me*1.1),E.lineTo(Q.x-me,Q.y),E.closePath(),E.fillStyle=xe?"#ff8a3d":"#fff3dc",E.fill(),E.lineWidth=1.1*D,E.strokeStyle="#10191c",E.stroke()}else if(ce==="hut"){let Q=Ee(re.x,re.y),me=2.6*D;E.beginPath(),E.moveTo(Q.x-me,Q.y+me),E.lineTo(Q.x-me,Q.y-me*0.2),E.lineTo(Q.x,Q.y-me*1.3),E.lineTo(Q.x+me,Q.y-me*0.2),E.lineTo(Q.x+me,Q.y+me),E.closePath(),E.fillStyle=xe?"#ffb066":"#8a5a31",E.fill(),E.lineWidth=0.9*D,E.strokeStyle="#10191c",E.stroke()}else te(re.x,re.y,1.4,"#d9a94a")});for(let[,re,he,xe,,H]of ee.st)if(Ni[re]==="fire")te(he,xe,1.6,H?"#ff8a3d":"#5b5552");for(let[re,,,,,,,,he]of ee.pl){let xe=V.get(re);if(xe)te(xe.x,xe.y,2.3,he?"#5b5552":en[z[re]?.color??0],"#ffffff")}}}})(),tt=(F,Y,oe,E,_,U,Z,K,le)=>{let ee=F.get(Y);if(!ee||Math.hypot(ee.x-oe,ee.y-E)>4)F.set(Y,ee={x:oe,y:E,dir:_,phase:0,walk:0,act:U,since:K,flash:0,seen:K});let G=Math.hypot(oe-ee.x,E-ee.y),X=Z>0?G/Z:0;if(ee.walk+=(Math.min(1,X/1.6)-ee.walk)*Math.min(1,Z*10),ee.phase+=G*le,ee.x=oe,ee.y=E,ee.dir=M_(ee.dir,_,Math.min(1,Z*14)),ee.act!==U)ee.act=U,ee.since=K;return ee.flash=Math.max(0,ee.flash-Z*6),ee.seen=K,ee},qe=performance.now(),at=0,ut=0,Fe=0,Ze=(F,Y,oe,E,_)=>{let U=h.height(F,Y)+oe,Z=h.lite?0.45:1,K=h.lite?1.3:1;for(let le=_*34*E*Z;le>0;le--)if(Math.random()<le){let ee=Math.random()*6.283,G=Math.random()*0.24*E,X=Math.random();h.puff(F+Math.cos(ee)*G,U,Y+Math.sin(ee)*G,{vy:1.1+Math.random()*0.9*E,vx:0.12,max:0.45+Math.random()*0.35,size:(0.32+Math.random()*0.2)*E*K,grow:-0.32*E,r:1,g:0.38+X*0.45,b:0.08+X*0.18,a:0.75})}if(Math.random()<_*5)h.puff(F,U+0.4,Y,{vx:0.4+Math.random()*0.5,vz:(Math.random()-0.5)*0.6,vy:1.8,max:1.6,size:0.05,grow:0.001,r:1,g:0.7,b:0.25,a:1});if(Math.random()<_*2.4)h.smoke(F,U+0.9*E,Y,!0)};function nt(F){requestAnimationFrame(nt);let Y=Math.max(0,(F-qe)/1000),oe=Math.min(0.1,Y),E=F/1000;if(qe=F,innerWidth!==ut||innerHeight!==Fe)ut=innerWidth,Fe=innerHeight,h.resize();if(M(Y),h.beginFrame(),P)mt(oe,E);else if(x&&y&&T)Lt(oe,F,E);if(h.render(oe),x&&T&&!P)ct(T)}function mt(F,Y){let oe=xt;h.mood(0.78,0.5,0),h.dist=19,h.target.x+=(oe.x-4.5+Math.sin(Y*0.09)*1.2-h.target.x)*0.02,h.target.z+=(oe.y+3+Math.cos(Y*0.07)*1.2-h.target.z)*0.02,h.thing("fire",oe.x,oe.y,0),Ze(oe.x,oe.y,0.25,1,F),h.fires([{x:oe.x,z:oe.y,y:1,power:1}]),h.model("a1_depot",oe.x+2.4,oe.y-2.6,0.5,1.2);let E=w?.people.filter((_)=>_.on)??[];E.forEach((_,U)=>{let Z=0.9+U/Math.max(4,E.length)*6.283,K=oe.x+Math.cos(Z)*1.7,le=oe.y+Math.sin(Z)*1.7;h.person(U,K,le,Z+Math.PI,_.color,"idle",Y/4+U*0.3,!1),h.ring(K,le,0.42,en[_.color])})}let xt={x:ri.klein.tiles/2,y:ri.klein.tiles/2};function Lt(F,Y,oe){let E=y,_=T,U=Math.min(1.1,(Y-d)/Math.max(20,b)),Z=x,K=_.boss?1:_.night?1-Js((_.clock-(kn+rr-9))/9)*0.6:Math.max(Js((_.clock-(kn-16))/16),0.4*(1-Js(_.clock/9))*(_.day>1?1:0)),le=_.boss?0:Math.max(0,1-Math.abs(_.clock-(kn-9))/14,_.day>1?1-_.clock/14:0);Dt+=((_.storm?1:0)-Dt)*Math.min(1,F*0.8),h.mood(K,le,Dt);let ee=_.pl.filter((H)=>!H[8]),G=ee.length?ee:_.pl,X=1e9,ue=-1e9,Ee=1e9,D=-1e9;for(let[,H,ce]of G){let Q=H-ce,me=H+ce;X=Math.min(X,Q),ue=Math.max(ue,Q),Ee=Math.min(Ee,me),D=Math.max(D,me)}if(G.length){let H=(X+ue)/2,ce=(Ee+D)/2,Q=Math.min(1,F*2.6);h.target.x+=((H+ce)/2-h.target.x)*Q,h.target.z+=((ce-H)/2+0.6-h.target.z)*Q;let me=Math.max(17,12+(ue-X)*Math.SQRT1_2*1.15/Math.max(1,h.camera.aspect/1.4),12+(D-Ee)*Math.SQRT1_2*1.75,_.boss>1?27:_.boss?25:0);h.dist+=(me-h.dist)*Math.min(1,F*1.4)}if(Y-at>90){let H=Z.size,ce=(Q,me,fe)=>{for(let ge=Math.max(0,Math.floor(me-fe));ge<=Math.min(H-1,me+fe);ge++)for(let Ae=Math.max(0,Math.floor(Q-fe));Ae<=Math.min(H-1,Q+fe);Ae++)if(Math.hypot(Ae+0.5-Q,ge+0.5-me)<fe)L[ge*H+Ae]=1};L.fill(0);for(let[,Q,me,,,,,,fe]of _.pl)ce(Q,me,fe?3:_.sight);_.si.forEach((Q,me)=>{if(Q[0]&&Z.sites[me].kind===1)ce(Z.sites[me].x,Z.sites[me].y,7)}),h.updateFog(L,N,at?(Y-at)/1000:0.1),at=Y}for(let H of _.pl){let ce=E.pl.find((ds)=>ds[0]===H[0])??H,Q=Math.hypot(ce[1]-H[1],ce[2]-H[2])>3,me=Q?H[1]:Ii(ce[1],H[1],U),fe=Q?H[2]:Ii(ce[2],H[2],U),ge=tt(V,H[0],me,fe,H[3],H[7],F,Y,0.42),Ae=z[H[0]]?.color??0,ot=H[7],Ct=ot?b_[ot]:ge.walk>0.25?"walk":"idle";if(h.person(H[0],me,fe,ge.dir,Ae,Ct,ot===5?oe*1.6:ot?(Y-ge.since)/500:ge.walk>0.25?ge.phase:oe/4+H[0]*0.3,H[8]>0),h.ring(me,fe,0.46,ge.flash>0.4?"#ffffff":en[Ae]),H[8]&&H[9]>0)h.bar(me,1.2,fe,1.2,H[9],2);if(ge.walk>0.4){if(h.tread(me,fe,0.75,9),Math.random()<F*5)h.puff(me,h.height(me,fe)+0.08,fe,{vy:0.7,max:0.4,size:0.12,r:0.95,g:0.97,b:1,a:0.6})}if(K>0.5&&Math.random()<F*0.6)h.puff(me,h.height(me,fe)+1.25,fe,{vy:0.2,vx:0.15,max:1.1,size:0.1,grow:0.16,a:0.28})}if(_.k%10===0)h.wearChanged();for(let H of _.be){if(Di[H[1]]==="dragon"){Jt(E.be.find((Ct)=>Ct[0]===H[0])??H,H,U,F,Y,oe);continue}let ce=E.be.find((Ct)=>Ct[0]===H[0])??H,Q=Ii(ce[2],H[2],U),me=Ii(ce[3],H[3],U),fe=Di[H[1]],ge=fe==="boss",Ae=tt(O,H[0],Q,me,H[4],H[6],F,Y,fe==="bear"?3.6:ge?2.2:fe==="hare"?9:5.2),ot=H[6]===1?Math.min(1,(Y-Ae.since)/450):0;if(h.beast(fe,Q,me,Ae.dir,Ae.phase+(Ae.walk<0.05?oe*0.8:0),Ae.walk,ot,Ae.flash*0.75,ge?1.75:1.12),H[5]<1&&!ge)h.bar(Q,fe==="bear"?1.9:1.25,me,fe==="bear"?1.4:0.9,H[5],1);if(H[6]===2&&Math.random()<F*30)h.puff(Q,h.height(Q,me)+0.2,me,{vy:1,max:0.6,size:0.3,r:0.95,g:0.97,b:1,a:0.7})}for(let H of[V,O])for(let[ce,Q]of H)if(Y-Q.seen>1500)H.delete(ce);se=se.filter((H)=>(H.t+=F)<H.dur+0.3);for(let H of se)h.warn(H.x,H.y,H.r,Math.min(1,H.t/H.dur));if(q){q.t+=F;let H=q.t/4.5,ce=(H-0.5)*44;if(H>1)q=null;else h.beast("dragon",q.x+ce*0.94,q.y+ce*0.34,0.347,oe*5.5,1,0,0,1.15,6)}let te=[],re=0,he=(H,ce)=>h.inView(H,ce,0.25),xe=new Set(_.st.filter((H)=>Ni[H[1]]==="wall").map((H)=>`${Math.floor(H[2])},${Math.floor(H[3])}`));for(let[,H,ce,Q,me,fe]of _.st){let ge=Ni[H];if(ge==="fire"){let Ae=fe>0?0.55+Math.min(1,fe/90)*0.5:0;if(te.push({x:ce,z:Q,y:1.1,power:Ae}),!he(ce,Q))continue;if(h.thing("fire",ce,Q,ce),Ae){if(Ze(ce,Q,0.25,Ae,F),re=Math.max(re,Ae),fe<25)h.bar(ce,1.5,Q,0.9,fe/25,2)}}else if(he(ce,Q)){if(ge==="tower")h.model("tower",ce,Q,0);else{h.model("w1_post",ce,Q,0,0.72);let Ae=Math.floor(ce),ot=Math.floor(Q);if(xe.has(`${Ae+1},${ot}`))h.model("w1_wall",ce+0.5,Q,0,0.95,1);if(xe.has(`${Ae},${ot+1}`))h.model("w1_wall",ce,Q+0.5,Math.PI/2,0.95,1)}if(me<1)h.bar(ce,ge==="tower"?4.2:1.7,Q,1,me,0)}}if(Z.sites.forEach((H,ce)=>{let[Q,,me]=_.si[ce],fe=Ta[H.kind];if(fe==="camp"){if(he(H.x,H.y))h.model("a1_depot",H.x+3.1,H.y-2.2,0.5,1.1);return}if(fe==="beacon"&&Q)te.push({x:H.x,z:H.y,y:3.6,power:2});if(fe==="hut"&&Q)te.push({x:H.x+1.2,z:H.y+1.4,y:1,power:0.5});if(!N[Math.floor(H.y)*Z.size+Math.floor(H.x)]||!he(H.x,H.y))return;if(fe==="beacon"){if(h.thing("beacon",H.x,H.y,ce),Q||me>0)Ze(H.x,H.y,1.75,Q?1.7:0.3+me*0.7,F);if(me>0&&!Q)h.bar(H.x,3,H.y,1.8,me,2)}else if(fe==="hut"){if(h.model(ce%2?"a1_house":"a1_house2",H.x,H.y,0,1.15),Q&&Math.random()<F*2)h.smoke(H.x,h.height(H.x,H.y)+1.9,H.y)}else h.thing(Q?"chestOpen":"chest",H.x,H.y,Math.PI/4+ce%3*0.3)}),h.fires(te),Fu(0.12+K*0.12+Dt*0.7,re*0.8),Y-k>(h.lite?400:120))k=Y,ke.draw(_,oe)}let Dt=0,k=0;function Jt(F,Y,oe,E,_,U){let Z=Ii(F[2],Y[2],oe),K=Ii(F[3],Y[3],oe),le=Math.max(0,Ii(F[7],Y[7],oe)),ee=Y[6]===3,G=tt(O,Y[0],Z,K,Y[4],Y[6],E,_,1.6),X=Js(le*1.6),ue=Y[6]===1?Math.min(1,(_-G.since)/700):ee?0.5*Math.min(1,(_-G.since)/450):0,Ee=le*4.4+(le>0.5?Math.sin(U*5.5-0.8)*0.18:0),D=1.15;h.beast("dragon",Z,K,G.dir,X>0.02?U*(Y[7]<1?9:5.5):U*1.2+G.phase,X,ue,G.flash*0.6,1.15,Ee);let te=Math.cos(G.dir),re=Math.sin(G.dir),he=-0.55*X-(ue>0?0.8*Math.sin(ue*Math.PI)*(1-0.6*X):0),xe=(0.8+1.4*Math.cos(he)-1.35*Math.sin(he))*1.15,H=Z+te*xe,ce=K+re*xe,Q=h.height(Z,K)+(2+1.4*Math.sin(he)+1.35*Math.cos(he))*1.15+Ee,me=ee?Js((_-G.since)/1000):0;for(let fe=E*(ee?20+me*90:5)*(h.lite?0.5:1);fe>0;fe--)if(Math.random()<fe){let ge=ee?3+me*9:0.6,Ae=G.dir+(Math.random()-0.5)*(ee?0.35:1);h.puff(H,Q,ce,{vx:Math.cos(Ae)*ge,vz:Math.sin(Ae)*ge,vy:ee?-2.6*me:-0.2,max:ee?0.75:0.9,size:0.16,grow:ee?1.1:0.25,r:0.66,g:0.88,b:1,a:ee?0.6:0.3})}}let st=(F,Y)=>{let oe=[],E=0;return{begin(){E=0},next(){let _=oe[E];if(!_)_=document.createElement("div"),_.className=Y,F.append(_),oe.push(_);return E++,_.hidden=!1,_},end(){for(let _=E;_<oe.length;_++)oe[_].hidden=!0}}},yt=st(Ne("#tags"),"tag"),ve=st(Ne("#arrows"),"arrow");function ct(F){yt.begin(),ve.begin();let Y=innerWidth,oe=innerHeight,E=(_,U,Z,K)=>{let le=h.screen(_,1,U),ee=Y*0.07,G=oe*0.13;if(le.x>ee*0.6&&le.x<Y-ee*0.6&&le.y>G*0.6&&le.y<oe-G*0.6)return;let X={x:Y/2,y:oe/2},ue=le.x-X.x,Ee=le.y-X.y,D=Math.min((Y/2-ee)/Math.abs(ue||1),(oe/2-G*1.35)/Math.abs(Ee||1)),te=ve.next(),re=X.x+ue*D,he=X.y+Ee*D;if(re>Y-oe*0.42&&he>oe*0.58)re=Y-oe*0.45;if(te.style.transform=`translate(${re}px, ${he}px)`,te.style.setProperty("--c",K),te.style.setProperty("--w",Math.atan2(Ee,ue)+"rad"),te.dataset.h!==Z)te.dataset.h=Z,te.innerHTML=`<i></i>${Z}`};for(let _ of F.pl){let U=V.get(_[0]),Z=z[_[0]];if(!U||!Z)continue;let K=h.screen(U.x,_[8]?0.9:1.75,U.y),le=yt.next(),ee=_[8]?`${Z.name}: Hilfe!`:Z.name;if(le.style.transform=`translate(${K.x}px, ${K.y}px)`,le.style.setProperty("--c",en[Z.color]),le.classList.toggle("down",!!_[8]),le.textContent!==ee)le.textContent=ee;if(_[8])E(U.x,U.y,Ft(Z.name),"#ef5a4c")}F.si.forEach(([_,U],Z)=>{let K=x.sites[Z];if(K.kind===1&&U&&!_)E(K.x,K.y,gs,"#ff8a3d")}),yt.end(),ve.end()}window.glut={scene:h,pace:M,get s(){return T}}}var Pi=new URLSearchParams(location.search),Qn=(Pi.get("room")??"").toUpperCase();if(!/^[A-Z0-9]{4}$/.test(Qn))Qn="";var ql=(Pi.get("name")??ps.get("gw-name")??"").trim().slice(0,14),cd=Pi.get("pid")??Pi.get("partyPid")??ps.get("gw-pid")??ms(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!Pi.has("pid")&&!Pi.has("partyPid"))ps.set("gw-pid",cd);function Sa(e,t,n=ql){let i=new URL(location.href);if(i.searchParams.set("room",e),t)i.searchParams.set("watch","1");if(n&&!t)i.searchParams.set("name",n),ps.set("gw-name",n);if(history.replaceState(null,"",i),t)ld(e,"tv"+ms(10,"abcdefghijkmnpqrstuvwxyz"));else rc(e,cd,n)}if(Pi.get("watch")==="1")Sa(Qn||ms(4),!0);else if(Qn&&ql)Sa(Qn,!1);else document.body.className="pad",Ne("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    ${Qn?"":`<button type="button" class="go" id="tv">Dieses Gerät ist der Fernseher</button><p class="or">oder mit dem Handy mitspielen</p>
    <label>Raumcode vom Fernseher<input name="code" maxlength="4" autocapitalize="characters" autocomplete="off" required pattern="[A-Za-z0-9]{4}"></label>`}
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${Ft(ql)}" required></label>
    <button class="${Qn?"go":""}">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Ne("#tv")?.addEventListener("click",()=>Sa(ms(4),!0)),Ne("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)Sa(Qn||String(t.get("code")).toUpperCase(),!1,n)});
