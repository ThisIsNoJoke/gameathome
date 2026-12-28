var Ft=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Ne=(e)=>document.querySelector(e),fs={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},ps=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function Ks(e,t){let n,i=()=>{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),n.onopen=()=>{Ne("#net").hidden=!0},n.onmessage=(s)=>t(JSON.parse(s.data)),n.onclose=()=>{Ne("#net").hidden=!1,setTimeout(i,1000)}};return i(),(s)=>{if(n.readyState===1)n.send(JSON.stringify(s))}}async function js(e,t=""){let n=await fetch("/api/info").then((s)=>s.json()).catch(()=>null),i=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${i&&n?.advertisedHost?n.advertisedHost:location.host}/g/glutwacht/?room=${e}${t}`}var ni=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,ii=[ni('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),ni('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),ni('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),ni('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>')],ms=ni('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),Qs=ni('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),er=ni('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var tc=20;var en=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Ii=["wood","food","stone","fur"],tr={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell"},si={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},nr={mild:{label:"Mild",beasts:0.65,damage:0.65,cold:0.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},kn=105,ir=65;var ri={tree:0,bush:1,mine:2};var sr={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:0.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:0.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:0.3,rest:0.9,radius:0.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:0.5,rest:1.2,radius:0.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:0.65,rest:1.3,radius:0.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:850,speed:2.7,damage:26,reach:2.3,windup:0.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"},dragon:{hp:1400,speed:1.9,damage:24,reach:2.9,windup:0.75,rest:1.1,radius:1.3,shy:!1,notice:99,loot:{},name:"Rauhgrimm, der Frostdrache"}},Pi=Object.keys(sr);var ai={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{wood:12,stone:8},hp:260}},Li=Object.keys(ai);var Ea={blade:{name:"Klingen",text:"Alle schlagen härter zu.",costs:[{stone:6,wood:4},{stone:12,fur:3},{stone:20,fur:6}]},coat:{name:"Pelzmäntel",text:"Alle frieren langsamer.",costs:[{fur:7},{fur:16}]},bow:{name:"Bögen",text:"Alle können schießen.",costs:[{wood:10,fur:2},{wood:14,stone:10}]}},nc=Object.keys(Ea),wa=["camp","beacon","hut","chest"];var Ta=(e,t)=>Ii.every((n)=>e[n]>=(t[n]??0));var rr=(e)=>{try{navigator.vibrate?.(e)}catch{}};function ic(e,t,n){let i=null,s=null,r="",a="",o=null,l={x:0,y:0,a:!1,b:!1},h=new Set;document.body.className="pad";let u=Ks({room:e,pid:t,name:n},(A)=>{if(A.t==="lobby"){if(i=A,!A.running)s=null;c()}else if(A.t==="hand"){let I=s?.over;if(s=A,A.buzz)rr(A.buzz===3?[200,80,300]:A.buzz===2?[40,40,40]:55);if(r!=="play"||A.over!==(I??""))c();else x()}else if(A.t==="say")if(A.ok){if(rr(30),f(!1),o&&Ne("#again"))Ne("#again").textContent="+ "+ai[o].name,Ne("#again").dataset.build=o,Ne("#again").hidden=!1}else w(A.text)});js(e,"&watch=1").then((A)=>{if(a=A,r==="lobby")c()});let p=(A,I)=>`<span class="cost">${Ii.map((P,D)=>A[P]?`<i class="${I[P]<A[P]?"short":""}" title="${tr[P]}">${ii[D]}${A[P]}</i>`:"").join("")}</span>`;function c(){let A=i;if(!A)return;let I=A.you<0,P=!!s?.over;if(A.running&&!I&&!P){if(r!=="play")m();x();return}r="lobby",v();let D=(N,k,Y)=>`<div class="pick">${Object.keys(k).map((B)=>`<button data-set="${N}" data-v="${B}" aria-pressed="${B===Y}">${k[B].label}</button>`).join("")}</div>`;Ne("#ui").innerHTML=`<section class="wait"><header><h1>${P?s.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1><span>Raum <b>${Ft(A.code)}</b></span></header>
      ${I?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!A.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${Ft(a.replace(/^https?:\/\//,""))}</b></p>`:P?`<p>${s.over==="won"?"Der Drache ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${A.people.map((N,k)=>`<li class="${N.on?"":"off"}" style="--c:${en[N.color]}">${k===A.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${Ft(N.name)}</li>`).join("")}</ul>
      ${A.boss?`<h2>Karte</h2>${D("size",si,A.size)}<h2>Winter</h2>${D("mood",nr,A.mood)}<button class="go" data-do="start" ${A.screens?"":"disabled"}>${P?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${Ft(A.people.find((N)=>N.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function m(){r="play",Ne("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${Qs}<i></i></div><div class="bar warm" aria-label="Wärme">${er}<i></i></div><div class="bar food" aria-label="Sättigung">${ii[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,y(Ne("#stick")),E(Ne("#a"),"a"),E(Ne("#b"),"b")}function x(){if(r!=="play"||!s)return;let A=s;for(let[N,k]of[["hp",A.hp],["warm",A.warm],["food",A.food]]){let Y=Ne(`.bar.${N}`);Y.style.setProperty("--v",k+"%"),Y.classList.toggle("low",k<30)}let I=A.stock.map((N,k)=>`<span>${ii[k]}${N}</span>`).join("")+`<span>${ms}${A.embers}</span>`;if(Ne(".stock").innerHTML!==I)Ne(".stock").innerHTML=I;let P=Ne("#a span");if(P.textContent!==A.verb)P.textContent=A.verb;Ne("#a").classList.toggle("ready",A.verb!=="Schlagen"&&!A.verb.startsWith("Braucht")),Ne("#b").hidden=!A.up[2],Ne("#ui").classList.toggle("fallen",A.down>0);let D=Ne(".lying");if(D.hidden=A.down<=0,D.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${A.down} Sekunden.`,A.down>0)f(!1);if(!Ne("#sheet").hidden)g()}let R="";function g(){let A=s,I=Object.fromEntries(Ii.map((D,N)=>[D,A.stock[N]])),P=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Li.map((D)=>`<button data-build="${D}" class="${Ta(I,ai[D].cost)?"":"poor"}"><b>${ai[D].name}</b><small>${ai[D].text}</small>${p(ai[D].cost,I)}</button>`).join("")}</div>
      <h2>Für alle verbessern${A.fire?"":" <small>nur an einem Feuer</small>"}</h2>
      <div class="cards">${nc.map((D,N)=>{let k=Ea[D],Y=k.costs[A.up[N]];return`<button data-up="${D}" class="${Y&&A.fire&&Ta(I,Y)?"":"poor"}" ${Y?"":"disabled"}><b>${k.name} ${"●".repeat(A.up[N])}${"○".repeat(k.costs.length-A.up[N])}</b><small>${k.text}</small>${Y?p(Y,I):'<span class="cost">Höchste Stufe</span>'}</button>`}).join("")}</div>`;if(P!==R||!Ne("#sheet").innerHTML)R=P,Ne("#sheet").innerHTML=P}function f(A){let I=Ne("#sheet");if(!I||I.hidden===!A)return;if(A)v(),g();I.hidden=!A}let S=0;function w(A){let I=Ne("#say");if(!I)return;I.textContent=A,I.hidden=!1,rr(20),clearTimeout(S),S=window.setTimeout(()=>{I.hidden=!0},1900)}document.addEventListener("click",(A)=>{let I=A.target.closest("[data-do],[data-set],[data-build],[data-up]");if(!I)return;let P=I.dataset;if(P.set)return u({t:P.set,v:P.v});if(P.build)return o=P.build,u({t:"build",kind:P.build});if(P.up)return o=null,u({t:"upgrade",kind:P.up});if(P.do==="sheet")return f(Ne("#sheet").hidden);if(P.do==="menu"){let D=Ne("#menu");return D.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${i?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,D.showModal()}if(P.do==="close"||P.do==="full"||P.do==="stop")Ne("#menu").close();if(P.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(P.do==="close")return;u({t:P.do})});function v(){l.x=l.y=0,l.a=l.b=!1,C(!0)}function y(A){let I=-1,P=0,D=0,N=A.querySelector("i"),k=A.querySelector("b"),Y=54,B=(X,oe)=>{let xe=A.getBoundingClientRect();N.style.transform=`translate(${P-xe.left}px, ${D-xe.top}px)`,k.style.transform=`translate(${X-xe.left}px, ${oe-xe.top}px)`};A.addEventListener("pointerdown",(X)=>{if(I>=0)return;I=X.pointerId;try{A.setPointerCapture(I)}catch{}P=X.clientX,D=X.clientY,A.classList.add("on"),B(P,D)}),A.addEventListener("pointermove",(X)=>{if(X.pointerId!==I)return;let oe=X.clientX-P,xe=X.clientY-D,_e=Math.hypot(oe,xe);if(_e>Y)P+=oe*(1-Y/_e),D+=xe*(1-Y/_e),oe*=Y/_e,xe*=Y/_e;B(X.clientX,X.clientY);let ae=Math.hypot(oe,xe)<9;l.x=ae?0:oe/Y,l.y=ae?0:xe/Y,C()});let se=(X)=>{if(X.pointerId!==I)return;I=-1,A.classList.remove("on"),N.style.transform=k.style.transform="",l.x=l.y=0,C(!0)};A.addEventListener("pointerup",se),A.addEventListener("pointercancel",se)}function E(A,I){A.addEventListener("pointerdown",(D)=>{D.preventDefault();try{A.setPointerCapture(D.pointerId)}catch{}l[I]=!0,A.classList.add("on"),rr(12),C(!0)});let P=()=>{l[I]=!1,A.classList.remove("on"),C(!0)};A.addEventListener("pointerup",P),A.addEventListener("pointercancel",P)}window.addEventListener("keydown",(A)=>{if(r!=="play"||A.repeat)return;if(A.code==="Space"||A.code.startsWith("Arrow"))A.preventDefault();h.add(A.code),C(!0)}),window.addEventListener("keyup",(A)=>{if(h.delete(A.code),r==="play")C(!0)}),window.addEventListener("blur",()=>h.clear()),window.addEventListener("contextmenu",(A)=>{if(r==="play")A.preventDefault()}),document.addEventListener("touchmove",(A)=>{if(r==="play"&&!A.target.closest("#sheet, dialog"))A.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(A)=>A.preventDefault());let d=0,M=0;function C(A=!1){let I=performance.now();if(!A&&I-d<45){M||=window.setTimeout(()=>{M=0,C(!0)},45);return}d=I;let P=(...k)=>Number(k.some((Y)=>h.has(Y))),D=P("KeyD","ArrowRight")-P("KeyA","ArrowLeft"),N=P("KeyS","ArrowDown")-P("KeyW","ArrowUp");u({t:"in",x:Math.round((D||l.x)*100)/100,y:Math.round((N||l.y)*100)/100,a:l.a||!!P("Space"),b:l.b||!!P("KeyE")})}}function fd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ln(e,t,n){let i=(c,m)=>{let x=Math.imul(c,374761393)+Math.imul(m,668265263)+Math.imul(n|0,1274126177);return x=Math.imul(x^x>>>13,1274126177),((x^x>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),h=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,p=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(p-u)*h}function pd(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function md(e,t,n){let i=fd(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(v,y)=>y*e+v,h=(v,y)=>v>=1&&y>=1&&v<e-1&&y<e-1,u=(v,y,E)=>{let d=Math.floor(y),M=Math.floor(E);if(!h(d,M)||r[l(d,M)]||s[l(d,M)])return;r[l(d,M)]=1,a.push({t:v,x:d,y:M})},p=[{kind:"camp",x:o,y:o}],c=i()*Math.PI*2;for(let v=0;v<t;v++){let y=c+(v+(i()-0.5)*0.35)/t*Math.PI*2,E=e*(0.33+i()*0.08);p.push({kind:"beacon",x:Math.floor(o+Math.cos(y)*E)+0.5,y:Math.floor(o+Math.sin(y)*E)+0.5})}let m=(v,y,E)=>{for(let d=0,M=0;d<y&&M<400;M++){let C=Math.floor(5+i()*(e-10)),A=Math.floor(5+i()*(e-10));if(p.some((I)=>Math.hypot(I.x-C,I.y-A)<E))continue;p.push(v==="hut"?{kind:v,x:C,y:A}:{kind:v,x:C+0.5,y:A+0.5}),d++}};m("hut",Math.round(e/26),13),m("chest",Math.round(e/9),8);for(let v=0;v<t+1;v++){let y=c+(v+0.5)/t*Math.PI*2+i()*0.3,E=e*(0.17+i()*0.22),d=o+Math.cos(y)*E,M=o+Math.sin(y)*E,C=4+i()*3;for(let A=1;A<e-1;A++)for(let I=1;I<e-1;I++)if(Math.hypot(I-d,A-M)+(ln(I/3,A/3,n+5)-0.5)*3.5<C&&!p.some((P)=>Math.hypot(P.x-I-0.5,P.y-A-0.5)<4))s[l(I,A)]=1}for(let v of p)for(let[y,E]of pd(v))r[l(y,E)]=1;let x=(v,y,E,d)=>{let M=i()*6;for(let C=0;C<d;C++)u(v,y+Math.cos(M+C*2.4)*Math.sqrt(C)*0.8,E+Math.sin(M+C*2.4)*Math.sqrt(C)*0.8)},R=(v,y)=>[o+Math.cos(y)*v,o+Math.sin(y)*v];x(ri.bush,...R(6,c+1),4),x(ri.mine,...R(7,c+3),2),x(ri.tree,...R(8,c+5),14);let g=[];for(let v=0;v<e/5;v++){let y=4+i()*(e-8),E=4+i()*(e-8);if(Math.hypot(y-o,E-o)<10||[...g,...p].some((d)=>Math.hypot(d.x-y,d.y-E)<6))continue;g.push({x:y,y:E}),x(v%2?ri.bush:ri.mine,y,E,3+v%3)}for(let v=1;v<e-1;v++)for(let y=1;y<e-1;y++){if(Math.hypot(y-o,v-o)<7.5||g.some((M)=>Math.hypot(y-M.x,v-M.y)<3.5))continue;if(p.some((M)=>Math.hypot(y+0.5-M.x,v+0.5-M.y)<(M.kind==="beacon"?5:2.6)))continue;let E=ln(y/6.5,v/6.5,n)*0.7+ln(y/2.5,v/2.5,n+9)*0.3,d=Math.min(y,v,e-1-y,e-1-v)<3?0.14:0;if(E+d>0.62?i()<0.82:i()<0.02)u(ri.tree,y,v)}let f=new Uint8Array(e*e),S=[l(Math.floor(o),Math.floor(o))];f[S[0]]=1;while(S.length){let v=S.pop(),y=v%e,E=v/e|0;for(let[d,M]of[[1,0],[-1,0],[0,1],[0,-1]]){let C=y+d,A=E+M,I=l(C,A);if(!h(C,A)||f[I]||r[I])continue;f[I]=1,S.push(I)}}let w=(v)=>{for(let y=-2;y<=2;y++)for(let E=-2;E<=2;E++)if(f[l(Math.floor(v.x)+y,Math.floor(v.y)+E)])return!0;return!1};return p.every((v)=>v.kind!=="beacon"||w(v))?{size:e,seed:n,terrain:s,nodes:a,sites:p.filter((v)=>v.kind==="camp"||w(v))}:null}function sc(e,t,n){for(let i=0;i<50;i++){let s=md(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Fc="188";var Oc=0,Ja=1,Bc=2;var fi=1,zc=2,Ji=3,Ki=0,$t=1,kt=2,pi=0,mi=1,ws=2,Ka=3,ja=4,kc=5;var ji=100,Hc=101,Gc=102,Wc=103,Vc=104,Xc=200,qc=201,Yc=202,$c=203,Zc=204,Jc=205,Kc=206,jc=207,Qc=208,eh=209,th=210,nh=211,ih=212,sh=213,rh=214,ah=0,oh=1,lh=2,Qa=3,ch=4,hh=5,uh=6,dh=7,fh=0,ph=1,mh=2,yn=0,eo=1,to=2,no=3,Ts=4,io=5,so=6,ro=7;var gi=301,qn=302,As=303,Rs=304,Qi=1000,Nr=1001,gh=1002,Qt=1003,Ur=1004;var ao=1005;var Tt=1006,_h=1007;var Mn=1008;var fn=1009,xh=1010,vh=1011,Cs=1012,oo=1013,Yn=1014,bn=1015,sn=1016,lo=1017,co=1018,_i=1020,yh=35902,Mh=35899,bh=1021,Sh=1022,qt=1023,xi=1026,Nn=1027,Fr=1028,ho=1029,vi=1030,uo=1031;var fo=1033,Or=33776,Br=33777,zr=33778,kr=33779,po=35840,mo=35841,go=35842,_o=35843,xo=36196,vo=37492,yo=37496,Mo=37488,bo=37489,Hr=37490,So=37491,Eo=37808,wo=37809,To=37810,Ao=37811,Ro=37812,Co=37813,Io=37814,Po=37815,Lo=37816,Do=37817,No=37818,Uo=37819,Fo=37820,Oo=37821,Bo=36492,zo=36494,ko=36495,Ho=36283,Go=36284,Gr=36285,Wo=36286;var Vo=0,Eh=1,yi="",$n="srgb",Xo="srgb-linear",qo="linear",ft="srgb";var wh=512,Th=513,Ah=514,Yo=515,Rh=516,Ch=517,$o=518,Zo=519;var Jo=35048;var Ko="300 es",jo=2000;function gd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var _d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")_d.Float16Array=Float16Array;function xd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Es(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ih(){let e=Es("canvas");return e.style.display="block",e}var rc={},$i=null;function Qo(...e){let t="THREE."+e.shift();if($i)$i("log",t,...e);else console.log(t,...e)}function Ph(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=Ph(e);let t="THREE."+e.shift();if($i)$i("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Be(...e){e=Ph(e);let t="THREE."+e.shift();if($i)$i("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function vn(...e){let t=e.join(" ");if(t in rc)return;rc[t]=!0,Oe(...e)}function Lh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Dh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Un{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=1234567,bs=Math.PI/180,Zi=180/Math.PI;function es(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[e&255]+Ot[e>>8&255]+Ot[e>>16&255]+Ot[e>>24&255]+"-"+Ot[t&255]+Ot[t>>8&255]+"-"+Ot[t>>16&15|64]+Ot[t>>24&255]+"-"+Ot[n&63|128]+Ot[n>>8&255]+"-"+Ot[n>>16&255]+Ot[n>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function el(e,t){return(e%t+t)%t}function vd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function yd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ss(e,t,n){return(1-n)*e+n*t}function Md(e,t,n,i){return Ss(e,t,1-Math.exp(-n*i))}function bd(e,t=1){return t-Math.abs(el(e,t*2)-t)}function Sd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Ed(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function wd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Td(e,t){return e+Math.random()*(t-e)}function Ad(e){return e*(0.5-Math.random())}function Rd(e){if(e!==void 0)ac=e;let t=ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cd(e){return e*bs}function Id(e){return e*Zi}function Pd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ld(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Is(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Dd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),u=a((t+i)/2),p=r((t-i)/2),c=a((t-i)/2),m=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*p,l*c,o*h);break;case"YZY":e.set(l*c,o*u,l*p,o*h);break;case"ZXZ":e.set(l*p,l*c,o*u,o*h);break;case"XZX":e.set(o*u,l*x,l*m,o*h);break;case"YXY":e.set(l*m,o*u,l*x,o*h);break;case"ZYZ":e.set(l*x,l*m,o*u,o*h);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Uh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var nl={DEG2RAD:bs,RAD2DEG:Zi,generateUUID:es,clamp:$e,euclideanModulo:el,mapLinear:vd,inverseLerp:yd,lerp:Ss,damp:Md,pingpong:bd,smoothstep:Sd,smootherstep:Ed,randInt:wd,randFloat:Td,randFloatSpread:Ad,seededRandom:Rd,degToRad:Cd,radToDeg:Id,isPowerOfTwo:Pd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Is,setQuaternionFromProperEuler:Dd,normalize:Uh,denormalize:Nh};class Ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],p=s[r+0],c=s[r+1],m=s[r+2],x=s[r+3];if(u!==x||o!==p||l!==c||h!==m){let R=o*p+l*c+h*m+u*x;if(R<0)p=-p,c=-c,m=-m,x=-x,R=-R;let g=1-a;if(R<0.9995){let f=Math.acos(R),S=Math.sin(f);g=Math.sin(g*f)/S,a=Math.sin(a*f)/S,o=o*g+p*a,l=l*g+c*a,h=h*g+m*a,u=u*g+x*a}else{o=o*g+p*a,l=l*g+c*a,h=h*g+m*a,u=u*g+x*a;let f=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=f,l*=f,h*=f,u*=f}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],u=s[r],p=s[r+1],c=s[r+2],m=s[r+3];return e[t]=a*m+h*u+o*c-l*p,e[t+1]=o*m+h*p+l*u-a*c,e[t+2]=l*m+h*c+a*p-o*u,e[t+3]=h*m-a*u-o*p-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),u=a(s/2),p=o(n/2),c=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=p*h*u+l*c*m,this._y=l*c*u-p*h*m,this._z=l*h*m+p*c*u,this._w=l*h*u-p*c*m;break;case"YXZ":this._x=p*h*u+l*c*m,this._y=l*c*u-p*h*m,this._z=l*h*m-p*c*u,this._w=l*h*u+p*c*m;break;case"ZXY":this._x=p*h*u-l*c*m,this._y=l*c*u+p*h*m,this._z=l*h*m+p*c*u,this._w=l*h*u-p*c*m;break;case"ZYX":this._x=p*h*u-l*c*m,this._y=l*c*u+p*h*m,this._z=l*h*m-p*c*u,this._w=l*h*u+p*c*m;break;case"YZX":this._x=p*h*u+l*c*m,this._y=l*c*u+p*h*m,this._z=l*h*m-p*c*u,this._w=l*h*u-p*c*m;break;case"XZY":this._x=p*h*u-l*c*m,this._y=l*c*u-p*h*m,this._z=l*h*m+p*c*u,this._w=l*h*u+p*c*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let c=0.5/Math.sqrt(p+1);this._w=0.25/c,this._x=(h-o)*c,this._y=(s-l)*c,this._z=(r-i)*c}else if(n>a&&n>u){let c=2*Math.sqrt(1+n-a-u);this._w=(h-o)/c,this._x=0.25*c,this._y=(i+r)/c,this._z=(s+l)/c}else if(a>u){let c=2*Math.sqrt(1+a-n-u);this._w=(s-l)/c,this._x=(i+r)/c,this._y=0.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+u-n-a);this._w=(r-i)/c,this._x=(s+l)/c,this._y=(o+h)/c,this._z=0.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*h,this.y=n+o*h+a*l-s*u,this.z=i+o*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Aa=new G,oc=new Zt;class He{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],u=n[7],p=n[2],c=n[5],m=n[8],x=i[0],R=i[3],g=i[6],f=i[1],S=i[4],w=i[7],v=i[2],y=i[5],E=i[8];return s[0]=r*x+a*f+o*v,s[3]=r*R+a*S+o*y,s[6]=r*g+a*w+o*E,s[1]=l*x+h*f+u*v,s[4]=l*R+h*S+u*y,s[7]=l*g+h*w+u*E,s[2]=p*x+c*f+m*v,s[5]=p*R+c*S+m*y,s[8]=p*g+c*w+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],u=h*r-a*l,p=a*o-h*s,c=l*s-r*o,m=t*u+n*p+i*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*r)*x,e[3]=p*x,e[4]=(h*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=c*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ra=new He,lc=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),cc=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Nd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:lc,fromXYZ:cc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:lc,fromXYZ:cc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ke=Nd();function Dn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Yi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Di;class il{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Di===void 0)Di=Es("canvas");Di.width=e.width,Di.height=e.height;let i=Di.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Dn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Dn(t[n]/255)*255);else t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Ud=0;class Ps{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ca(i[r].image));else s.push(Ca(i[r]))}else s=Ca(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ca(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return il.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Oe("Texture: Unable to serialize Texture."),{}}var Fd=0,Ia=new G;class zt extends Un{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=zt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=es(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=300;zt.DEFAULT_ANISOTROPY=1;class ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],h=o[4],u=o[8],p=o[1],c=o[5],m=o[9],x=o[2],R=o[6],g=o[10];if(Math.abs(h-p)<0.01&&Math.abs(u-x)<0.01&&Math.abs(m-R)<0.01){if(Math.abs(h+p)<0.1&&Math.abs(u+x)<0.1&&Math.abs(m+R)<0.1&&Math.abs(l+c+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(c+1)/2,v=(g+1)/2,y=(h+p)/4,E=(u+x)/4,d=(m+R)/4;if(S>w&&S>v)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=y/n,s=E/n;else if(w>v)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=y/i,s=d/i;else if(v<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(v),n=E/s,i=d/s;return this.set(n,i,s,t),this}let f=Math.sqrt((R-m)*(R-m)+(u-x)*(u-x)+(p-h)*(p-h));if(Math.abs(f)<0.001)f=1;return this.x=(R-m)/f,this.y=(u-x)/f,this.z=(p-h)/f,this.w=Math.acos((l+c+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sl extends Un{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends sl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ts extends zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rl extends zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class it{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,h,u,p,c,m,x,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,u,p,c,m,x,R)}set(e,t,n,i,s,r,a,o,l,h,u,p,c,m,x,R){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=h,g[10]=u,g[14]=p,g[3]=c,g[7]=m,g[11]=x,g[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),r=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=r*h,c=r*u,m=a*h,x=a*u;t[0]=o*h,t[4]=-o*u,t[8]=l,t[1]=c+m*l,t[5]=p-x*l,t[9]=-a*o,t[2]=x-p*l,t[6]=m+c*l,t[10]=r*o}else if(e.order==="YXZ"){let p=o*h,c=o*u,m=l*h,x=l*u;t[0]=p+x*a,t[4]=m*a-c,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=c*a-m,t[6]=x+p*a,t[10]=r*o}else if(e.order==="ZXY"){let p=o*h,c=o*u,m=l*h,x=l*u;t[0]=p-x*a,t[4]=-r*u,t[8]=m+c*a,t[1]=c+m*a,t[5]=r*h,t[9]=x-p*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let p=r*h,c=r*u,m=a*h,x=a*u;t[0]=o*h,t[4]=m*l-c,t[8]=p*l+x,t[1]=o*u,t[5]=x*l+p,t[9]=c*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let p=r*o,c=r*l,m=a*o,x=a*l;t[0]=o*h,t[4]=x-p*u,t[8]=m*u+c,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=c*u+m,t[10]=p-x*u}else if(e.order==="XZY"){let p=r*o,c=r*l,m=a*o,x=a*l;t[0]=o*h,t[4]=-u,t[8]=l*h,t[1]=p*u+x,t[5]=r*h,t[9]=c*u-m,t[2]=m*u-c,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let i=this.elements;if(Kt.subVectors(e,t),Kt.lengthSq()===0)Kt.z=1;if(Kt.normalize(),Hn.crossVectors(n,Kt),Hn.lengthSq()===0){if(Math.abs(n.z)===1)Kt.x+=0.0001;else Kt.z+=0.0001;Kt.normalize(),Hn.crossVectors(n,Kt)}return Hn.normalize(),ar.crossVectors(Kt,Hn),i[0]=Hn.x,i[4]=ar.x,i[8]=Kt.x,i[1]=Hn.y,i[5]=ar.y,i[9]=Kt.y,i[2]=Hn.z,i[6]=ar.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],u=n[5],p=n[9],c=n[13],m=n[2],x=n[6],R=n[10],g=n[14],f=n[3],S=n[7],w=n[11],v=n[15],y=i[0],E=i[4],d=i[8],M=i[12],C=i[1],A=i[5],I=i[9],P=i[13],D=i[2],N=i[6],k=i[10],Y=i[14],B=i[3],se=i[7],X=i[11],oe=i[15];return s[0]=r*y+a*C+o*D+l*B,s[4]=r*E+a*A+o*N+l*se,s[8]=r*d+a*I+o*k+l*X,s[12]=r*M+a*P+o*Y+l*oe,s[1]=h*y+u*C+p*D+c*B,s[5]=h*E+u*A+p*N+c*se,s[9]=h*d+u*I+p*k+c*X,s[13]=h*M+u*P+p*Y+c*oe,s[2]=m*y+x*C+R*D+g*B,s[6]=m*E+x*A+R*N+g*se,s[10]=m*d+x*I+R*k+g*X,s[14]=m*M+x*P+R*Y+g*oe,s[3]=f*y+S*C+w*D+v*B,s[7]=f*E+S*A+w*N+v*se,s[11]=f*d+S*I+w*k+v*X,s[15]=f*M+S*P+w*Y+v*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],u=e[6],p=e[10],c=e[14],m=e[3],x=e[7],R=e[11],g=e[15],f=o*c-l*p,S=a*c-l*u,w=a*p-o*u,v=r*c-l*h,y=r*p-o*h,E=r*u-a*h;return t*(x*f-R*S+g*w)-n*(m*f-R*v+g*y)+i*(m*S-x*v+g*E)-s*(m*w-x*y+R*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],h=e[10];return t*(r*h-a*l)-n*(s*h-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],u=e[9],p=e[10],c=e[11],m=e[12],x=e[13],R=e[14],g=e[15],f=t*a-n*r,S=t*o-i*r,w=t*l-s*r,v=n*o-i*a,y=n*l-s*a,E=i*l-s*o,d=h*x-u*m,M=h*R-p*m,C=h*g-c*m,A=u*R-p*x,I=u*g-c*x,P=p*g-c*R,D=f*P-S*I+w*A+v*C-y*M+E*d;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=(a*P-o*I+l*A)*N,e[1]=(i*I-n*P-s*A)*N,e[2]=(x*E-R*y+g*v)*N,e[3]=(p*y-u*E-c*v)*N,e[4]=(o*C-r*P-l*M)*N,e[5]=(t*P-i*C+s*M)*N,e[6]=(R*w-m*E-g*S)*N,e[7]=(h*E-p*w+c*S)*N,e[8]=(r*I-a*C+l*d)*N,e[9]=(n*C-t*I-s*d)*N,e[10]=(m*y-x*w+g*f)*N,e[11]=(u*w-h*y-c*f)*N,e[12]=(a*M-r*A-o*d)*N,e[13]=(t*A-n*M+i*d)*N,e[14]=(x*S-m*v-R*f)*N,e[15]=(h*v-u*S+p*f)*N,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,u=a+a,p=s*l,c=s*h,m=s*u,x=r*h,R=r*u,g=a*u,f=o*l,S=o*h,w=o*u,{x:v,y,z:E}=n;return i[0]=(1-(x+g))*v,i[1]=(c+w)*v,i[2]=(m-S)*v,i[3]=0,i[4]=(c-w)*y,i[5]=(1-(p+g))*y,i[6]=(R+f)*y,i[7]=0,i[8]=(m+S)*E,i[9]=(R-f)*E,i[10]=(1-(p+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ni.set(i[0],i[1],i[2]).length(),a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();if(s<0)r=-r;cn.copy(this);let l=1/r,h=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),p=(t+e)/(t-e),c=(n+i)/(n-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),c=-(n+i)/(n-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===2000)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ni=new G,cn=new it,Od=new G(0,0,0),Bd=new G(1,1,1),Hn=new G,ar=new G,Kt=new G,hc=new it,uc=new Zt;class Vt{constructor(e=0,t=0,n=0,i=Vt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],u=i[2],p=i[6],c=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,c),this._z=Math.atan2(-r,s);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,c),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-u,c),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(p,c),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,c);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,c),this._y=0;break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vt.DEFAULT_ORDER="XYZ";class Wr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var zd=0,dc=new G,Ui=new Zt,Tn=new it,or=new G,gs=new G,kd=new G,Hd=new Zt,fc=new G(1,0,0),pc=new G(0,1,0),mc=new G(0,0,1),gc={type:"added"},Gd={type:"removed"},Fi={type:"childadded",child:null},Pa={type:"childremoved",child:null},La=!0,Da=!0;class Xt extends Un{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();let e=new G,t=new Vt,n=new Zt,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new He}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=La,this.matrixWorldAutoUpdate=Da,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)or.copy(e);else or.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(gs,or,this.up);else Tn.lookAt(or,gs,this.up);if(this.quaternion.setFromRotationMatrix(Tn),i)Tn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ui.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Be("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null;else Be("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),p=r(e.skeletons),c=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(u.length>0)n.shapes=u;if(p.length>0)n.skeletons=p;if(c.length>0)n.animations=c;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),La}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),La=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Da}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Da=e}}Xt.DEFAULT_UP=new G(0,1,0);class Xn extends Xt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Wd={type:"move"};class Ls{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let R=t.getJointPose(x,n),g=this._getHandJoint(l,x);if(R!==null)g.matrix.fromArray(R.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=R.radius;g.visible=R!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),c=0.02,m=0.005;if(l.inputState.pinching&&p>c+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&p<=c-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Wd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},oi={h:0,s:0,l:0};function Na(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=el(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Na(r,s,e+0.3333333333333333),this.g=Na(r,s,e),this.b=Na(r,s,e-0.3333333333333333)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Fh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Oe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Bt.copy(this),t);let{r:n,g:i,b:s}=Bt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=h<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(Bt.copy(this),e);let{r:t,g:n,b:i}=Bt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(hn),e.getHSL(oi),hn.s===0)hn.h=oi.h;if(oi.s===0)oi.h=hn.h;let n=Ss(hn.h,oi.h,t),i=Ss(hn.s,oi.s,t),s=Ss(hn.l,oi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Bt=new Le;Le.NAMES=Fh;class Vr extends Xt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var un=new G,An=new G,Ua=new G,Rn=new G,Oi=new G,Bi=new G,_c=new G,Fa=new G,Oa=new G,Ba=new G,za=new ht,ka=new ht,Ha=new ht;class Pn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),An.subVectors(n,t),Ua.subVectors(e,t);let r=un.dot(un),a=un.dot(An),o=un.dot(Ua),l=An.dot(An),h=An.dot(Ua),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,c=(l*o-a*h)*p,m=(r*h-a*o)*p;return s.set(1-c-m,m,c)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Rn)===null)return!1;return Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Rn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Rn.x),o.addScaledVector(r,Rn.y),o.addScaledVector(a,Rn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return za.setScalar(0),ka.setScalar(0),Ha.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Ha.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(za,s.x),r.addScaledVector(ka,s.y),r.addScaledVector(Ha,s.z),r}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),An.subVectors(e,t),un.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),An.subVectors(this.a,this.b),un.cross(An).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Oi.subVectors(i,n),Bi.subVectors(s,n),Fa.subVectors(e,n);let o=Oi.dot(Fa),l=Bi.dot(Fa);if(o<=0&&l<=0)return t.copy(n);Oa.subVectors(e,i);let h=Oi.dot(Oa),u=Bi.dot(Oa);if(h>=0&&u<=h)return t.copy(i);let p=o*u-h*l;if(p<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),t.copy(n).addScaledVector(Oi,r);Ba.subVectors(e,s);let c=Oi.dot(Ba),m=Bi.dot(Ba);if(m>=0&&c<=m)return t.copy(s);let x=c*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Bi,a);let R=h*m-c*u;if(R<=0&&u-h>=0&&c-m>=0)return _c.subVectors(s,i),a=(u-h)/(u-h+(c-m)),t.copy(i).addScaledVector(_c,a);let g=1/(R+x+p);return r=x*g,a=p*g,t.copy(n).addScaledVector(Oi,r).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fn{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();lr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();lr.copy(n.boundingBox)}lr.applyMatrix4(e.matrixWorld),this.union(lr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(_s),cr.subVectors(this.max,_s),zi.subVectors(e.a,_s),ki.subVectors(e.b,_s),Hi.subVectors(e.c,_s),!Ga(Vd,zi,ki,Hi,cr))return!1;Gn.subVectors(ki,zi),Wn.subVectors(Hi,ki),li.subVectors(zi,Hi);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-li.z,li.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,li.z,0,-li.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-li.y,li.x,0];if(!Ga(t,zi,ki,Hi,cr))return!1;return hr.crossVectors(Gn,Wn),t=[hr.x,hr.y,hr.z],Ga(t,zi,ki,Hi,cr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Cn=[new G,new G,new G,new G,new G,new G,new G,new G],dn=new G,lr=new Fn,zi=new G,ki=new G,Hi=new G,Gn=new G,Wn=new G,li=new G,_s=new G,cr=new G,hr=new G,ci=new G,Vd=[1,0,0,0,1,0,0,0,1];function Ga(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ci.fromArray(e,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),h=n.dot(ci),u=i.dot(ci);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var St=new G,ur=new Ge,Xd=0;class vt extends Un{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}}class Xr extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qr extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var qd=new Fn,xs=new G,Wa=new G;class Sn{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else qd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(xs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Wa)),this.expandByPoint(xs.copy(e.center).sub(Wa));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Yd=0,tn=new it,Va=new Xt,Gi=new G,jt=new Fn,vs=new Fn,gn=new G,dr=new G,fr=new G;class mt extends Un{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((gd(e))?qr:Xr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(jt.setFromBufferAttribute(s),this.morphTargetsRelative)dr.addVectors(this.boundingBox.min,jt.min),fr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(dr),this.boundingBox.expandByPoint(fr);else this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Sn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(vs.setFromBufferAttribute(a),this.morphTargetsRelative)dr.addVectors(jt.min,vs.min),fr.addVectors(jt.max,vs.max),jt.expandByPoint(dr),jt.expandByPoint(fr);else jt.expandByPoint(vs.min),jt.expandByPoint(vs.max)}jt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(gn.fromBufferAttribute(a,l),o)Gi.fromBufferAttribute(e,l),gn.add(Gi);i=Math.max(i,n.distanceToSquared(gn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new G,o[M]=new G;let h=new G,u=new G,p=new G,c=new Ge,m=new Ge,x=new Ge,R=new G,g=new G;function f(M,C,A){l[M]=l[C]=l[A]=1,h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,C),p.fromBufferAttribute(n,A),c.fromBufferAttribute(s,M),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,A),u.sub(h),p.sub(h),m.sub(c),x.sub(c);let I=1/(m.x*x.y-x.x*m.y);if(!isFinite(I))return;R.copy(u).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(I),g.copy(p).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(I),a[M].add(R),a[C].add(R),a[A].add(R),o[M].add(g),o[C].add(g),o[A].add(g)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let M=0,C=S.length;M<C;++M){let A=S[M],{start:I,count:P}=A;for(let D=I,N=Math.min(e.count,I+P);D<N;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new G,v=new G,y=new G,E=new G;function d(M){y.fromBufferAttribute(i,M),E.copy(y);let C=a[M];if(w.copy(C),w.sub(y.multiplyScalar(y.dot(C))).normalize(),w.lengthSq()===0){if(Math.abs(E.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(E,w).normalize()}v.crossVectors(E,C);let I=v.dot(o[M])<0?-1:1;r.setXYZW(M,w.x,w.y,w.z,I)}for(let M=0,C=n.count;M<C;++M)if(l[M])d(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,c=n.count;p<c;p++)n.setXYZ(p,0,0,0);let i=new G,s=new G,r=new G,a=new G,o=new G,l=new G,h=new G,u=new G;if(e)for(let p=0,c=e.count;p<c;p+=3){let m=e.getX(p+0),x=e.getX(p+1),R=e.getX(p+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,R),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,R),a.add(h),o.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z)}else for(let p=0,c=t.count;p<c;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:u}=a,p=new l.constructor(o.length*h),c=0,m=0;for(let x=0,R=o.length;x<R;x++){if(a.isInterleavedBufferAttribute)c=o[x]*a.data.stride+a.offset;else c=o[x]*h;for(let g=0;g<h;g++)p[m++]=l[c++]}return new vt(p,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new mt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],c=e(p,n);o.push(c)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let u=0,p=l.length;u<p;u++){let c=l[u];h.push(c.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,c=u.length;p<c;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Xa=new G,$d=new G,Zd=new He;class xn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xa.subVectors(n,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xa),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zd.getNormalMatrix(e),i=this.coplanarPoint(Xa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Jd=0;class On extends Un{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=es(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Le().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new xn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ge().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var In=new G,qa=new G,pr=new G,mr=new G;class Yr{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){qa.copy(e).add(t).multiplyScalar(0.5),pr.copy(t).sub(e).normalize(),mr.copy(this.origin).sub(qa);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(pr),a=mr.dot(this.direction),o=-mr.dot(pr),l=mr.lengthSq(),h=Math.abs(1-r*r),u,p,c,m;if(h>0)if(u=r*o-a,p=r*a-o,m=s*h,u>=0)if(p>=-m)if(p<=m){let x=1/h;u*=x,p*=x,c=u*(u+r*p+2*a)+p*(r*u+p+2*o)+l}else p=s,u=Math.max(0,-(r*p+a)),c=-u*u+p*(p+2*o)+l;else p=-s,u=Math.max(0,-(r*p+a)),c=-u*u+p*(p+2*o)+l;else if(p<=-m)u=Math.max(0,-(-r*s+a)),p=u>0?-s:Math.min(Math.max(-s,-o),s),c=-u*u+p*(p+2*o)+l;else if(p<=m)u=0,p=Math.min(Math.max(-s,-o),s),c=p*(p+2*o)+l;else u=Math.max(0,-(r*s+a)),p=u>0?s:Math.min(Math.max(-s,-o),s),c=-u*u+p*(p+2*o)+l;else p=r>0?-s:s,u=Math.max(0,-(r*p+a)),c=-u*u+p*(p+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(qa).addScaledVector(pr,p);return c}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;if(l>=0)n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l;else n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l;if(h>=0)s=(e.min.y-p.y)*h,r=(e.max.y-p.y)*h;else s=(e.max.y-p.y)*h,r=(e.min.y-p.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-p.z)*u,o=(e.max.z-p.z)*u;else a=(e.max.z-p.z)*u,o=(e.min.z-p.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:h}=a,u=e.x-r.x,p=e.y-r.y,c=e.z-r.z,m=t.x-r.x,x=t.y-r.y,R=t.z-r.z,g=n.x-r.x,f=n.y-r.y,S=n.z-r.z,w=Math.abs(o),v=Math.abs(l),y=Math.abs(h),E,d,M,C,A,I,P,D,N,k,Y,B;if(w>=v&&w>=y)if(M=o,I=u,N=m,B=g,o>=0)E=l,d=h,C=p,A=c,P=x,D=R,k=f,Y=S;else E=h,d=l,C=c,A=p,P=R,D=x,k=S,Y=f;else if(v>=y)if(M=l,I=p,N=x,B=f,l>=0)E=h,d=o,C=c,A=u,P=R,D=m,k=S,Y=g;else E=o,d=h,C=u,A=c,P=m,D=R,k=g,Y=S;else if(M=h,I=c,N=R,B=S,h>=0)E=o,d=l,C=u,A=p,P=m,D=x,k=g,Y=f;else E=l,d=o,C=p,A=u,P=x,D=m,k=f,Y=g;if(M===0)return null;let se=E/M,X=d/M,oe=1/M,xe=C-se*I,_e=A-X*I,ae=P-se*N,de=D-X*N,we=k-se*B,Ae=Y-X*B,De=we*de-Ae*ae,Te=xe*Ae-_e*we,Ve=ae*_e-de*xe;if(i){if(De<0||Te<0||Ve<0)return null}else if((De<0||Te<0||Ve<0)&&(De>0||Te>0||Ve>0))return null;let We=De+Te+Ve;if(We===0)return null;let ke=oe*(De*I+Te*N+Ve*B);if(We>0?ke<0:ke>0)return null;return this.at(ke/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ds extends On{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var xc=new it,hi=new Yr,gr=new Sn,vc=new G,_r=new G,xr=new G,vr=new G,yc=new G,Mc=new G,bc=new G,yr=new Ge,Mr=new Ge,br=new Ge,Ya=new ht,Sr=new ht,Sc=new G,Er=new G;class Yt extends Xt{constructor(e=new mt,t=new Ds){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Sr.setScalar(0);for(let l=0,h=r.length;l<h;l++){let u=o[l];if(u===0)continue;if(Ya.fromBufferAttribute(r[l],t),a)Sr.addScaledVector(Ya,u);else Sr.addScaledVector(Ya.sub(n),u)}n.add(Sr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(gr.copy(n.boundingSphere),gr.applyMatrix4(s),hi.copy(e.ray).recast(e.near),gr.containsPoint(hi.origin)===!1){if(hi.intersectSphere(gr,vc)===null)return;if(hi.origin.distanceToSquared(vc)>(e.far-e.near)**2)return}if(xc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(xc),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,{groups:p,drawRange:c}=s;if(a!==null)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){let R=p[m],g=r[R.materialIndex],f=Math.max(R.start,c.start),S=Math.min(a.count,Math.min(R.start+R.count,c.start+c.count));for(let w=f,v=S;w<v;w+=3){let y=a.getX(w),E=a.getX(w+1),d=a.getX(w+2);if(i=wr(this,g,e,n,l,h,u,y,E,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let m=Math.max(0,c.start),x=Math.min(a.count,c.start+c.count);for(let R=m,g=x;R<g;R+=3){let f=a.getX(R),S=a.getX(R+1),w=a.getX(R+2);if(i=wr(this,r,e,n,l,h,u,f,S,w),i)i.faceIndex=Math.floor(R/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){let R=p[m],g=r[R.materialIndex],f=Math.max(R.start,c.start),S=Math.min(o.count,Math.min(R.start+R.count,c.start+c.count));for(let w=f,v=S;w<v;w+=3){let y=w,E=w+1,d=w+2;if(i=wr(this,g,e,n,l,h,u,y,E,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let m=Math.max(0,c.start),x=Math.min(o.count,c.start+c.count);for(let R=m,g=x;R<g;R+=3){let f=R,S=R+1,w=R+2;if(i=wr(this,r,e,n,l,h,u,f,S,w),i)i.faceIndex=Math.floor(R/3),t.push(i)}}}}function Kd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Er.copy(o),Er.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(Er);if(h<n.near||h>n.far)return null;return{distance:h,point:Er.clone(),object:e}}function wr(e,t,n,i,s,r,a,o,l,h){e.getVertexAttribute("position",o,_r),e.getVertexAttribute("position",l,xr),e.getVertexAttribute("position",h,vr);let u=Kd(e,t,n,i,_r,xr,vr,Sc);if(u){let p=new G;if(Pn.getBarycoord(Sc,_r,xr,vr,p),s)e.getVertexAttribute("uv",o,yr),e.getVertexAttribute("uv",l,Mr),e.getVertexAttribute("uv",h,br),u.uv=new Ge().addScaledVector(yr,p.x).addScaledVector(Mr,p.y).addScaledVector(br,p.z);if(r)e.getVertexAttribute("uv1",o,yr),e.getVertexAttribute("uv1",l,Mr),e.getVertexAttribute("uv1",h,br),u.uv1=new Ge().addScaledVector(yr,p.x).addScaledVector(Mr,p.y).addScaledVector(br,p.z);if(a){if(e.getVertexAttribute("normal",o,yc),e.getVertexAttribute("normal",l,Mc),e.getVertexAttribute("normal",h,bc),u.normal=new G().addScaledVector(yc,p.x).addScaledVector(Mc,p.y).addScaledVector(bc,p.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let c={a:o,b:l,c:h,normal:new G,materialIndex:0};Pn.getNormal(_r,xr,vr,c.normal),u.face=c,u.barycoord=p}return u}class pn extends zt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,u,p){super(null,r,a,o,l,h,i,s,u,p);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn extends vt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Wi=new it,Ec=new it,Tr=[],wc=new Fn,jd=new it,ys=new Yt,Ms=new Sn;class ns extends Yt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jd)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Fn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),wc.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Sn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),Ms.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Wi),Ec.multiplyMatrices(n,Wi),ys.matrixWorld=Ec,ys.raycast(e,Tr);for(let r=0,a=Tr.length;r<a;r++){let o=Tr[r];o.instanceId=s,o.object=this,t.push(o)}Tr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new pn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ui=new Sn,Qd=new Ge(0.5,0.5),Ar=new G;class di{constructor(e=new xn,t=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],p=s[6],c=s[7],m=s[8],x=s[9],R=s[10],g=s[11],f=s[12],S=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-r,c-h,g-m,v-f).normalize(),i[1].setComponents(l+r,c+h,g+m,v+f).normalize(),i[2].setComponents(l+a,c+u,g+x,v+S).normalize(),i[3].setComponents(l-a,c-u,g-x,v-S).normalize(),n)i[4].setComponents(o,p,R,w).normalize(),i[5].setComponents(l-o,c-p,g-R,v-w).normalize();else if(i[4].setComponents(l-o,c-p,g-R,v-w).normalize(),t===2000)i[5].setComponents(l+o,c+p,g+R,v+w).normalize();else if(t===2001)i[5].setComponents(o,p,R,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=Qd.distanceTo(e.center);return ui.radius=0.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ar.x=i.normal.x>0?e.max.x:e.min.x,Ar.y=i.normal.y>0?e.max.y:e.min.y,Ar.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Tc=new it;class $r{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Tc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new di;n[i].setFromProjectionMatrix(Tc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new di;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new $r().copy(this)}}class al extends On{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ac=new it,Za=new Yr,Rr=new Sn,Cr=new G;class Ns extends Xt{constructor(e=new mt,t=new al){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=s,e.ray.intersectsSphere(Rr)===!1)return;Ac.copy(i).invert(),Za.copy(e.ray).applyMatrix4(Ac);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,r.start),c=Math.min(l.count,r.start+r.count);for(let m=p,x=c;m<x;m++){let R=l.getX(m);Cr.fromBufferAttribute(u,R),Rc(Cr,R,o,i,e,t,this)}}else{let p=Math.max(0,r.start),c=Math.min(u.count,r.start+r.count);for(let m=p,x=c;m<x;m++)Cr.fromBufferAttribute(u,m),Rc(Cr,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rc(e,t,n,i,s,r,a){let o=Za.distanceSqToPoint(e);if(o<n){let l=new G;Za.closestPointToPoint(e,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Zr extends zt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zn extends zt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,u=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jr extends Zn{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kr extends zt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jn extends mt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],u=[],p=0,c=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(x,R,g,f,S,w,v,y,E,d,M){let C=w/E,A=v/d,I=w/2,P=v/2,D=y/2,N=E+1,k=d+1,Y=0,B=0,se=new G;for(let X=0;X<k;X++){let oe=X*A-P;for(let xe=0;xe<N;xe++){let _e=xe*C-I;se[x]=_e*f,se[R]=oe*S,se[g]=D,l.push(se.x,se.y,se.z),se[x]=0,se[R]=0,se[g]=y>0?1:-1,h.push(se.x,se.y,se.z),u.push(xe/E),u.push(1-X/d),Y+=1}}for(let X=0;X<d;X++)for(let oe=0;oe<E;oe++){let xe=p+oe+N*X,_e=p+oe+N*(X+1),ae=p+(oe+1)+N*(X+1),de=p+(oe+1)+N*X;o.push(xe,_e,de),o.push(_e,ae,de),B+=6}a.addGroup(c,B,M),c+=B,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new G,h=new Ge;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,p=3;u<=t;u++,p+=3){let c=n+u/t*i;l.x=e*Math.cos(c),l.y=e*Math.sin(c),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/e+1)/2,h.y=(r[p+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mi extends mt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],p=[],c=[],m=0,x=[],R=n/2,g=0;if(f(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(c,2));function f(){let w=new G,v=new G,y=0,E=(t-e)/n;for(let d=0;d<=s;d++){let M=[],C=d/s,A=C*(t-e)+e;for(let I=0;I<=i;I++){let P=I/i,D=P*o+a,N=Math.sin(D),k=Math.cos(D);v.x=A*N,v.y=-C*n+R,v.z=A*k,u.push(v.x,v.y,v.z),w.set(N,E,k).normalize(),p.push(w.x,w.y,w.z),c.push(P,1-C),M.push(m++)}x.push(M)}for(let d=0;d<i;d++)for(let M=0;M<s;M++){let C=x[M][d],A=x[M+1][d],I=x[M+1][d+1],P=x[M][d+1];if(e>0||M!==0)h.push(C,A,P),y+=3;if(t>0||M!==s-1)h.push(A,I,P),y+=3}l.addGroup(g,y,0),g+=y}function S(w){let v=m,y=new Ge,E=new G,d=0,M=w===!0?e:t,C=w===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,R*C,0),p.push(0,C,0),c.push(0.5,0.5),m++;let A=m;for(let I=0;I<=i;I++){let D=I/i*o+a,N=Math.cos(D),k=Math.sin(D);E.x=M*k,E.y=R*C,E.z=M*N,u.push(E.x,E.y,E.z),p.push(0,C,0),y.x=N*0.5+0.5,y.y=k*0.5*C+0.5,c.push(y.x,y.y),m++}for(let I=0;I<i;I++){let P=v+I,D=A+I;if(w===!0)h.push(D,D+1,P);else h.push(D+1,D,P);d+=3}l.addGroup(g,d,w===!0?1:2),g+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Us extends Mi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jr extends mt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),h(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let S=new G,w=new G,v=new G;for(let y=0;y<t.length;y+=3)c(t[y+0],S),c(t[y+1],w),c(t[y+2],v),o(S,w,v,f)}function o(f,S,w,v){let y=v+1,E=[];for(let d=0;d<=y;d++){E[d]=[];let M=f.clone().lerp(w,d/y),C=S.clone().lerp(w,d/y),A=y-d;for(let I=0;I<=A;I++)if(I===0&&d===y)E[d][I]=M;else E[d][I]=M.clone().lerp(C,I/A)}for(let d=0;d<y;d++)for(let M=0;M<2*(y-d)-1;M++){let C=Math.floor(M/2);if(M%2===0)p(E[d][C+1]),p(E[d+1][C]),p(E[d][C]);else p(E[d][C+1]),p(E[d+1][C+1]),p(E[d+1][C])}}function l(f){let S=new G;for(let w=0;w<s.length;w+=3)S.x=s[w+0],S.y=s[w+1],S.z=s[w+2],S.normalize().multiplyScalar(f),s[w+0]=S.x,s[w+1]=S.y,s[w+2]=S.z}function h(){let f=new G;for(let S=0;S<s.length;S+=3){f.x=s[S+0],f.y=s[S+1],f.z=s[S+2];let w=R(f)/2/Math.PI+0.5,v=g(f)/Math.PI+0.5;r.push(w,1-v)}m(),u()}function u(){for(let f=0;f<r.length;f+=6){let S=r[f+0],w=r[f+2],v=r[f+4],y=Math.max(S,w,v),E=Math.min(S,w,v);if(y>0.9&&E<0.1){if(S<0.2)r[f+0]+=1;if(w<0.2)r[f+2]+=1;if(v<0.2)r[f+4]+=1}}}function p(f){s.push(f.x,f.y,f.z)}function c(f,S){let w=f*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function m(){let f=new G,S=new G,w=new G,v=new G,y=new Ge,E=new Ge,d=new Ge;for(let M=0,C=0;M<s.length;M+=9,C+=6){f.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),w.set(s[M+6],s[M+7],s[M+8]),y.set(r[C+0],r[C+1]),E.set(r[C+2],r[C+3]),d.set(r[C+4],r[C+5]),v.copy(f).add(S).add(w).divideScalar(3);let A=R(v);x(y,C+0,f,A),x(E,C+2,S,A),x(d,C+4,w,A)}}function x(f,S,w,v){if(v<0&&f.x===1)r[S]=f.x-1;if(w.x===0&&w.z===0)r[S]=v/2/Math.PI+0.5}function R(f){return Math.atan2(f.z,-f.x)}function g(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.vertices,e.indices,e.radius,e.detail)}}class Fs extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class Os extends mt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,u=e/a,p=t/o,c=[],m=[],x=[],R=[];for(let g=0;g<h;g++){let f=g*p-r;for(let S=0;S<l;S++){let w=S*u-s;m.push(w,-f,0),x.push(0,0,1),R.push(S/a),R.push(1-g/o)}}for(let g=0;g<o;g++)for(let f=0;f<a;f++){let S=f+l*g,w=f+l*(g+1),v=f+1+l*(g+1),y=f+1+l*g;c.push(S,w,y),c.push(w,v,y)}this.setIndex(c),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends mt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],h=[],u=e,p=(t-e)/i,c=new G,m=new Ge;for(let x=0;x<=i;x++){for(let R=0;R<=n;R++){let g=s+R/n*r;c.x=u*Math.cos(g),c.y=u*Math.sin(g),o.push(c.x,c.y,c.z),l.push(0,0,1),m.x=(c.x/t+1)/2,m.y=(c.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let x=0;x<i;x++){let R=x*(n+1);for(let g=0;g<n;g++){let f=g+R,S=f,w=f+n+1,v=f+n+2,y=f+1;a.push(S,w,y),a.push(w,v,y)}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bs extends mt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,h=[],u=new G,p=new G,c=[],m=[],x=[],R=[];for(let g=0;g<=n;g++){let f=[],S=g/n,w=r+S*a,v=e*Math.cos(w),y=Math.sqrt(e*e-v*v),E=0;if(g===0&&r===0)E=0.5/t;else if(g===n&&o===Math.PI)E=-0.5/t;for(let d=0;d<=t;d++){let M=d/t,C=i+M*s;u.x=-y*Math.cos(C),u.y=v,u.z=y*Math.sin(C),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),R.push(M+E,1-S),f.push(l++)}h.push(f)}for(let g=0;g<n;g++)for(let f=0;f<t;f++){let S=h[g][f+1],w=h[g][f],v=h[g+1][f],y=h[g+1][f+1];if(g!==0||r>0)c.push(S,w,y);if(g!==n-1||o<Math.PI)c.push(w,v,y)}this.setIndex(c),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function bi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Cc(s))if(s.isRenderTargetTexture)Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Cc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Ht(e){let t={};for(let n=0;n<e.length;n++){let i=bi(e[n]);for(let s in i)t[s]=i[s]}return t}function Cc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ef(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ol(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ke.workingColorSpace}var Oh={clone:bi,merge:Ht},tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends On{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ll extends Pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zs extends On{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qr extends On{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rs extends On{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cl extends On{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Vi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ir(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Si{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class hl extends Si{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,c=this._weightNext,m=(n-t)/(i-t),x=m*m,R=x*m,g=-p*R+2*p*x-p*m,f=(1+p)*R+(-1.5-2*p)*x+(-0.5+p)*m+1,S=(-1-c)*R+(1.5+c)*x+0.5*m,w=c*R-c*x;for(let v=0;v!==a;++v)s[v]=g*r[h+v]+f*r[l+v]+S*r[o+v]+w*r[u+v];return s}}class ul extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==a;++p)s[p]=r[l+p]*u+r[o+p]*h;return s}}class dl extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fl extends Si{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),x=1-m;for(let R=0;R!==a;++R)s[R]=r[l+R]*x+r[o+R]*m;return s}let p=a*2,c=e-1;for(let m=0;m!==a;++m){let x=r[l+m],R=r[o+m],g=c*p+m*2,f=u[g],S=u[g+1],w=e*p+m*2,v=h[w],y=h[w+1],E=rf(n,t,f,v,i);s[m]=Bh(E,x,S,y,R)}return s}}function Bh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function sf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function rf(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Bh(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=sf(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ir(e.settings))n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ir(this.settings))Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ir(this.settings))Pc(this.settings.inTangents,e),Pc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Be("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Be("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Be("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Be("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(xd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let u=a*n,p=u-n,c=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[p+m]||x!==t[c+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,p=r*n;for(let c=0;c!==n;++c)t[p+c]=t[u+c]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ir(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Ic(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Pc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ei extends an{constructor(e,t,n){super(e,t,n)}}Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=2300;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;class pl extends an{constructor(e,t,n,i){super(e,t,n,i)}}pl.prototype.ValueTypeName="color";class ml extends an{constructor(e,t,n,i){super(e,t,n,i)}}ml.prototype.ValueTypeName="number";class gl extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Zt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ea extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}}ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;class wi extends an{constructor(e,t,n){super(e,t,n)}}wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=2300;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;class _l extends an{constructor(e,t,n,i){super(e,t,n,i)}}_l.prototype.ValueTypeName="vector";class xl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(h=h.normalize("NFC"),o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let c=l[u],m=l[u+1];if(c.global)c.lastIndex=0;if(c.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var zh=new xl;class vl{constructor(e){if(this.manager=e!==void 0?e:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}vl.DEFAULT_MATERIAL_NAME="__DEFAULT";class ks extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ta extends ks{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var $a=new it,Lc=new G,Dc=new G;class na{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lc),Dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Pr=new G,Lr=new Zt,_n=new G;class ia extends Xt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Lr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pr,Lr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Pr,Lr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pr,Lr,_n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Vn=new G,Nc=new Ge,Uc=new Ge;class Wt extends ia{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(bs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Uc),t.subVectors(Uc,Nc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kh extends na{constructor(){super(new Wt(90,1,0.5,500));this.isPointLightShadow=!0}}class Hs extends ks{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class sa extends ia{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Hh extends na{constructor(){super(new sa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ra extends ks{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class aa extends mt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Xi=-90,qi=1;class Gs extends Xt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Xi,qi,e,t);i.layers=this.layers,this.add(i);let s=new Wt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let R=!1;if(e.isWebGLRenderer===!0)R=e.state.buffers.depth.getReversed();else R=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),R&&e.autoClear===!1)e.clearDepth();e.render(t,h),e.setRenderTarget(u,p,c),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class yl extends Wt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Ml="\\[\\]\\.:\\/",af=new RegExp("["+Ml+"]","g"),bl="[^"+Ml+"]",of="[^"+Ml.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",bl),cf=/(WCOD+)?/.source.replace("WCOD",of),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),df=new RegExp("^"+lf+cf+hf+uf+"$"),ff=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"];class Gh{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new lt(e,t,n);else return new lt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){let t=df.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ff.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=lt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(n)||Dr.includes(t.objectIndex)||Dr.includes(i)||Dr.includes(s)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=Gh;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);class Wh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Ln=pf();function pf(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;if(h<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(h<-14)i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1;else if(h<=15)i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13;else if(h<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;while((h&8388608)===0)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function mf(e){if(Math.abs(e)>65504)Oe("DataUtils.toHalfFloat(): Value out of range.");e=$e(e,-65504,65504),Ln.floatView[0]=e;let t=Ln.uint32View[0],n=t>>23&511;return Ln.baseTable[n]+((t&8388607)>>Ln.shiftTable[n])}function gf(e){let t=e>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(e&1023)]+Ln.exponentTable[t],Ln.floatView[0]}class Ws{static toHalfFloat(e){return mf(e)}static fromHalfFloat(e){return gf(e)}}function Sl(e,t,n,i){let s=_f(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _f(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Oe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function uu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function xf(e){let t=new WeakMap;function n(l,h){let{array:u,usage:p}=l,c=u.byteLength,m=e.createBuffer();e.bindBuffer(h,m),e.bufferData(h,u,p),l.onUploadCallback();let x;if(u instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=e.HALF_FLOAT;else if(u instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=e.SHORT;else if(u instanceof Uint32Array)x=e.UNSIGNED_INT;else if(u instanceof Int32Array)x=e.INT;else if(u instanceof Int8Array)x=e.BYTE;else if(u instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,u){let{array:p,updateRanges:c}=h;if(e.bindBuffer(u,l),c.length===0)e.bufferSubData(u,0,p);else{c.sort(s);let m=0;for(let x=1;x<c.length;x++){let R=c[m],g=c[x];if(g.start<=R.start+R.count+1)R.count=Math.max(R.count,g.start+g.count-R.start);else++m,c[m]=g}c.length=m+1;for(let x=0,R=c.length;x<R;x++){let g=c[x];e.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let h=t.get(l);if(h)e.deleteBuffer(h.buffer),t.delete(l)}function o(l,h){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let p=t.get(l);if(!p||p.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ANISOTROPY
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`uniform sampler2D dfgLUT;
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
}`,_p=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:vf,alphahash_pars_fragment:yf,alphamap_fragment:Mf,alphamap_pars_fragment:bf,alphatest_fragment:Sf,alphatest_pars_fragment:Ef,aomap_fragment:wf,aomap_pars_fragment:Tf,batching_pars_vertex:Af,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:If,bsdfs:Pf,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Of,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:kf,color_vertex:Hf,common:Gf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:vp,lightprobes_pars_fragment:yp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Np,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:xm,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:bm,cube_frag:Sm,depth_vert:Em,depth_frag:wm,distance_vert:Tm,distance_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Im,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Nm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Vm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:Km};class ua extends rn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:pi});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),a=t.minFilter;if(t.minFilter===Mn)t.minFilter=Tt;return new Gs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Al{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Yt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===gi||e.mapping===qn){if(this._cubemapMaterial===null)this._cubemapMaterial=Xh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Vh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Vh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ca(e,t,n){return new ua(e,{minFilter:Mn,generateMipmaps:t,type:sn,colorSpace:Xo,depthBuffer:n})}function as(e,t,n){return new Pt({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:n,side:$t,blending:pi,depthTest:!1,depthWrite:!1})}function Vh(e){return as(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(e){return as(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jm=256,qh=256,Qm=512;class du{constructor(e){this._cubeMapGenerator=new Al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Is(6/s),16),jm),a=Math.min(2*r,qh),o=2/a,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ca(r,!1,!1),n.texture.minFilter=Tt;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=e0();let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-0.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=r>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===gi||e.mapping===qn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Is(i),qh),Qm);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ca(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function e0(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},wn={basic:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ht([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ht([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ht([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ht([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ht([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ht([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Ht([be.common,be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Ht([be.lights,be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};wn.physical={uniforms:Ht([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var oa={r:0,b:0,g:0},t0=new it,fu=new He;fu.set(-1,0,0,0,1,0,0,0,1);function n0(e,t,n,i,s,r){let a=new Le(0),o=s===!0?0:1,l,h,u=null,p=0,c=null,m=new WeakMap,x=null;function R(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let d=E.mapping;if((d===gi||d===qn||d===As||d===Rs)&&y.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=g(y);else E=t.get(E)}return E}function g(y){let E=y.background,d=m.get(y);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(y,d);let M=y.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==M){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(x===null)x=new du(e);if(d.renderTarget=x.fromTexture(E,M,d.renderTarget),d.texture!==E){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);E.addEventListener("dispose",d.onTextureDispose),d.texture=E}d.version=E.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(y){let E=!1,d=R(y);if(d===null)w(a,o);else if(d&&d.isColor)w(d,1),E=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(y,E){let d=R(E);if(d&&d.isCubeTexture){if(h===void 0)h=new Yt(new Jn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:bi(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h);if(h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)h.material.uniforms.backgroundRotation.value.premultiply(fu);if(h.material.toneMapped=Ke.getTransfer(d.colorSpace)!==ft,u!==d||p!==d.version||c!==e.toneMapping)h.material.needsUpdate=!0,u=d,p=d.version,c=e.toneMapping;h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Yt(new Os(2,2),new Pt({name:"BackgroundMaterial",uniforms:bi(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(d.colorSpace)!==ft,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),u!==d||p!==d.version||c!==e.toneMapping)l.material.needsUpdate=!0,u=d,p=d.version,c=e.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}}function w(y,E){y.getRGB(oa,ol(e)),n.buffers.color.setClear(oa.r,oa.g,oa.b,E,r)}function v(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,w(a,o)},render:f,addToRenderList:S,dispose:v}}function i0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(I,P,D,N,k){let Y=!1,B=p(I,N,D,P);if(r!==B)r=B,h(r.object);if(Y=m(I,N,D,k),Y)x(I,N,D,k);if(k!==null)t.update(k,e.ELEMENT_ARRAY_BUFFER);if(Y||a){if(a=!1,v(I,P,D,N),k!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer)}}function l(){return e.createVertexArray()}function h(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function p(I,P,D,N){let k=N.wireframe===!0,Y=i[P.id];if(Y===void 0)Y={},i[P.id]=Y;let B=I.isInstancedMesh===!0?I.id:0,se=Y[B];if(se===void 0)se={},Y[B]=se;let X=se[D.id];if(X===void 0)X={},se[D.id]=X;let oe=X[k];if(oe===void 0)oe=c(l()),X[k]=oe;return oe}function c(I){let P=[],D=[],N=[];for(let k=0;k<n;k++)P[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,P,D,N){let k=r.attributes,Y=P.attributes,B=0,se=D.getAttributes();for(let X in se)if(se[X].location>=0){let xe=k[X],_e=Y[X];if(_e===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)_e=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)_e=I.instanceColor}if(xe===void 0)return!0;if(xe.attribute!==_e)return!0;if(_e&&xe.data!==_e.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==N)return!0;return!1}function x(I,P,D,N){let k={},Y=P.attributes,B=0,se=D.getAttributes();for(let X in se)if(se[X].location>=0){let xe=Y[X];if(xe===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)xe=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)xe=I.instanceColor}let _e={};if(_e.attribute=xe,xe&&xe.data)_e.data=xe.data;k[X]=_e,B++}r.attributes=k,r.attributesNum=B,r.index=N}function R(){let I=r.newAttributes;for(let P=0,D=I.length;P<D;P++)I[P]=0}function g(I){f(I,0)}function f(I,P){let D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;if(D[I]=1,N[I]===0)e.enableVertexAttribArray(I),N[I]=1;if(k[I]!==P)e.vertexAttribDivisor(I,P),k[I]=P}function S(){let I=r.newAttributes,P=r.enabledAttributes;for(let D=0,N=P.length;D<N;D++)if(P[D]!==I[D])e.disableVertexAttribArray(D),P[D]=0}function w(I,P,D,N,k,Y,B){if(B===!0)e.vertexAttribIPointer(I,P,D,k,Y);else e.vertexAttribPointer(I,P,D,N,k,Y)}function v(I,P,D,N){R();let k=N.attributes,Y=D.getAttributes(),B=P.defaultAttributeValues;for(let se in Y){let X=Y[se];if(X.location>=0){let oe=k[se];if(oe===void 0){if(se==="instanceMatrix"&&I.instanceMatrix)oe=I.instanceMatrix;if(se==="instanceColor"&&I.instanceColor)oe=I.instanceColor}if(oe!==void 0){let xe=oe.normalized,_e=oe.itemSize,ae=t.get(oe);if(ae===void 0)continue;let{buffer:de,type:we,bytesPerElement:Ae}=ae,De=we===e.INT||we===e.UNSIGNED_INT||oe.gpuType===oo;if(oe.isInterleavedBufferAttribute){let Te=oe.data,Ve=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,We=oe.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)f(X.location+ke,Te.meshPerAttribute);if(I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke);e.bindBuffer(e.ARRAY_BUFFER,de);for(let ke=0;ke<X.locationSize;ke++)w(X.location+ke,_e/X.locationSize,we,xe,Ve*Ae,(We+_e/X.locationSize*ke)*Ae,De)}else{if(oe.isInstancedBufferAttribute){for(let Te=0;Te<X.locationSize;Te++)f(X.location+Te,oe.meshPerAttribute);if(I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=oe.meshPerAttribute*oe.count}else for(let Te=0;Te<X.locationSize;Te++)g(X.location+Te);e.bindBuffer(e.ARRAY_BUFFER,de);for(let Te=0;Te<X.locationSize;Te++)w(X.location+Te,_e/X.locationSize,we,xe,_e*Ae,_e/X.locationSize*Te*Ae,De)}}else if(B!==void 0){let xe=B[se];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(X.location,xe);break;case 3:e.vertexAttrib3fv(X.location,xe);break;case 4:e.vertexAttrib4fv(X.location,xe);break;default:e.vertexAttrib1fv(X.location,xe)}}}}S()}function y(){C();for(let I in i){let P=i[I];for(let D in P){let N=P[D];for(let k in N){let Y=N[k];for(let B in Y)u(Y[B].object),delete Y[B];delete N[k]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let D in P){let N=P[D];for(let k in N){let Y=N[k];for(let B in Y)u(Y[B].object),delete Y[B];delete N[k]}}delete i[I.id]}function d(I){for(let P in i){let D=i[P];for(let N in D){let k=D[N];if(k[I.id]===void 0)continue;let Y=k[I.id];for(let B in Y)u(Y[B].object),delete Y[B];delete k[I.id]}}}function M(I){for(let P in i){let D=i[P],N=I.isInstancedMesh===!0?I.id:0,k=D[N];if(k===void 0)continue;for(let Y in k){let B=k[Y];for(let se in B)u(B[se].object),delete B[se];delete k[Y]}if(delete D[N],Object.keys(D).length===0)delete i[P]}}function C(){if(A(),a=!0,r===s)return;r=s,h(r.object)}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:R,enableAttribute:g,disableUnusedAttributes:S}}function s0(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){if(u===0)return;e.drawArraysInstanced(i,l,h,u),n.update(h,i,u)}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let m=0;m<u;m++)c+=h[m];n.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){if(d!==qt&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(d){let M=d===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==fn&&d!==bn&&!M&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);if(u!==h)Oe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u;let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&p===!1;if(n.reversedDepthBuffer===!0&&p===!1)Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&p===!0)Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:y,samples:E}}function a0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new xn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let m=p.length!==0||c||i!==0||s;return s=c,i=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,c){n=u(p,c,0)},this.setState=function(p,c,m){let{clippingPlanes:x,clipIntersection:R,clipShadows:g}=p,f=e.get(p);if(!s||x===null||x.length===0||r&&!g)if(r)u(null);else h();else{let S=r?0:i,w=S*4,v=f.clippingState||null;l.value=v,v=u(x,c,w,m);for(let y=0;y!==w;++y)v[y]=n[y];f.clippingState=v,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=S}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(p,c,m,x){let R=p!==null?p.length:0,g=null;if(R!==0){if(g=l.value,x!==!0||g===null){let f=m+R*4,S=c.matrixWorldInverse;if(o.getNormalMatrix(S),g===null||g.length<f)g=new Float32Array(f);for(let w=0,v=m;w!==R;++w,v+=4)a.copy(p[w]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,g}}var Yh=256,o0=3,l0=20,pu=256,mu=16,c0=3,h0=new G,u0=new Le;class ha{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=h0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);if(t>0)h.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:p,autoClearDepth:c,autoClearStencil:m}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(u0);let R=new Gs(n,i,h);if(R.position.copy(a),R.update(o,e),o.autoClear=u,o.autoClearColor=p,o.autoClearDepth=c,o.autoClearStencil=m,e.background=x,t>0)h.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yh,Is(e))}_fromTexture(e,t){if(e.mapping===gi||e.mapping===qn)this._setSize(e.image.length===0?Yh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ca(e,!1,!1),n=Math.log2(e)-o0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ca(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=d0(),this._integrationMaterial=f0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mu);for(let r=0;r<=n;r++){let a=ha.lodToRoughness(r,n);if(r>n-c0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(pu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=p0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function d0(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pu}u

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
	`)}function f0(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mu}},`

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
	`)}function p0(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l0}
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
	`)}function m0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(c,m=!1){if(c===null||c===void 0)return null;if(m)return a(c);return r(c)}function r(c){if(c&&c.isTexture){let m=c.mapping;if(m===As||m===Rs)if(t.has(c)){let x=t.get(c).texture;return o(x,c.mapping)}else{let x=c.image;if(x&&x.height>0){let R=new ua(x.height);return R.fromEquirectangularTexture(e,c),t.set(c,R),c.addEventListener("dispose",h),o(R.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let m=c.mapping,x=m===As||m===Rs,R=m===gi||m===qn;if(x||R){let g=n.get(c),f=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f){if(i===null)i=new ha(e);return g=x?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,n.set(c,g),g.texture}else if(g!==void 0)return g.texture;else{let S=c.image;if(x&&S&&S.height>0||R&&S&&l(S)){if(i===null)i=new ha(e);return g=x?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,n.set(c,g),c.addEventListener("dispose",u),g.texture}else return null}}}return c}function o(c,m){if(m===As)c.mapping=gi;else if(m===Rs)c.mapping=qn;return c}function l(c){let m=0,x=6;for(let R=0;R<x;R++)if(c[R]!==void 0)m++;return m===x}function h(c){let m=c.target;m.removeEventListener("dispose",h);let x=t.get(m);if(x!==void 0)t.delete(m),x.dispose()}function u(c){let m=c.target;m.removeEventListener("dispose",u);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function p(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:p}}function g0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)vn("WebGLRenderer: "+i+" extension not supported.");return s}}}function _0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let R=r.get(x);if(R)t.remove(R),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function h(x,R){if(s[R.id]!==void 0)return R;return R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),n.memory.geometries++,R}function u(x){let R=x.attributes;for(let g in R)t.update(R[g],e.ARRAY_BUFFER)}function p(x){let R=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let S=R!==null?R.count:g.count-1,v=new(g.count>=65535?qr:Xr)(Math.ceil(S/3)*6,1),y=v.array;if(R!==null){let d=R.array;f=R.version;for(let M=0,C=0;M<S;M+=3){let A=d[M+0],I=d[M+1],P=d[M+2];y[C++]=A,y[C++]=I,y[C++]=I,y[C++]=P,y[C++]=P,y[C++]=A}}else{f=g.version;for(let d=0,M=0;d<S;d+=3){let C=d+0,A=d+1,I=d+2;y[M++]=C,y[M++]=A,y[M++]=A,y[M++]=I,y[M++]=I,y[M++]=C}}v.version=f;let E=r.get(x);if(E)t.remove(E);r.set(x,v)}function c(x){let R=r.get(x);if(R){let g=x.index;if(g!==null){if(R.version<g.version)p(x)}}else p(x);return r.get(x)}function m(){for(let x in s){let R=s[x].deref();if(R!==void 0)l(R)}}return{get:h,update:u,getWireframeAttribute:c,dispose:m}}function x0(e,t,n){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,c){e.drawElements(i,c,r,p*a),n.update(c,i,1)}function h(p,c,m){if(m===0)return;e.drawElementsInstanced(i,c,r,p*a,m),n.update(c,i,m)}function u(p,c,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,p,0,m);let R=0;for(let g=0;g<m;g++)R+=c[g];n.update(R,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function v0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function y0(e,t,n){let i=new WeakMap,s=new ht;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==p){let C=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(c!==void 0)c.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;if(m===!0)w=1;if(x===!0)w=2;if(R===!0)w=3;let v=o.attributes.position.count*w,y=1;if(v>t.maxTextureSize)y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize;let E=new Float32Array(v*y*4*p),d=new ts(E,v,y,p);d.type=bn,d.needsUpdate=!0;let M=w*4;for(let A=0;A<p;A++){let I=g[A],P=f[A],D=S[A],N=v*y*4*A;for(let k=0;k<I.count;k++){let Y=k*M;if(m===!0)s.fromBufferAttribute(I,k),E[N+Y+0]=s.x,E[N+Y+1]=s.y,E[N+Y+2]=s.z,E[N+Y+3]=0;if(x===!0)s.fromBufferAttribute(P,k),E[N+Y+4]=s.x,E[N+Y+5]=s.y,E[N+Y+6]=s.z,E[N+Y+7]=0;if(R===!0)s.fromBufferAttribute(D,k),E[N+Y+8]=s.x,E[N+Y+9]=s.y,E[N+Y+10]=s.z,E[N+Y+11]=D.itemSize===4?s.w:1}}c={count:p,texture:d,size:new Ge(v,y)},i.set(o,c),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let R=0;R<h.length;R++)m+=h[R];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:r}}function M0(e,t,n,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,p=h.geometry,c=t.get(h,p);if(r.get(c)!==u)t.update(c),r.set(c,u);if(h.isInstancedMesh){if(h.hasEventListener("dispose",l)===!1)h.addEventListener("dispose",l);if(r.get(h)!==u){if(n.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,e.ARRAY_BUFFER);r.set(h,u)}}if(h.isSkinnedMesh){let m=h.skeleton;if(r.get(m)!==u)m.update(),r.set(m,u)}return c}function o(){r=new WeakMap}function l(h){let u=h.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var b0={[eo]:"LINEAR_TONE_MAPPING",[to]:"REINHARD_TONE_MAPPING",[no]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[so]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};function S0(e,t,n,i,s,r){let a=new rn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new mt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let p=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Yt(u,p),m=new sa(-1,1,1,-1,0,1),x=null,R=null,g=!1,f,S=null,w=[],v=!1,y=performance.now();this.setSize=function(E,d){if(a.setSize(E,d),o!==null)o.setSize(E,d);if(l!==null)l.setSize(E,d);for(let M=0;M<w.length;M++){let C=w[M];if(C.setSize)C.setSize(E,d)}},this.setEffects=function(E){w=E,v=w.length>0&&w[0].isRenderPass===!0;let{width:d,height:M}=a;if(w.length>0&&o===null)o=new rn(d,M,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(d,M,{type:sn,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&w.some((A)=>A.needsDepthTexture===!0);if(C!==(a.depthTexture!==null)){if(C===!0&&h===null){if(h=new Zn(d,M),r===!0)h.format=Nn,h.type=_i}a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C}for(let A=0;A<w.length;A++){let I=w[A];if(I.setSize)I.setSize(d,M);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(h)}},this.begin=function(E,d){if(g)return!1;if(E.toneMapping===yn&&w.length===0)return!1;if(S=d,d!==null){let{width:M,height:C}=d;if(a.width!==M||a.height!==C)this.setSize(M,C)}if(v===!1)E.setRenderTarget(a);return f=E.toneMapping,E.toneMapping=yn,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=f,g=!0;let d=performance.now(),M=(d-y)/1000;y=d;let C=a,A=o;for(let I=0;I<w.length;I++){let P=w[I];if(P.enabled===!1)continue;if(P.render(E,A,C,M),P.needsSwap!==!1)C=A,A=A===o?l:o}if(x!==E.outputColorSpace||R!==E.toneMapping){if(x=E.outputColorSpace,R=E.toneMapping,p.defines={},Ke.getTransfer(x)===ft)p.defines.SRGB_TRANSFER="";let I=b0[R];if(I)p.defines[I]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(S),E.render(c,m),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(h!==null)h.dispose();u.dispose(),p.dispose()}}var gu=new zt,_u=new Zn(1,1),xu=new Jr(1),vu=new ts,yu=new rl,Mu=new Zr,$h=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),jh=new Float32Array(4);function os(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=$h[s];if(r===void 0)r=new Float32Array(s),$h[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function At(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function da(e,t){let n=Zh[t];if(n===void 0)n=new Int32Array(t),Zh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function E0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function w0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2fv(this.addr,t),Rt(n,t)}}function T0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(At(n,t))return;e.uniform3fv(this.addr,t),Rt(n,t)}}function A0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4fv(this.addr,t),Rt(n,t)}}function R0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;jh.set(i),e.uniformMatrix2fv(this.addr,!1,jh),Rt(n,i)}}function C0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Kh.set(i),e.uniformMatrix3fv(this.addr,!1,Kh),Rt(n,i)}}function I0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(At(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rt(n,t)}else{if(At(n,i))return;Jh.set(i),e.uniformMatrix4fv(this.addr,!1,Jh),Rt(n,i)}}function P0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function L0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2iv(this.addr,t),Rt(n,t)}}function D0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3iv(this.addr,t),Rt(n,t)}}function N0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4iv(this.addr,t),Rt(n,t)}}function U0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function F0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(At(n,t))return;e.uniform2uiv(this.addr,t),Rt(n,t)}}function O0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(At(n,t))return;e.uniform3uiv(this.addr,t),Rt(n,t)}}function B0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(At(n,t))return;e.uniform4uiv(this.addr,t),Rt(n,t)}}function fa(e){if(e.version===0)e.compareFunction=Zo,e.needsUpdate=!0;return e}function z0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=fa(_u);else r=gu;n.setTexture2D(t||r,s)}function k0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||yu,s)}function H0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=fa(xu);else r=Mu;n.setTextureCube(t||r,s)}function G0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||vu,s)}function W0(e){switch(e){case 5126:return E0;case 35664:return w0;case 35665:return T0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return I0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return G0}}function V0(e,t){e.uniform1fv(this.addr,t)}function X0(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function q0(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function Y0(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function $0(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Z0(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function J0(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function K0(e,t){e.uniform1iv(this.addr,t)}function j0(e,t){e.uniform2iv(this.addr,t)}function Q0(e,t){e.uniform3iv(this.addr,t)}function eg(e,t){e.uniform4iv(this.addr,t)}function tg(e,t){e.uniform1uiv(this.addr,t)}function ng(e,t){e.uniform2uiv(this.addr,t)}function ig(e,t){e.uniform3uiv(this.addr,t)}function sg(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,n){let i=this.cache,s=t.length,r=da(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=fa(_u);else a=gu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function ag(e,t,n){let i=this.cache,s=t.length,r=da(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||yu,r[a])}function og(e,t,n){let i=this.cache,s=t.length,r=da(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=fa(xu);else a=Mu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function lg(e,t,n){let i=this.cache,s=t.length,r=da(n,s);if(!At(i,r))e.uniform1iv(this.addr,r),Rt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||vu,r[a])}function cg(e){switch(e){case 5126:return V0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}class bu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}}class Su{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}}class Eu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var El=/(\w+)(\])?(\[|\.)?/g;function Qh(e,t){e.seq.push(t),e.map[t.id]=t}function hg(e,t,n){let i=e.name,s=i.length;El.lastIndex=0;while(!0){let r=El.exec(i),a=El.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){Qh(n,h===void 0?new bu(o,e,t):new Su(o,e,t));break}else{let p=n.map[o];if(p===void 0)p=new Eu(o),Qh(n,p);n=p}}}class qs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);hg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function eu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var ug=37297,dg=0;function fg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var tu=new He;function pg(e){Ke._getMatrix(tu,Ke.workingColorSpace,e);let t=`mat3( ${tu.elements.map((n)=>n.toFixed(4))} )`;switch(Ke.getTransfer(e)){case qo:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function nu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+fg(e.getShaderSource(t),o)}else return r}function mg(e,t){let n=pg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gg={[eo]:"Linear",[to]:"Reinhard",[no]:"Cineon",[Ts]:"ACESFilmic",[so]:"AgX",[ro]:"Neutral",[io]:"Custom"};function _g(e,t){let n=gg[t];if(n===void 0)return Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var la=new G;function xg(){Ke.getLuminanceCoefficients(la);let e=la.x.toFixed(4),t=la.y.toFixed(4),n=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function vg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function yg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Mg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xs(e){return e!==""}function iu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(e){return e.replace(bg,Sg)}function Sg(e,t){let n=Xe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tl(n)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(e){return e.replace(Eg,wg)}function wg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Tg={[fi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function Ag(e){return Tg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rg={[qn]:"ENVMAP_MODE_REFRACTION"};function Cg(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Rg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[fh]:"ENVMAP_BLENDING_MULTIPLY",[ph]:"ENVMAP_BLENDING_MIX",[mh]:"ENVMAP_BLENDING_ADD"};function Pg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ig[e.combine]||"ENVMAP_BLENDING_NONE"}function Lg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Ag(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cg(n),p=Pg(n),c=vg(n),m=yg(r),x=s.createProgram(),R,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Xs).join(`
`),R.length>0)R+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Xs).join(`
`),g.length>0)g+=`
`}else R=[au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yn?"#define TONE_MAPPING":"",n.toneMapping!==yn?Xe.tonemapping_pars_fragment:"",n.toneMapping!==yn?_g("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,mg("linearToOutputTexel",n.outputColorSpace),xg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xs).join(`
`);if(a=Tl(a),a=iu(a,n),a=su(a,n),o=Tl(o),o=iu(o,n),o=su(o,n),a=ru(a),o=ru(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,R=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",n.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let S=f+R+a,w=f+g+o,v=eu(s,s.VERTEX_SHADER,S),y=eu(s,s.FRAGMENT_SHADER,w);if(s.attachShader(x,v),s.attachShader(x,y),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function E(A){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(y)||"",N=I.trim(),k=P.trim(),Y=D.trim(),B=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,v,y);else{let X=nu(s,v,"vertex"),oe=nu(s,y,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+X+`
`+oe)}else if(N!=="")Oe("WebGLProgram: Program Info Log:",N);else if(k===""||Y==="")se=!1;if(se)A.diagnostics={runnable:B,programLog:N,vertexShader:{log:k,prefix:R},fragmentShader:{log:Y,prefix:g}}}s.deleteShader(v),s.deleteShader(y),d=new qs(s,x),M=Mg(s,x)}let d;this.getUniforms=function(){if(d===void 0)E(this);return d};let M;this.getAttributes=function(){if(M===void 0)E(this);return M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(x,ug);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=y,this}var Dg=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Tu(e),t.set(e,n);return n}}class Tu{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}}function Ng(e){return e===vi||e===Hr||e===Gr}function Ug(e,t,n,i,s,r){let a=new Wr,o=new wu,l=new Set,h=[],u=new Map,p=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function x(d,M,C,A,I,P){let D=A.fog,N=I.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=t.get(d.envMap||k,Y),se=c[d.type],X=i.precision;if(d.precision!==null){if(X=i.getMaxPrecision(d.precision),X!==d.precision)Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead.")}let oe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,xe=oe!==void 0?oe.length:0,_e=0;if(N.morphAttributes.position!==void 0)_e=1;if(N.morphAttributes.normal!==void 0)_e=2;if(N.morphAttributes.color!==void 0)_e=3;let ae,de,we,Ae;if(se){let me=wn[se];ae=me.vertexShader,de=me.fragmentShader}else{ae=d.vertexShader,de=d.fragmentShader;let me=o.getVertexShaderStage(d),Ie=o.getFragmentShaderStage(d);o.update(d,me,Ie),we=me.id,Ae=Ie.id}let De=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,ke=!!d.map,tt=!!d.matcap,qe=!!B,at=qe&&B.isPMREMTexture===!0,ut=!!d.aoMap,Fe=!!d.lightMap,Ze=!!d.bumpMap&&d.wireframe===!1,nt=!!d.normalMap,gt=!!d.displacementMap,xt=!!d.emissiveMap,Lt=!!d.metalnessMap,Dt=!!d.roughnessMap,z=d.anisotropy>0,Jt=d.clearcoat>0,st=d.diffuseRoughness>0,yt=d.dispersion>0,ve=d.retroreflectivity>0,ct=d.iridescence>0,F=d.sheen>0,q=d.transmission>0,re=z&&!!d.anisotropyMap,b=Jt&&!!d.clearcoatMap,_=Jt&&!!d.clearcoatNormalMap,U=Jt&&!!d.clearcoatRoughnessMap,Z=st&&!!d.diffuseRoughnessMap,K=ct&&!!d.iridescenceMap,le=ct&&!!d.iridescenceThicknessMap,ee=F&&!!d.sheenColorMap,W=F&&!!d.sheenRoughnessMap,V=!!d.specularMap,ue=!!d.specularColorMap,Ee=!!d.specularIntensityMap,L=q&&!!d.transmissionMap,te=q&&!!d.thicknessMap,ie=!!d.gradientMap,he=!!d.alphaMap,ge=d.alphaTest>0,H=!!d.alphaHash,ce=!!d.extensions,Q=yn;if(d.toneMapped){if(De===null||De.isXRRenderTarget===!0)Q=e.toneMapping}let pe=at?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,fe={shaderID:se,shaderType:d.type,shaderName:d.name,vertexShader:ae,fragmentShader:de,defines:d.defines,customVertexShaderID:we,customFragmentShaderID:Ae,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ke,matcap:tt,envMap:qe,envMapMode:qe&&B.mapping,envMapPMREM:at,envMapMaxLod:at?pe.length-1:null,envMapSize:at?pe[0].width:null,aoMap:ut,lightMap:Fe,bumpMap:Ze,normalMap:nt,displacementMap:gt,emissiveMap:xt,normalMapObjectSpace:nt&&d.normalMapType===Eh,normalMapTangentSpace:nt&&d.normalMapType===Vo,packedNormalMap:nt&&d.normalMapType===Vo&&Ng(d.normalMap.format),metalnessMap:Lt,roughnessMap:Dt,anisotropy:z,anisotropyMap:re,clearcoat:Jt,clearcoatMap:b,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:st,diffuseRoughnessMap:Z,dispersion:yt,retroreflection:ve,iridescence:ct,iridescenceMap:K,iridescenceThicknessMap:le,sheen:F,sheenColorMap:ee,sheenRoughnessMap:W,specularMap:V,specularColorMap:ue,specularIntensityMap:Ee,transmission:q,transmissionMap:L,thicknessMap:te,gradientMap:ie,opaque:d.transparent===!1&&d.blending===mi&&d.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:H,combine:d.combine,mapUv:ke&&m(d.map.channel),aoMapUv:ut&&m(d.aoMap.channel),lightMapUv:Fe&&m(d.lightMap.channel),bumpMapUv:Ze&&m(d.bumpMap.channel),normalMapUv:nt&&m(d.normalMap.channel),displacementMapUv:gt&&m(d.displacementMap.channel),emissiveMapUv:xt&&m(d.emissiveMap.channel),metalnessMapUv:Lt&&m(d.metalnessMap.channel),roughnessMapUv:Dt&&m(d.roughnessMap.channel),anisotropyMapUv:re&&m(d.anisotropyMap.channel),clearcoatMapUv:b&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:W&&m(d.sheenRoughnessMap.channel),specularMapUv:V&&m(d.specularMap.channel),specularColorMapUv:ue&&m(d.specularColorMap.channel),specularIntensityMapUv:Ee&&m(d.specularIntensityMap.channel),transmissionMapUv:L&&m(d.transmissionMap.channel),thicknessMapUv:te&&m(d.thicknessMap.channel),alphaMapUv:he&&m(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(nt||z),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(ke||he),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&nt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Te,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((me)=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Q,decodeVideoTexture:ke&&d.map.isVideoTexture===!0&&Ke.getTransfer(d.map.colorSpace)===ft,decodeVideoTextureEmissive:xt&&d.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(d.emissiveMap.colorSpace)===ft,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===kt,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ce&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&d.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function R(d){let M=[];if(d.shaderID)M.push(d.shaderID);else M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let C in d.defines)M.push(C),M.push(d.defines[C]);if(d.isRawShaderMaterial===!1)g(M,d),f(M,d);return M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(d.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);d.push(a.mask)}function S(d){let M=c[d.type],C;if(M){let A=wn[M];C=Oh.clone(A.uniforms)}else C=d.uniforms;return C}function w(d,M){let C=u.get(M);if(C!==void 0)++C.usedTimes;else C=new Lg(e,M,d,s),h.push(C),u.set(M,C);return C}function v(d){if(--d.usedTimes===0){let M=h.indexOf(d);h[M]=h[h.length-1],h.pop(),u.delete(d.cacheKey),d.destroy()}}function y(d){o.remove(d)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:R,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:y,programs:h,dispose:E}}function Fg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Og(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ou(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function lu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(c){let m=0;if(c.isInstancedMesh)m+=2;if(c.isSkinnedMesh)m+=1;return m}function o(c,m,x,R,g,f){let S=e[t];if(S===void 0)S={id:c.id,object:c,geometry:m,material:x,materialVariant:a(c),groupOrder:R,renderOrder:c.renderOrder,z:g,group:f},e[t]=S;else S.id=c.id,S.object=c,S.geometry=m,S.material=x,S.materialVariant=a(c),S.groupOrder=R,S.renderOrder=c.renderOrder,S.z=g,S.group=f;return t++,S}function l(c,m,x,R,g,f,S){if(S.reversedDepth===!0)g=-g;let w=o(c,m,x,R,g,f);if(x.transmission>0)i.push(w);else if(x.transparent===!0)s.push(w);else n.push(w)}function h(c,m,x,R,g,f){let S=o(c,m,x,R,g,f);if(x.transmission>0)i.unshift(S);else if(x.transparent===!0)s.unshift(S);else n.unshift(S)}function u(c,m){if(n.length>1)n.sort(c||Og);if(i.length>1)i.sort(m||ou);if(s.length>1)s.sort(m||ou)}function p(){for(let c=t,m=e.length;c<m;c++){let x=e[c];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:p,sort:u}}function Bg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new lu,e.set(i,[a]);else if(s>=r.length)a=new lu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function zg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Le};break;case"SpotLight":n={position:new G,direction:new G,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function kg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Hg=0;function Gg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Wg(e){let t=new zg,n=kg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new it,a=new it;function o(h){let u=0,p=0,c=0,m=0,x=0,R=0,g=0,f=0,S=0,w=0,v=0,y=0,E=0,d=0,M=0,C=0;h.sort(Gg);for(let I=0,P=h.length;I<P;I++){let D=h[I],{color:N,intensity:k,distance:Y}=D,B=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===vi)B=D.shadow.map.texture;else B=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)u+=N.r*k,p+=N.g*k,c+=N.b*k;else if(D.isSunLight){let se=t.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,oe=n.get(D);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[x]=oe,i.sunShadowMap[x]=B;let xe=X.getViewportCount();for(let _e=0;_e<xe;_e++)i.sunShadowMatrix[R+_e]=X.getMatrix(_e),i.sunShadowCascade[R+_e]=X._cascadeData[_e];R+=xe,x++}i.sun[m]=se,m++}else if(D.isDirectionalLight){let se=t.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,oe=n.get(D);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.directionalShadow[g]=oe,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=D.shadow.matrix,y++}i.directional[g]=se,g++}else if(D.isSpotLight){let se=t.get(D);se.position.setFromMatrixPosition(D.matrixWorld),se.color.copy(N).multiplyScalar(k),se.distance=Y,se.coneCos=Math.cos(D.angle),se.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),se.decay=D.decay,i.spot[S]=se;let X=D.shadow;if(D.map){if(i.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow)C++}if(i.spotLightMatrix[S]=X.matrix,D.castShadow){let oe=n.get(D);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.spotShadow[S]=oe,i.spotShadowMap[S]=B,d++}S++}else if(D.isRectAreaLight){let se=t.get(D);se.color.copy(N).multiplyScalar(k),se.halfWidth.set(D.width*0.5,0,0),se.halfHeight.set(0,D.height*0.5,0),i.rectArea[w]=se,w++}else if(D.isPointLight){let se=t.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),se.distance=D.distance,se.decay=D.decay,D.castShadow){let X=D.shadow,oe=n.get(D);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,oe.shadowCameraNear=X.camera.near,oe.shadowCameraFar=X.camera.far,i.pointShadow[f]=oe,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=D.shadow.matrix,E++}i.point[f]=se,f++}else if(D.isHemisphereLight){let se=t.get(D);se.skyColor.copy(D.color).multiplyScalar(k),se.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[v]=se,v++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2;else i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=c;let A=i.hash;if(A.sunLength!==m||A.directionalLength!==g||A.pointLength!==f||A.spotLength!==S||A.rectAreaLength!==w||A.hemiLength!==v||A.numSunShadows!==x||A.numDirectionalShadows!==y||A.numPointShadows!==E||A.numSpotShadows!==d||A.numSpotMaps!==M)i.sun.length=m,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=f,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,A.sunLength=m,A.directionalLength=g,A.pointLength=f,A.spotLength=S,A.rectAreaLength=w,A.hemiLength=v,A.numSunShadows=x,A.numDirectionalShadows=y,A.numPointShadows=E,A.numSpotShadows=d,A.numSpotMaps=M,i.version=Hg++}function l(h,u){let p=0,c=0,m=0,x=0,R=0,g=0,f=u.matrixWorldInverse;for(let S=0,w=h.length;S<w;S++){let v=h[S];if(v.isSunLight){let y=i.sun[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),p++}else if(v.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),c++}else if(v.isSpotLight){let y=i.spot[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),x++}else if(v.isRectAreaLight){let y=i.rectArea[R];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),y.halfWidth.set(v.width*0.5,0,0),y.halfHeight.set(0,v.height*0.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),R++}else if(v.isPointLight){let y=i.point[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),m++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function cu(e){let t=new Wg(e),n=[],i=[],s=[];function r(p){u.camera=p,n.length=0,i.length=0,s.length=0}function a(p){if(p.isLightProbeGrid)s.push(p);else n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function h(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Vg(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new cu(e),t.set(s,[o]);else if(r>=a.length)o=new cu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],$g=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],hu=new it,Vs=new G,wl=new G;function Zg(e,t,n){let i=new di,s=new Ge,r=new Ge,a=new ht,o=new rs,l=new cl,h={},u=n.maxTextureSize,p={[Ki]:$t,[$t]:Ki,[kt]:kt},c=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),m=c.clone();m.defines.HORIZONTAL_PASS=1;let x=new mt;x.setAttribute("position",new vt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new Yt(x,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let f=this.type;this.render=function(E,d,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(E.length===0)return;if(this.type===zc)Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi;let C=e.getRenderTarget(),A=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),P=e.state;if(P.setBlending(pi),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=f!==this.type;if(D)d.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((k)=>k.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,k=E.length;N<k;N++){let Y=E[N],B=Y.shadow;if(B===void 0){Oe("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let se=B.getFrameExtents();if(s.multiply(se),r.copy(B.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/se.x),s.x=r.x*se.x,B.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/se.y),s.y=r.y*se.y,B.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||D===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===Ji){if(Y.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new rn(s.x,s.y,{format:vi,type:sn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new Zn(s.x,s.y,bn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt}else{if(Y.isPointLight)B.map=new ua(s.x),B.map.depthTexture=new Jr(s.x,Yn);else B.map=new rn(s.x,s.y),B.map.depthTexture=new Zn(s.x,s.y,Yn);if(B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=xi,this.type===fi)B.map.depthTexture.compareFunction=X?$o:Yo,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let oe=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(Y.isPointLight!==!0)B.updateMatrices(Y,M);let xe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let _e=0;_e<oe;_e++){let ae=B.getCamera(_e);if(Y.isPointLight){let{camera:de,matrix:we}=B,Ae=Y.distance||de.far;if(Ae!==de.far)de.far=Ae,de.updateProjectionMatrix();Vs.setFromMatrixPosition(Y.matrixWorld),de.position.copy(Vs),wl.copy(de.position),wl.add(Yg[_e]),de.up.copy($g[_e]),de.lookAt(wl),de.updateMatrixWorld(),we.makeTranslation(-Vs.x,-Vs.y,-Vs.z),hu.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),B._frustum.setFromProjectionMatrix(hu,de.coordinateSystem,de.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,_e),e.clear();else{if(_e===0)e.setRenderTarget(B.map),e.clear();let de=B.getViewport(_e);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),P.viewport(a)}i=B.getFrustum(_e),v(d,M,ae,Y,xe,this.type)}if(B.isPointLightShadow!==!0&&this.type===Ji)S(B,M);B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(C,A,I)};function S(E,d){let M=t.update(R);if(c.defines.VSM_SAMPLES!==E.blurSamples)c.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new rn(s.x,s.y,{format:vi,type:sn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(d,null,M,c,R,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(d,null,M,m,R,null)}function w(E,d,M,C){let A=null,I=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=A.uuid,D=d.uuid,N=h[P];if(N===void 0)N={},h[P]=N;let k=N[D];if(k===void 0)k=A.clone(),N[D]=k,d.addEventListener("dispose",y);A=k}if(A.visible=d.visible,A.wireframe=d.wireframe,C===Ji)A.side=d.shadowSide!==null?d.shadowSide:d.side;else A.side=d.shadowSide!==null?d.shadowSide:p[d.side];if(A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=e.properties.get(A);P.light=M}return A}function v(E,d,M,C,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===Ji)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let N=t.update(E),k=E.material;if(Array.isArray(k)){let Y=N.groups;for(let B=0,se=Y.length;B<se;B++){let X=Y[B],oe=k[X.materialIndex];if(oe&&oe.visible){let xe=w(E,oe,C,I);E.onBeforeShadow(e,E,d,M,N,xe,X),e.renderBufferDirect(M,null,N,xe,E,X),E.onAfterShadow(e,E,d,M,N,xe,X)}}}else if(k.visible){let Y=w(E,k,C,I);E.onBeforeShadow(e,E,d,M,N,Y,null),e.renderBufferDirect(M,null,N,Y,E,null),E.onAfterShadow(e,E,d,M,N,Y,null)}}}let D=E.children;for(let N=0,k=D.length;N<k;N++)v(D[N],d,M,C,A,I)}function y(E){E.target.removeEventListener("dispose",y);for(let M in h){let C=h[M],A=E.target.uuid;if(A in C)C[A].dispose(),delete C[A]}}}function Jg(e,t){function n(){let L=!1,te=new ht,ie=null,he=new ht(0,0,0,0);return{setMask:function(ge){if(ie!==ge&&!L)e.colorMask(ge,ge,ge,ge),ie=ge},setLocked:function(ge){L=ge},setClear:function(ge,H,ce,Q,pe){if(pe===!0)ge*=Q,H*=Q,ce*=Q;if(te.set(ge,H,ce,Q),he.equals(te)===!1)e.clearColor(ge,H,ce,Q),he.copy(te)},reset:function(){L=!1,ie=null,he.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,ie=null,he=null,ge=null;return{setReversed:function(H){if(te!==H){let ce=t.get("EXT_clip_control");if(H)ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT);else ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);te=H;let Q=ge;ge=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(H){if(H)Te(e.DEPTH_TEST);else Ve(e.DEPTH_TEST)},setMask:function(H){if(ie!==H&&!L)e.depthMask(H),ie=H},setFunc:function(H){if(te)H=Dh[H];if(he!==H){switch(H){case ah:e.depthFunc(e.NEVER);break;case oh:e.depthFunc(e.ALWAYS);break;case lh:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case ch:e.depthFunc(e.EQUAL);break;case hh:e.depthFunc(e.GEQUAL);break;case uh:e.depthFunc(e.GREATER);break;case dh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=H}},setLocked:function(H){L=H},setClear:function(H){if(ge!==H){if(ge=H,te)H=1-H;e.clearDepth(H)}},reset:function(){L=!1,ie=null,he=null,ge=null,te=!1}}}function s(){let L=!1,te=null,ie=null,he=null,ge=null,H=null,ce=null,Q=null,pe=null;return{setTest:function(fe){if(!L)if(fe)Te(e.STENCIL_TEST);else Ve(e.STENCIL_TEST)},setMask:function(fe){if(te!==fe&&!L)e.stencilMask(fe),te=fe},setFunc:function(fe,me,Ie){if(ie!==fe||he!==me||ge!==Ie)e.stencilFunc(fe,me,Ie),ie=fe,he=me,ge=Ie},setOp:function(fe,me,Ie){if(H!==fe||ce!==me||Q!==Ie)e.stencilOp(fe,me,Ie),H=fe,ce=me,Q=Ie},setLocked:function(fe){L=fe},setClear:function(fe){if(pe!==fe)e.clearStencil(fe),pe=fe},reset:function(){L=!1,te=null,ie=null,he=null,ge=null,H=null,ce=null,Q=null,pe=null}}}let r=new n,a=new i,o=new s,l={},h=new WeakMap,u={},p={},c={},m=new WeakMap,x=[],R=null,g=!1,f=null,S=null,w=null,v=null,y=null,E=null,d=null,M=new Le(0,0,0),C=0,A=!1,I=null,P=null,D=null,N=null,k=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,se=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=se>=1;else if(X.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=se>=2;let oe=null,xe={},_e=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),de=new ht().fromArray(_e),we=new ht().fromArray(ae);function Ae(L,te,ie,he){let ge=new Uint8Array(4),H=e.createTexture();e.bindTexture(L,H),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<ie;ce++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,ge);else e.texImage2D(te+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ge);return H}let De={};De[e.TEXTURE_2D]=Ae(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=Ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(Qa),nt(!1),gt(Ja),Te(e.CULL_FACE),Fe(pi);function Te(L){if(u[L]!==!0)e.enable(L),u[L]=!0}function Ve(L){if(u[L]!==!1)e.disable(L),u[L]=!1}function We(L,te){if(L===e.FRAMEBUFFER){if(c[e.DRAW_FRAMEBUFFER]===te&&c[e.READ_FRAMEBUFFER]===te)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,te),c[e.DRAW_FRAMEBUFFER]=te,c[e.READ_FRAMEBUFFER]=te,!0}if(c[L]===te)return!1;return e.bindFramebuffer(L,te),c[L]=te,!0}function ke(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return c[L]||null}function tt(L,te){let ie=x,he=!1;if(L){if(ie=m.get(te),ie===void 0)ie=[],m.set(te,ie);let ge=L.textures;if(ie.length!==ge.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let H=0,ce=ge.length;H<ce;H++)ie[H]=e.COLOR_ATTACHMENT0+H;ie.length=ge.length,he=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,he=!0;if(he)e.drawBuffers(ie)}function qe(L){if(R!==L)return e.useProgram(L),R=L,!0;return!1}let at={[ji]:e.FUNC_ADD,[Hc]:e.FUNC_SUBTRACT,[Gc]:e.FUNC_REVERSE_SUBTRACT};at[Wc]=e.MIN,at[Vc]=e.MAX;let ut={[Xc]:e.ZERO,[qc]:e.ONE,[Yc]:e.SRC_COLOR,[Zc]:e.SRC_ALPHA,[th]:e.SRC_ALPHA_SATURATE,[Qc]:e.DST_COLOR,[Kc]:e.DST_ALPHA,[$c]:e.ONE_MINUS_SRC_COLOR,[Jc]:e.ONE_MINUS_SRC_ALPHA,[eh]:e.ONE_MINUS_DST_COLOR,[jc]:e.ONE_MINUS_DST_ALPHA,[nh]:e.CONSTANT_COLOR,[ih]:e.ONE_MINUS_CONSTANT_COLOR,[sh]:e.CONSTANT_ALPHA,[rh]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(L,te,ie,he,ge,H,ce,Q,pe,fe){if(L===pi){if(g===!0)Ve(e.BLEND),g=!1;return}if(g===!1)Te(e.BLEND),g=!0;if(L!==kc){if(L!==f||fe!==A){if(S!==ji||y!==ji)e.blendEquation(e.FUNC_ADD),S=ji,y=ji;if(fe)switch(L){case mi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ws:e.blendFunc(e.ONE,e.ONE);break;case Ka:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ja:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Be("WebGLState: Invalid blending: ",L);break}else switch(L){case mi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ws:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ka:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",L);break}w=null,v=null,E=null,d=null,M.set(0,0,0),C=0,f=L,A=fe}return}if(ge=ge||te,H=H||ie,ce=ce||he,te!==S||ge!==y)e.blendEquationSeparate(at[te],at[ge]),S=te,y=ge;if(ie!==w||he!==v||H!==E||ce!==d)e.blendFuncSeparate(ut[ie],ut[he],ut[H],ut[ce]),w=ie,v=he,E=H,d=ce;if(Q.equals(M)===!1||pe!==C)e.blendColor(Q.r,Q.g,Q.b,pe),M.copy(Q),C=pe;f=L,A=!1}function Ze(L,te){L.side===kt?Ve(e.CULL_FACE):Te(e.CULL_FACE);let ie=L.side===$t;if(te)ie=!ie;nt(ie),L.blending===mi&&L.transparent===!1?Fe(pi):Fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;if(o.setTest(he),he)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);Lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function nt(L){if(I!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);I=L}}function gt(L){if(L!==Oc){if(Te(e.CULL_FACE),L!==P)if(L===Ja)e.cullFace(e.BACK);else if(L===Bc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ve(e.CULL_FACE);P=L}function xt(L){if(L!==D){if(B)e.lineWidth(L);D=L}}function Lt(L,te,ie){if(L){if(Te(e.POLYGON_OFFSET_FILL),N!==te||k!==ie){if(N=te,k=ie,a.getReversed())te=-te,ie=-ie;e.polygonOffset(te,ie)}}else Ve(e.POLYGON_OFFSET_FILL)}function Dt(L){if(L)Te(e.SCISSOR_TEST);else Ve(e.SCISSOR_TEST)}function z(L){if(L===void 0)L=e.TEXTURE0+Y-1;if(oe!==L)e.activeTexture(L),oe=L}function Jt(L,te,ie){if(ie===void 0)if(oe===null)ie=e.TEXTURE0+Y-1;else ie=oe;let he=xe[ie];if(he===void 0)he={type:void 0,texture:void 0},xe[ie]=he;if(he.type!==L||he.texture!==te){if(oe!==ie)e.activeTexture(ie),oe=ie;e.bindTexture(L,te||De[L]),he.type=L,he.texture=te}}function st(){let L=xe[oe];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function yt(){try{e.compressedTexImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function ct(){try{e.texSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function F(){try{e.texSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function re(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function b(){try{e.texStorage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function _(){try{e.texStorage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function U(){try{e.texImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function Z(){try{e.texImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function K(L){if(p[L]!==void 0)return p[L];else return e.getParameter(L)}function le(L,te){if(p[L]!==te)e.pixelStorei(L,te),p[L]=te}function ee(L){if(de.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),de.copy(L)}function W(L){if(we.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),we.copy(L)}function V(L,te){let ie=h.get(te);if(ie===void 0)ie=new WeakMap,h.set(te,ie);let he=ie.get(L);if(he===void 0)he=e.getUniformBlockIndex(te,L.name),e.uniformBlockBinding(te,he,he),ie.set(L,he)}function ue(L,te,ie){let ge=h.get(te).get(L);if(l[ge]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,ge,ie),l[ge]=ie}function Ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},oe=null,xe={},c={},l={},m=new WeakMap,x=[],R=null,g=!1,f=null,S=null,w=null,v=null,y=null,E=null,d=null,M=new Le(0,0,0),C=0,A=!1,I=null,P=null,D=null,N=null,k=null,de.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ve,bindFramebuffer:We,getBoundFramebuffer:ke,drawBuffers:tt,useProgram:qe,setBlending:Fe,setMaterial:Ze,setFlipSided:nt,setCullFace:gt,setLineWidth:xt,setPolygonOffset:Lt,setScissorTest:Dt,activeTexture:z,bindTexture:Jt,unbindTexture:st,compressedTexImage2D:yt,compressedTexImage3D:ve,texImage2D:U,texImage3D:Z,pixelStorei:le,getParameter:K,updateUBOMapping:V,uniformBlockBinding:ue,texStorage2D:b,texStorage3D:_,texSubImage2D:ct,texSubImage3D:F,compressedTexSubImage2D:q,compressedTexSubImage3D:re,scissor:ee,viewport:W,reset:Ee}}function Kg(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,u=new WeakMap,p=new Set,c,m=new WeakMap,x=new Set,R=new FinalizationRegistry((b)=>x.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(b){}function f(b,_){return g?new OffscreenCanvas(b,_):Es("canvas")}function S(b,_,U){let Z=1,K=re(b);if(K.width>U||K.height>U)Z=U/Math.max(K.width,K.height);if(Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let le=Math.floor(Z*K.width),ee=Math.floor(Z*K.height);if(c===void 0)c=f(le,ee);let W=_?f(le,ee):c;return W.width=le,W.height=ee,W.getContext("2d").drawImage(b,0,0,le,ee),Oe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+ee+")."),W}else{if("data"in b)Oe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+").");return b}return b}function w(b){if(b.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return b.generateMipmaps}function v(b){e.generateMipmap(b)}function y(b){if(b.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(b.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(b,_,U,Z,K,le=!1){if(b!==null){if(e[b]!==void 0)return e[b];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ee;if(Z){if(ee=t.get("EXT_texture_norm16"),!ee)Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=_;if(_===e.RED){if(U===e.FLOAT)W=e.R32F;if(U===e.HALF_FLOAT)W=e.R16F;if(U===e.UNSIGNED_BYTE)W=e.R8;if(U===e.UNSIGNED_SHORT&&ee)W=ee.R16_EXT;if(U===e.SHORT&&ee)W=ee.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)W=e.R8UI;if(U===e.UNSIGNED_SHORT)W=e.R16UI;if(U===e.UNSIGNED_INT)W=e.R32UI;if(U===e.BYTE)W=e.R8I;if(U===e.SHORT)W=e.R16I;if(U===e.INT)W=e.R32I}if(_===e.RG){if(U===e.FLOAT)W=e.RG32F;if(U===e.HALF_FLOAT)W=e.RG16F;if(U===e.UNSIGNED_BYTE)W=e.RG8;if(U===e.UNSIGNED_SHORT&&ee)W=ee.RG16_EXT;if(U===e.SHORT&&ee)W=ee.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)W=e.RG8UI;if(U===e.UNSIGNED_SHORT)W=e.RG16UI;if(U===e.UNSIGNED_INT)W=e.RG32UI;if(U===e.BYTE)W=e.RG8I;if(U===e.SHORT)W=e.RG16I;if(U===e.INT)W=e.RG32I}if(_===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)W=e.RGB8UI;if(U===e.UNSIGNED_SHORT)W=e.RGB16UI;if(U===e.UNSIGNED_INT)W=e.RGB32UI;if(U===e.BYTE)W=e.RGB8I;if(U===e.SHORT)W=e.RGB16I;if(U===e.INT)W=e.RGB32I}if(_===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)W=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)W=e.RGBA16UI;if(U===e.UNSIGNED_INT)W=e.RGBA32UI;if(U===e.BYTE)W=e.RGBA8I;if(U===e.SHORT)W=e.RGBA16I;if(U===e.INT)W=e.RGBA32I}if(_===e.RGB){if(U===e.UNSIGNED_SHORT&&ee)W=ee.RGB16_EXT;if(U===e.SHORT&&ee)W=ee.RGB16_SNORM_EXT;if(U===e.UNSIGNED_INT_5_9_9_9_REV)W=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)W=e.R11F_G11F_B10F}if(_===e.RGBA){let V=le?qo:Ke.getTransfer(K);if(U===e.FLOAT)W=e.RGBA32F;if(U===e.HALF_FLOAT)W=e.RGBA16F;if(U===e.UNSIGNED_BYTE)W=V===ft?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT&&ee)W=ee.RGBA16_EXT;if(U===e.SHORT&&ee)W=ee.RGBA16_SNORM_EXT;if(U===e.UNSIGNED_SHORT_4_4_4_4)W=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)W=e.RGB5_A1}if(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)t.get("EXT_color_buffer_float");return W}function d(b,_){let U;if(b){if(_===null||_===Yn||_===_i)U=e.DEPTH24_STENCIL8;else if(_===bn)U=e.DEPTH32F_STENCIL8;else if(_===Cs)U=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===Yn||_===_i)U=e.DEPTH_COMPONENT24;else if(_===bn)U=e.DEPTH_COMPONENT32F;else if(_===Cs)U=e.DEPTH_COMPONENT16;return U}function M(b,_){if(w(b)===!0||b.isFramebufferTexture&&b.minFilter!==Qt&&b.minFilter!==Tt)return Math.log2(Math.max(_.width,_.height))+1;else if(b.mipmaps.length>0)return b.mipmaps.length;else if(b.isCompressedTexture&&Array.isArray(b.image))return _.mipmaps.length;else return 1}function C(b){let _=new WeakRef(b);i.get(b).__ref=_,x.add(_),R.register(b,_,_)}function A(b){let _=i.get(b).__ref;if(_===void 0)return;x.delete(_),R.unregister(_)}function I(b){D(b.target)}function P(b){N(b.target)}function D(b){if(b.removeEventListener("dispose",I),A(b),Y(b),b.isVideoTexture)u.delete(b);if(b.isHTMLTexture)p.delete(b)}function N(b){b.removeEventListener("dispose",P),A(b),se(b)}function k(){for(let b of x){let _=b.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)N(_);else D(_)}x.clear(),p.clear()}function Y(b){let _=i.get(b);if(_.__webglInit===void 0)return;let U=b.source,Z=m.get(U);if(Z){let K=Z[_.__cacheKey];if(K.usedTimes--,K.usedTimes===0)B(b);if(Object.keys(Z).length===0)m.delete(U)}i.remove(b)}function B(b){let _=i.get(b);e.deleteTexture(_.__webglTexture);let U=b.source,Z=m.get(U);delete Z[_.__cacheKey],a.memory.textures--}function se(b){let _=i.get(b);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b)D(U);if(b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let le=0;le<_.__webglFramebuffer[K].length;le++)e.deleteFramebuffer(_.__webglFramebuffer[K][le]);else e.deleteFramebuffer(_.__webglFramebuffer[K]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)e.deleteFramebuffer(_.__webglFramebuffer[K]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let K=0;K<_.__webglColorRenderbuffer.length;K++)if(_.__webglColorRenderbuffer[K])e.deleteRenderbuffer(_.__webglColorRenderbuffer[K])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Z=b.textures;for(let K=0,le=Z.length;K<le;K++){let ee=i.get(Z[K]);if(ee.__webglTexture)e.deleteTexture(ee.__webglTexture),a.memory.textures--;i.remove(Z[K])}i.remove(b)}let X=0;function oe(){X=0}function xe(){return X}function _e(b){X=b}function ae(){let b=X;if(b>=s.maxTextures)Oe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,b}function de(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.mipmapsAutoUpdate),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function we(b,_){let U=i.get(b);if(b.isVideoTexture)F(b);if(b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let Z=b.image;if(Z===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(U,b,_);return}}else if(b.isExternalTexture)U.__webglTexture=b.sourceTexture?b.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+_)}function Ae(b,_){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){Fe(U,b,_);return}else if(b.isExternalTexture)U.__webglTexture=b.sourceTexture?b.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+_)}function De(b,_){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){Fe(U,b,_);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+_)}function Te(b,_){let U=i.get(b);if(b.version>0&&U.__version!==b.version){Ze(U,b,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+_)}let Ve={[Qi]:e.REPEAT,[Nr]:e.CLAMP_TO_EDGE,[gh]:e.MIRRORED_REPEAT},We={[Qt]:e.NEAREST,[Ur]:e.NEAREST_MIPMAP_NEAREST,[ao]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[_h]:e.LINEAR_MIPMAP_NEAREST,[Mn]:e.LINEAR_MIPMAP_LINEAR},ke={[wh]:e.NEVER,[Zo]:e.ALWAYS,[Th]:e.LESS,[Yo]:e.LEQUAL,[Ah]:e.EQUAL,[$o]:e.GEQUAL,[Rh]:e.GREATER,[Ch]:e.NOTEQUAL};function tt(b,_){let{magFilter:U,minFilter:Z}=_;if(_.type===bn&&_.format!==xi&&_.format!==Nn&&t.has("OES_texture_float_linear")===!1){if(U!==Qt||Z!==Qt&&Z!==Ur)vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");U=Qt,Z=Z!==Qt&&Z!==Tt&&_.mipmaps.length>0?Ur:Qt}if(e.texParameteri(b,e.TEXTURE_WRAP_S,Ve[_.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Ve[_.wrapT]),b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)e.texParameteri(b,e.TEXTURE_WRAP_R,Ve[_.wrapR]);if(e.texParameteri(b,e.TEXTURE_MAG_FILTER,We[U]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,We[Z]),_.compareFunction)e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,ke[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qt)return;if(_.minFilter!==ao&&_.minFilter!==Mn)return;if(_.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function qe(b,_){let U=!1;if(b.__webglInit===void 0)b.__webglInit=!0,_.addEventListener("dispose",I),C(_);let Z=_.source,K=m.get(Z);if(K===void 0)K={},m.set(Z,K);let le=de(_);if(le!==b.__cacheKey){if(K[le]===void 0)K[le]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;K[le].usedTimes++;let ee=K[b.__cacheKey];if(ee!==void 0){if(K[b.__cacheKey].usedTimes--,ee.usedTimes===0)B(_)}b.__cacheKey=le,b.__webglTexture=K[le].texture}return U}function at(b,_,U){return Math.floor(Math.floor(b/U)/_)}function ut(b,_,U,Z){let le=b.updateRanges;if(le.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,U,Z,_.data);else{le.sort((Ee,L)=>Ee.start-L.start);let ee=0;for(let Ee=1;Ee<le.length;Ee++){let L=le[ee],te=le[Ee],ie=L.start+L.count,he=at(te.start,_.width,4),ge=at(L.start,_.width,4);if(te.start<=ie+1&&he===ge&&at(te.start+te.count-1,_.width,4)===he)L.count=Math.max(L.count,te.start+te.count-L.start);else++ee,le[ee]=te}le.length=ee+1;let W=n.getParameter(e.UNPACK_ROW_LENGTH),V=n.getParameter(e.UNPACK_SKIP_PIXELS),ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let Ee=0,L=le.length;Ee<L;Ee++){let te=le[Ee],ie=Math.floor(te.start/4),he=Math.ceil(te.count/4),ge=ie%_.width,H=Math.floor(ie/_.width),ce=he,Q=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(e.UNPACK_SKIP_ROWS,H),n.texSubImage2D(e.TEXTURE_2D,0,ge,H,ce,1,U,Z,_.data)}b.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,W),n.pixelStorei(e.UNPACK_SKIP_PIXELS,V),n.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Fe(b,_,U){let Z=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)Z=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)Z=e.TEXTURE_3D;let K=qe(b,_),le=_.source;n.bindTexture(Z,b.__webglTexture,e.TEXTURE0+U);let ee=i.get(le);if(le.version!==ee.__version||K===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Q=Ke.getPrimaries(Ke.workingColorSpace),pe=_.colorSpace===yi?null:Ke.getPrimaries(_.colorSpace),fe=_.colorSpace===yi||Q===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let V=S(_.image,!1,s.maxTextureSize);V=q(_,V);let ue=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),L=E(_.internalFormat,ue,Ee,_.normalized,_.colorSpace,_.isVideoTexture);tt(Z,_);let te,ie=_.mipmaps,he=_.isVideoTexture!==!0,ge=ee.__version===void 0||K===!0,H=le.dataReady,ce=M(_,V);if(_.isDepthTexture){if(L=d(_.format===Nn,_.type),ge)if(he)n.texStorage2D(e.TEXTURE_2D,1,L,V.width,V.height);else n.texImage2D(e.TEXTURE_2D,0,L,V.width,V.height,0,ue,Ee,null)}else if(_.isDataTexture)if(ie.length>0){if(he&&ge)n.texStorage2D(e.TEXTURE_2D,ce,L,ie[0].width,ie[0].height);for(let Q=0,pe=ie.length;Q<pe;Q++)if(te=ie[Q],he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,Ee,te.data)}else n.texImage2D(e.TEXTURE_2D,Q,L,te.width,te.height,0,ue,Ee,te.data);_.generateMipmaps=!1}else if(he){if(ge)n.texStorage2D(e.TEXTURE_2D,ce,L,V.width,V.height);if(H)ut(_,V,ue,Ee)}else n.texImage2D(e.TEXTURE_2D,0,L,V.width,V.height,0,ue,Ee,V.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(he&&ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,ce,L,ie[0].width,ie[0].height,V.depth);for(let Q=0,pe=ie.length;Q<pe;Q++)if(te=ie[Q],_.format!==qt)if(ue!==null)if(he){if(H)if(_.layerUpdates.size>0){let fe=Sl(te.width,te.height,_.format,_.type);for(let me of _.layerUpdates){let Ie=te.data.subarray(me*fe/te.data.BYTES_PER_ELEMENT,(me+1)*fe/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,me,te.width,te.height,1,ue,Ie)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,te.width,te.height,V.depth,ue,te.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,L,te.width,te.height,V.depth,0,te.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(H)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,te.width,te.height,V.depth,ue,Ee,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Q,L,te.width,te.height,V.depth,0,ue,Ee,te.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(he&&ge)n.texStorage2D(e.TEXTURE_2D,ce,L,ie[0].width,ie[0].height);for(let Q=0,pe=ie.length;Q<pe;Q++)if(te=ie[Q],_.format!==qt)if(ue!==null)if(he){if(H)n.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,te.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Q,L,te.width,te.height,0,te.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,te.width,te.height,ue,Ee,te.data)}else n.texImage2D(e.TEXTURE_2D,Q,L,te.width,te.height,0,ue,Ee,te.data)}else if(_.isDataArrayTexture)if(he){if(ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,ce,L,V.width,V.height,V.depth);if(H)if(_.layerUpdates.size>0){let Q=Sl(V.width,V.height,_.format,_.type);for(let pe of _.layerUpdates){let fe=V.data.subarray(pe*Q/V.data.BYTES_PER_ELEMENT,(pe+1)*Q/V.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pe,V.width,V.height,1,ue,Ee,fe)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ue,Ee,V.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,V.width,V.height,V.depth,0,ue,Ee,V.data);else if(_.isData3DTexture)if(he){if(ge)n.texStorage3D(e.TEXTURE_3D,ce,L,V.width,V.height,V.depth);if(H)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ue,Ee,V.data)}else n.texImage3D(e.TEXTURE_3D,0,L,V.width,V.height,V.depth,0,ue,Ee,V.data);else if(_.isFramebufferTexture){if(ge)if(he)n.texStorage2D(e.TEXTURE_2D,ce,L,V.width,V.height);else{let Q=V.width,pe=V.height;for(let fe=0;fe<ce;fe++)n.texImage2D(e.TEXTURE_2D,fe,L,Q,pe,0,ue,Ee,null),Q>>=1,pe>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Q=e.canvas;if(Q.getAttribute("content")!=="drawable")Q.setAttribute("content","drawable");if(!V.hasAttribute("drawable"))V.setAttribute("drawable","");if(V.parentNode!==Q){Q.appendChild(V),p.add(_),Q.onpaint=(Ie)=>{let ot=Ie.changedElements;for(let Ct of p)if(ot.includes(Ct.image))Ct.needsUpdate=!0},Q.requestPaint();return}let pe;try{pe=Q.getElementImageDefaultSize(V)}catch(Ie){if(Ie.name!=="InvalidStateError")throw Ie;Q.requestPaint();return}let fe=Math.ceil(pe.width),me=Math.ceil(pe.height);if(fe===0||me===0)return;if(ge||b.__width!==fe||b.__height!==me)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,fe,me,0,e.RGBA,e.UNSIGNED_BYTE,null),b.__width=fe,b.__height=me;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:fe,height:me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(he&&ge){let Q=re(ie[0]);n.texStorage2D(e.TEXTURE_2D,ce,L,Q.width,Q.height)}for(let Q=0,pe=ie.length;Q<pe;Q++)if(te=ie[Q],he){if(H)n.texSubImage2D(e.TEXTURE_2D,Q,0,0,ue,Ee,te)}else n.texImage2D(e.TEXTURE_2D,Q,L,ue,Ee,te);_.generateMipmaps=!1}else if(he){if(ge){let Q=re(V);n.texStorage2D(e.TEXTURE_2D,ce,L,Q.width,Q.height)}if(H)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Ee,V)}else n.texImage2D(e.TEXTURE_2D,0,L,ue,Ee,V);if(w(_)&&_.mipmapsAutoUpdate===!0)v(Z);if(ee.__version=le.version,_.onUpdate)_.onUpdate(_)}b.__version=_.version}function Ze(b,_,U){if(_.image.length!==6)return;let Z=qe(b,_),K=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+U);let le=i.get(K);if(K.version!==le.__version||Z===!0){n.activeTexture(e.TEXTURE0+U);let ee=Ke.getPrimaries(Ke.workingColorSpace),W=_.colorSpace===yi?null:Ke.getPrimaries(_.colorSpace),V=_.colorSpace===yi||ee===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,Ee=_.image[0]&&_.image[0].isDataTexture,L=[];for(let me=0;me<6;me++){if(!ue&&!Ee)L[me]=S(_.image[me],!0,s.maxCubemapSize);else L[me]=Ee?_.image[me].image:_.image[me];L[me]=q(_,L[me])}let te=L[0],ie=r.convert(_.format,_.colorSpace),he=r.convert(_.type),ge=E(_.internalFormat,ie,he,_.normalized,_.colorSpace),H=_.isVideoTexture!==!0,ce=le.__version===void 0||Z===!0,Q=K.dataReady,pe=M(_,te);tt(e.TEXTURE_CUBE_MAP,_);let fe;if(_.isDepthTexture){if(ge=d(_.format===Nn,_.type),ce)if(H)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,te.width,te.height);else for(let me=0;me<6;me++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,te.width,te.height,0,ie,he,null)}else if(ue){if(H&&ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,ge,te.width,te.height);for(let me=0;me<6;me++){fe=L[me].mipmaps;for(let Ie=0;Ie<fe.length;Ie++){let ot=fe[Ie];if(_.format!==qt)if(ie!==null)if(H){if(Q)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,0,0,ot.width,ot.height,ie,ot.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,ge,ot.width,ot.height,0,ot.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,0,0,ot.width,ot.height,ie,he,ot.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,ge,ot.width,ot.height,0,ie,he,ot.data)}}}else{if(fe=_.mipmaps,H&&ce){if(fe.length>0)pe++;let me=re(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,ge,me.width,me.height)}for(let me=0;me<6;me++)if(Ee){if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,L[me].width,L[me].height,ie,he,L[me].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,L[me].width,L[me].height,0,ie,he,L[me].data);for(let Ie=0;Ie<fe.length;Ie++){let Ct=fe[Ie].image[me].image;if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,0,0,Ct.width,Ct.height,ie,he,Ct.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,ge,Ct.width,Ct.height,0,ie,he,Ct.data)}}else{if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ie,he,L[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,ie,he,L[me]);for(let Ie=0;Ie<fe.length;Ie++){let ot=fe[Ie];if(H){if(Q)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,0,0,ie,he,ot.image[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,ge,ie,he,ot.image[me])}}}if(w(_)&&_.mipmapsAutoUpdate===!0)v(e.TEXTURE_CUBE_MAP);if(le.__version=K.version,_.onUpdate)_.onUpdate(_)}b.__version=_.version}function nt(b,_,U,Z,K,le){let ee=r.convert(U.format,U.colorSpace),W=r.convert(U.type),V=E(U.internalFormat,ee,W,U.normalized,U.colorSpace),ue=i.get(_),Ee=i.get(U);if(Ee.__renderTarget=_,!ue.__hasExternalTextures){let L=Math.max(1,_.width>>le),te=Math.max(1,_.height>>le);if(K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY)n.texImage3D(K,le,V,L,te,_.depth,0,ee,W,null);else n.texImage2D(K,le,V,L,te,0,ee,W,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,b),ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,K,Ee.__webglTexture,0,ve(_));else if(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Z,K,Ee.__webglTexture,le);n.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(b,_,U){if(e.bindRenderbuffer(e.RENDERBUFFER,b),_.depthBuffer){let Z=_.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,le=d(_.stencilBuffer,K),ee=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ct(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),le,_.width,_.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),le,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,le,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,b)}else{let Z=_.textures;for(let K=0;K<Z.length;K++){let le=Z[K],ee=r.convert(le.format,le.colorSpace),W=r.convert(le.type),V=E(le.internalFormat,ee,W,le.normalized,le.colorSpace);if(ct(_))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),V,_.width,_.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),V,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,V,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(b,_,U){let Z=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(_.depthTexture);K.__renderTarget=_;let le=Z?_.depthTexture.image[0]:_.depthTexture.image;if(!K.__webglTexture||le.width!==_.width||le.height!==_.height)le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0;if(Z)Te(_.depthTexture,0);else we(_.depthTexture,0);let ee=K.__webglTexture,W=ve(_),V=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,ue=_.depthTexture.format===Nn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===xi)if(ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,V,ee,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,V,ee,0);else if(_.depthTexture.format===Nn)if(ct(_))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,V,ee,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,V,ee,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(b){let _=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(Z){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Z}if(b.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)xt(_.__webglFramebuffer[Z],b,Z);else if(b.texture.mipmaps.length>0)xt(_.__webglFramebuffer[0],b,0);else xt(_.__webglFramebuffer,b,0);else if(U){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=e.createRenderbuffer(),gt(_.__webglDepthbuffer[Z],b,!1);else{let K=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,le)}}else{if(b.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),gt(_.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,le)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(b,_,U){let Z=i.get(b);if(_!==void 0)nt(Z.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)Lt(b)}function z(b){let _=b.texture,U=i.get(b),Z=i.get(_);b.addEventListener("dispose",P),C(b);let K=b.textures,le=b.isWebGLCubeRenderTarget===!0,ee=K.length>1;if(!ee){if(Z.__webglTexture===void 0)Z.__webglTexture=e.createTexture();Z.__version=_.version,a.memory.textures++}if(le){U.__webglFramebuffer=[];for(let W=0;W<6;W++)if(_.mipmaps.length>0){U.__webglFramebuffer[W]=[];for(let V=0;V<_.mipmaps.length;V++)U.__webglFramebuffer[W][V]=e.createFramebuffer()}else U.__webglFramebuffer[W]=e.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let W=0;W<_.mipmaps.length;W++)U.__webglFramebuffer[W]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ee)for(let W=0,V=K.length;W<V;W++){let ue=i.get(K[W]);if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture(),a.memory.textures++}if(b.samples>0&&ct(b)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let W=0;W<K.length;W++){let V=K[W];U.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[W]);let ue=r.convert(V.format,V.colorSpace),Ee=r.convert(V.type),L=E(V.internalFormat,ue,Ee,V.normalized,V.colorSpace,b.isXRRenderTarget===!0),te=ve(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,L,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,U.__webglColorRenderbuffer[W])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),gt(U.__webglDepthRenderbuffer,b,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),tt(e.TEXTURE_CUBE_MAP,_);for(let W=0;W<6;W++)if(_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)nt(U.__webglFramebuffer[W][V],b,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,V);else nt(U.__webglFramebuffer[W],b,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(w(_))v(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(ee){for(let W=0,V=K.length;W<V;W++){let ue=K[W],Ee=i.get(ue),L=e.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)L=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,Ee.__webglTexture),tt(L,ue),nt(U.__webglFramebuffer,b,ue,e.COLOR_ATTACHMENT0+W,L,0),w(ue))v(L)}n.unbindTexture()}else{let W=e.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)W=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(W,Z.__webglTexture),tt(W,_),_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)nt(U.__webglFramebuffer[V],b,_,e.COLOR_ATTACHMENT0,W,V);else nt(U.__webglFramebuffer,b,_,e.COLOR_ATTACHMENT0,W,0);if(w(_))v(W);else if(_.mipmaps.length>0)e.texParameteri(W,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(b.depthBuffer)Lt(b)}function Jt(b){let _=b.textures;for(let U=0,Z=_.length;U<Z;U++){let K=_[U];if(w(K)&&K.mipmapsAutoUpdate===!0){let le=y(b),ee=i.get(K).__webglTexture;n.bindTexture(le,ee),v(le),n.unbindTexture()}}}let st=[];function yt(b){if(b.samples>0){if(ct(b)===!1){let{textures:_,width:U,height:Z}=b,K=e.COLOR_BUFFER_BIT,le=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=i.get(b),W=_.length>1;if(W)for(let ue=0;ue<_.length;ue++)n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(b.resolveDepthBuffer){if(b.depthBuffer)K|=e.DEPTH_BUFFER_BIT;if(b.stencilBuffer&&b.resolveStencilBuffer)K|=e.STENCIL_BUFFER_BIT}if(W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Ee=i.get(_[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0)}if(e.blitFramebuffer(0,0,U,Z,0,0,U,Z,K,e.NEAREST),l===!0){if(st.length=0,st.push(e.COLOR_ATTACHMENT0+ue),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1)st.push(le);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let ue=0;ue<_.length;ue++){n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Ee=i.get(_[ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Ee,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let _=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function ve(b){return Math.min(s.maxSamples,b.samples)}function ct(b){let _=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function F(b){let _=a.render.frame;if(u.get(b)!==_)u.set(b,_),b.update()}function q(b,_){let{colorSpace:U,format:Z,type:K}=b;if(b.isCompressedTexture===!0||b.isVideoTexture===!0)return _;if(U!==Xo&&U!==yi)if(Ke.getTransfer(U)===ft){if(Z!==qt||K!==fn)Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Be("WebGLTextures: Unsupported texture color space:",U);return _}function re(b){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement)h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height;else if(typeof VideoFrame<"u"&&b instanceof VideoFrame)h.width=b.displayWidth,h.height=b.displayHeight;else h.width=b.width,h.height=b.height;return h}this.allocateTextureUnit=ae,this.resetTextureUnits=oe,this.getTextureUnits=xe,this.setTextureUnits=_e,this.setTexture2D=we,this.setTexture2DArray=Ae,this.setTexture3D=De,this.setTextureCube=Te,this.rebindTextures=Dt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ct,this.dispose=k}function jg(e,t){function n(i,s=yi){let r,a=Ke.getTransfer(s);if(i===fn)return e.UNSIGNED_BYTE;if(i===lo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===co)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Mh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return e.BYTE;if(i===vh)return e.SHORT;if(i===Cs)return e.UNSIGNED_SHORT;if(i===oo)return e.INT;if(i===Yn)return e.UNSIGNED_INT;if(i===bn)return e.FLOAT;if(i===sn)return e.HALF_FLOAT;if(i===bh)return e.ALPHA;if(i===Sh)return e.RGB;if(i===qt)return e.RGBA;if(i===xi)return e.DEPTH_COMPONENT;if(i===Nn)return e.DEPTH_STENCIL;if(i===Fr)return e.RED;if(i===ho)return e.RED_INTEGER;if(i===vi)return e.RG;if(i===uo)return e.RG_INTEGER;if(i===fo)return e.RGBA_INTEGER;if(i===Or||i===Br||i===zr||i===kr)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===po||i===mo||i===go||i===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xo||i===vo||i===yo||i===Mo||i===bo||i===Hr||i===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xo||i===vo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return r.COMPRESSED_R11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hr)return r.COMPRESSED_RG11_EAC;if(i===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Do)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===No)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===zo||i===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ho||i===Go||i===Gr||i===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===_i)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`;class Au{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Qg,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Os(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ru extends Un{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,u=null,p=null,c=null,m=null,x=typeof XRWebGLBinding<"u",R=new Au,g={},f=t.getContextAttributes(),S=null,w=null,v=[],y=[],E=new Ge,d=null,M=null,C=new Wt;C.viewport=new ht;let A=new Wt;A.viewport=new ht;let I=[C,A],P=new yl,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let de=v[ae];if(de===void 0)de=new Ls,v[ae]=de;return de.getTargetRaySpace()},this.getControllerGrip=function(ae){let de=v[ae];if(de===void 0)de=new Ls,v[ae]=de;return de.getGripSpace()},this.getHand=function(ae){let de=v[ae];if(de===void 0)de=new Ls,v[ae]=de;return de.getHandSpace()};function k(ae){let de=y.indexOf(ae.inputSource);if(de===-1)return;let we=v[de];if(we!==void 0)we.update(ae.inputSource,ae.frame,l||r),we.dispatchEvent({type:ae.type,data:ae.inputSource})}function Y(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",B);for(let ae=0;ae<v.length;ae++){let de=y[ae];if(de===null)continue;y[ae]=null,v[ae].disconnect(de)}D=null,N=null,R.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(S),c=null,p=null,u=null,i=null,w=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(E.width,E.height,!1),M!==null){let ae=M.camera;ae.fov=M.fov,ae.zoom=M.zoom,ae.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){if(s=ae,n.isPresenting===!0)Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){if(a=ae,n.isPresenting===!0)Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return p!==null?p:c},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",B),f.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(E),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let we={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),w=new rn(c.framebufferWidth,c.framebufferHeight,{format:qt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let we=null,Ae=null,De=null;if(f.depth)De=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=f.stencil?Nn:xi,Ae=f.stencil?_i:Yn;let Te={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Te),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new rn(p.textureWidth,p.textureHeight,{format:qt,type:fn,depthTexture:new Zn(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function B(ae){for(let de=0;de<ae.removed.length;de++){let we=ae.removed[de],Ae=y.indexOf(we);if(Ae>=0)y[Ae]=null,v[Ae].disconnect(we)}for(let de=0;de<ae.added.length;de++){let we=ae.added[de],Ae=y.indexOf(we);if(Ae===-1){for(let Te=0;Te<v.length;Te++)if(Te>=y.length){y.push(we),Ae=Te;break}else if(y[Te]===null){y[Te]=we,Ae=Te;break}if(Ae===-1)break}let De=v[Ae];if(De)De.connect(we)}}function se(ae,de){if(de===null)ae.matrixWorld.copy(ae.matrix);else ae.matrixWorld.multiplyMatrices(de.matrixWorld,ae.matrix);ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let{near:de,far:we}=ae;if(R.texture!==null){if(R.depthNear>0)de=R.depthNear;if(R.depthFar>0)we=R.depthFar}if(P.near=A.near=C.near=de,P.far=A.far=C.far=we,D!==P.near||N!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far;P.layers.mask=ae.layers.mask|6,C.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Ae=ae.parent,De=P.cameras;se(P,Ae);for(let Te=0;Te<De.length;Te++)se(De[Te],Ae);if(P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&ae.isPerspectiveCamera)M={camera:ae,fov:ae.fov,zoom:ae.zoom};X(ae,P,Ae)};function X(ae,de,we){if(we===null)ae.matrix.copy(de.matrixWorld);else ae.matrix.copy(we.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(de.matrixWorld);if(ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse),ae.isPerspectiveCamera)ae.fov=Zi*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(p===null&&c===null)return;return o},this.setFoveation=function(ae){if(o=ae,p!==null)p.fixedFoveation=ae;if(c!==null&&c.fixedFoveation!==void 0)c.fixedFoveation=ae},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(P)},this.getCameraTexture=function(ae){return g[ae]};let oe=null;function xe(ae,de){if(h=de.getViewerPose(l||r),m=de,h!==null){let we=h.views;if(c!==null)e.setRenderTargetFramebuffer(w,c.framebuffer),e.setRenderTarget(w);let Ae=!1;if(we.length!==P.cameras.length)P.cameras.length=0,Ae=!0;for(let We=0;We<we.length;We++){let ke=we[We],tt=null;if(c!==null)tt=c.getViewport(ke);else{let at=u.getViewSubImage(p,ke);if(tt=at.viewport,We===0)e.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(w)}let qe=I[We];if(qe===void 0)qe=new Wt,qe.layers.enable(We),qe.viewport=new ht,I[We]=qe;if(qe.matrix.fromArray(ke.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ke.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),We===0)P.matrix.copy(qe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Ae===!0)P.cameras.push(qe)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let We=u.getDepthInformation(we[0]);if(We&&We.isValid&&We.texture)R.init(We,i.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<we.length;We++){let ke=we[We].camera;if(ke){let tt=g[ke];if(!tt)tt=new Kr,g[ke]=tt;let qe=u.getCameraImage(ke);tt.sourceTexture=qe}}}}for(let we=0;we<v.length;we++){let Ae=y[we],De=v[we];if(Ae!==null&&De!==void 0)De.update(Ae,de,l||r)}if(oe)oe(ae,de);if(de.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:de});m=null}let _e=new uu;_e.setAnimationLoop(xe),this.setAnimationLoop=function(ae){oe=ae},this.dispose=function(){}}}var t_=new it,Cu=new He;Cu.set(-1,0,0,0,1,0,0,0,1);function n_(e,t){function n(g,f){if(g.matrixAutoUpdate===!0)g.updateMatrix();f.value.copy(g.matrix)}function i(g,f){if(f.color.getRGB(g.fogColor.value,ol(e)),f.isFog)g.fogNear.value=f.near,g.fogFar.value=f.far;else if(f.isFogExp2)g.fogDensity.value=f.density}function s(g,f,S,w,v){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(g,f);else if(f.isMeshLambertMaterial){if(r(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(g,f),p(g,f);else if(f.isMeshPhongMaterial){if(r(g,f),u(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(g,f),c(g,f),f.isMeshPhysicalMaterial)m(g,f,v)}else if(f.isMeshMatcapMaterial)r(g,f),x(g,f);else if(f.isMeshDepthMaterial)r(g,f);else if(f.isMeshDistanceMaterial)r(g,f),R(g,f);else if(f.isMeshNormalMaterial)r(g,f);else if(f.isLineBasicMaterial){if(a(g,f),f.isLineDashedMaterial)o(g,f)}else if(f.isPointsMaterial)l(g,f,S,w);else if(f.isSpriteMaterial)h(g,f);else if(f.isShadowMaterial)g.color.value.copy(f.color),g.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(g,f){if(g.opacity.value=f.opacity,f.color)g.diffuse.value.copy(f.color);if(f.emissive)g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.bumpMap){if(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===$t)g.bumpScale.value*=-1}if(f.normalMap){if(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===$t)g.normalScale.value.negate()}if(f.displacementMap)g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias;if(f.emissiveMap)g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform);if(f.specularMap)g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest;let S=t.get(f),{envMap:w,envMapRotation:v}=S;if(w){if(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Cu);g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio}if(f.lightMap)g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform);if(f.aoMap)g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform)}function a(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map)g.map.value=f.map,n(f.map,g.mapTransform)}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,S,w){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=w*0.5,f.map)g.map.value=f.map,n(f.map,g.uvTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function h(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,0.0001)}function p(g,f){if(f.gradientMap)g.gradientMap.value=f.gradientMap}function c(g,f){if(g.metalness.value=f.metalness,f.metalnessMap)g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=f.roughness,f.roughnessMap)g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform);if(f.envMap)g.envMapIntensity.value=f.envMapIntensity}function m(g,f,S){if(g.ior.value=f.ior,f.diffuseRoughness>0){if(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(f.sheen>0){if(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform);if(f.sheenRoughnessMap)g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform);if(f.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t)g.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)g.dispersion.value=f.dispersion;if(f.retroreflectivity>0)g.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform);if(f.iridescenceThicknessMap)g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(f.transmission>0){if(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap)g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=f.thickness,f.thicknessMap)g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap)g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform);if(f.specularIntensityMap)g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform)}function x(g,f){if(f.matcap)g.matcap.value=f.matcap}function R(g,f){let S=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function i_(e,t,n,i){let s={},r={};function a(S,w){let v=w.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,w){let v=s[S.id];if(v===void 0)x(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",g);let y=w.program;i.updateUBOMapping(S,y);let E=t.render.frame;if(r[S.id]!==E)h(S),r[S.id]=E}function l(S){let w=e.createBuffer(),{__size:v,usage:y}=S;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,v,y),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function h(S){let w=s[S.id],{uniforms:v,__cache:y}=S;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let E=0,d=v.length;E<d;E++){let M=v[E];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)u(M[C],E,C,y);else u(M,E,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(S,w,v,y){if(c(S,w,v,y)===!0){let{__offset:E,value:d}=S;if(Array.isArray(d)){let M=0;for(let C=0;C<d.length;C++){let A=d[C],I=R(A,!0);p(A,S.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,S.__data)}}function p(S,w,v){if(typeof S==="number"||typeof S==="boolean")w[v]=S;else if(S.isMatrix3)w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0;else if(ArrayBuffer.isView(S))w.set(S.subarray(0,w.length-v),v);else S.toArray(w,v)}function c(S,w,v,y){let E=S.value,d=w+"_"+v;if(Array.isArray(E)){if(y[d]===void 0)y[d]=[];let M=y[d],C=!1;for(let A=0;A<E.length;A++)if(m(E[A],M,A)===!0)C=!0;return C}return m(E,y,d)}function m(S,w,v){if(w[v]===void 0){if(typeof S==="number"||typeof S==="boolean")w[v]=S;else if(ArrayBuffer.isView(S))w[v]=S.slice();else w[v]=S.clone();return!0}else{let y=w[v];if(typeof S==="number"||typeof S==="boolean"){if(y!==S)return w[v]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(y.equals(S)===!1)return y.copy(S),!0}return!1}function x(S){let w=S.uniforms,v=0,y=16;for(let d=0,M=w.length;d<M;d++){let C=Array.isArray(w[d])?w[d]:[w[d]];for(let A=0,I=C.length;A<I;A++){let P=C[A],D=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(w[d])||Array.isArray(P.value),k=v;for(let B=0,se=D.length;B<se;B++){let X=D[B],oe=R(X,N),xe=v%y,_e=xe%oe.boundary,ae=xe+_e;if(v+=_e,ae!==0&&y-ae<oe.storage)v+=y-ae;if(B===0)k=v;v+=oe.storage}let Y=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Y((v-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let E=v%y;if(E>0)v+=y-E;return S.__size=v,S.__cache={},this}function R(S,w){let v={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")v.boundary=4,v.storage=4;else if(S.isVector2)v.boundary=8,v.storage=8;else if(S.isVector3||S.isColor)v.boundary=16,v.storage=12;else if(S.isVector4)v.boundary=16,v.storage=16;else if(S.isMatrix3)v.boundary=16,v.storage=48;else if(S.isMatrix4)v.boundary=16,v.storage=64;else if(S.isTexture)Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))v.boundary=16,v.storage=S.byteLength;else Oe("WebGLRenderer: Unsupported uniform value type.",S);if(w===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function g(S){let w=S.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function r_(){if(En===null)En=new pn(s_,16,16,vi,sn),En.name="DFG_LUT",En.minFilter=Tt,En.magFilter=Tt,En.wrapS=Nr,En.wrapT=Nr,En.generateMipmaps=!1,En.needsUpdate=!0;return En}class Rl{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:c=fn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=c,R=new Set([fo,uo,ho]),g=new Set([fn,Yn,Cs,_i,lo,co]),f=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,y=null,E=[],d=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,I=null,P=null,D=null,N=null;this._outputColorSpace=$n;let k=0,Y=0,B=null,se=-1,X=null,oe=new ht,xe=new ht,_e=null,ae=new Le(0),de=0,{width:we,height:Ae}=t,De=1,Te=null,Ve=null,We=new ht(0,0,we,Ae),ke=new ht(0,0,we,Ae),tt=!1,qe=new di,at=new $r,ut=!1,Fe=!1,Ze=new it,nt=new G,gt=new ht,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Dt(){return B===null?De:1}let z=n;function Jt(T,O){return t.getContext(T,O)}let st,yt,ve,ct,F,q,re,b,_,U,Z,K,le,ee,W,V,ue,Ee,L,te,ie,he,ge;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Fc}`);if(t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),z===null){if(z=Jt("webgl2",T),z===null)if(Jt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(T){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Be("WebGLRenderer: "+T.message),T}function H(){if(st=new g0(z),st.init(),ie=new jg(z,st),yt=new r0(z,st,e,ie),ve=new Jg(z,st),yt.reversedDepthBuffer&&p)ve.buffers.depth.setReversed(!0);P=z.createFramebuffer(),D=z.createFramebuffer(),N=z.createFramebuffer(),ct=new v0(z),F=new Fg,q=new Kg(z,st,ve,F,yt,ie,ct),re=new m0(C),b=new xf(z),he=new i0(z,b),_=new _0(z,b,ct,he),U=new M0(z,_,b,he,ct),Ee=new y0(z,yt,q),W=new a0(F),Z=new Ug(C,re,st,yt,he,W),K=new n_(C,F),le=new Bg,ee=new Vg(st),ue=new n0(C,re,ve,U,m,o),V=new Zg(C,U,yt),ge=new i_(z,ct,yt,ve),L=new s0(z,st,ct),te=new x0(z,st,ct),ct.programs=Z.programs,C.capabilities=yt,C.extensions=st,C.properties=F,C.renderLists=le,C.shadowMap=V,C.state=ve,C.info=ct}if(x!==fn)M=new S0(x,t.width,t.height,a,i,s);let ce=new Ru(C,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(T){if(T===void 0||T===De)return;De=T,this.setSize(we,Ae,!1)},this.getSize=function(T){return T.set(we,Ae)},this.setSize=function(T,O,ne=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(we=T,Ae=O,t.width=Math.floor(T*De),t.height=Math.floor(O*De),ne===!0)t.style.width=T+"px",t.style.height=O+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(we*De,Ae*De).floor()},this.setDrawingBufferSize=function(T,O,ne){if(we=T,Ae=O,De=ne,t.width=Math.floor(T*ne),t.height=Math.floor(O*ne),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===fn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,O,ne,J){if(T.isVector4)We.set(T.x,T.y,T.z,T.w);else We.set(T,O,ne,J);ve.viewport(oe.copy(We).multiplyScalar(Dt()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,O,ne,J){if(T.isVector4)ke.set(T.x,T.y,T.z,T.w);else ke.set(T,O,ne,J);ve.scissor(xe.copy(ke).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){ve.setScissorTest(tt=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){Ve=T},this.getClearColor=function(T){return T.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,ne=!0){let J=0;if(T){let j=!1;if(B!==null){let ye=B.texture.format;j=R.has(ye)}if(j){let ye=B.texture.type,Re=g.has(ye),Me=ue.getClearColor(),Se=ue.getClearAlpha(),{r:Ue,g:ze,b:Je}=Me;if(Re)f[0]=Ue,f[1]=ze,f[2]=Je,f[3]=Se,z.clearBufferuiv(z.COLOR,0,f);else S[0]=Ue,S[1]=ze,S[2]=Je,S[3]=Se,z.clearBufferiv(z.COLOR,0,S)}else J|=z.COLOR_BUFFER_BIT}if(O)J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(ne)J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(J!==0)z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),M!==null)M.dispose();ue.dispose(),le.dispose(),ee.dispose(),q.dispose(),F.dispose(),re.dispose(),U.dispose(),_.dispose(),he.dispose(),ge.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Xl),ce.removeEventListener("sessionend",ql),Qn.stop()};function Q(T){T.preventDefault(),Qo("WebGLRenderer: Context Lost."),A=!0}function pe(){Qo("WebGLRenderer: Context Restored."),A=!1;let T=ct.autoReset,O=V.enabled,ne=V.autoUpdate,J=V.needsUpdate,j=V.type;H(),ct.autoReset=T,V.enabled=O,V.autoUpdate=ne,V.needsUpdate=J,V.type=j}function fe(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let O=T.target;O.removeEventListener("dispose",me),Ie(O)}function Ie(T){ot(T),F.remove(T)}function ot(T){let O=F.get(T).programs;if(O!==void 0){if(O.forEach(function(ne){Z.releaseProgram(ne)}),T.isShaderMaterial||T.isNodeMaterial)Z.releaseShaderCache(T)}}this.renderBufferDirect=function(T,O,ne,J,j,ye){if(O===null)O=xt;let Re=j.isMesh&&j.matrixWorld.determinantAffine()<0,Me=hd(T,O,ne,J,j);ve.setMaterial(J,Re);let Se=ne.index,Ue=1;if(J.wireframe===!0){if(Se=_.getWireframeAttribute(ne),Se===void 0)return;Ue=2}let ze=ne.drawRange,Je=ne.attributes.position,Pe=ze.start*Ue,Ye=(ze.start+ze.count)*Ue;if(ye!==null)Pe=Math.max(Pe,ye.start*Ue),Ye=Math.min(Ye,(ye.start+ye.count)*Ue);if(Se!==null)Pe=Math.max(Pe,0),Ye=Math.min(Ye,Se.count);else if(Je!==void 0&&Je!==null)Pe=Math.max(Pe,0),Ye=Math.min(Ye,Je.count);let Mt=Ye-Pe;if(Mt<0||Mt===1/0)return;he.setup(j,J,Me,ne,Se);let pt,dt=L;if(Se!==null)pt=b.get(Se),dt=te,dt.setIndex(pt);if(j.isMesh)if(J.wireframe===!0)ve.setLineWidth(J.wireframeLinewidth*Dt()),dt.setMode(z.LINES);else dt.setMode(z.TRIANGLES);else if(j.isLine){let Nt=J.linewidth;if(Nt===void 0)Nt=1;if(ve.setLineWidth(Nt*Dt()),j.isLineSegments)dt.setMode(z.LINES);else if(j.isLineLoop)dt.setMode(z.LINE_LOOP);else dt.setMode(z.LINE_STRIP)}else if(j.isPoints)dt.setMode(z.POINTS);else if(j.isSprite)dt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(!st.get("WEBGL_multi_draw")){let{_multiDrawStarts:Nt,_multiDrawCounts:Ce,_multiDrawCount:Gt}=j,rt=Se?b.get(Se).bytesPerElement:1,ei=F.get(J).currentProgram.getUniforms();for(let Ut=0;Ut<Gt;Ut++)ei.setValue(z,"_gl_DrawID",Ut),dt.render(Nt[Ut]/rt,Ce[Ut])}else dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)dt.renderInstances(Pe,Mt,j.count);else if(ne.isInstancedBufferGeometry){let Nt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ce=Math.min(ne.instanceCount,Nt);dt.renderInstances(Pe,Mt,Ce)}else dt.render(Pe,Mt)};function Ct(T,O,ne,J){if(I!==null&&T.isNodeMaterial)I.setObject(J,T);if(ut===!0)W.setState(T,ne,!1);if(T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1)T.side=$t,T.needsUpdate=!0,ds(T,O,J),T.side=Ki,T.needsUpdate=!0,ds(T,O,J),T.side=kt;else ds(T,O,J)}this.compile=function(T,O,ne=null){if(ne===null)ne=T;if(I!==null)I.renderStart(T,O,ne);if(y=ee.get(ne),y.init(O),d.push(y),ne.traverseVisible(function(j){if(j.isLight&&j.layers.test(O.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}}),T!==ne)T.traverseVisible(function(j){if(j.isLight&&j.layers.test(O.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}});if(y.setupLights(),I!==null)I.updateLights(y.state.lightsArray);if(Fe=this.localClippingEnabled,ut=W.init(this.clippingPlanes,Fe),ut===!0)W.setGlobalState(this.clippingPlanes,O);if(I!==null)V.render(y.state.shadowsArray,ne,O);let J=new Set;if(T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let Me=ye[Re];Ct(Me,ne,O,j),J.add(Me)}else Ct(ye,ne,O,j),J.add(ye)}),y=d.pop(),I!==null)I.renderEnd();return J},this.compileAsync=function(T,O,ne=null){let J=this.compile(T,O,ne);return new Promise((j)=>{function ye(){if(J.forEach(function(Re){let Se=F.get(Re).currentProgram;if(Se===void 0||Se.isReady())J.delete(Re)}),J.size===0){j(T);return}setTimeout(ye,10)}if(st.get("KHR_parallel_shader_compile")!==null)ye();else setTimeout(ye,10)})};let us=null;function ld(T){if(us)us(T)}function Xl(){Qn.stop()}function ql(){Qn.start()}let Qn=new uu;if(Qn.setAnimationLoop(ld),typeof self<"u")Qn.setContext(self);this.setAnimationLoop=function(T){us=T,ce.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},ce.addEventListener("sessionstart",Xl),ce.addEventListener("sessionend",ql),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I!==null)I.renderStart(T,O);let ne=ce.enabled===!0&&ce.isPresenting===!0,J=M!==null&&(B===null||ne)&&M.begin(C,B);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(ce.enabled===!0&&ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(ce.cameraAutoUpdate===!0)ce.updateCamera(O);O=ce.getCamera()}if(T.isScene===!0)T.onBeforeRender(C,T,O,B);if(y=ee.get(T,d.length),y.init(O),y.state.textureUnits=q.getTextureUnits(),d.push(y),Ze.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)at.setFromArrayCamera(O);else qe.setFromProjectionMatrix(Ze,jo,O.reversedDepth);if(Fe=this.localClippingEnabled,ut=W.init(this.clippingPlanes,Fe),v=le.get(T,E.length),v.init(),E.push(v),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();if(Re!==null)Sa(Re,O,-1/0,C.sortObjects)}if(Sa(T,O,0,C.sortObjects),v.finish(),I!==null)I.updateLights(y.state.lightsArray);if(C.sortObjects===!0)v.sort(Te,Ve);if(Lt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Lt)ue.addToRenderList(v,T);if(this.info.autoReset===!0)this.info.reset();if(ut===!0)W.beginShadows();let j=y.state.shadowsArray;if(V.render(j,T,O),ut===!0)W.endShadows();if((J&&M.hasRenderPass())===!1){let Re=v.opaque,Me=v.transmissive;if(y.setupLights(),O.isArrayCamera){let Se=O.cameras;if(Me.length>0)for(let Ue=0,ze=Se.length;Ue<ze;Ue++){let Je=Se[Ue];$l(Re,Me,T,Je)}if(Lt)ue.render(T);for(let Ue=0,ze=Se.length;Ue<ze;Ue++){let Je=Se[Ue];Yl(v,T,Je,Je.viewport)}}else{if(Me.length>0)$l(Re,Me,T,O);if(Lt)ue.render(T);Yl(v,T,O)}}if(B!==null&&Y===0)q.updateMultisampleRenderTarget(B),q.updateRenderTargetMipmap(B);if(J)M.end(C);if(T.isScene===!0)T.onAfterRender(C,T,O);if(he.resetDefaultState(),se=-1,X=null,d.pop(),d.length>0){if(y=d[d.length-1],q.setTextureUnits(y.state.textureUnits),ut===!0)W.setGlobalState(C.clippingPlanes,y.state.camera)}else y=null;if(E.pop(),E.length>0)v=E[E.length-1];else v=null;if(I!==null)I.renderEnd()};function Sa(T,O,ne,J){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(O)}else if(T.isLight){if(y.pushLight(T),T.castShadow)y.pushShadow(T)}else if(T.isSprite){let Re=O.isArrayCamera?at:qe;if(!T.frustumCulled||T.intersectsFrustum(Re)){if(J)gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ze);let Me=U.update(T),Se=T.material;if(Se.visible)v.push(T,Me,Se,ne,gt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Re=O.isArrayCamera?at:qe;if(!T.frustumCulled||T.intersectsFrustum(Re)){let Me=U.update(T),Se=T.material;if(J){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();gt.copy(T.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();gt.copy(Me.boundingSphere.center)}gt.applyMatrix4(T.matrixWorld).applyMatrix4(Ze)}if(Array.isArray(Se)){let Ue=Me.groups;for(let ze=0,Je=Ue.length;ze<Je;ze++){let Pe=Ue[ze],Ye=Se[Pe.materialIndex];if(Ye&&Ye.visible)v.push(T,Me,Ye,ne,gt.z,Pe,O)}}else if(Se.visible)v.push(T,Me,Se,ne,gt.z,null,O)}}}let ye=T.children;for(let Re=0,Me=ye.length;Re<Me;Re++)Sa(ye[Re],O,ne,J)}function Yl(T,O,ne,J){let{opaque:j,transmissive:ye,transparent:Re}=T;if(y.setupLightsView(ne),ut===!0)W.setGlobalState(C.clippingPlanes,ne);if(J)ve.viewport(oe.copy(J));if(j.length>0)Zs(j,O,ne);if(ye.length>0)Zs(ye,O,ne);if(Re.length>0)Zs(Re,O,ne);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function $l(T,O,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let Pe=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new rn(1,1,{generateMipmaps:!0,type:Pe?sn:fn,minFilter:Mn,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ye=y.state.transmissionRenderTarget[J.id],Re=J.viewport||oe;ye.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();if(C.setRenderTarget(ye),C.getClearColor(ae),de=C.getClearAlpha(),de<1)C.setClearColor(16777215,0.5);if(C.clear(),Lt)ue.render(ne);let ze=C.toneMapping;C.toneMapping=yn;let Je=J.viewport;if(J.viewport!==void 0)J.viewport=void 0;if(y.setupLightsView(J),ut===!0)W.setGlobalState(C.clippingPlanes,J);if(Zs(T,ne,J),q.updateMultisampleRenderTarget(ye),q.updateRenderTargetMipmap(ye),st.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ye=0,Mt=O.length;Ye<Mt;Ye++){let pt=O[Ye],{object:dt,geometry:Nt,material:Ce,group:Gt}=pt;if(Ce.side===kt&&dt.layers.test(J.layers)){let rt=Ce.side;Ce.side=$t,Ce.needsUpdate=!0,Zl(dt,ne,J,Nt,Ce,Gt),Ce.side=rt,Ce.needsUpdate=!0,Pe=!0}}if(Pe===!0)q.updateMultisampleRenderTarget(ye),q.updateRenderTargetMipmap(ye)}if(C.setRenderTarget(Me,Se,Ue),C.setClearColor(ae,de),Je!==void 0)J.viewport=Je;C.toneMapping=ze}function Zs(T,O,ne){let J=O.isScene===!0?O.overrideMaterial:null;for(let j=0,ye=T.length;j<ye;j++){let Re=T[j],{object:Me,geometry:Se,group:Ue}=Re,ze=Re.material;if(ze.allowOverride===!0&&J!==null)ze=J;if(Me.layers.test(ne.layers))Zl(Me,O,ne,Se,ze,Ue)}}function Zl(T,O,ne,J,j,ye){if(I!==null&&j.isNodeMaterial)I.setObject(T,j);if(T.onBeforeRender(C,O,ne,J,j,ye),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(C,O,ne,J,T,ye),j.transparent===!0&&j.side===kt&&j.forceSinglePass===!1)j.side=$t,j.needsUpdate=!0,C.renderBufferDirect(ne,O,J,j,T,ye),j.side=Ki,j.needsUpdate=!0,C.renderBufferDirect(ne,O,J,j,T,ye),j.side=kt;else C.renderBufferDirect(ne,O,J,j,T,ye);T.onAfterRender(C,O,ne,J,j,ye)}function Jl(T){let O=0;for(let ne of T)if(ne.texture!==null)O++;return O}function ds(T,O,ne){if(O.isScene!==!0)O=xt;let J=F.get(T),j=y.state.lights,ye=y.state.shadowsArray,Re=j.state.version,Me=Z.getParameters(T,j.state,ye,O,ne,y.state.lightProbeGridArray),Se=Z.getProgramCacheKey(Me),Ue=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;let ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(J.envMap=re.get(T.envMap||J.environment,ze),J.envMapRotation=J.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ue===void 0)T.addEventListener("dispose",me),Ue=new Map,J.programs=Ue,J.programVariants=new Map;let Je=Ue.get(Se);if(Je!==void 0){if(J.currentProgram===Je&&J.lightsStateVersion===Re)return jl(T,Me),Je}else{if(Me.uniforms=Z.getUniforms(T),I!==null&&T.isNodeMaterial)I.build(T,ne,Me);T.onBeforeCompile(Me,C),Je=Z.acquireProgram(Me,Se),Ue.set(Se,Je),J.uniforms=Me.uniforms}let Pe=J.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Pe.clippingPlanes=W.uniform;if(jl(T,Me),J.needsLights=dd(T),J.lightsStateVersion=Re,J.needsLights)Pe.ambientLightColor.value=j.state.ambient,Pe.sunLights.value=j.state.sun,Pe.sunLightShadows.value=j.state.sunShadow,Pe.directionalLights.value=j.state.directional,Pe.directionalLightShadows.value=j.state.directionalShadow,Pe.spotLights.value=j.state.spot,Pe.spotLightShadows.value=j.state.spotShadow,Pe.rectAreaLights.value=j.state.rectArea,Pe.ltc_1.value=j.state.rectAreaLTC1,Pe.ltc_2.value=j.state.rectAreaLTC2,Pe.pointLights.value=j.state.point,Pe.pointLightShadows.value=j.state.pointShadow,Pe.hemisphereLights.value=j.state.hemi,Pe.sunShadowMatrix.value=j.state.sunShadowMatrix,Pe.sunShadowCascade.value=j.state.sunShadowCascade,Pe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pe.spotLightMatrix.value=j.state.spotLightMatrix,Pe.spotLightMap.value=j.state.spotLightMap,Pe.pointShadowMatrix.value=j.state.pointShadowMatrix;return J.numLightProbeGrids=Jl(y.state.lightProbeGridArray),J.currentProgram=Je,J.uniformsList=null,Je}function cd(T,O,ne,J,j){let ye=F.get(T),Re=ye.currentProgram.id+","+J+","+j,Me=ye.programVariants.get(Re);if(Me===void 0)Me=ds(T,O,ne),ye.programVariants.set(Re,Me);else ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=J,ye.toneMapping=j;return Me}function Kl(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function jl(T,O){let ne=F.get(T);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function hd(T,O,ne,J,j){if(O.isScene!==!0)O=xt;q.resetTextureUnits();let ye=O.fog,Re=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,Me=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ke.workingColorSpace,Se=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ue=re.get(J.envMap||Re,Se),ze=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Je=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Pe=!!ne.morphAttributes.position,Ye=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,pt=yn;if(J.toneMapped){if(B===null||B.isXRRenderTarget===!0)pt=C.toneMapping}let dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Nt=dt!==void 0?dt.length:0,Ce=F.get(J),Gt=y.state.lights;if(ut===!0){if(Fe===!0||T!==X){let _t=T===X&&J.id===se;W.setState(J,T,_t)}}let rt=!1,ei=!1;if(J.version===Ce.__version){if(Ce.needsLights&&Ce.lightsStateVersion!==Gt.state.version)rt=!0;else if(j.isBatchedMesh&&Ce.batching===!1)rt=!0;else if(!j.isBatchedMesh&&Ce.batching===!0)rt=!0;else if(j.isBatchedMesh&&Ce.batchingColor===!0&&j._colorsTexture===null)rt=!0;else if(j.isBatchedMesh&&Ce.batchingColor===!1&&j._colorsTexture!==null)rt=!0;else if(j.isInstancedMesh&&Ce.instancing===!1)rt=!0;else if(!j.isInstancedMesh&&Ce.instancing===!0)rt=!0;else if(j.isSkinnedMesh&&Ce.skinning===!1)rt=!0;else if(!j.isSkinnedMesh&&Ce.skinning===!0)rt=!0;else if(j.isInstancedMesh&&Ce.instancingColor===!0&&j.instanceColor===null)rt=!0;else if(j.isInstancedMesh&&Ce.instancingColor===!1&&j.instanceColor!==null)rt=!0;else if(j.isInstancedMesh&&Ce.instancingMorph===!0&&j.morphTexture===null)rt=!0;else if(j.isInstancedMesh&&Ce.instancingMorph===!1&&j.morphTexture!==null)rt=!0;else if(Ce.envMap!==Ue)rt=!0;else if(J.fog===!0&&Ce.fog!==ye)rt=!0;else if(Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==W.numPlanes||Ce.numIntersection!==W.numIntersection))rt=!0;else if(Ce.vertexAlphas!==ze)rt=!0;else if(Ce.vertexTangents!==Je)rt=!0;else if(Ce.morphTargets!==Pe)rt=!0;else if(Ce.morphNormals!==Ye)rt=!0;else if(Ce.morphColors!==Mt)rt=!0;else if(Ce.morphTargetsCount!==Nt)rt=!0;else if(Ce.numLightProbeGrids!==Jl(y.state.lightProbeGridArray))rt=!0;else if(Ce.outputColorSpace!==Me||Ce.toneMapping!==pt)ei=!0}else rt=!0,Ce.__version=J.version;let Ut=Ce.currentProgram;if(rt===!0||ei===!0){if(Ut=ei===!0?cd(J,O,j,Me,pt):ds(J,O,j),I&&J.isNodeMaterial)I.onUpdateProgram(J,Ut,Ce)}let Js=!1,zn=!1,ti=!1,et=Ut.getUniforms(),It=Ce.uniforms;if(ve.useProgram(Ut.program))Js=!0,zn=!0,ti=!0;if(J.id!==se)se=J.id,zn=!0;if(Js||X!==T){if(ve.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();et.setValue(z,"projectionMatrix",T.projectionMatrix),et.setValue(z,"viewMatrix",T.matrixWorldInverse);let wt=et.map.cameraPosition;if(wt!==void 0)wt.setValue(z,nt.setFromMatrixPosition(T.matrixWorld));if(yt.logarithmicDepthBuffer)et.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)et.setValue(z,"isOrthographic",T.isOrthographicCamera===!0);if(X!==T)X=T,zn=!0,ti=!0}if(Ce.needsLights){if(Gt.state.sunShadowMap.length>0)et.setValue(z,"sunShadowMap",Gt.state.sunShadowMap,q);if(Gt.state.directionalShadowMap.length>0)et.setValue(z,"directionalShadowMap",Gt.state.directionalShadowMap,q);if(Gt.state.spotShadowMap.length>0)et.setValue(z,"spotShadowMap",Gt.state.spotShadowMap,q);if(Gt.state.pointShadowMap.length>0)et.setValue(z,"pointShadowMap",Gt.state.pointShadowMap,q)}if(j.isSkinnedMesh){et.setOptional(z,j,"bindMatrix"),et.setOptional(z,j,"bindMatrixInverse");let _t=j.skeleton;if(_t){if(_t.boneTexture===null)_t.computeBoneTexture();et.setValue(z,"boneTexture",_t.boneTexture,q)}}if(j.isBatchedMesh){if(et.setOptional(z,j,"batchingTexture"),et.setValue(z,"batchingTexture",j._matricesTexture,q),et.setOptional(z,j,"batchingIdTexture"),et.setValue(z,"batchingIdTexture",j._indirectTexture,q),et.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null)et.setValue(z,"batchingColorTexture",j._colorsTexture,q)}let on=ne.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)Ee.update(j,ne,Ut);if(zn||Ce.receiveShadow!==j.receiveShadow)Ce.receiveShadow=j.receiveShadow,et.setValue(z,"receiveShadow",j.receiveShadow);if((J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null)It.envMapIntensity.value=O.environmentIntensity;if(It.dfgLUT!==void 0)It.dfgLUT.value=r_();if(zn){if(et.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights)ud(It,ti);if(ye&&J.fog===!0)K.refreshFogUniforms(It,ye);if(K.refreshMaterialUniforms(It,J,De,Ae,y.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let _t=w,wt=0;for(let mn of y.state.lightProbeGridArray){if(mn.texture===null)continue;_t.textures[wt]=mn.texture,_t.min[wt]=mn.boundingBox.min,_t.max[wt]=mn.boundingBox.max,_t.resolution[wt]=mn.resolution,_t.intensity[wt]=mn.intensity,wt++}for(let mn in _t)_t[mn].length=wt;It.probesSH.value=_t.textures,It.probesMin.value=_t.min,It.probesMax.value=_t.max,It.probesResolution.value=_t.resolution,It.probesIntensity.value=_t.intensity}qs.upload(z,Kl(Ce),It,q)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0)qs.upload(z,Kl(Ce),It,q),J.uniformsNeedUpdate=!1;if(J.isSpriteMaterial)et.setValue(z,"center",j.center);if(et.setValue(z,"modelViewMatrix",j.modelViewMatrix),et.setValue(z,"normalMatrix",j.normalMatrix),et.setValue(z,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let _t=J.uniformsGroups;for(let wt=0,mn=_t.length;wt<mn;wt++){let ec=_t[wt];ge.update(ec,Ut),ge.bind(ec,Ut)}}return Ut}function ud(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function dd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,O,ne){let J=F.get(T);if(J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1)J.__useRenderToTexture=!1;F.get(T.texture).__webglTexture=O,F.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let ne=F.get(T);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,ne=0){B=T,k=O,Y=ne;let J=null,j=!1,ye=!1;if(T){let Me=F.get(T);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,Me.__webglFramebuffer),oe.copy(T.viewport),xe.copy(T.scissor),_e=T.scissorTest,ve.viewport(oe),ve.scissor(xe),ve.setScissorTest(_e),se=-1;return}else if(Me.__webglFramebuffer===void 0)q.setupRenderTarget(T);else if(Me.__hasExternalTextures)q.rebindTextures(T,F.get(T.texture).__webglTexture,F.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&F.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(T)}}let Se=T.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)ye=!0;let Ue=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Ue[O]))J=Ue[O][ne];else J=Ue[O];j=!0}else if(T.samples>0&&q.useMultisampledRTT(T)===!1)J=F.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Ue))J=Ue[ne];else J=Ue;oe.copy(T.viewport),xe.copy(T.scissor),_e=T.scissorTest}else oe.copy(We).multiplyScalar(De).round(),xe.copy(ke).multiplyScalar(De).round(),_e=tt;if(ne!==0)J=P;if(ve.bindFramebuffer(z.FRAMEBUFFER,J))ve.drawBuffers(T,J);if(ve.viewport(oe),ve.scissor(xe),ve.setScissorTest(_e),j){let Me=F.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,ne)}else if(ye){let Me=O;for(let Se=0;Se<T.textures.length;Se++){let Ue=F.get(T.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Ue.__webglTexture,ne,Me)}}else if(T!==null&&ne!==0){let Me=F.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,ne)}se=-1};function Ql(T){let O=F.get(T);if(O.__readFormat!==T.format||O.__readType!==T.type)O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=yt.textureFormatReadable(T.format),O.__typeReadable=yt.textureTypeReadable(T.type);return O}if(this.readRenderTargetPixels=function(T,O,ne,J,j,ye,Re,Me=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0)Se=Se[Re];if(Array.isArray(Se))Se=Se[0];if(Se){let Ue=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Se);try{let ze=T.textures[Me],{format:Je,type:Pe}=ze;if(T.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+Me);let Ye=Ql(ze);if(Ye.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=T.width-J&&(ne>=0&&ne<=T.height-j))z.readPixels(O,ne,J,j,ie.convert(Je),ie.convert(Pe),ye)}finally{ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,O,ne,J,j,ye,Re,Me=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0)Se=Se[Re];if(Array.isArray(Se))Se=Se[0];if(Se)if(O>=0&&O<=T.width-J&&(ne>=0&&ne<=T.height-j)){let Ue=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Se);let ze=T.textures[Me],{format:Je,type:Pe}=ze;if(T.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+Me);let Ye=Ql(ze);if(Ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(O,ne,J,j,ie.convert(Je),ie.convert(Pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Lh(z,pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Mt),z.deleteSync(pt),ye}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,ne=0){let J=Math.pow(2,-ne),j=Math.floor(T.image.width*J),ye=Math.floor(T.image.height*J),Re=O!==null?O.x:0,Me=O!==null?O.y:0;q.setTexture2D(T,0),ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,Re,Me,j,ye),ve.unbindTexture()},this.copyTextureToTexture=function(T,O,ne=null,J=null,j=0,ye=0){let Re,Me,Se,Ue,ze,Je,Pe,Ye,Mt,pt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(ne!==null)Re=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Se=ne.isBox3?ne.max.z-ne.min.z:1,Ue=ne.min.x,ze=ne.min.y,Je=ne.isBox3?ne.min.z:0;else{let et=Math.pow(2,-j);if(Re=Math.floor(T.width*et),Me=Math.floor(T.height*et),T.isDataArrayTexture)Se=pt.depth;else if(T.isData3DTexture)Se=Math.floor(pt.depth*et);else Se=1;Ue=0,ze=0,Je=0}if(J!==null)Pe=J.x,Ye=J.y,Mt=J.z;else Pe=0,Ye=0,Mt=0;let dt=ie.convert(O.format),Nt=ie.convert(O.type),Ce;if(O.isData3DTexture)q.setTexture3D(O,0),Ce=z.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)q.setTexture2DArray(O,0),Ce=z.TEXTURE_2D_ARRAY;else q.setTexture2D(O,0),Ce=z.TEXTURE_2D;ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Gt=ve.getParameter(z.UNPACK_ROW_LENGTH),rt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=ve.getParameter(z.UNPACK_SKIP_PIXELS),Ut=ve.getParameter(z.UNPACK_SKIP_ROWS),Js=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,pt.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),ve.pixelStorei(z.UNPACK_SKIP_ROWS,ze),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Je);let zn=T.isDataArrayTexture||T.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let et=F.get(T),It=F.get(O),on=F.get(et.__renderTarget),_t=F.get(It.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let wt=0;wt<Se;wt++){if(zn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,F.get(T).__webglTexture,j,Je+wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,F.get(O).__webglTexture,ye,Mt+wt);z.blitFramebuffer(Ue,ze,Ue+Re,ze+Me,Pe,Ye,Pe+Re,Ye+Me,z.DEPTH_BUFFER_BIT,z.NEAREST)}ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||F.has(T)){let et=F.get(T),It=F.get(O);ve.bindFramebuffer(z.READ_FRAMEBUFFER,D),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let on=0;on<Se;on++){if(zn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.__webglTexture,j,Je+on);else z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,et.__webglTexture,j);if(ti)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.__webglTexture,ye,Mt+on);else z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,ye);if(j!==0)z.blitFramebuffer(Ue,ze,Ue+Re,ze+Me,Pe,Ye,Pe+Re,Ye+Me,z.COLOR_BUFFER_BIT,z.NEAREST);else if(ti)z.copyTexSubImage3D(Ce,ye,Pe,Ye,Mt+on,Ue,ze,Re,Me);else z.copyTexSubImage2D(Ce,ye,Pe,Ye,Ue,ze,Re,Me)}ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ti)if(T.isDataTexture||T.isData3DTexture)z.texSubImage3D(Ce,ye,Pe,Ye,Mt,Re,Me,Se,dt,Nt,pt.data);else if(O.isCompressedArrayTexture)z.compressedTexSubImage3D(Ce,ye,Pe,Ye,Mt,pt.width,pt.height,Se,dt,pt.data);else z.texSubImage3D(Ce,ye,Pe,Ye,Mt,Re,Me,Se,dt,Nt,pt);else if(T.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,ye,Pe,Ye,Re,Me,dt,Nt,pt.data);else if(T.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Pe,Ye,pt.width,pt.height,dt,pt.data);else z.texSubImage2D(z.TEXTURE_2D,ye,Pe,Ye,Re,Me,dt,Nt,pt);if(ve.pixelStorei(z.UNPACK_ROW_LENGTH,Gt),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),ve.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Js),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)z.generateMipmap(Ce);ve.unbindTexture()},this.initRenderTarget=function(T){if(F.get(T).__webglFramebuffer===void 0)q.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)q.setTextureCube(T,0);else if(T.isData3DTexture)q.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)q.setTexture2DArray(T,0);else q.setTexture2D(T,0);ve.unbindTexture()},this.resetState=function(){k=0,Y=0,B=null,ve.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}async function a_(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let h=0;h<t;h++)for(let u=0;u<t;u++){let p=(h*a.width+u)*4,c=s+(h*t+u)*4;i[c]=l[p],i[c+1]=l[p+1],i[c+2]=l[p+2],i[c+3]=n?l[p+t*4]:255}}async function Iu(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:w,value:v}=await o.read();if(w)break;if(l+v.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(v,l),l+=v.length,i(l/s.size*0.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let h=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,p=0,c=()=>i(0.7+ ++p/u*0.3),m={},x=[];for(let w of["ground","big","small"]){let v=s.tex[w],y=w==="big"&&t?v.size/2:v.size,E=new Uint8Array(y*y*4*v.files.length),d=new ts(E,y,y,v.files.length);d.colorSpace=$n,d.wrapS=d.wrapT=Qi,d.magFilter=Tt,d.minFilter=Mn,d.generateMipmaps=!0,d.anisotropy=n,m[w]=d,v.files.forEach((M,C)=>x.push(()=>a_(new Blob([a.subarray(M[0],M[0]+M[1])],{type:"image/webp"}),y,w!=="ground",E,y*y*4*C).then(c)))}await Promise.all(Array.from({length:6},async()=>{for(let w=x.shift();w;w=x.shift())await w()}));for(let w of["ground","big","small"])m[w].needsUpdate=!0;let R={},g={},f=new DataView(h),S=s.stride;for(let[w,v]of Object.entries(s.models))if(R[w]=v.parts.map((y)=>{let E=y.v[1],d=new Uint16Array(E*4),M=new Int8Array(E*4),C=new Float32Array(E*2),A=new Uint8Array(E*4);for(let P=0;P<E;P++){let D=(y.v[0]+P)*S;for(let N=0;N<3;N++)d[P*4+N]=f.getUint16(D+N*2,!0),M[P*4+N]=f.getInt8(D+8+N);C[P*2]=Ws.fromHalfFloat(f.getUint16(D+12,!0)),C[P*2+1]=Ws.fromHalfFloat(f.getUint16(D+14,!0)),A[P*4]=f.getUint8(D+7),A[P*4+1]=f.getUint8(D+11),A[P*4+2]=f.getUint8(D+16),A[P*4+3]=f.getUint8(D+17)+4*Math.round(f.getUint8(D+6)/255*63)}let I=new mt;return I.setAttribute("position",new vt(d,4,!0)),I.setAttribute("normal",new vt(M,4,!0)),I.setAttribute("aUv",new vt(C,2)),I.setAttribute("aInf",new vt(A,4)),I.setIndex(new vt(new Uint16Array(h,s.off[1]+y.i[0]*2,y.i[1]).slice(),1)),{g:I,arr:y.arr}}),v.a&&v.bones){let y=v.a[1],E=v.bones*3,d=new pn(new Uint16Array(h,s.off[2]+v.a[0]*2,E*y*4).slice(),E,y,qt,sn);d.needsUpdate=!0,g[w]=d}return{models:s.models,geo:R,bones:g,tex:m}}var Qe=null,Bn,pa,ma,Ys,Ti=!1;try{Ti=localStorage.getItem("gw-mute")==="1"}catch{}var Pu={};function ga(){if(Qe){if(Qe.state==="suspended")Qe.resume();return}try{Qe=new AudioContext,Bn=Qe.createGain(),Bn.gain.value=Ti?0:0.55,Bn.connect(Qe.destination),pa=Qe.createBuffer(1,Qe.sampleRate*2,Qe.sampleRate);let e=pa.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=Qe.createBufferSource(),n=Qe.createBiquadFilter(),i=Qe.createOscillator(),s=Qe.createGain();t.buffer=pa,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=0.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),ma=Qe.createGain(),ma.gain.value=0,t.connect(n).connect(ma).connect(Bn),t.start(),Ys=Qe.createGain(),Ys.gain.value=0,Ys.connect(Bn)}catch{Qe=null}}var Lu=()=>Qe?.state==="running";function Du(){if(Ti=!Ti,Qe)Bn.gain.value=Ti?0:0.55;try{localStorage.setItem("gw-mute",Ti?"1":"0")}catch{}}function Nu(e,t){if(!Qe||Qe.state!=="running")return;if(ma.gain.setTargetAtTime(e*0.5,Qe.currentTime,0.8),Ys.gain.setTargetAtTime(t,Qe.currentTime,0.3),t>0.1&&Math.random()<0.16)bt(Qe.currentTime,0.02+Math.random()*0.03,0.12+Math.random()*0.12,1800+Math.random()*2600,4,Ys)}function Et(e,t,n,i,s="sine",r=e){let a=Qe.createOscillator(),o=Qe.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.01),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Bn),a.start(t),a.stop(t+n+0.02)}function bt(e,t,n,i,s=1,r=Bn){let a=Qe.createBufferSource(),o=Qe.createBiquadFilter(),l=Qe.createGain();a.buffer=pa,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(0.0008,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+0.02)}function Cl(e,t,n){let i=Qe.createOscillator(),s=Qe.createGain(),r=Qe.createOscillator(),a=Qe.createGain();i.type="triangle",i.frequency.setValueAtTime(t*0.62,e),i.frequency.exponentialRampToValueAtTime(t,e+0.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*0.7,e+2),r.frequency.value=5.5,a.gain.value=t*0.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+0.4),s.gain.linearRampToValueAtTime(n*0.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Bn),i.start(e),i.stop(e+2.2)}var Kn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>Et(a,e+o*n,s,i,r)),o_={chop:0.1,pick:0.12,mine:0.1,hit:0.08,swing:0.1,bite:0.1,shot:0.08,eat:0.6};function Il(e){if(!Qe||Ti||Qe.state!=="running")return;let t=Qe.currentTime+0.005,n=0.9+Math.random()*0.2;if(t-(Pu[e]??-9)<(o_[e]??0.04))return;switch(Pu[e]=t,e){case"chop":bt(t,0.07,0.35,900*n,2),Et(170*n,t,0.08,0.22,"triangle",90);break;case"pick":bt(t,0.12,0.2,2600*n,1.5);break;case"mine":Et(1500*n,t,0.12,0.09,"triangle",1350),bt(t,0.04,0.2,3200,3);break;case"swing":bt(t,0.12,0.12,1500*n,1.2);break;case"hit":bt(t,0.08,0.4,600*n,1.5),Et(130*n,t,0.1,0.3,"triangle",70);break;case"bite":Et(190*n,t,0.16,0.13,"sawtooth",95),bt(t,0.1,0.18,800,1);break;case"hurt":Et(240*n,t,0.16,0.2,"square",120);break;case"kill":Et(280*n,t,0.3,0.16,"sawtooth",80);break;case"shot":bt(t,0.16,0.22,2600*n,1.4),Et(420,t,0.06,0.1,"triangle",210);break;case"gone":bt(t,0.5,0.35,380,0.7);break;case"eat":Et(330,t,0.05,0.06,"triangle");break;case"feed":case"build":Et(240*n,t,0.08,0.24,"square",130),bt(t,0.05,0.22,1500,2);break;case"crack":bt(t,0.1,0.35,700*n,2);break;case"crash":bt(t,0.5,0.6,420,0.7),Et(100,t,0.4,0.4,"sine",38);break;case"out":bt(t,0.9,0.3,3200,0.8);break;case"open":Kn(t,[523,659,784],0.08,0.14,0.5);break;case"upgrade":Kn(t,[392,523,659,784],0.09,0.15,0.6),bt(t,0.06,0.2,3000,3);break;case"up":Kn(t,[330,440,587],0.09,0.15,0.5);break;case"down":Kn(t,[294,247,196],0.16,0.2,0.5,"sawtooth");break;case"dawn":Kn(t,[294,370,440,587],0.22,0.12,1.4);break;case"lit":bt(t,1.2,0.5,700,0.6),Kn(t+0.1,[262,330,392,523,659],0.14,0.2,1.5);break;case"storm":bt(t,2.4,0.5,500,0.6);break;case"howl":Cl(t,520,0.13),Cl(t+0.7,610,0.09),Cl(t+1.3,450,0.08);break;case"roar":Et(110,t,1.3,0.5,"sawtooth",46),Et(83,t,1.4,0.4,"square",38),bt(t,1.3,0.5,320,0.7);break;case"charge":Et(150,t,0.4,0.2,"sawtooth",230);break;case"warn":Et(196,t,0.9,0.2,"sawtooth",392);break;case"frost":bt(t,0.45,0.45,2600,1.2),Et(1250,t,0.3,0.12,"triangle",420),Et(90,t,0.35,0.4,"sine",40);break;case"spit":bt(t,0.6,0.35,900,0.8);break;case"inhale":bt(t,1.1,0.4,500,0.6),Et(120,t,1.1,0.25,"sawtooth",260);break;case"flyby":bt(t,2.4,0.55,260,0.5),Et(95,t+0.6,1.8,0.45,"sawtooth",52);break;case"stomp":Et(70,t,0.6,0.8,"sine",28),bt(t,0.5,0.7,240,0.7);break;case"won":Kn(t,[392,494,587,784,587,784,988],0.17,0.2,1.2);break;case"lost":Kn(t,[330,294,247,196],0.35,0.2,0.9);break}}var _a=12,Pl=`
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
}`,Ll=`
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;function Uu(e,t,n,i,s){let r=e.models[t];return new Pt({side:kt,uniforms:{...i,uLo:{value:new G(...r.lo)},uExt:{value:new G(r.hi[0]-r.lo[0],r.hi[1]-r.lo[1],r.hi[2]-r.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]}},vertexShader:`${Pl}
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
      ${Ll}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${s.build?"if (vBuild < 0.) discard;":""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${s.leaf?".34":".45"}) discard;
        mediump vec3 c = t.rgb;
        ${s.leaf?"c *= .45 + c;":"if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`})}function Fu(e,t,n,i,s){return new Pt({vertexColors:!0,uniforms:{...e,uHide:{value:t}},vertexShader:`${Pl}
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
      }`,fragmentShader:`varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${Ll}
void main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`})}function Ou(){return new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60,vertexShader:"varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }"})}function Bu(e){let{data:t,width:n,height:i,depth:s}=e.tex.ground.image,r=n*i;return Array.from({length:s},(a,o)=>{let l=0,h=0,u=0,p=0;for(let c=0;c<r;c+=37,p++){let m=(o*r+c)*4;l+=t[m],h+=t[m+1],u+=t[m+2]}return new Le().setRGB(l/p/255,h/p/255,u/p/255,$n)})}function zu(e,t,n){let i=(s)=>(s.r+s.g+s.b)/3;return new Pt({uniforms:{...t,uGround:{value:e.tex.ground},uSlush:{value:n[6]??n[0]},uLum:{value:new Ge(i(n[0]),i(n[4]))}},vertexShader:`${Pl}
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
      ${Ll}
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
      }`})}function ku(){if(/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent))return!0;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),/mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(n)}catch{return!0}}var Dl=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function Nl(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let C of e)for(let A of[C.a,C.b])for(let I=0;I<3;I++){let P=Math.max(...C.r)*(I===2?Math.max(1,C.wide??1):1)+s+i*2;o[I]=Math.min(o[I],A[I]-P),l[I]=Math.max(l[I],A[I]+P)}o[1]=Math.max(o[1],-i*2);let h=10,u=new Float64Array(n*h);e.forEach((C,A)=>{let I=C.wide??1,P=C.b[0]-C.a[0],D=C.b[1]-C.a[1],N=(C.b[2]-C.a[2])/I;u.set([...C.a,P,D,N,1/(P*P+D*D+N*N||1),C.r[0],C.r[1]-C.r[0],1/I],A*h)});let p=(C,A,I)=>{let P=1e9;for(let N=0;N<n;N++){let k=N*h,Y=C-u[k],B=A-u[k+1],se=(I-u[k+2])*u[k+9],X=u[k+3],oe=u[k+4],xe=u[k+5],_e=(Y*X+B*oe+se*xe)*u[k+6];_e=_e<0?0:_e>1?1:_e;let ae=Y-X*_e,de=B-oe*_e,we=se-xe*_e,Ae=Math.sqrt(ae*ae+de*de+we*we)-u[k+7]-u[k+8]*_e;if(a[N]=Ae,Ae<P)P=Ae}let D=0;for(let N=0;N<n;N++)if(a[N]-P<s*6)D+=Math.exp((P-a[N])/s);return P-s*(Math.log(D)-0.2)+(r?r*Dl(C*1.4,A*2.6,I*2.6):0)},c=[0,1,2].map((C)=>Math.ceil((l[C]-o[C])/i/4)*4+1),[m,x,R]=c,g=new Float32Array(m*x*R),f=(C,A,I)=>(I*x+A)*m+C;for(let C=0;C<R;C+=4)for(let A=0;A<x;A+=4)for(let I=0;I<m;I+=4){let P=p(o[0]+(I+1.5)*i,o[1]+(A+1.5)*i,o[2]+(C+1.5)*i),D=Math.abs(P)<i*4.2+r;for(let N=C;N<Math.min(R,C+4);N++)for(let k=A;k<Math.min(x,A+4);k++)for(let Y=I;Y<Math.min(m,I+4);Y++)g[f(Y,k,N)]=D?p(o[0]+Y*i,o[1]+k*i,o[2]+N*i):P}let S={pos:[],nrm:[],col:[],part:[],idx:[]},w=new Int32Array(m*x*R).fill(-1),v=e.map((C)=>new Le(C.c)),y=new Le(t.belly??"#888"),E=new Le(t.back??"#888"),d=new Le;for(let C=0;C<R-1;C++)for(let A=0;A<x-1;A++)for(let I=0;I<m-1;I++){let P=0,D=0,N=0,k=0,Y=(Fe)=>g[f(I+(Fe&1),A+(Fe>>1&1),C+(Fe>>2))];for(let Fe=0;Fe<8;Fe++)for(let Ze of[1,2,4]){if(Fe&Ze)continue;let nt=Y(Fe),gt=Y(Fe|Ze);if(nt<0===gt<0)continue;let xt=nt/(nt-gt);P+=(Fe&1)+(Ze===1?xt:0),D+=(Fe>>1&1)+(Ze===2?xt:0),N+=(Fe>>2)+(Ze===4?xt:0),k++}if(!k)continue;let B=o[0]+(I+P/k)*i,se=o[1]+(A+D/k)*i,X=o[2]+(C+N/k)*i;w[f(I,A,C)]=S.pos.length/3,S.pos.push(B,Math.max(0,se),X);let oe=0,xe=0,_e=0;for(let Fe=0;Fe<8;Fe++){let Ze=Y(Fe);oe+=Fe&1?Ze:-Ze,xe+=Fe&2?Ze:-Ze,_e+=Fe&4?Ze:-Ze}let ae=Math.hypot(oe,xe,_e)||1;oe/=ae,xe/=ae,_e/=ae,S.nrm.push(oe,xe,_e),p(B,se,X);let de=0,we=0,Ae=0,De=0,Te=0,Ve=-1,We=0,ke=Math.min(...a),tt=new Map;for(let Fe=0;Fe<n;Fe++){let Ze=Math.exp((ke-a[Fe])/(s*0.8));if(Ze<0.01)continue;de+=Ze,we+=v[Fe].r*Ze,Ae+=v[Fe].g*Ze,De+=v[Fe].b*Ze;let nt=e[Fe];if(!nt.part){Te+=Ze;continue}let gt=nt.part+"|"+nt.pivot.join(),xt=(tt.get(gt)??0)+Ze;if(tt.set(gt,xt),xt>We)We=xt,Ve=Fe}d.setRGB(we/de,Ae/de,De/de);let qe=Math.min(1,Te/de+0.35);d.lerp(E,Math.max(0,xe-0.35)*0.85*qe).lerp(y,Math.max(0,-xe-0.1)*0.8*qe);let at=1+Dl(B*3.1+2,se*3.7,X*3.3)*0.16+Dl(B*0.9,se*1.3+1,X)*0.14,ut=1-Math.max(0,-xe)*0.22;if(S.col.push(d.r*at*ut,d.g*at*ut,d.b*at*ut),Ve<0)S.part.push(0,0,0,0);else{let Fe=e[Ve];S.part.push(...Fe.pivot,Fe.part+0.98*(We/(We+Te)))}}let M=(C,A,I,P,D)=>{if(C<0||A<0||I<0||P<0)return;if(D)S.idx.push(C,I,A,A,I,P);else S.idx.push(C,A,I,A,P,I)};for(let C=1;C<R-1;C++)for(let A=1;A<x-1;A++)for(let I=1;I<m-1;I++){let P=g[f(I,A,C)]<0;if(P!==g[f(I+1,A,C)]<0)M(w[f(I,A-1,C-1)],w[f(I,A,C-1)],w[f(I,A-1,C)],w[f(I,A,C)],!P);if(P!==g[f(I,A+1,C)]<0)M(w[f(I-1,A,C-1)],w[f(I,A,C-1)],w[f(I-1,A,C)],w[f(I,A,C)],P);if(P!==g[f(I,A,C+1)]<0)M(w[f(I-1,A-1,C)],w[f(I,A-1,C)],w[f(I-1,A,C)],w[f(I,A,C)],!P)}return S}function Hu(){let t=new Float32Array(16384).fill(0.5),n=new Uint8Array(65536),i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<2600;a++){let o=s()*128,l=s()*128,h=7+s()*14,u=s(),p=(s()-0.5)*0.5;for(let c=0;c<h;c++){let m=((l+c*p|0)&127)*128+((o+c|0)&127);t[m]+=(u-t[m])*0.6*Math.sin(c/h*Math.PI)}}for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,h=Math.floor(a/16),u=((o+h%2*8)%16-8)/8,p=a%16/16,c=Math.hypot(u,p*0.9);n[l*4]=t[l]*255,n[l*4+1]=Math.max(0,Math.min(1,c>0.98?0.12:0.35+(1-p)*0.5+(1-Math.abs(u))*0.12))*255,n[l*4+3]=255}let r=new pn(n,128,128,qt);return r.wrapS=r.wrapT=Qi,r.magFilter=Tt,r.minFilter=Mn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var xa=new Le,Ul=new it,c_=new Zt,Gu=new Vt;class Ai{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),h=new He;Gu.set(...r.rot??[0,0,0]),Ul.compose(new G(n,i,s),c_.setFromEuler(Gu),new G(...r.s??[1,1,1])),h.getNormalMatrix(Ul);let u=new G;xa.set(t);let p=1,c=this.pos.length/3;for(let m=0;m<o.count;m++)this.idx.push(c+m);for(let m=0;m<o.count;m++){if(u.fromBufferAttribute(o,m).applyMatrix4(Ul),r.jitter&&m%3===0)p=1+Math.sin(m*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(xa.r*p,xa.g*p,xa.b*p),this.mat.push(r.hide??0,r.glow??0),u.fromBufferAttribute(l,m).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z);let x=r.pivot??[0,0,0];this.part.push(x[0],x[1],x[2],r.part?r.part+0.98:0)}return this}skin(e,t){let n=this.pos.length/3,i=e.pos.length/3;for(let s of e.idx)this.idx.push(n+s);for(let[s,r]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let a of r)s.push(a);for(let s=0;s<i;s++)this.mat.push(t,0);return this}rod(e,t,n,i,s,r={}){let a=new G(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=a.length(),l=new Vt().setFromQuaternion(new Zt().setFromUnitVectors(new G(0,1,0),a.divideScalar(o)));return this.add(new Mi(i,n,o,7,5),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[l.x,l.y,l.z]})}box(e,t,n,i,s,r,a,o){return this.add(new Jn(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Mi(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Us(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Bs(e,e<0.07?8:12,e<0.07?6:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Fs(e,0),t,n,i,s,r)}build(){let e=new mt;return e.setAttribute("position",new je(this.pos,3)),e.setAttribute("color",new je(this.col,3)),e.setAttribute("aMat",new je(this.mat,2)),e.setAttribute("aPart",new je(this.part,4)),e.setAttribute("normal",new je(this.nrm,3)),e.setIndex(this.idx),e}}var Vu="#5e4128",h_="#6f747c",Xu="#e8eef7";function u_(e){let t=e.len/2,n=[],i=e.top-e.chest,s=e.hip-e.rump,[r,a,o]=e.head,l=(c,m,x,R,g,f={})=>n.push({a:c,b:m,r:[x,R],c:g,...f});if(l([t*0.82,i,0],[t*0.1,i-0.01,0],e.chest,e.chest*0.95,e.fur,{wide:e.wide}),l([t*0.1,i,0],[-t*0.5,s+e.rump-e.waist,0],e.chest*0.92,e.waist,e.fur,{wide:e.wide}),l([-t*0.45,s,0],[-t*0.9,s-0.01,0],e.rump,e.rump*0.88,e.fur,{wide:e.wide}),e.hump)l([t*0.75,e.top-e.hump*0.4,0],[t*0.3,e.top-e.hump*0.7,0],e.hump,e.hump*0.8,e.back,{wide:0.9});let h=[t*0.8,i+e.chest*0.3,0],u={part:3,pivot:h};l([t*0.8,i+e.chest*0.25,0],[r-o*0.5,a-o*0.1,0],e.neck[0],e.neck[1],e.fur,{...u,wide:e.neck[2]}),l([r-o*0.2,a,0],[r+o*0.45,a-o*0.08,0],o,o*0.82,e.fur,u),l([r+o*0.6,a-o*0.2,0],[r+o+e.snout,a-o*0.42,0],o*0.62,e.muzzle,e.face,u),l([r+o*0.3,a-o*0.6,0],[r+o*0.8+e.snout*0.8,a-o*0.42-e.muzzle*0.8,0],o*0.45,e.muzzle*0.62,e.belly,u);for(let c of[-1,1]){l([r+o*0.15,a-o*0.35,c*o*0.55],[r+o*0.5,a-o*0.35,c*o*0.4],o*0.5,o*0.35,e.fur,u);let m=c*e.stance,x=e.leg,R={part:c>0?1:2,pivot:[t*0.72,i,e.top*0.3]},g={part:c>0?2:1,pivot:[-t*0.72,s,e.hip*0.3]},f=e.bold??1;l([t*0.68,i+e.chest*0.25,m*0.95],[t*0.6,e.top*0.5,m],x*2.5*f,x*1.5,e.fur,R),l([t*0.6,e.top*0.5,m],[t*0.7,e.top*0.25,m],x*1.4,x,e.legs,R),l([t*0.7,e.top*0.25,m],[t*0.71,x*0.9,m],x*0.95,x*0.9,e.legs,R),l([t*0.71,x*0.75,m],[t*0.71+e.foot,x*0.6,m],x*1.05,x*0.8,e.legs,{...R,wide:1.15}),l([-t*0.72,s+e.rump*0.1,m*0.9],[-t*0.55,e.hip*0.5,m],x*3.1*f,x*1.7,e.fur,g),l([-t*0.55,e.hip*0.5,m],[-t*0.92,e.hip*0.29,m],x*1.55,x*0.95,e.legs,g),l([-t*0.92,e.hip*0.29,m],[-t*0.84,x*0.9,m],x*0.95,x*0.85,e.legs,g),l([-t*0.84,x*0.75,m],[-t*0.84+e.foot,x*0.6,m],x*1.05,x*0.8,e.legs,{...g,wide:1.15})}let p={part:4,pivot:[-t*0.9,s+e.rump*0.5,0]};for(let c=1;c<e.tail.length;c++){let[m,x,R]=e.tail[c-1],[g,f,S]=e.tail[c];l([-t-m,x,0],[-t-g,f,0],R,S,c>1?e.dark:e.back,p)}return n}var Ma=(e)=>({x:e.head[0],y:e.head[1],r:e.head[2],o:{part:3,hide:e.hide*0.5,pivot:[e.len*0.4,e.top-e.chest*0.7,0]}});function cs(e,t="#d9a441"){let n=new Ai().skin(Nl(u_(e),{cell:e.cell,blend:e.cell*0.72,shag:e.shag,belly:e.belly,back:e.back}),e.hide),{x:i,y:s,r,o:a}=Ma(e),o=i+r+e.snout+e.muzzle*0.75,l={...a,hide:0};n.ball(e.muzzle*0.8,"#0f0d0c",o,s-r*0.3,0,{...l,s:[0.8,0.75,1.1]});for(let h of[-1,1])n.ball(r*0.15,"#0d0b0a",i+r*0.8,s+r*0.3,h*r*0.58,l),n.ball(r*0.085,t,i+r*0.89,s+r*0.34,h*r*0.64,{...l,glow:0.7});return n}function hs(e,t,n,i,s,r=0.1){let{x:a,y:o,r:l,o:h}=Ma(t);for(let u of[-1,1])if(s)e.cone(i,n,8,t.fur,a-l*0.3,o+l*0.75+n*0.32,u*l*0.55,{...h,s:[0.55,1,1],rot:[u*0.22,0,r]}),e.cone(i*0.62,n*0.75,6,t.belly,a-l*0.3+i*0.3,o+l*0.75+n*0.26,u*l*0.57,{...h,s:[0.5,1,1],rot:[u*0.22,0,r]});else e.ball(i,t.fur,a-l*0.25,o+l*0.85,u*l*0.72,{...h,s:[0.55,n/i,1]}),e.ball(i*0.6,t.dark,a-l*0.25+i*0.32,o+l*0.85,u*l*0.74,{...h,s:[0.5,n/i,1]});return e}function Fl(e,t,n,i="#1d1916"){let s=t.len/2,r=t.leg;for(let a of[-1,1])for(let[o,l,h]of[[s*0.71,a>0?1:2,[s*0.72,t.top-t.chest,t.top*0.3]],[-s*0.84,a>0?2:1,[-s*0.72,t.hip-t.rump,t.hip*0.3]]])for(let u of[-1,0,1])e.cone(n*0.3,n,5,i,o+t.foot+r*0.75,n*0.32,a*t.stance+u*r*0.62,{part:l,pivot:h,rot:[0,0,-1.9]});return e}var Ol={fur:"#7f7e7d",dark:"#2f2f34",belly:"#cfcac0",back:"#34353b",legs:"#b0a899",face:"#a39d93",len:1,top:0.84,hip:0.81,chest:0.2,waist:0.135,rump:0.155,wide:0.8,neck:[0.17,0.12,0.85],head:[0.8,0.98,0.125],snout:0.15,muzzle:0.045,leg:0.042,foot:0.07,stance:0.115,tail:[[-0.06,0.74,0.05],[0.14,0.6,0.085],[0.3,0.4,0.075],[0.36,0.27,0.025]],cell:0.0377,shag:0.016,hide:1},ya={fur:"#54493f",dark:"#1f1a17",belly:"#6b5d50",back:"#332b26",legs:"#2a2420",face:"#71635a",len:1.02,top:0.86,hip:0.74,chest:0.29,waist:0.24,rump:0.21,wide:0.72,neck:[0.24,0.17,0.8],head:[0.8,0.6,0.165],snout:0.22,muzzle:0.07,leg:0.044,foot:0.045,stance:0.13,tail:[[-0.05,0.6,0.025],[0.06,0.48,0.016],[0.08,0.36,0.024]],hump:0.13,cell:0.0416,shag:0.02,hide:1.2},va={fur:"#4f4036",dark:"#241c18",belly:"#3a2f28",back:"#7b6857",legs:"#2f2620",face:"#94806c",len:1.5,top:1.24,hip:1.12,chest:0.4,waist:0.38,rump:0.36,wide:0.86,neck:[0.32,0.23,0.9],head:[1.16,1.12,0.23],snout:0.17,muzzle:0.085,leg:0.105,foot:0.15,stance:0.24,tail:[[-0.08,0.86,0.07],[0.02,0.8,0.05]],hump:0.22,cell:0.065,shag:0.026,hide:1.1,bold:0.95},Bl={...va,fur:"#b9c1cb",dark:"#5d6877",belly:"#8a95a5",back:"#e9eef4",legs:"#8b97a8",face:"#d3d9e0",shag:0.036,hump:0.27,chest:0.43},zl={fur:"#806a57",dark:"#43362c",belly:"#d8cbb8",back:"#5d4b3d",legs:"#6e5c4d",face:"#66564a",len:1,top:1.12,hip:1.1,chest:0.205,waist:0.17,rump:0.175,wide:0.78,neck:[0.15,0.085,0.8],head:[0.82,1.5,0.095],snout:0.15,muzzle:0.042,leg:0.033,foot:0.035,stance:0.105,tail:[[-0.05,1,0.04],[0.05,0.9,0.035]],cell:0.0351,shag:0.006,hide:0.7},Wu={fur:"#b9ad9b",dark:"#6d6153",belly:"#f1ece2",back:"#94876f",legs:"#cfc5b4",face:"#c4b8a5",len:0.36,top:0.29,hip:0.33,chest:0.085,waist:0.095,rump:0.12,wide:0.88,neck:[0.07,0.055,0.9],head:[0.27,0.37,0.068],snout:0.02,muzzle:0.03,leg:0.019,foot:0.05,stance:0.055,tail:[[-0.02,0.2,0.035],[0.02,0.24,0.045]],cell:0.01755,shag:0.004,hide:0.8};function d_(e){let{x:t,y:n,r:i,o:s}=Ma(ya),r={...s,hide:0};for(let a of[-1,1])e.cone(0.024,0.15,6,"#efe6cf",t+i+0.13,n-0.05,a*0.095,{...r,rot:[a*0.45,0,-0.15]});for(let a=0;a<17;a++){let o=a/16;e.cone(0.028,0.15-o*0.06,4,ya.dark,0.5-o*0.85,0.93-o*0.17,(a%2-0.5)*0.04,{rot:[(a%2-0.5)*0.5,0,0.75]})}return e}function f_(e){let{x:t,y:n,r:i,o:s}=Ma(zl),r={...s,hide:0};for(let l of[-1,1]){let h=(p,c,m)=>[t-i*0.3+p,n+i*0.8+c,l*(i*0.4+m)],u=[h(0,0,0),h(-0.1,0.17,0.12),h(-0.1,0.38,0.22),h(0.02,0.58,0.24)];for(let p=1;p<4;p++)e.rod(u[p-1],u[p],0.026-p*0.004,0.022-p*0.004,"#a98f68",r);for(let[p,c]of[[h(0,0.03,0.02),h(0.15,0.12,0.05)],[h(-0.1,0.18,0.12),h(0.08,0.3,0.16)],[h(-0.1,0.38,0.22),h(-0.17,0.56,0.27)]])e.rod(p,c,0.015,0.004,"#e0d0ae",r)}return e}function p_(e){for(let t=0;t<22;t++){let n=t/21,i=0.72-n*1.4,s=t%3-1;e.cone(0.05,0.26+t*7%5*0.06,5,t%2?"#bfe6ff":"#8fd0ff",i,1.3-n*0.16-Math.abs(s)*0.07,s*0.2,{rot:[s*0.6,0,0.55],glow:0.35})}return e}function m_(){let a=[],o=(x,R,g={})=>{for(let f=1;f<x.length;f++)a.push({a:[x[f-1][0],x[f-1][1],0],b:[x[f][0],x[f][1],0],r:[x[f-1][2],x[f][2]],c:R,...g})};o([[0.95,1.5,0.46],[0.3,1.45,0.54],[-0.5,1.38,0.42],[-1.1,1.36,0.34]],"#5b7b98",{wide:0.86});let l={part:3,pivot:[1,1.6,0]},h={part:4,pivot:[-1.1,1.4,0]},u=[[1.05,1.62,0.36],[1.5,1.98,0.25],[1.8,2.42,0.2],[2.12,2.72,0.18],[2.45,2.78,0.18]],p=[[-1.1,1.36,0.32],[-1.8,1.2,0.22],[-2.5,0.92,0.15],[-3.2,0.72,0.1],[-3.9,0.78,0.05]];o(u,"#5b7b98",l),o(p,"#5b7b98",h),o([[2.45,2.8,0.21],[2.72,2.74,0.17]],"#5b7b98",l),o([[2.7,2.74,0.15],[3.15,2.6,0.085]],"#5b7b98",{...l,wide:1.25}),o([[2.55,2.6,0.13],[3.02,2.42,0.06]],"#26384a",{...l,wide:1.2});for(let x of[-1,1]){a.push({a:[2.55,2.9,x*0.13],b:[2.8,2.84,x*0.12],r:[0.075,0.05],c:"#26384a",...l});for(let[R,g,f]of[[0.85,1,1],[-0.85,1.2,0]]){let S={part:7,pivot:[R,1.3,0]},w=x*0.46;for(let[v,y,E,d]of[[[R,1.35,w*0.85],[R-(f?0.16:-0.2),0.78,w*1.15],0.27*g,0.16],[[R-(f?0.16:-0.2),0.78,w*1.15],[R+(f?0.06:-0.24),0.34,w*1.12],0.15,0.1],[[R+(f?0.06:-0.24),0.34,w*1.12],[R,0.09,w*1.12],0.1,0.09],[[R,0.09,w*1.12],[R+0.24,0.07,w*1.12],0.11,0.075]])a.push({a:v,b:y,r:[E,d],c:"#5b7b98",...S})}}let c=new Ai().skin(Nl(a,{cell:0.0975,blend:0.05,belly:"#dbe7ee",back:"#2f4659"}),-1),m=(x,R,g,f)=>{for(let S=0;S<R;S++){let w=S/R*(x.length-1),v=Math.floor(w),y=w-v,[E,d,M]=x[v],[C,A,I]=x[v+1],P=Math.atan2(A-d,C-E)+(C>E?Math.PI/2:-Math.PI/2),D=M+(I-M)*y+g*0.36;c.cone(g*0.24,g,5,S%2?"#26384a":"#3f5a75",E+(C-E)*y+Math.cos(P)*D,d+(A-d)*y+Math.sin(P)*D,0,{...f,s:[1,1,0.45],rot:[0,0,P-Math.PI/2+0.45]})}};m(u,9,0.26,l),m([[0.95,1.5,0.44],[0.3,1.45,0.52],[-0.5,1.38,0.4],[-1.1,1.36,0.32]],9,0.36,{}),m(p,14,0.22,h);for(let x of[-0.5,0.5,0])c.cone(0.09,0.42,4,"#9fdcff",-4.02,0.8,x*0.3,{...h,s:[1,1,0.4],rot:[x*1.2,0,1.45],glow:0.3});for(let x of[-1,1]){c.rod([2.42,2.94,x*0.13],[2.02,3.16,x*0.24],0.07,0.045,"#d8d2c0",l).rod([2.02,3.16,x*0.24],[1.72,3.5,x*0.27],0.045,0.006,"#d8d2c0",l),c.rod([2.42,2.74,x*0.2],[2.12,2.72,x*0.4],0.04,0.005,"#d8d2c0",l),c.ball(0.05,"#9fdcff",2.8,2.86,x*0.17,{...l,glow:2.2});for(let y=0;y<5;y++)c.cone(0.02,0.09,4,"#f2eee2",2.78+y*0.085,2.53-y*0.026,x*(0.13-y*0.012),{...l,rot:[Math.PI,0,0]});for(let y of[0.85,-0.85])for(let E of[-1,0,1])c.cone(0.035,0.17,5,"#14191f",y+0.35,0.06,x*0.515+E*0.075,{part:7,pivot:[y,1.3,0],rot:[0,0,-1.85]});let R={part:x>0?5:6,pivot:[0.6,1.82,x*0.3]},g=(y,E,d)=>[0.6+y,1.82+E,x*(0.3+d)],f=g(-0.35,0.22,1.15),S=g(0.35,0.34,2.15),w=[g(0.05,0.2,4.3),g(-0.95,0.1,3.75),g(-1.6,0.05,2.75),g(-1.85,0,1.6),g(-1.75,-0.2,0.05)];c.rod(g(0,0,-0.1),f,0.13,0.085,"#5b7b98",{...R,hide:-1}).rod(f,S,0.085,0.06,"#5b7b98",{...R,hide:-1}).ball(0.09,"#5b7b98",...f,R).ball(0.075,"#5b7b98",...S,R),c.cone(0.045,0.24,5,"#d8d2c0",S[0]+0.1,S[1]+0.05,S[2],{...R,rot:[0,0,-1.1]}),w.slice(0,4).forEach((y)=>c.rod(S,y,0.045,0.012,"#5b7b98",R));let v=(y,E,d,M=1)=>{let I=new mt,P=[],D=(N,k)=>{let Y=N/5,B=k/7,se=1-0.2*M*Math.sin(B*Math.PI)*Y;return[0,1,2].map((X)=>y[X]+(E[X]+(d[X]-E[X])*B-y[X])*Y*se-(X===1?Math.sin(B*Math.PI)*Y*0.12*M:0))};for(let N=0;N<5;N++)for(let k=0;k<7;k++){let Y=D(N,k),B=D(N+1,k),se=D(N,k+1),X=D(N+1,k+1);P.push(...Y,...B,...se,...B,...X,...se,...Y,...se,...B,...B,...se,...X)}I.setAttribute("position",new je(P,3)),I.computeVertexNormals(),c.add(I,"#6f9dbd",0,0,0,{...R,hide:0.35})};for(let y=0;y<4;y++)v(S,w[y],w[y+1]);v(w[4],S,f,0),v(w[4],f,g(0,0,0),0)}return c}var qu={hare:()=>hs(cs(Wu,"#3a2a1c"),Wu,0.21,0.035,!0,0.4),deer:()=>f_(hs(cs(zl,"#2a1c12"),zl,0.2,0.06,!0,0.5)),wolf:()=>Fl(hs(cs(Ol,"#ffc24a"),Ol,0.2,0.075,!0),Ol,0.05),boar:()=>d_(hs(cs(ya,"#7a4a22"),ya,0.18,0.08,!0,0.5)),bear:()=>Fl(hs(cs(va,"#a8692e"),va,0.1,0.1,!1),va,0.1),boss:()=>p_(Fl(hs(cs(Bl,"#7fd4ff"),Bl,0.1,0.1,!1),Bl,0.13)),dragon:m_};function Yu(){let e=new Ai;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(0.13+t%3*0.02,h_,Math.cos(n)*0.52,0.07,Math.sin(n)*0.52,{rot:[t,t*2,0],jitter:0.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(0.055,0.075,0.72,7,Vu,Math.cos(n)*0.17,0.27,Math.sin(n)*0.17,{rot:[Math.sin(n)*0.75,0,-Math.cos(n)*-0.75],jitter:0.25})}return e.ball(0.3,"#2a1a12",0,0.03,0,{s:[1.3,0.25,1.3]})}function $u(){let e=new Ai;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*0.5)/7*6.283,s=0.48-t*0.045;e.box(0.44-t*0.03,0.27,0.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,0.14+t*0.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:0.35})}e.cyl(0.36,0.5,1.4,12,"#50555d",0,0.7,0),e.cyl(0.62,0.36,0.34,10,"#3c332c",0,1.52,0).cyl(0.66,0.66,0.07,10,"#8a6a3a",0,1.7,0).ball(0.5,"#1c1512",0,1.66,0,{s:[1,0.25,1]});for(let t=0;t<6;t++)e.cyl(0.05,0.06,0.8,6,Vu,Math.cos(t*1.05)*0.2,1.8,Math.sin(t*1.05)*0.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:0.2});for(let t=0;t<4;t++)e.ball(0.16,Xu,Math.cos(t*1.57+0.4)*0.62,0.05,Math.sin(t*1.57+0.4)*0.62,{s:[1.6,0.6,1.6]});return e}function kl(e){let t=new Ai().box(0.74,0.36,0.48,"#6b4526",0,0.2,0,{jitter:0.2});for(let i of[-0.27,0.27])t.box(0.08,0.38,0.5,"#8b8f97",i,0.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(0.76,0.13,0.5,"#7d5330",0,e?0.56:0.44,e?-0.3:0,{...n,jitter:0.2}),e)return t.box(0.64,0.02,0.38,"#1b120b",0,0.385,0);return t.box(0.1,0.14,0.05,"#d9a94a",0,0.36,0.26,{glow:0.5}).box(0.7,0.05,0.42,Xu,0,0.525,-0.02)}var Qu=`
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
    float sd = k < 5.5 ? 1. : -1., far = abs(p.z - aPart.z), a = mix(.62 + sin(ph * .4) * .05 - far * .1, sin(ph) * .5 + sin(ph - 1.1) * .13 * far + .1, w);
    vec2 r = vec2((p.z - aPart.z) * sd * mix(.6, 1., w), p.y - aPart.y);
    r = rot2(r, a); q.z = aPart.z + r.x * sd; q.y = aPart.y + r.y; q.x -= (1. - w) * far * .28;
    vec2 e = rot2(vec2(m.z * sd, m.y), a); m.z = e.x * sd; m.y = e.y;
  } else {
    float a = -.85 * w + sin(ph + aPart.x * 2. + sign(p.z) * 1.57) * .22 * (1. - w);
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}
vec3 hideUv() { return vec3(position.x * 1.15, (position.y + position.z) * 1.9, aMat.x); }
`,ed="{ vec3 pp = position; animate(pp, objectNormal); }",td="vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();",g_="{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }",Gl=`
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
}`,nd=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function Zu(e,t,n,i,s,r){let a=r?new rs({side:kt}):new zs({color:"#ffffff",specular:new Le(s.shine,s.shine,s.shine),shininess:34,side:kt}),o=e.models[t],l={uLo:{value:new G(...o.lo)},uExt:{value:new G(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(h)=>{if(Object.assign(h.uniforms,i,l),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
        vUpN = ${r?"vec3(0., 1., 0.)":"mat3(instanceMatrix) * objectNormal"};`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      uniform sampler2DArray uArr; uniform sampler2D uFog; uniform float uSize, uFogOn, uTime, uSnow; uniform vec4 uHaze;
      ${r?"":nd}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${s.leaf?".34":".45"}) discard;`),r)return;h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`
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
`+Gl)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class id{name;cap;n=0;meshes=[];mat4;team;anim;looks=[];constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new nn(new Float32Array(n*3),3),this.anim=new nn(new Float32Array(n*4),4),this.mat4=new nn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o={full:Zu(e,t,r.arr,i,s,!1),lite:Uu(e,t,r.arr,i,s)};this.looks.push(o);let l=new ns(a,o.full,1);l.instanceMatrix=this.mat4,l.customDepthMaterial=Zu(e,t,r.arr,i,s,!0),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.count=0,this.meshes.push(l)}}setLite(e){this.meshes.forEach((t,n)=>{t.material=this.looks[n][e?"lite":"full"]})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,h=0,u=s,p=s){if(this.n>=this.cap)return;let c=this.mat4.array,m=this.n*16,x=Math.cos(i)*s,R=Math.sin(i)*s;c[m]=x/s*p,c[m+1]=0,c[m+2]=-R/s*p,c[m+3]=0,c[m+4]=0,c[m+5]=u,c[m+6]=0,c[m+7]=0,c[m+8]=R,c[m+9]=0,c[m+10]=x,c[m+11]=0,c[m+12]=e,c[m+13]=t,c[m+14]=n,c[m+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,h)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var sd=Hu();function Ju(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uHide:{value:sd}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Qu).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":ed)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+td).replace("#include <color_vertex>",`vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <color_fragment>",`#include <color_fragment>
`+g_).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Gl)},e.customProgramCacheKey=()=>JSON.stringify(n)}class rd{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new nn(new Float32Array(t*3),3),this.anim=new nn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new ns(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,h=0,u=s,p=0){if(this.n>=this.cap)return;let c=this.mesh.instanceMatrix.array,m=this.n*16,x=Math.cos(i),R=Math.sin(i),g=Math.cos(p),f=Math.sin(p);c[m]=x*g*s,c[m+1]=f*s,c[m+2]=-R*g*s,c[m+3]=0,c[m+4]=-x*f*u,c[m+5]=g*u,c[m+6]=R*f*u,c[m+7]=0,c[m+8]=R*s,c[m+9]=0,c[m+10]=x*s,c[m+11]=0,c[m+12]=e,c[m+13]=t,c[m+14]=n,c[m+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,h),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Hl=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],Ku=/^(tree|bush|mine|rock|arrow)/,ju=1100,__=4;class Wl{canvas;renderer;scene=new Vr;camera=new Wt(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new ht(0.36,0.43,0.55,0)},uSunC:{value:new Le},uSkyC:{value:new Le},uGndC:{value:new Le},uFire:{value:_a},uGlow:{value:new G},uBig:{value:[0,1,2,3].map(()=>new ht)}};bigN=0;a;models={};things={};teams=en.map((e)=>new Le(e));white=new Le("#ffffff");size=64;target=new G(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;liteMat;grounds=[];groundLook=null;tones=[];shade=new Float32Array(1);mapDirty=!1;litAt=-1;near=[];blobs;blobN=0;rows=720;get lite(){return this.quality===0}wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new G(-99,0,0);puffs=[];pGeo=new mt;shots=[];snow;rings;ringN=0;bars;discs;warns;warnN=0;yaw=Math.PI/4;shake=0;constructor(e,t=!1){this.canvas=e;this.renderer=new Rl({canvas:e,antialias:!t,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$n,this.renderer.toneMapping=Ts,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fi,this.scene.background=new Le(0.03,0.04,0.055),this.scene.add(this.sky=new ta("#9fbbe8","#565a68",1.35)),this.sun=new ra("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target);for(let h=0;h<__;h++){let u=new Hs("#ff9a45",0,17,1.5);this.lamps.push(u),this.scene.add(u)}this.scene.add(this.glow=new Hs("#ffc48a",0,20,1.2)),this.uMat=new Qr({vertexColors:!0}),this.uDepth=new rs,Ju(this.uMat,this.u,{}),Ju(this.uDepth,this.u,{}),this.liteMat=Fu(this.u,sd,Qu,td,ed);for(let[h,u]of Object.entries(qu))this.things[h]=this.batch(u().build(),h==="dragon"?2:60);this.things.fire=this.batch(Yu().build(),40),this.things.beacon=this.batch($u().build(),8),this.things.chest=this.batch(kl(!1).build(),30),this.things.chestOpen=this.batch(kl(!0).build(),30);for(let[h,u]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(h,new vt(new Float32Array(ju*u),u).setUsage(Jo));let n=new Pt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),i=new Ns(this.pGeo,n);i.frustumCulled=!1,i.renderOrder=3,i.name="puffs",this.scene.add(i);let s=new mt,r=new Float32Array(7800);for(let h=0;h<r.length;h++)r[h]=Math.random();s.setAttribute("position",new vt(r,3));let a=new Pt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Ns(s,a),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let o=(h,u,p,c=!1)=>{let m=new ns(h,new Ds({transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,side:kt,blending:c?ws:mi}),p);return m.frustumCulled=!1,m.count=0,m.renderOrder=1,m.setColorAt(0,this.white),this.scene.add(m),m};this.rings=o(new ss(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.discs=o(new is(1,40).rotateX(-Math.PI/2),0.3,24),this.warns=o(new ss(0.93,1,44).rotateX(-Math.PI/2),0.95,24);for(let h of[this.discs,this.warns])h.material.depthTest=!1;this.blobs=o(new is(1,14).rotateX(-Math.PI/2),0.34,160),this.blobs.material=Ou(),this.blobs.renderOrder=0;let l=new aa;l.setAttribute("position",new je([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",new nn(new Float32Array(1200),4)),l.setAttribute("iBar",new nn(new Float32Array(600),2)),this.bars=new Yt(l,new Pt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e,this.tones=Bu(e);let t=(a,o,l)=>{let h=new id(e,a,o,this.u,l);this.models[a]=h;for(let u of h.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of Hl)t(a,8,n);let i={skin:!1,snow:0.85,relief:0.05,build:!0,shine:0.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?0.4:0.85});t("w1_wall",180,{...i,snow:0.35});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new rd(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((S)=>{if(S instanceof Yt)S.geometry.dispose()});this.root=new Xn,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(S,w)=>S>=0&&w>=0&&S<e&&w<e&&t[w*e+S]==="1";for(let S=0;S<o;S++)for(let w=0;w<o;w++){let v=w-a,y=S-a,E=ln(v/10,y/10,s+40)*1.9+ln(v/3.5,y/3.5,s+41)*0.32;for(let I of n){let P=Math.hypot(v-I.x,y-I.y);if(P<7)E=0.95+(E-0.95)*Math.max(0,Math.min(1,(P-3)/4))}let d=0;for(let[I,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(v+I,y+P))d++;if(d)E=d===4?0.02:0.3;let M=Math.max(0,-v,-y,v-e,y-e),C=Math.max(-v,-y,0)>=Math.max(v-e,y-e,0)?1.25:0.42,A=0.35+ln(v/4.2,y/4.2,s+3)*1.1+Math.abs(ln(v/1.7,y/1.7,s+4)-0.5)*0.7;this.h[S*o+w]=E+(M>1?Math.min(9,(M-1)*0.8)*A*C:0)}let h=new Float32Array(e*e);for(let[,S,w,v]of i)if(S===0){for(let y=-2;y<=2;y++)for(let E=-2;E<=2;E++)if(w+E>=0&&v+y>=0&&w+E<e&&v+y<e)h[(v+y)*e+w+E]+=0.16/(1+Math.hypot(E,y))}let u=new Float32Array(o*o*3),p=new Float32Array(o*o*4),c=new Float32Array(o*o*4),m=new Float32Array(o*o*4),x=this.tones.map((S)=>0.35+(S.r+S.g+S.b)/3);for(let S=0;S<o;S++)for(let w=0;w<o;w++){let v=w-a,y=S-a,E=S*o+w;u[E*3]=v,u[E*3+1]=this.h[E],u[E*3+2]=y;let d=this.h[S*o+Math.min(o-1,w+1)]-this.h[S*o+Math.max(0,w-1)],M=this.h[Math.min(o-1,S+1)*o+w]-this.h[Math.max(0,S-1)*o+w],C=Math.hypot(d,M)/2,A=0;for(let[Y,B]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(v+Y,y+B))A++;let I=ln(v/5.5,y/5.5,s+22)*0.65+ln(v/2,y/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(I-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(C-0.42)*5)),v>=0&&y>=0&&v<e&&y<e)P[4]=Math.min(1.1,Math.max(0,h[y*e+v]-0.42)*1.5);if(A===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(A)P[5]=0.55,P[6]=0.35;p.set(P.slice(0,4),E*4),c.set(P.slice(4),E*4);let N=x.map((Y,B)=>Math.pow(P[B]*Y,3.5)),k=N.reduce((Y,B)=>Y+B,0)-N[0]||0.000000001;for(let Y=1;Y<N.length;Y++){let B=this.tones[Y];m[E*4]+=B.r*N[Y]/k,m[E*4+1]+=B.g*N[Y]/k,m[E*4+2]+=B.b*N[Y]/k}m[E*4+3]=k/(k+N[0])}let R=new mt;R.setAttribute("position",new vt(u,3)),R.setAttribute("wA",new vt(p,4)),R.setAttribute("wB",new vt(c,4)),R.setAttribute("aOther",new vt(m,4));let g=[];for(let S=0;S<o-1;S++)for(let w=0;w<o-1;w++){let v=S*o+w;g.push(v,v+o,v+1,v+1,v+o,v+o+1)}R.setIndex(g),R.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let S of n)this.tread(S.x,S.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new pn(this.wear,e,e,Fr),this.wearTex.magFilter=this.wearTex.minFilter=Tt,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.groundLook?.full.dispose(),this.groundLook?.lite.dispose(),this.groundLook={full:this.groundMaterial(),lite:zu(this.a,this.u,this.tones)},this.grounds=[];for(let S=0;S<o-1;S+=18)for(let w=0;w<o-1;w+=18){let v=[],y=Math.min(o-1,w+18),E=Math.min(o-1,S+18),d=0;for(let A=S;A<E;A++)for(let I=w;I<y;I++){let P=A*o+I;v.push(P,P+o,P+1,P+1,P+o,P+o+1),d=Math.max(d,this.h[P],this.h[P+o+1])}let M=new mt;for(let A in R.attributes)M.setAttribute(A,R.attributes[A]);M.setIndex(v),M.boundingSphere=new Sn(new G((w+y)/2-a,d/2,(S+E)/2-a),Math.hypot(y-w,E-S,d)/2+0.5);let C=new Yt(M,this.lite?this.groundLook.lite:this.groundLook.full);C.receiveShadow=!0,C.renderOrder=0.5,this.grounds.push(C),this.root.add(C)}this.stones=[];let f=new Set(i.map(([,,S,w])=>w*e+S));for(let S=0;S<e*1.6;S++){let w=(E)=>ln(S*13.7+E*31.1,E*7.3+S*0.91,s+77),v=w(1)*e*1.3-e*0.15,y=w(2)*e*1.3-e*0.15;if(f.has((y|0)*e+(v|0))||l(v|0,y|0)||n.some((E)=>Math.hypot(E.x-v,E.y-y)<7))continue;this.stones.push({x:v,y,r:w(3)*6.3,k:S})}this.nodes.clear(),this.shade=new Float32Array(e*e);for(let[S,w,v,y]of i)if(this.nodes.set(S,{t:w,x:v,y}),w===0)this.cast(v,y,1);this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new pn(new Uint8Array(e*e*4),e,e,qt);for(let S=0;S<r.length;S++)if(r[S]==="1")this.fogCur[S]=0.5;this.mapDirty=!0,this.litAt=-1,this.fogTex.magFilter=this.fogTex.minFilter=Tt,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}cast(e,t,n){let i=this.size;for(let[s,r,a]of[[0,0,0.34],[1,-1,0.3],[0,-1,0.24],[1,0,0.14],[1,-2,0.14]])if(e+s>=0&&t+r>=0&&e+s<i&&t+r<i)this.shade[(t+r)*i+e+s]+=a*n;this.mapDirty=!0}bakeMap(){if(this.time-this.litAt<0.1&&this.litAt>=0)return;this.litAt=this.time;let e=this.fogTex.image.data,t=this.size;for(let n=0,i=1;n<t*t;n++,i+=4)e[i]=0;if(this.mapDirty){for(let n=0;n<t*t;n++)e[n*4+3]=Math.min(0.8,this.shade[n])*255;this.mapDirty=!1}for(let n=0;n<t*t;n++)e[n*4+2]=this.wear[n];for(let n of this.near.slice(0,10)){let s=n.power*(3+this.dark*13);for(let r=Math.max(0,Math.floor(n.z-10));r<=Math.min(t-1,n.z+10);r++)for(let a=Math.max(0,Math.floor(n.x-10));a<=Math.min(t-1,n.x+10);a++){let o=Math.hypot(a+0.5-n.x,r+0.5-n.z),l=Math.hypot(o,1.3);if(o>10)continue;let h=(r*t+a)*4+1,u=e[h]/255,p=s*Math.pow(l,-1.5)*(0.1+0.9*(1.3/l))*(1-(o/10)**2)/Math.PI;e[h]=Math.min(1,Math.sqrt(u*u+p/_a))*255}}this.fogTex.needsUpdate=!0}wearChanged(){if(this.wearTex&&!this.lite)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new zs({specular:new Le(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${nd}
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
`+Gl)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,h=this.h;return(h[a*n+r]*(1-o)+h[a*n+r+1]*o)*(1-l)+(h[(a+1)*n+r]*(1-o)+h[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;if(this.nodes.delete(e),t.t===0)this.cast(t.x,t.y,-1);return this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let h=i||e[l]?1:t[l]?0.5:0;if(s[l]!==h){let u=s[l];if(s[l]+=(h-u)*a,Math.abs(h-s[l])<0.01)s[l]=h;if(u<0.02&&s[l]>=0.02)o=!0;r[l*4]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let h=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,p=this.height(o,l);if(a.t===0){let c=u<0.68?"tree0":u<0.78?"tree1":"tree2",m=0.72+h*0.42;n[c].add(o+(h-0.5)*0.5,p-0.05,l+(u-0.5)*0.5,h*6.28,m,s,1,1,0,r%7,m*(0.9+u*0.3))}else if(a.t===1)n.bush.add(o,p-0.03,l,h*6.28,1.05+u*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,p-0.04,l,h*6.28,0.95+u*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!Ku.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.blobN=0,this.bigN=0;for(let e of this.u.uBig.value)e.w=0;this.discN=0,this.warnN=0,this.barN=0}discN=0;barN=0;mat4=new it;inView(e,t,n=0){let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=Hl[e%Hl.length],h=this.a.models[l].clips,[u,p]=h[r]??h.idle,c=(a%1+1)%1*p,m=Math.floor(c),x=this.height(t,n);if(this.blob(t,n,0.42),!o){this.models[l].add(t,x,n,-i,1.3,this.teams[s],u+m,u+(m+1)%p,c-m,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*0.6,x+0.22,n+Math.sin(i)*0.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1,h=0){let u=(e==="hare"?0.3:e==="bear"||e==="boss"?0.95:e==="dragon"?2.2:0.6)*l;if(u>0.9&&this.bigN<4)this.u.uBig.value[this.bigN++].set(t+h*0.6,n-h*0.9,u*1.1,0.55/(1+h*0.12));else this.blob(t,n,u);this.things[e].add(t,this.height(t,n)+h,n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){if(e!=="w1_wall")this.blob(t+0.2,n-0.2,e==="w1_post"?0.5:e==="tower"?1.2:1.9);this.models[e].add(t,this.height(t,n)-0.06,n,i,s,this.white,1,9,0,0,s,r)}blob(e,t,n){if(!this.lite||this.blobN>=this.blobs.instanceMatrix.count)return;let i=this.mat4.makeScale(n*1.25,1,n*1.25).setPosition(e,this.height(e,t)+0.1,t).elements;i[1]=(this.height(e+n,t)-this.height(e-n,t))*0.625,i[9]=(this.height(e,t+n)-this.height(e,t-n))*0.625,this.blobs.setMatrixAt(this.blobN++,this.mat4)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}warn(e,t,n,i){this.disc(e,t,n*i,"#ff3b20"),this.flat(this.warns,this.warnN++,e,this.height(e,t)+0.12,t,n,n,"#ff3b20")}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+0.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,this.paint.set(o))}paint=new Le;bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=ju)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,h=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*h,vz:Math.sin(l)*h,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r=0.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*0.12,h=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,p=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(h,p,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,h=a*2/2048*8,u=Math.round(e.x/h)*h,p=Math.round(e.z/h)*h;o.target.position.set(u,0,p),o.position.set(u-17,25,p+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new G;qt=new Zt;upv=new G(0,1,0);one=new G(1.6,1.6,1.6);big=new G(1.3,1.3,1.3);eu=new Vt;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.lite?Math.min(devicePixelRatio||1,this.rows/t):Math.min(devicePixelRatio||1,this.quality>1?2:1.4);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;for(let i in this.models)this.models[i].setLite(!t);for(let i in this.things)this.things[i].mesh.material=t?this.uMat:this.liteMat;if(this.groundLook)for(let i of this.grounds)i.material=t?this.groundLook.full:this.groundLook.lite;if(this.mapDirty=!0,this.litAt=-1,this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=nl.lerp;this.sun.intensity=i(i(3.7,0.75,e),0.7,n*0.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*0.6),this.sky.intensity=i(1.35,0.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(0.36,0.06,e),i(0.43,0.09,e),i(0.55,0.17,e),n*i(0.34,0.22,e)),this.snow.material.uniforms.uW.value=n>0.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n)*(this.lite?0.4:1))),this.glow.intensity=e*9,this.dark=e;let r=this.u,a=1/Math.PI;r.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*a),r.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity*a),r.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity*a)}dark=0;tint=new Le;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));if(this.near=n,this.lite){this.u.uFire.value=_a*(0.92+Math.sin(this.time*11)*0.05+Math.sin(this.time*17.3)*0.04);return}this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(0.9+Math.sin(this.time*11+s*2)*0.06+Math.sin(this.time*17.3+s)*0.05)})}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.u.uGlow.value.set(this.target.x,this.target.z,this.glow.intensity),this.lite&&this.fogTex)this.bakeMap();this.fillNodes();for(let n in this.models)if(!Ku.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN],[this.warns,this.warnN],[this.blobs,this.blobN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var Ri=(e,t,n)=>e+(t-e)*n,x_=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,v_=["idle","chop","pick","mine","attack","build","attack"],$s=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function ad(e,t){document.body.className="tv",Ne("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${sr.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let n=(F)=>{try{return localStorage.getItem(F)??""}catch{return""}},i=(F,q)=>{try{localStorage.setItem(F,q)}catch{}},s=["auto","flott","schoen"],r={auto:"automatisch",flott:"flüssig",schoen:"schön"},a=[432,540,648,720,900],o=[new URLSearchParams(location.search).get("bild")??"",n("glut.bild")].find((F)=>s.includes(F))??"auto",l=ku()||n("glut.schwach")==="1",h=o==="flott"||o==="auto"&&l,u=Math.max(0,a.indexOf(Number(n("glut.zeilen"))||720)),p=a.length-1,c=new Wl(Ne("#view"),h);function m(F){c.rows=a[u],c.setQuality(F),document.body.classList.toggle("lite",F===0),R=g=0}function x(){if(o=s[(s.indexOf(o)+1)%s.length],i("glut.bild",o),C)m(o==="flott"||o==="auto"&&l?0:1);ae()}let R=0,g=0,f=2;function S(F){if(F>3){R=g=0;return}if(R+=F,g++,R<(g<4?2.5:1.5))return;let q=R/g*1000,re=R>12;if(q>29)if(c.quality>0)if(o!=="schoen"){if(c.quality===1)i("glut.schwach","1");else f=1;m(c.quality-1)}else R=g=0;else if(u>0)p=u-1,u-=q>55&&u>1?2:1,i("glut.zeilen",String(a[u])),m(0);else R=g=0;else if(re)if(q<18&&c.quality===0&&u<p)u++,i("glut.zeilen",String(a[u])),m(0);else if(q<17.5&&c.quality<f&&c.quality===1)m(2);else R=g=0}let w=null,v=null,y=null,E=null,d=0,M=50,C=!1,A="",I="",P=!1,D=new Uint8Array(1),N=new Uint8Array(1),k=[],Y=new Map,B=new Map,se=[],X=null,oe=Ks({room:e,pid:t,watch:"1"},(F)=>{if(F.t==="lobby"){if(w=F,!F.running){if(v=y=E=null,C&&!P)xe()}ae()}else if(F.t==="world"){if(v=F,y=E=null,C)_e();ae()}else if(F.t==="s"){let q=performance.now();if(E)M=M*0.9+Math.min(200,q-d)*0.1;y=E??F,E=F,d=q,we(F)}});js(e).then((F)=>{I=F;let q=window.qrcode(0,"M");q.addData(F),q.make(),A=q.createSvgTag({cellSize:4,margin:2,scalable:!0}),ae()}),Iu("/g/glutwacht/world/",!0,4,(F)=>{Ne("#load i").style.width=F*100+"%"}).then((F)=>{if(c.setAssets(F),C=!0,Ne("#load").hidden=!0,m(h?0:1),v)_e();else xe();qe=performance.now(),requestAnimationFrame(nt)}).catch((F)=>{console.error(F),Ne("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function xe(){P=!0;let F=sc(si.klein.tiles,3,11),q=F.sites.map((re)=>re);c.loadMap(F.size,F.terrain.join(""),q,F.nodes.map((re,b)=>[b,re.t,re.x,re.y]),F.seed,""),c.u.uFogOn.value=0,c.target.set(F.sites[0].x,0,F.sites[0].y)}function _e(){let F=v;P=!1,c.u.uFogOn.value=1,c.loadMap(F.size,F.terrain,F.sites,F.nodes.map(([q,re])=>[q,re,q%F.size,Math.floor(q/F.size)]),F.seed,F.explored),D=new Uint8Array(F.size*F.size),N=Uint8Array.from(F.explored,(q)=>Number(q)),Y.clear(),B.clear(),se=[],X=null,Ne("#news").innerHTML="",c.target.set(F.sites[0].x,0,F.sites[0].y),ke.reset(F)}function ae(){let F=w,q=E?.over;if(Ne("#hud").hidden=!F?.running,Ne("#lobby").hidden=!!F?.running&&!q,document.body.classList.toggle("over",!!q),!F)return;if(k=F.people,q&&E?.result){let re=(_)=>Math.max(1,...E.result.map((U)=>U[_])),b=(_,U)=>`<td class="${_===re(U)?"top":""}">${_}</td>`;Ne("#lobby").innerHTML=`<div class="end"><h1>${q==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${q==="won"?"Urbär und Drache sind besiegt, alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${E.day}, ${Math.round(E.k/tc/60)} Minuten, ${E.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${E.result.map((_)=>`<tr><th><i style="background:${en[_.color]}"></i>${Ft(_.name)}</th>${b(_.wood,"wood")}${b(_.food,"food")}${b(_.stone,"stone")}${b(_.kills,"kills")}${b(_.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${Ft(F.people.find((_)=>_.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(F.running)return;Ne("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, haltet die Glut am Leben und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${F.people.map((re)=>`<li class="${re.on?"":"off"}" style="--c:${en[re.color]}"><i></i>${Ft(re.name)}</li>`).join("")}${F.people.length<8?`<li class="free">${F.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${F.people.length?`Karte ${si[F.size].label.split(",")[0].toLowerCase()}, Winter ${nr[F.mood].label.toLowerCase()}. ${Ft(F.people.find((re)=>re.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${A}<b>${Ft(F.code)}</b><small>${Ft(I.replace(/^https?:\/\//,"").replace(/\?.*/,""))}</small></aside>
      ${Lu()?"":'<button class="sound">Ton einschalten</button>'}<button class="look">Bild: ${r[o]}</button>`}window.addEventListener("pointerdown",()=>{ga(),setTimeout(ae,200)}),Ne("#lobby").addEventListener("click",(F)=>{if(F.target.closest(".look"))x()}),window.addEventListener("keydown",(F)=>{if(ga(),F.code==="KeyM")Du();if(F.code==="KeyB")x();if(F.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(F.code==="Enter"&&w&&(!w.running||E?.over))oe({t:"start"})}),ga();let de={v:""};function we(F){if(!v||!C)return;for(let q of F.tiles)N[q]=1;for(let q of F.gone)c.removeNode(q);if(F.tiles.length||F.gone.length)ke.touch(F.tiles,F.gone);for(let q of F.ev)De(q);for(let q of F.news){let re=document.createElement("p");re.textContent=q.text,re.className=q.tone,Ne("#news").append(re);while(Ne("#news").children.length>2)Ne("#news").firstElementChild.remove();setTimeout(()=>re.classList.add("bye"),5200),setTimeout(()=>re.remove(),6000)}if(F.over!==de.v)if(de.v=F.over,F.over)Il(F.over),setTimeout(ae,1800);else ae();if(F.k%4===0||F.ev.length)We(F)}let Ae=(F,q,re,b="")=>{let _=c.screen(q,1.6,re),U=document.createElement("span");U.className="float "+b,U.textContent=F,U.style.left=_.x+"px",U.style.top=_.y+"px",Ne("#tags").append(U),setTimeout(()=>U.remove(),1700)};function De([F,q,re,b,_]){Il(F);let U=(Z,K)=>{let le=null,ee=1.5;for(let[W,V]of Z){let ue=Math.hypot(V.x-q,V.y-re);if(K(W)&&ue<ee)ee=ue,le=V}if(le)le.flash=1};switch(F){case"chop":c.burst(q,re,6,[0.75,0.55,0.33],0.8,0.8),c.burst(q,re,5,[0.95,0.97,1],0.6,2.2);break;case"pick":c.burst(q,re,4,[0.35,0.5,0.25],0.6);break;case"mine":c.burst(q,re,7,[0.62,0.66,0.72],0.9);break;case"gone":c.burst(q,re,b===0?22:10,[0.93,0.96,1],1.5,1);break;case"hit":c.burst(q,re,7,[0.85,0.2,0.15],0.9,0.6),U(B,()=>!0);break;case"kill":c.burst(q,re,16,[0.9,0.93,1],1.3,0.4);break;case"hurt":U(Y,(Z)=>Z===b),c.burst(q,re,6,[0.9,0.25,0.18],0.9,0.9);break;case"shot":c.shoot(q,re,Number(b),Number(_),Math.max(0.12,Math.hypot(Number(b)-q,Number(_)-re)/22));break;case"loot":Ae(String(b),q,re);break;case"upgrade":Ae(String(b),q,re,"gut"),c.burst(q,re,24,[1,0.75,0.3],1.4,0.8);break;case"feed":c.burst(q,re,12,[1,0.6,0.2],1.1,0.4);break;case"build":case"crack":c.burst(q,re,8,[0.6,0.45,0.3],0.8);break;case"crash":c.burst(q,re,26,[0.5,0.38,0.26],1.7),c.shake=0.15;break;case"lit":c.burst(q,re,70,[1,0.62,0.2],3,1.8),c.shake=0.25;break;case"warn":se.push({x:q,y:re,r:Number(b),t:0,dur:Number(_)});break;case"flyby":X={x:q,y:re,t:0};break;case"frost":{let Z=Number(b),K=c.height(q,re),le=c.lite?12:26;se=se.filter((ee)=>Math.hypot(ee.x-q,ee.y-re)>0.3),c.shake=Math.max(c.shake,0.18);for(let ee=0;ee<le;ee++){let W=Math.random()*6.283,V=Math.sqrt(Math.random())*Z;c.puff(q+Math.cos(W)*V,K+0.15,re+Math.sin(W)*V,{vx:Math.cos(W)*1.6,vz:Math.sin(W)*1.6,vy:1.6+Math.random()*2.6,max:0.5+Math.random()*0.5,size:0.3+Math.random()*0.5,r:0.62,g:0.86,b:1,a:0.75})}break}case"stomp":se=se.filter((Z)=>Math.hypot(Z.x-q,Z.y-re)>0.6),c.shake=0.5;for(let Z=0;Z<40;Z++){let K=Z/40*6.283;c.puff(q+Math.cos(K)*1.5,c.height(q,re)+0.2,re+Math.sin(K)*1.5,{vx:Math.cos(K)*5,vz:Math.sin(K)*5,vy:1,max:0.7,size:0.45,r:0.9,g:0.94,b:1,a:0.8})}break;case"roar":c.shake=0.4;break;case"out":Ae("Feuer erloschen",q,re,"schlecht");for(let Z=0;Z<6;Z++)c.smoke(q,c.height(q,re)+0.4,re);break}}let Te={},Ve=(F,q)=>{if(Te[F]!==q)Te[F]=q,Ne(F).innerHTML=q};function We(F){Ve("#hud .stock",F.stock.map((_,U)=>`<span title="${tr[Ii[U]]}">${ii[U]}<b>${_}</b></span>`).join("")+`<span class="ember" title="Glut">${ms}<b>${F.embers}</b></span>`);let q=F.si.filter((_,U)=>v.sites[U].kind===1&&_[0]).length,re=v.sites.filter((_)=>_.kind===1).length;Ve("#hud .time b",F.boss?"Die letzte Nacht":`Tag ${F.day}${F.storm?", Schneesturm":F.night?", Nacht":F.clock>kn-20?", es dämmert":""}`),Ve("#hud .time p",F.boss?F.boss>1?"Besiegt den Frostdrachen":"Besiegt den Urbären":`Leuchtfeuer ${q} von ${re}`),Ne("#hud .day").style.setProperty("--day",kn/(kn+ir)*100+"%"),Ne("#hud .day i").style.left=(F.boss?98:F.clock/(kn+ir)*100)+"%",Ve("#hud .party",F.pl.map(([_,,,,U,Z,K,,le])=>{let ee=k[_]??E?.result?.[_];return`<li class="${le?"down":""}" style="--c:${en[ee?.color??0]}"><b>${Ft(ee?.name??"")}</b>${le?`<em>Am Boden, noch ${le} s</em>`:`<div class="mini ${U<30?"low":""}">${Qs}<i style="--v:${U}%;--k:#ef5a4c"></i></div><div class="mini ${Z<30?"low":""}">${er}<i style="--v:${Z}%;--k:#ff9a4a"></i></div><div class="mini ${K<30?"low":""}">${ii[1]}<i style="--v:${K}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let b=F.be.find((_)=>Pi[_[1]]==="boss"||Pi[_[1]]==="dragon");if(Ne("#hud .boss").hidden=!b,Ne("#hud").classList.toggle("fight",!!b),b)Ne("#hud .boss i").style.width=b[5]*100+"%",Ve("#hud .boss b",sr[Pi[b[1]]].name);Ve(".map figcaption",`${F.seen} % entdeckt`)}let ke=(()=>{let F=document.createElement("canvas"),q=F.getContext("2d"),re=Ne(".map canvas"),b=re.getContext("2d"),_=0,U="",Z=new Map,K,le=(ee)=>{let W=Z.get(ee),V=(ee*2654435761>>>0)%14,ue=!N[ee]?[30,41,46,255]:W===0?[62+V,92+V,80+V,255]:W===1?[176,84,74,255]:W===2?[116,124,134,255]:U[ee]==="1"?[138+V,188+V,212,255]:[214+V,221+V,222+V,255];K.data.set(ue,ee*4)};return{reset(ee){_=ee.size,U=ee.terrain,Z=new Map(ee.nodes),F.width=F.height=_,K=q.createImageData(_,_);for(let W=0;W<_*_;W++)le(W);q.putImageData(K,0,0)},touch(ee,W){for(let V of W)Z.delete(V);for(let V of[...ee,...W])le(V);q.putImageData(K,0,0)},draw(ee,W){let V=Math.round(re.clientWidth*Math.min(2,devicePixelRatio||1));if(!V)return;if(re.width!==V)re.width=re.height=V;let ue=V/(_*Math.SQRT2);b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,V,V),b.translate(V/2,V/2),b.scale(ue,ue),b.rotate(Math.PI/4),b.translate(-_/2,-_/2),b.imageSmoothingEnabled=!1,b.drawImage(F,0,0);let Ee=(ie,he)=>({x:V/2+(ie-he)*Math.SQRT1_2*ue,y:V/2+(ie+he-_)*Math.SQRT1_2*ue});b.setTransform(1,0,0,1,0,0);let L=V/100,te=(ie,he,ge,H,ce="#10191c")=>{let Q=Ee(ie,he);b.beginPath(),b.arc(Q.x,Q.y,ge*L,0,7),b.fillStyle=H,b.fill(),b.lineWidth=0.9*L,b.strokeStyle=ce,b.stroke()};v.sites.forEach((ie,he)=>{let[ge,H]=ee.si[he],ce=wa[ie.kind];if(!H||ce==="camp"||ce==="chest"&&ge)return;if(ce==="beacon"){if(!ge){let fe=Ee(ie.x,ie.y);b.beginPath(),b.arc(fe.x,fe.y,(3.4+W*0.9%1*5)*L,0,7),b.lineWidth=0.9*L,b.strokeStyle=`rgba(255,138,61,${1-W*0.9%1})`,b.stroke()}let Q=Ee(ie.x,ie.y),pe=3.4*L;b.beginPath(),b.moveTo(Q.x,Q.y-pe*1.35),b.lineTo(Q.x+pe,Q.y),b.lineTo(Q.x,Q.y+pe*1.1),b.lineTo(Q.x-pe,Q.y),b.closePath(),b.fillStyle=ge?"#ff8a3d":"#fff3dc",b.fill(),b.lineWidth=1.1*L,b.strokeStyle="#10191c",b.stroke()}else if(ce==="hut"){let Q=Ee(ie.x,ie.y),pe=2.6*L;b.beginPath(),b.moveTo(Q.x-pe,Q.y+pe),b.lineTo(Q.x-pe,Q.y-pe*0.2),b.lineTo(Q.x,Q.y-pe*1.3),b.lineTo(Q.x+pe,Q.y-pe*0.2),b.lineTo(Q.x+pe,Q.y+pe),b.closePath(),b.fillStyle=ge?"#ffb066":"#8a5a31",b.fill(),b.lineWidth=0.9*L,b.strokeStyle="#10191c",b.stroke()}else te(ie.x,ie.y,1.4,"#d9a94a")});for(let[,ie,he,ge,,H]of ee.st)if(Li[ie]==="fire")te(he,ge,1.6,H?"#ff8a3d":"#5b5552");for(let[ie,,,,,,,,he]of ee.pl){let ge=Y.get(ie);if(ge)te(ge.x,ge.y,2.3,he?"#5b5552":en[k[ie]?.color??0],"#ffffff")}}}})(),tt=(F,q,re,b,_,U,Z,K,le)=>{let ee=F.get(q);if(!ee||Math.hypot(ee.x-re,ee.y-b)>4)F.set(q,ee={x:re,y:b,dir:_,phase:0,walk:0,act:U,since:K,flash:0,seen:K});let W=Math.hypot(re-ee.x,b-ee.y),V=Z>0?W/Z:0;if(ee.walk+=(Math.min(1,V/1.6)-ee.walk)*Math.min(1,Z*10),ee.phase+=W*le,ee.x=re,ee.y=b,ee.dir=x_(ee.dir,_,Math.min(1,Z*14)),ee.act!==U)ee.act=U,ee.since=K;return ee.flash=Math.max(0,ee.flash-Z*6),ee.seen=K,ee},qe=performance.now(),at=0,ut=0,Fe=0,Ze=(F,q,re,b,_)=>{let U=c.height(F,q)+re,Z=c.lite?0.45:1,K=c.lite?1.3:1;for(let le=_*34*b*Z;le>0;le--)if(Math.random()<le){let ee=Math.random()*6.283,W=Math.random()*0.24*b,V=Math.random();c.puff(F+Math.cos(ee)*W,U,q+Math.sin(ee)*W,{vy:1.1+Math.random()*0.9*b,vx:0.12,max:0.45+Math.random()*0.35,size:(0.32+Math.random()*0.2)*b*K,grow:-0.32*b,r:1,g:0.38+V*0.45,b:0.08+V*0.18,a:0.75})}if(Math.random()<_*5)c.puff(F,U+0.4,q,{vx:0.4+Math.random()*0.5,vz:(Math.random()-0.5)*0.6,vy:1.8,max:1.6,size:0.05,grow:0.001,r:1,g:0.7,b:0.25,a:1});if(Math.random()<_*2.4)c.smoke(F,U+0.9*b,q,!0)};function nt(F){requestAnimationFrame(nt);let q=Math.max(0,(F-qe)/1000),re=Math.min(0.1,q),b=F/1000;if(qe=F,innerWidth!==ut||innerHeight!==Fe)ut=innerWidth,Fe=innerHeight,c.resize();if(S(q),c.beginFrame(),P)gt(re,b);else if(v&&y&&E)Lt(re,F,b);if(c.render(re),v&&E&&!P)ct(E)}function gt(F,q){let re=xt;c.mood(0.78,0.5,0),c.dist=19,c.target.x+=(re.x-4.5+Math.sin(q*0.09)*1.2-c.target.x)*0.02,c.target.z+=(re.y+3+Math.cos(q*0.07)*1.2-c.target.z)*0.02,c.thing("fire",re.x,re.y,0),Ze(re.x,re.y,0.25,1,F),c.fires([{x:re.x,z:re.y,y:1,power:1}]),c.model("a1_depot",re.x+2.4,re.y-2.6,0.5,1.2);let b=w?.people.filter((_)=>_.on)??[];b.forEach((_,U)=>{let Z=0.9+U/Math.max(4,b.length)*6.283,K=re.x+Math.cos(Z)*1.7,le=re.y+Math.sin(Z)*1.7;c.person(U,K,le,Z+Math.PI,_.color,"idle",q/4+U*0.3,!1),c.ring(K,le,0.42,en[_.color])})}let xt={x:si.klein.tiles/2,y:si.klein.tiles/2};function Lt(F,q,re){let b=y,_=E,U=Math.min(1.1,(q-d)/Math.max(20,M)),Z=v,K=_.boss?1:_.night?1-$s((_.clock-(kn+ir-9))/9)*0.6:Math.max($s((_.clock-(kn-16))/16),0.4*(1-$s(_.clock/9))*(_.day>1?1:0)),le=_.boss?0:Math.max(0,1-Math.abs(_.clock-(kn-9))/14,_.day>1?1-_.clock/14:0);Dt+=((_.storm?1:0)-Dt)*Math.min(1,F*0.8),c.mood(K,le,Dt);let ee=_.pl.filter((H)=>!H[8]),W=ee.length?ee:_.pl,V=1e9,ue=-1e9,Ee=1e9,L=-1e9;for(let[,H,ce]of W){let Q=H-ce,pe=H+ce;V=Math.min(V,Q),ue=Math.max(ue,Q),Ee=Math.min(Ee,pe),L=Math.max(L,pe)}if(W.length){let H=(V+ue)/2,ce=(Ee+L)/2,Q=Math.min(1,F*2.6);c.target.x+=((H+ce)/2-c.target.x)*Q,c.target.z+=((ce-H)/2+0.6-c.target.z)*Q;let pe=Math.max(17,12+(ue-V)*Math.SQRT1_2*1.15/Math.max(1,c.camera.aspect/1.4),12+(L-Ee)*Math.SQRT1_2*1.75,_.boss>1?27:_.boss?25:0);c.dist+=(pe-c.dist)*Math.min(1,F*1.4)}if(q-at>90){let H=Z.size,ce=(Q,pe,fe)=>{for(let me=Math.max(0,Math.floor(pe-fe));me<=Math.min(H-1,pe+fe);me++)for(let Ie=Math.max(0,Math.floor(Q-fe));Ie<=Math.min(H-1,Q+fe);Ie++)if(Math.hypot(Ie+0.5-Q,me+0.5-pe)<fe)D[me*H+Ie]=1};D.fill(0);for(let[,Q,pe,,,,,,fe]of _.pl)ce(Q,pe,fe?3:_.sight);_.si.forEach((Q,pe)=>{if(Q[0]&&Z.sites[pe].kind===1)ce(Z.sites[pe].x,Z.sites[pe].y,7)}),c.updateFog(D,N,at?(q-at)/1000:0.1),at=q}for(let H of _.pl){let ce=b.pl.find((us)=>us[0]===H[0])??H,Q=Math.hypot(ce[1]-H[1],ce[2]-H[2])>3,pe=Q?H[1]:Ri(ce[1],H[1],U),fe=Q?H[2]:Ri(ce[2],H[2],U),me=tt(Y,H[0],pe,fe,H[3],H[7],F,q,0.42),Ie=k[H[0]]?.color??0,ot=H[7],Ct=ot?v_[ot]:me.walk>0.25?"walk":"idle";if(c.person(H[0],pe,fe,me.dir,Ie,Ct,ot===5?re*1.6:ot?(q-me.since)/500:me.walk>0.25?me.phase:re/4+H[0]*0.3,H[8]>0),c.ring(pe,fe,0.46,me.flash>0.4?"#ffffff":en[Ie]),H[8]&&H[9]>0)c.bar(pe,1.2,fe,1.2,H[9],2);if(me.walk>0.4){if(c.tread(pe,fe,0.75,9),Math.random()<F*5)c.puff(pe,c.height(pe,fe)+0.08,fe,{vy:0.7,max:0.4,size:0.12,r:0.95,g:0.97,b:1,a:0.6})}if(K>0.5&&Math.random()<F*0.6)c.puff(pe,c.height(pe,fe)+1.25,fe,{vy:0.2,vx:0.15,max:1.1,size:0.1,grow:0.16,a:0.28})}if(_.k%10===0)c.wearChanged();for(let H of _.be){if(Pi[H[1]]==="dragon"){Jt(b.be.find((Ct)=>Ct[0]===H[0])??H,H,U,F,q,re);continue}let ce=b.be.find((Ct)=>Ct[0]===H[0])??H,Q=Ri(ce[2],H[2],U),pe=Ri(ce[3],H[3],U),fe=Pi[H[1]],me=fe==="boss",Ie=tt(B,H[0],Q,pe,H[4],H[6],F,q,fe==="bear"?3.6:me?2.2:fe==="hare"?9:5.2),ot=H[6]===1?Math.min(1,(q-Ie.since)/450):0;if(c.beast(fe,Q,pe,Ie.dir,Ie.phase+(Ie.walk<0.05?re*0.8:0),Ie.walk,ot,Ie.flash*0.75,me?1.75:1.12),H[5]<1&&!me)c.bar(Q,fe==="bear"?1.9:1.25,pe,fe==="bear"?1.4:0.9,H[5],1);if(H[6]===2&&Math.random()<F*30)c.puff(Q,c.height(Q,pe)+0.2,pe,{vy:1,max:0.6,size:0.3,r:0.95,g:0.97,b:1,a:0.7})}for(let H of[Y,B])for(let[ce,Q]of H)if(q-Q.seen>1500)H.delete(ce);se=se.filter((H)=>(H.t+=F)<H.dur+0.3);for(let H of se)c.warn(H.x,H.y,H.r,Math.min(1,H.t/H.dur));if(X){X.t+=F;let H=X.t/4.5,ce=(H-0.5)*44;if(H>1)X=null;else c.beast("dragon",X.x+ce*0.94,X.y+ce*0.34,0.347,re*5.5,1,0,0,1.15,6)}let te=[],ie=0,he=(H,ce)=>c.inView(H,ce,0.25),ge=new Set(_.st.filter((H)=>Li[H[1]]==="wall").map((H)=>`${Math.floor(H[2])},${Math.floor(H[3])}`));for(let[,H,ce,Q,pe,fe]of _.st){let me=Li[H];if(me==="fire"){let Ie=fe>0?0.55+Math.min(1,fe/90)*0.5:0;if(te.push({x:ce,z:Q,y:1.1,power:Ie}),!he(ce,Q))continue;if(c.thing("fire",ce,Q,ce),Ie){if(Ze(ce,Q,0.25,Ie,F),ie=Math.max(ie,Ie),fe<25)c.bar(ce,1.5,Q,0.9,fe/25,2)}}else if(he(ce,Q)){if(me==="tower")c.model("tower",ce,Q,0);else{c.model("w1_post",ce,Q,0,0.72);let Ie=Math.floor(ce),ot=Math.floor(Q);if(ge.has(`${Ie+1},${ot}`))c.model("w1_wall",ce+0.5,Q,0,0.95,1);if(ge.has(`${Ie},${ot+1}`))c.model("w1_wall",ce,Q+0.5,Math.PI/2,0.95,1)}if(pe<1)c.bar(ce,me==="tower"?4.2:1.7,Q,1,pe,0)}}if(Z.sites.forEach((H,ce)=>{let[Q,,pe]=_.si[ce],fe=wa[H.kind];if(fe==="camp"){if(he(H.x,H.y))c.model("a1_depot",H.x+3.1,H.y-2.2,0.5,1.1);return}if(fe==="beacon"&&Q)te.push({x:H.x,z:H.y,y:3.6,power:2});if(fe==="hut"&&Q)te.push({x:H.x+1.2,z:H.y+1.4,y:1,power:0.5});if(!N[Math.floor(H.y)*Z.size+Math.floor(H.x)]||!he(H.x,H.y))return;if(fe==="beacon"){if(c.thing("beacon",H.x,H.y,ce),Q||pe>0)Ze(H.x,H.y,1.75,Q?1.7:0.3+pe*0.7,F);if(pe>0&&!Q)c.bar(H.x,3,H.y,1.8,pe,2)}else if(fe==="hut"){if(c.model(ce%2?"a1_house":"a1_house2",H.x,H.y,0,1.15),Q&&Math.random()<F*2)c.smoke(H.x,c.height(H.x,H.y)+1.9,H.y)}else c.thing(Q?"chestOpen":"chest",H.x,H.y,Math.PI/4+ce%3*0.3)}),c.fires(te),Nu(0.12+K*0.12+Dt*0.7,ie*0.8),q-z>(c.lite?400:120))z=q,ke.draw(_,re)}let Dt=0,z=0;function Jt(F,q,re,b,_,U){let Z=Ri(F[2],q[2],re),K=Ri(F[3],q[3],re),le=Math.max(0,Ri(F[7],q[7],re)),ee=q[6]===3,W=tt(B,q[0],Z,K,q[4],q[6],b,_,1.6),V=$s(le*1.6),ue=q[6]===1?Math.min(1,(_-W.since)/700):ee?0.12+Math.sin(U*30)*0.02:0,Ee=le*4.4+(le>0.5?Math.sin(U*5.5-0.8)*0.18:0),L=1.15;c.beast("dragon",Z,K,W.dir,V>0.02?U*(q[7]<1?9:5.5):U*1.2+W.phase,V,ue,W.flash*0.6,1.15,Ee);let te=Math.cos(W.dir),ie=Math.sin(W.dir),he=Z+te*3.2*1.15,ge=K+ie*3.2*1.15,H=c.height(Z,K)+2.9324999999999997+Ee,ce=ee?$s((_-W.since)/1000):0;for(let Q=b*(ee?20+ce*90:5)*(c.lite?0.5:1);Q>0;Q--)if(Math.random()<Q){let pe=ee?3+ce*9:0.6,fe=W.dir+(Math.random()-0.5)*(ee?0.35:1);c.puff(he,H,ge,{vx:Math.cos(fe)*pe,vz:Math.sin(fe)*pe,vy:ee?-2.6*ce:-0.2,max:ee?0.75:0.9,size:0.16,grow:ee?1.1:0.25,r:0.66,g:0.88,b:1,a:ee?0.6:0.3})}}let st=(F,q)=>{let re=[],b=0;return{begin(){b=0},next(){let _=re[b];if(!_)_=document.createElement("div"),_.className=q,F.append(_),re.push(_);return b++,_.hidden=!1,_},end(){for(let _=b;_<re.length;_++)re[_].hidden=!0}}},yt=st(Ne("#tags"),"tag"),ve=st(Ne("#arrows"),"arrow");function ct(F){yt.begin(),ve.begin();let q=innerWidth,re=innerHeight,b=(_,U,Z,K)=>{let le=c.screen(_,1,U),ee=q*0.07,W=re*0.13;if(le.x>ee*0.6&&le.x<q-ee*0.6&&le.y>W*0.6&&le.y<re-W*0.6)return;let V={x:q/2,y:re/2},ue=le.x-V.x,Ee=le.y-V.y,L=Math.min((q/2-ee)/Math.abs(ue||1),(re/2-W*1.35)/Math.abs(Ee||1)),te=ve.next(),ie=V.x+ue*L,he=V.y+Ee*L;if(ie>q-re*0.42&&he>re*0.58)ie=q-re*0.45;if(te.style.transform=`translate(${ie}px, ${he}px)`,te.style.setProperty("--c",K),te.style.setProperty("--w",Math.atan2(Ee,ue)+"rad"),te.dataset.h!==Z)te.dataset.h=Z,te.innerHTML=`<i></i>${Z}`};for(let _ of F.pl){let U=Y.get(_[0]),Z=k[_[0]];if(!U||!Z)continue;let K=c.screen(U.x,_[8]?0.9:1.75,U.y),le=yt.next(),ee=_[8]?`${Z.name}: Hilfe!`:Z.name;if(le.style.transform=`translate(${K.x}px, ${K.y}px)`,le.style.setProperty("--c",en[Z.color]),le.classList.toggle("down",!!_[8]),le.textContent!==ee)le.textContent=ee;if(_[8])b(U.x,U.y,Ft(Z.name),"#ef5a4c")}F.si.forEach(([_,U],Z)=>{let K=v.sites[Z];if(K.kind===1&&U&&!_)b(K.x,K.y,ms,"#ff8a3d")}),yt.end(),ve.end()}window.glut={scene:c,pace:S,get s(){return E}}}var Ci=new URLSearchParams(location.search),jn=(Ci.get("room")??"").toUpperCase();if(!/^[A-Z0-9]{4}$/.test(jn))jn="";var Vl=(Ci.get("name")??fs.get("gw-name")??"").trim().slice(0,14),od=Ci.get("pid")??Ci.get("partyPid")??fs.get("gw-pid")??ps(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!Ci.has("pid")&&!Ci.has("partyPid"))fs.set("gw-pid",od);function ba(e,t,n=Vl){let i=new URL(location.href);if(i.searchParams.set("room",e),t)i.searchParams.set("watch","1");if(n&&!t)i.searchParams.set("name",n),fs.set("gw-name",n);if(history.replaceState(null,"",i),t)ad(e,"tv"+ps(10,"abcdefghijkmnpqrstuvwxyz"));else ic(e,od,n)}if(Ci.get("watch")==="1")ba(jn||ps(4),!0);else if(jn&&Vl)ba(jn,!1);else document.body.className="pad",Ne("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    ${jn?"":`<button type="button" class="go" id="tv">Dieses Gerät ist der Fernseher</button><p class="or">oder mit dem Handy mitspielen</p>
    <label>Raumcode vom Fernseher<input name="code" maxlength="4" autocapitalize="characters" autocomplete="off" required pattern="[A-Za-z0-9]{4}"></label>`}
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${Ft(Vl)}" required></label>
    <button class="${jn?"go":""}">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Ne("#tv")?.addEventListener("click",()=>ba(ps(4),!0)),Ne("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)ba(jn||String(t.get("code")).toUpperCase(),!1,n)});
