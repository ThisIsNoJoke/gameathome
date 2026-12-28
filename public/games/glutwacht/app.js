var $t=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Ne=(e)=>document.querySelector(e),ds={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},ba=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function Js(e,t){let n,i=()=>{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),n.onopen=()=>{Ne("#net").hidden=!0},n.onmessage=(s)=>t(JSON.parse(s.data)),n.onclose=()=>{Ne("#net").hidden=!1,setTimeout(i,1000)}};return i(),(s)=>{if(n.readyState===1)n.send(JSON.stringify(s))}}async function Ks(e){let t=await fetch("/api/info").then((i)=>i.json()).catch(()=>null),n=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${n&&t?.advertisedHost?t.advertisedHost:location.host}${e}`}var ni=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,ii=[ni('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),ni('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),ni('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),ni('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>')],fs=ni('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),js=ni('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),Qs=ni('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var nc=20;var en=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Ii=["wood","food","stone","fur"],er={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell"},si={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},tr={mild:{label:"Mild",beasts:0.65,damage:0.65,cold:0.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},kn=105,nr=65;var ri={tree:0,bush:1,mine:2};var ir={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:0.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:0.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:0.3,rest:0.9,radius:0.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:0.5,rest:1.2,radius:0.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:0.65,rest:1.3,radius:0.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:850,speed:2.7,damage:26,reach:2.3,windup:0.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"},dragon:{hp:1400,speed:1.9,damage:24,reach:2.9,windup:0.75,rest:1.1,radius:1.3,shy:!1,notice:99,loot:{},name:"Rauhgrimm, der Frostdrache"}},Pi=Object.keys(ir);var ai={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{wood:12,stone:8},hp:260}},Li=Object.keys(ai);var Sa={blade:{name:"Klingen",text:"Alle schlagen härter zu.",costs:[{stone:6,wood:4},{stone:12,fur:3},{stone:20,fur:6}]},coat:{name:"Pelzmäntel",text:"Alle frieren langsamer.",costs:[{fur:7},{fur:16}]},bow:{name:"Bögen",text:"Alle können schießen.",costs:[{wood:10,fur:2},{wood:14,stone:10}]}},ic=Object.keys(Sa),Ea=["camp","beacon","hut","chest"];var wa=(e,t)=>Ii.every((n)=>e[n]>=(t[n]??0));var sr=(e)=>{try{navigator.vibrate?.(e)}catch{}};function sc(e,t){let n=null,i=null,s="",r="",a=null,o={x:0,y:0,a:!1,b:!1},l=new Set;document.body.className="pad";let c=Js({pid:e,name:t},(M)=>{if(M.t==="lobby"){if(n=M,!M.running)i=null;h()}else if(M.t==="hand"){let I=i?.over;if(i=M,M.buzz)sr(M.buzz===3?[200,80,300]:M.buzz===2?[40,40,40]:55);if(s!=="play"||M.over!==(I??""))h();else p()}else if(M.t==="say")if(M.ok){if(sr(30),g(!1),a&&Ne("#again"))Ne("#again").textContent="+ "+ai[a].name,Ne("#again").dataset.build=a,Ne("#again").hidden=!1}else b(M.text)});Ks("/").then((M)=>{if(r=M,s==="lobby")h()});let u=(M,I)=>`<span class="cost">${Ii.map((T,P)=>M[T]?`<i class="${I[T]<M[T]?"short":""}" title="${er[T]}">${ii[P]}${M[T]}</i>`:"").join("")}</span>`;function h(){let M=n;if(!M)return;let I=M.you<0,T=!!i?.over;if(M.running&&!I&&!T){if(s!=="play")f();p();return}s="lobby",w();let P=(L,N,B)=>`<div class="pick">${Object.keys(N).map((q)=>`<button data-set="${L}" data-v="${q}" aria-pressed="${q===B}">${N[q].label}</button>`).join("")}</div>`;Ne("#ui").innerHTML=`<section class="wait"><header><h1>${T?i.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1></header>
      ${I?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!M.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${$t(r.replace(/^https?:\/\//,""))}</b></p>`:T?`<p>${i.over==="won"?"Der Drache ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${M.people.map((L,N)=>`<li class="${L.on?"":"off"}" style="--c:${en[L.color]}">${N===M.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${$t(L.name)}</li>`).join("")}</ul>
      ${M.boss?`<h2>Karte</h2>${P("size",si,M.size)}<h2>Winter</h2>${P("mood",tr,M.mood)}<button class="go" data-do="start" ${M.screens?"":"disabled"}>${T?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${$t(M.people.find((L)=>L.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function f(){s="play",Ne("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${js}<i></i></div><div class="bar warm" aria-label="Wärme">${Qs}<i></i></div><div class="bar food" aria-label="Sättigung">${ii[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,y(Ne("#stick")),_(Ne("#a"),"a"),_(Ne("#b"),"b")}function p(){if(s!=="play"||!i)return;let M=i;for(let[L,N]of[["hp",M.hp],["warm",M.warm],["food",M.food]]){let B=Ne(`.bar.${L}`);B.style.setProperty("--v",N+"%"),B.classList.toggle("low",N<30)}let I=M.stock.map((L,N)=>`<span>${ii[N]}${L}</span>`).join("")+`<span>${fs}${M.embers}</span>`;if(Ne(".stock").innerHTML!==I)Ne(".stock").innerHTML=I;let T=Ne("#a span");if(T.textContent!==M.verb)T.textContent=M.verb;Ne("#a").classList.toggle("ready",M.verb!=="Schlagen"&&!M.verb.startsWith("Braucht")),Ne("#b").hidden=!M.up[2],Ne("#ui").classList.toggle("fallen",M.down>0);let P=Ne(".lying");if(P.hidden=M.down<=0,P.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${M.down} Sekunden.`,M.down>0)g(!1);if(!Ne("#sheet").hidden)C()}let x="";function C(){let M=i,I=Object.fromEntries(Ii.map((P,L)=>[P,M.stock[L]])),T=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Li.map((P)=>`<button data-build="${P}" class="${wa(I,ai[P].cost)?"":"poor"}"><b>${ai[P].name}</b><small>${ai[P].text}</small>${u(ai[P].cost,I)}</button>`).join("")}</div>
      <h2>Für alle verbessern${M.fire?"":" <small>nur an einem Feuer</small>"}</h2>
      <div class="cards">${ic.map((P,L)=>{let N=Sa[P],B=N.costs[M.up[L]];return`<button data-up="${P}" class="${B&&M.fire&&wa(I,B)?"":"poor"}" ${B?"":"disabled"}><b>${N.name} ${"●".repeat(M.up[L])}${"○".repeat(N.costs.length-M.up[L])}</b><small>${N.text}</small>${B?u(B,I):'<span class="cost">Höchste Stufe</span>'}</button>`}).join("")}</div>`;if(T!==x||!Ne("#sheet").innerHTML)x=T,Ne("#sheet").innerHTML=T}function g(M){let I=Ne("#sheet");if(!I||I.hidden===!M)return;if(M)w(),C();I.hidden=!M}let m=0;function b(M){let I=Ne("#say");if(!I)return;I.textContent=M,I.hidden=!1,sr(20),clearTimeout(m),m=window.setTimeout(()=>{I.hidden=!0},1900)}document.addEventListener("click",(M)=>{let I=M.target.closest("[data-do],[data-set],[data-build],[data-up]");if(!I)return;let T=I.dataset;if(T.set)return c({t:T.set,v:T.v});if(T.build)return a=T.build,c({t:"build",kind:T.build});if(T.up)return a=null,c({t:"upgrade",kind:T.up});if(T.do==="sheet")return g(Ne("#sheet").hidden);if(T.do==="menu"){let P=Ne("#menu");return P.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled?'<button data-do="full">Vollbild</button>':""}${n?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,P.showModal()}if(T.do==="close"||T.do==="full"||T.do==="stop")Ne("#menu").close();if(T.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(T.do==="close")return;c({t:T.do})});function w(){o.x=o.y=0,o.a=o.b=!1,v(!0)}function y(M){let I=-1,T=0,P=0,L=M.querySelector("i"),N=M.querySelector("b"),B=54,q=(te,Z)=>{let ne=M.getBoundingClientRect();L.style.transform=`translate(${T-ne.left}px, ${P-ne.top}px)`,N.style.transform=`translate(${te-ne.left}px, ${Z-ne.top}px)`};M.addEventListener("pointerdown",(te)=>{if(I>=0)return;I=te.pointerId;try{M.setPointerCapture(I)}catch{}T=te.clientX,P=te.clientY,M.classList.add("on"),q(T,P)}),M.addEventListener("pointermove",(te)=>{if(te.pointerId!==I)return;let Z=te.clientX-T,ne=te.clientY-P,_e=Math.hypot(Z,ne);if(_e>B)T+=Z*(1-B/_e),P+=ne*(1-B/_e),Z*=B/_e,ne*=B/_e;q(te.clientX,te.clientY);let pe=Math.hypot(Z,ne)<9;o.x=pe?0:Z/B,o.y=pe?0:ne/B,v()});let F=(te)=>{if(te.pointerId!==I)return;I=-1,M.classList.remove("on"),L.style.transform=N.style.transform="",o.x=o.y=0,v(!0)};M.addEventListener("pointerup",F),M.addEventListener("pointercancel",F)}function _(M,I){M.addEventListener("pointerdown",(P)=>{P.preventDefault();try{M.setPointerCapture(P.pointerId)}catch{}o[I]=!0,M.classList.add("on"),sr(12),v(!0)});let T=()=>{o[I]=!1,M.classList.remove("on"),v(!0)};M.addEventListener("pointerup",T),M.addEventListener("pointercancel",T)}window.addEventListener("keydown",(M)=>{if(s!=="play"||M.repeat)return;if(M.code==="Space"||M.code.startsWith("Arrow"))M.preventDefault();l.add(M.code),v(!0)}),window.addEventListener("keyup",(M)=>{if(l.delete(M.code),s==="play")v(!0)}),window.addEventListener("blur",()=>l.clear()),window.addEventListener("contextmenu",(M)=>{if(s==="play")M.preventDefault()}),document.addEventListener("touchmove",(M)=>{if(s==="play"&&!M.target.closest("#sheet, dialog"))M.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(M)=>M.preventDefault());let A=0,d=0;function v(M=!1){let I=performance.now();if(!M&&I-A<45){d||=window.setTimeout(()=>{d=0,v(!0)},45);return}A=I;let T=(...N)=>Number(N.some((B)=>l.has(B))),P=T("KeyD","ArrowRight")-T("KeyA","ArrowLeft"),L=T("KeyS","ArrowDown")-T("KeyW","ArrowUp");c({t:"in",x:Math.round((P||o.x)*100)/100,y:Math.round((L||o.y)*100)/100,a:o.a||!!T("Space"),b:o.b||!!T("KeyE")})}}function pd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ln(e,t,n){let i=(f,p)=>{let x=Math.imul(f,374761393)+Math.imul(p,668265263)+Math.imul(n|0,1274126177);return x=Math.imul(x^x>>>13,1274126177),((x^x>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,h=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(h-u)*c}function md(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function gd(e,t,n){let i=pd(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(y,_)=>_*e+y,c=(y,_)=>y>=1&&_>=1&&y<e-1&&_<e-1,u=(y,_,A)=>{let d=Math.floor(_),v=Math.floor(A);if(!c(d,v)||r[l(d,v)]||s[l(d,v)])return;r[l(d,v)]=1,a.push({t:y,x:d,y:v})},h=[{kind:"camp",x:o,y:o}],f=i()*Math.PI*2;for(let y=0;y<t;y++){let _=f+(y+(i()-0.5)*0.35)/t*Math.PI*2,A=e*(0.33+i()*0.08);h.push({kind:"beacon",x:Math.floor(o+Math.cos(_)*A)+0.5,y:Math.floor(o+Math.sin(_)*A)+0.5})}let p=(y,_,A)=>{for(let d=0,v=0;d<_&&v<400;v++){let M=Math.floor(5+i()*(e-10)),I=Math.floor(5+i()*(e-10));if(h.some((T)=>Math.hypot(T.x-M,T.y-I)<A))continue;h.push(y==="hut"?{kind:y,x:M,y:I}:{kind:y,x:M+0.5,y:I+0.5}),d++}};p("hut",Math.round(e/26),13),p("chest",Math.round(e/9),8);for(let y=0;y<t+1;y++){let _=f+(y+0.5)/t*Math.PI*2+i()*0.3,A=e*(0.17+i()*0.22),d=o+Math.cos(_)*A,v=o+Math.sin(_)*A,M=4+i()*3;for(let I=1;I<e-1;I++)for(let T=1;T<e-1;T++)if(Math.hypot(T-d,I-v)+(ln(T/3,I/3,n+5)-0.5)*3.5<M&&!h.some((P)=>Math.hypot(P.x-T-0.5,P.y-I-0.5)<4))s[l(T,I)]=1}for(let y of h)for(let[_,A]of md(y))r[l(_,A)]=1;let x=(y,_,A,d)=>{let v=i()*6;for(let M=0;M<d;M++)u(y,_+Math.cos(v+M*2.4)*Math.sqrt(M)*0.8,A+Math.sin(v+M*2.4)*Math.sqrt(M)*0.8)},C=(y,_)=>[o+Math.cos(_)*y,o+Math.sin(_)*y];x(ri.bush,...C(6,f+1),4),x(ri.mine,...C(7,f+3),2),x(ri.tree,...C(8,f+5),14);let g=[];for(let y=0;y<e/5;y++){let _=4+i()*(e-8),A=4+i()*(e-8);if(Math.hypot(_-o,A-o)<10||[...g,...h].some((d)=>Math.hypot(d.x-_,d.y-A)<6))continue;g.push({x:_,y:A}),x(y%2?ri.bush:ri.mine,_,A,3+y%3)}for(let y=1;y<e-1;y++)for(let _=1;_<e-1;_++){if(Math.hypot(_-o,y-o)<7.5||g.some((v)=>Math.hypot(_-v.x,y-v.y)<3.5))continue;if(h.some((v)=>Math.hypot(_+0.5-v.x,y+0.5-v.y)<(v.kind==="beacon"?5:2.6)))continue;let A=ln(_/6.5,y/6.5,n)*0.7+ln(_/2.5,y/2.5,n+9)*0.3,d=Math.min(_,y,e-1-_,e-1-y)<3?0.14:0;if(A+d>0.62?i()<0.82:i()<0.02)u(ri.tree,_,y)}let m=new Uint8Array(e*e),b=[l(Math.floor(o),Math.floor(o))];m[b[0]]=1;while(b.length){let y=b.pop(),_=y%e,A=y/e|0;for(let[d,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=_+d,I=A+v,T=l(M,I);if(!c(M,I)||m[T]||r[T])continue;m[T]=1,b.push(T)}}let w=(y)=>{for(let _=-2;_<=2;_++)for(let A=-2;A<=2;A++)if(m[l(Math.floor(y.x)+_,Math.floor(y.y)+A)])return!0;return!1};return h.every((y)=>y.kind!=="beacon"||w(y))?{size:e,seed:n,terrain:s,nodes:a,sites:h.filter((y)=>y.kind==="camp"||w(y))}:null}function rc(e,t,n){for(let i=0;i<50;i++){let s=gd(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Oc="188";var Bc=0,Za=1,zc=2;var fi=1,kc=2,Ji=3,Ki=0,Zt=1,Ot=2,pi=0,mi=1,Ss=2,Ja=3,Ka=4,Hc=5;var ji=100,Gc=101,Wc=102,Vc=103,Xc=104,qc=200,Yc=201,$c=202,Zc=203,Jc=204,Kc=205,jc=206,Qc=207,eh=208,th=209,nh=210,ih=211,sh=212,rh=213,ah=214,oh=0,lh=1,ch=2,ja=3,hh=4,uh=5,dh=6,fh=7,ph=0,mh=1,gh=2,yn=0,Qa=1,eo=2,to=3,Es=4,no=5,io=6,so=7;var gi=301,qn=302,ws=303,Ts=304,Qi=1000,Dr=1001,_h=1002,Qt=1003,Nr=1004;var ro=1005;var At=1006,xh=1007;var Mn=1008;var fn=1009,vh=1010,yh=1011,As=1012,ao=1013,Yn=1014,bn=1015,sn=1016,oo=1017,lo=1018,_i=1020,Mh=35902,bh=35899,Sh=1021,Eh=1022,Wt=1023,xi=1026,Nn=1027,Ur=1028,co=1029,vi=1030,ho=1031;var uo=1033,Fr=33776,Or=33777,Br=33778,zr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,yo=37488,Mo=37489,kr=37490,bo=37491,So=37808,Eo=37809,wo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Io=37815,Po=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Ho=36284,Hr=36285,Go=36286;var Wo=0,wh=1,yi="",$n="srgb",Vo="srgb-linear",Xo="linear",dt="srgb";var Th=512,Ah=513,Rh=514,qo=515,Ch=516,Ih=517,Yo=518,$o=519;var Zo=35048;var Jo="300 es",Ko=2000;function _d(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")xd.Float16Array=Float16Array;function vd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ph(){let e=bs("canvas");return e.style.display="block",e}var ac={},$i=null;function jo(...e){let t="THREE."+e.shift();if($i)$i("log",t,...e);else console.log(t,...e)}function Lh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=Lh(e);let t="THREE."+e.shift();if($i)$i("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ze(...e){e=Lh(e);let t="THREE."+e.shift();if($i)$i("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function vn(...e){let t=e.join(" ");if(t in ac)return;ac[t]=!0,Oe(...e)}function Dh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Nh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Un{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oc=1234567,ys=Math.PI/180,Zi=180/Math.PI;function es(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[e&255]+Nt[e>>8&255]+Nt[e>>16&255]+Nt[e>>24&255]+"-"+Nt[t&255]+Nt[t>>8&255]+"-"+Nt[t>>16&15|64]+Nt[t>>24&255]+"-"+Nt[n&63|128]+Nt[n>>8&255]+"-"+Nt[n>>16&255]+Nt[n>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function Qo(e,t){return(e%t+t)%t}function yd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Md(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ms(e,t,n){return(1-n)*e+n*t}function bd(e,t,n,i){return Ms(e,t,1-Math.exp(-n*i))}function Sd(e,t=1){return t-Math.abs(Qo(e,t*2)-t)}function Ed(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function wd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Td(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ad(e,t){return e+Math.random()*(t-e)}function Rd(e){return e*(0.5-Math.random())}function Cd(e){if(e!==void 0)oc=e;let t=oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(e){return e*ys}function Pd(e){return e*Zi}function Ld(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Dd(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Rs(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Nd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*h,l*f,o*c);break;case"YZY":e.set(l*f,o*u,l*h,o*c);break;case"ZXZ":e.set(l*h,l*f,o*u,o*c);break;case"XZX":e.set(o*u,l*x,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*x,o*c);break;case"ZYZ":e.set(l*x,l*p,o*u,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function el(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=el(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Fh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=el(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var tl={DEG2RAD:ys,RAD2DEG:Zi,generateUUID:es,clamp:$e,euclideanModulo:Qo,mapLinear:yd,inverseLerp:Md,lerp:Ms,damp:bd,pingpong:Sd,smoothstep:Ed,smootherstep:wd,randInt:Td,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Rs,setQuaternionFromProperEuler:Nd,normalize:Fh,denormalize:Uh};class Ve{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(u!==x||o!==h||l!==f||c!==p){let C=o*h+l*f+c*p+u*x;if(C<0)h=-h,f=-f,p=-p,x=-x,C=-C;let g=1-a;if(C<0.9995){let m=Math.acos(C),b=Math.sin(m);g=Math.sin(g*m)/b,a=Math.sin(a*m)/b,o=o*g+h*a,l=l*g+f*a,c=c*g+p*a,u=u*g+x*a}else{o=o*g+h*a,l=l*g+f*a,c=c*g+p*a,u=u*g+x*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],f=s[r+2],p=s[r+3];return e[t]=a*p+c*u+o*f-l*h,e[t+1]=o*p+c*h+l*u-a*f,e[t+2]=l*p+c*f+a*h-o*u,e[t+3]=c*p-a*u-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),h=o(n/2),f=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"YXZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"ZXY":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"ZYX":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"YZX":this._x=h*c*u+l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u-h*f*p;break;case"XZY":this._x=h*c*u-l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u+h*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=0.5/Math.sqrt(h+1);this._w=0.25/f,this._x=(c-o)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-o)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(o+c)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ta=new W,lc=new Jt;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],p=n[8],x=i[0],C=i[3],g=i[6],m=i[1],b=i[4],w=i[7],y=i[2],_=i[5],A=i[8];return s[0]=r*x+a*m+o*y,s[3]=r*C+a*b+o*_,s[6]=r*g+a*w+o*A,s[1]=l*x+c*m+u*y,s[4]=l*C+c*b+u*_,s[7]=l*g+c*w+u*A,s[2]=h*x+f*m+p*y,s[5]=h*C+f*b+p*_,s[8]=h*g+f*w+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,h=a*o-c*s,f=l*s-r*o,p=t*u+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=h*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Aa=new We,cc=new We().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),hc=new We().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Ud(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:cc,fromXYZ:hc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:cc,fromXYZ:hc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Je=Ud();function Dn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Yi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Di;class nl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Di===void 0)Di=bs("canvas");Di.width=e.width,Di.height=e.height;let i=Di.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Dn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Dn(t[n]/255)*255);else t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Fd=0;class Cs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ra(i[r].image));else s.push(Ra(i[r]))}else s=Ra(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ra(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return nl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Oe("Texture: Unable to serialize Texture."),{}}var Od=0,Ca=new W;class Ft extends Un{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ft.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=es(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=300;Ft.DEFAULT_ANISOTROPY=1;class ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],p=o[9],x=o[2],C=o[6],g=o[10];if(Math.abs(c-h)<0.01&&Math.abs(u-x)<0.01&&Math.abs(p-C)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+x)<0.1&&Math.abs(p+C)<0.1&&Math.abs(l+f+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(f+1)/2,y=(g+1)/2,_=(c+h)/4,A=(u+x)/4,d=(p+C)/4;if(b>w&&b>y)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=_/n,s=A/n;else if(w>y)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=_/i,s=d/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=A/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((C-p)*(C-p)+(u-x)*(u-x)+(h-c)*(h-c));if(Math.abs(m)<0.001)m=1;return this.x=(C-p)/m,this.y=(u-x)/m,this.z=(h-c)/m,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class il extends Un{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ft({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends il{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ts extends Ft{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sl extends Ft{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class st{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,h,f,p,x,C){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,h,f,p,x,C)}set(e,t,n,i,s,r,a,o,l,c,u,h,f,p,x,C){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=u,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=C,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),r=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,f=r*u,p=a*c,x=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=f+p*l,t[5]=h-x*l,t[9]=-a*o,t[2]=x-h*l,t[6]=p+f*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,f=o*u,p=l*c,x=l*u;t[0]=h+x*a,t[4]=p*a-f,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=f*a-p,t[6]=x+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,f=o*u,p=l*c,x=l*u;t[0]=h-x*a,t[4]=-r*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*c,t[9]=x-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,f=r*u,p=a*c,x=a*u;t[0]=o*c,t[4]=p*l-f,t[8]=h*l+x,t[1]=o*u,t[5]=x*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,f=r*l,p=a*o,x=a*l;t[0]=o*c,t[4]=x-h*u,t[8]=p*u+f,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=r*o,f=r*l,p=a*o,x=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+x,t[5]=r*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*c,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,zd)}lookAt(e,t,n){let i=this.elements;if(Kt.subVectors(e,t),Kt.lengthSq()===0)Kt.z=1;if(Kt.normalize(),Hn.crossVectors(n,Kt),Hn.lengthSq()===0){if(Math.abs(n.z)===1)Kt.x+=0.0001;else Kt.z+=0.0001;Kt.normalize(),Hn.crossVectors(n,Kt)}return Hn.normalize(),rr.crossVectors(Kt,Hn),i[0]=Hn.x,i[4]=rr.x,i[8]=Kt.x,i[1]=Hn.y,i[5]=rr.y,i[9]=Kt.y,i[2]=Hn.z,i[6]=rr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],p=n[2],x=n[6],C=n[10],g=n[14],m=n[3],b=n[7],w=n[11],y=n[15],_=i[0],A=i[4],d=i[8],v=i[12],M=i[1],I=i[5],T=i[9],P=i[13],L=i[2],N=i[6],B=i[10],q=i[14],F=i[3],te=i[7],Z=i[11],ne=i[15];return s[0]=r*_+a*M+o*L+l*F,s[4]=r*A+a*I+o*N+l*te,s[8]=r*d+a*T+o*B+l*Z,s[12]=r*v+a*P+o*q+l*ne,s[1]=c*_+u*M+h*L+f*F,s[5]=c*A+u*I+h*N+f*te,s[9]=c*d+u*T+h*B+f*Z,s[13]=c*v+u*P+h*q+f*ne,s[2]=p*_+x*M+C*L+g*F,s[6]=p*A+x*I+C*N+g*te,s[10]=p*d+x*T+C*B+g*Z,s[14]=p*v+x*P+C*q+g*ne,s[3]=m*_+b*M+w*L+y*F,s[7]=m*A+b*I+w*N+y*te,s[11]=m*d+b*T+w*B+y*Z,s[15]=m*v+b*P+w*q+y*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],p=e[3],x=e[7],C=e[11],g=e[15],m=o*f-l*h,b=a*f-l*u,w=a*h-o*u,y=r*f-l*c,_=r*h-o*c,A=r*u-a*c;return t*(x*m-C*b+g*w)-n*(p*m-C*y+g*_)+i*(p*b-x*y+g*A)-s*(p*w-x*_+C*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],p=e[12],x=e[13],C=e[14],g=e[15],m=t*a-n*r,b=t*o-i*r,w=t*l-s*r,y=n*o-i*a,_=n*l-s*a,A=i*l-s*o,d=c*x-u*p,v=c*C-h*p,M=c*g-f*p,I=u*C-h*x,T=u*g-f*x,P=h*g-f*C,L=m*P-b*T+w*I+y*M-_*v+A*d;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=(a*P-o*T+l*I)*N,e[1]=(i*T-n*P-s*I)*N,e[2]=(x*A-C*_+g*y)*N,e[3]=(h*_-u*A-f*y)*N,e[4]=(o*M-r*P-l*v)*N,e[5]=(t*P-i*M+s*v)*N,e[6]=(C*w-p*A-g*b)*N,e[7]=(c*A-h*w+f*b)*N,e[8]=(r*T-a*M+l*d)*N,e[9]=(n*M-t*T-s*d)*N,e[10]=(p*_-x*w+g*m)*N,e[11]=(u*w-c*_-f*m)*N,e[12]=(a*v-r*I-o*d)*N,e[13]=(t*I-n*v+i*d)*N,e[14]=(x*b-p*y-C*m)*N,e[15]=(c*y-u*b+h*m)*N,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,h=s*l,f=s*c,p=s*u,x=r*c,C=r*u,g=a*u,m=o*l,b=o*c,w=o*u,{x:y,y:_,z:A}=n;return i[0]=(1-(x+g))*y,i[1]=(f+w)*y,i[2]=(p-b)*y,i[3]=0,i[4]=(f-w)*_,i[5]=(1-(h+g))*_,i[6]=(C+m)*_,i[7]=0,i[8]=(p+b)*A,i[9]=(C-m)*A,i[10]=(1-(h+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ni.set(i[0],i[1],i[2]).length(),a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();if(s<0)r=-r;cn.copy(this);let l=1/r,c=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(o)p=s/(r-s),x=r*s/(r-s);else if(a===2000)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(o)p=1/(r-s),x=r/(r-s);else if(a===2000)p=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ni=new W,cn=new st,Bd=new W(0,0,0),zd=new W(1,1,1),Hn=new W,rr=new W,Kt=new W,uc=new st,dc=new Jt;class Ht{constructor(e=0,t=0,n=0,i=Ht.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,f),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,f),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,f);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,f),this._y=0;break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ht.DEFAULT_ORDER="XYZ";class Gr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var kd=0,fc=new W,Ui=new Jt,Tn=new st,ar=new W,ps=new W,Hd=new W,Gd=new Jt,pc=new W(1,0,0),mc=new W(0,1,0),gc=new W(0,0,1),_c={type:"added"},Wd={type:"removed"},Fi={type:"childadded",child:null},Ia={type:"childremoved",child:null},Pa=!0,La=!0;class Gt extends Un{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();let e=new W,t=new Ht,n=new Jt,i=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new We}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Pa,this.matrixWorldAutoUpdate=La,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ar.copy(e);else ar.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(ps,ar,this.up);else Tn.lookAt(ar,ps,this.up);if(this.quaternion.setFromRotationMatrix(Tn),i)Tn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ui.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ze("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null;else ze("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),f=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(f.length>0)n.animations=f;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La=e}}Gt.DEFAULT_UP=new W(0,1,0);class Xn extends Gt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Vd={type:"move"};class Is{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let C=t.getJointPose(x,n),g=this._getHandJoint(l,x);if(C!==null)g.matrix.fromArray(C.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=C.radius;g.visible=C!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=0.02,p=0.005;if(l.inputState.pinching&&h>f+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=f-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Vd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},oi={h:0,s:0,l:0};function Da(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Qo(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Da(r,s,e+0.3333333333333333),this.g=Da(r,s,e),this.b=Da(r,s,e-0.3333333333333333)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Oh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Oe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Je.workingToColorSpace(Ut.copy(this),e),Math.round($e(Ut.r*255,0,255))*65536+Math.round($e(Ut.g*255,0,255))*256+Math.round($e(Ut.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ut.copy(this),t);let{r:n,g:i,b:s}=Ut,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e="srgb"){Je.workingToColorSpace(Ut.copy(this),e);let{r:t,g:n,b:i}=Ut;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(hn),e.getHSL(oi),hn.s===0)hn.h=oi.h;if(oi.s===0)oi.h=hn.h;let n=Ms(hn.h,oi.h,t),i=Ms(hn.s,oi.s,t),s=Ms(hn.l,oi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ut=new Ie;Ie.NAMES=Oh;class Wr extends Gt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var un=new W,An=new W,Na=new W,Rn=new W,Oi=new W,Bi=new W,xc=new W,Ua=new W,Fa=new W,Oa=new W,Ba=new ct,za=new ct,ka=new ct;class Pn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),An.subVectors(n,t),Na.subVectors(e,t);let r=un.dot(un),a=un.dot(An),o=un.dot(Na),l=An.dot(An),c=An.dot(Na),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(l*o-a*c)*h,p=(r*c-a*o)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Rn)===null)return!1;return Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Rn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Rn.x),o.addScaledVector(r,Rn.y),o.addScaledVector(a,Rn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ba,s.x),r.addScaledVector(za,s.y),r.addScaledVector(ka,s.z),r}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),An.subVectors(e,t),un.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),An.subVectors(this.a,this.b),un.cross(An).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Oi.subVectors(i,n),Bi.subVectors(s,n),Ua.subVectors(e,n);let o=Oi.dot(Ua),l=Bi.dot(Ua);if(o<=0&&l<=0)return t.copy(n);Fa.subVectors(e,i);let c=Oi.dot(Fa),u=Bi.dot(Fa);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Oi,r);Oa.subVectors(e,s);let f=Oi.dot(Oa),p=Bi.dot(Oa);if(p>=0&&f<=p)return t.copy(s);let x=f*l-o*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Bi,a);let C=c*p-f*u;if(C<=0&&u-c>=0&&f-p>=0)return xc.subVectors(s,i),a=(u-c)/(u-c+(f-p)),t.copy(i).addScaledVector(xc,a);let g=1/(C+x+h);return r=x*g,a=h*g,t.copy(n).addScaledVector(Oi,r).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fn{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();or.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();or.copy(n.boundingBox)}or.applyMatrix4(e.matrixWorld),this.union(or)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(ms),lr.subVectors(this.max,ms),zi.subVectors(e.a,ms),ki.subVectors(e.b,ms),Hi.subVectors(e.c,ms),!Ha(Xd,zi,ki,Hi,lr))return!1;Gn.subVectors(ki,zi),Wn.subVectors(Hi,ki),li.subVectors(zi,Hi);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-li.z,li.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,li.z,0,-li.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-li.y,li.x,0];if(!Ha(t,zi,ki,Hi,lr))return!1;return cr.crossVectors(Gn,Wn),t=[cr.x,cr.y,cr.z],Ha(t,zi,ki,Hi,lr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Cn=[new W,new W,new W,new W,new W,new W,new W,new W],dn=new W,or=new Fn,zi=new W,ki=new W,Hi=new W,Gn=new W,Wn=new W,li=new W,ms=new W,lr=new W,cr=new W,ci=new W,Xd=[1,0,0,0,1,0,0,0,1];function Ha(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ci.fromArray(e,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=n.dot(ci),u=i.dot(ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Et=new W,hr=new Ve,qd=0;class vt extends Un{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fh(e,this.array)}}class Vr extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xr extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Yd=new Fn,gs=new W,Ga=new W;class Sn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Yd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ga)),this.expandByPoint(gs.copy(e.center).sub(Ga));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var $d=0,tn=new st,Wa=new Gt,Gi=new W,jt=new Fn,_s=new Fn,gn=new W,ur=new W,dr=new W;class _t extends Un{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((_d(e))?Xr:Vr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(jt.setFromBufferAttribute(s),this.morphTargetsRelative)ur.addVectors(this.boundingBox.min,jt.min),dr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(dr);else this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Sn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(_s.setFromBufferAttribute(a),this.morphTargetsRelative)ur.addVectors(jt.min,_s.min),dr.addVectors(jt.max,_s.max),jt.expandByPoint(ur),jt.expandByPoint(dr);else jt.expandByPoint(_s.min),jt.expandByPoint(_s.max)}jt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(gn.fromBufferAttribute(a,l),o)Gi.fromBufferAttribute(e,l),gn.add(Gi);i=Math.max(i,n.distanceToSquared(gn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new W,o[v]=new W;let c=new W,u=new W,h=new W,f=new Ve,p=new Ve,x=new Ve,C=new W,g=new W;function m(v,M,I){l[v]=l[M]=l[I]=1,c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,I),f.fromBufferAttribute(s,v),p.fromBufferAttribute(s,M),x.fromBufferAttribute(s,I),u.sub(c),h.sub(c),p.sub(f),x.sub(f);let T=1/(p.x*x.y-x.x*p.y);if(!isFinite(T))return;C.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(T),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(T),a[v].add(C),a[M].add(C),a[I].add(C),o[v].add(g),o[M].add(g),o[I].add(g)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let v=0,M=b.length;v<M;++v){let I=b[v],{start:T,count:P}=I;for(let L=T,N=Math.min(e.count,T+P);L<N;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new W,y=new W,_=new W,A=new W;function d(v){_.fromBufferAttribute(i,v),A.copy(_);let M=a[v];if(w.copy(M),w.sub(_.multiplyScalar(_.dot(M))).normalize(),w.lengthSq()===0){if(Math.abs(A.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(A,w).normalize()}y.crossVectors(A,M);let T=y.dot(o[v])<0?-1:1;r.setXYZW(v,w.x,w.y,w.z,T)}for(let v=0,M=n.count;v<M;++v)if(l[v])d(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new W,s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),C=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,C),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,C),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(C,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,h=new l.constructor(o.length*c),f=0,p=0;for(let x=0,C=o.length;x<C;x++){if(a.isInterleavedBufferAttribute)f=o[x]*a.data.stride+a.offset;else f=o[x]*c;for(let g=0;g<c;g++)h[p++]=l[f++]}return new vt(h,c,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new _t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Va=new W,Zd=new W,Jd=new We;class xn{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Va.subVectors(n,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Va),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),i=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Kd=0;class On extends Un{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=es(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ie().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new xn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ve().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var In=new W,Xa=new W,fr=new W,pr=new W;class qr{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Xa.copy(e).add(t).multiplyScalar(0.5),fr.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Xa);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(fr),a=pr.dot(this.direction),o=-pr.dot(fr),l=pr.lengthSq(),c=Math.abs(1-r*r),u,h,f,p;if(c>0)if(u=r*o-a,h=r*a-o,p=s*c,u>=0)if(h>=-p)if(h<=p){let x=1/c;u*=x,h*=x,f=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;else if(h<=-p)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),f=-u*u+h*(h+2*o)+l;else if(h<=p)u=0,h=Math.min(Math.max(-s,-o),s),f=h*(h+2*o)+l;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),f=-u*u+h*(h+2*o)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Xa).addScaledVector(fr,h);return f}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u;else a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,h=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,C=t.z-r.z,g=n.x-r.x,m=n.y-r.y,b=n.z-r.z,w=Math.abs(o),y=Math.abs(l),_=Math.abs(c),A,d,v,M,I,T,P,L,N,B,q,F;if(w>=y&&w>=_)if(v=o,T=u,N=p,F=g,o>=0)A=l,d=c,M=h,I=f,P=x,L=C,B=m,q=b;else A=c,d=l,M=f,I=h,P=C,L=x,B=b,q=m;else if(y>=_)if(v=l,T=h,N=x,F=m,l>=0)A=c,d=o,M=f,I=u,P=C,L=p,B=b,q=g;else A=o,d=c,M=u,I=f,P=p,L=C,B=g,q=b;else if(v=c,T=f,N=C,F=b,c>=0)A=o,d=l,M=u,I=h,P=p,L=x,B=g,q=m;else A=l,d=o,M=h,I=u,P=x,L=p,B=m,q=g;if(v===0)return null;let te=A/v,Z=d/v,ne=1/v,_e=M-te*T,pe=I-Z*T,he=P-te*N,fe=L-Z*N,Te=B-te*F,Pe=q-Z*F,De=Te*fe-Pe*he,Ee=_e*Pe-pe*Te,Ke=he*pe-fe*_e;if(i){if(De<0||Ee<0||Ke<0)return null}else if((De<0||Ee<0||Ke<0)&&(De>0||Ee>0||Ke>0))return null;let He=De+Ee+Ke;if(He===0)return null;let Ge=ne*(De*T+Ee*N+Ke*F);if(He>0?Ge<0:Ge>0)return null;return this.at(Ge/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ps extends On{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var vc=new st,hi=new qr,mr=new Sn,yc=new W,gr=new W,_r=new W,xr=new W,Mc=new W,bc=new W,Sc=new W,vr=new Ve,yr=new Ve,Mr=new Ve,qa=new ct,br=new ct,Ec=new W,Sr=new W;class Vt extends Gt{constructor(e=new _t,t=new Ps){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){br.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(qa.fromBufferAttribute(r[l],t),a)br.addScaledVector(qa,u);else br.addScaledVector(qa.sub(n),u)}n.add(br)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(mr.copy(n.boundingSphere),mr.applyMatrix4(s),hi.copy(e.ray).recast(e.near),mr.containsPoint(hi.origin)===!1){if(hi.intersectSphere(mr,yc)===null)return;if(hi.origin.distanceToSquared(yc)>(e.far-e.near)**2)return}if(vc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(vc),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:f}=s;if(a!==null)if(Array.isArray(r))for(let p=0,x=h.length;p<x;p++){let C=h[p],g=r[C.materialIndex],m=Math.max(C.start,f.start),b=Math.min(a.count,Math.min(C.start+C.count,f.start+f.count));for(let w=m,y=b;w<y;w+=3){let _=a.getX(w),A=a.getX(w+1),d=a.getX(w+2);if(i=Er(this,g,e,n,l,c,u,_,A,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=C.materialIndex,t.push(i)}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let C=p,g=x;C<g;C+=3){let m=a.getX(C),b=a.getX(C+1),w=a.getX(C+2);if(i=Er(this,r,e,n,l,c,u,m,b,w),i)i.faceIndex=Math.floor(C/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,x=h.length;p<x;p++){let C=h[p],g=r[C.materialIndex],m=Math.max(C.start,f.start),b=Math.min(o.count,Math.min(C.start+C.count,f.start+f.count));for(let w=m,y=b;w<y;w+=3){let _=w,A=w+1,d=w+2;if(i=Er(this,g,e,n,l,c,u,_,A,d),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=C.materialIndex,t.push(i)}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let C=p,g=x;C<g;C+=3){let m=C,b=C+1,w=C+2;if(i=Er(this,r,e,n,l,c,u,m,b,w),i)i.faceIndex=Math.floor(C/3),t.push(i)}}}}function jd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Sr.copy(o),Sr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sr);if(c<n.near||c>n.far)return null;return{distance:c,point:Sr.clone(),object:e}}function Er(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,gr),e.getVertexAttribute("position",l,_r),e.getVertexAttribute("position",c,xr);let u=jd(e,t,n,i,gr,_r,xr,Ec);if(u){let h=new W;if(Pn.getBarycoord(Ec,gr,_r,xr,h),s)e.getVertexAttribute("uv",o,vr),e.getVertexAttribute("uv",l,yr),e.getVertexAttribute("uv",c,Mr),u.uv=new Ve().addScaledVector(vr,h.x).addScaledVector(yr,h.y).addScaledVector(Mr,h.z);if(r)e.getVertexAttribute("uv1",o,vr),e.getVertexAttribute("uv1",l,yr),e.getVertexAttribute("uv1",c,Mr),u.uv1=new Ve().addScaledVector(vr,h.x).addScaledVector(yr,h.y).addScaledVector(Mr,h.z);if(a){if(e.getVertexAttribute("normal",o,Mc),e.getVertexAttribute("normal",l,bc),e.getVertexAttribute("normal",c,Sc),u.normal=new W().addScaledVector(Mc,h.x).addScaledVector(bc,h.y).addScaledVector(Sc,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let f={a:o,b:l,c,normal:new W,materialIndex:0};Pn.getNormal(gr,_r,xr,f.normal),u.face=f,u.barycoord=h}return u}class pn extends Ft{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,h){super(null,r,a,o,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn extends vt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Wi=new st,wc=new st,wr=[],Tc=new Fn,Qd=new st,xs=new Vt,vs=new Sn;class ns extends Vt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qd)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Fn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),Tc.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Sn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),vs.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Wi),wc.multiplyMatrices(n,Wi),xs.matrixWorld=wc,xs.raycast(e,wr);for(let r=0,a=wr.length;r<a;r++){let o=wr[r];o.instanceId=s,o.object=this,t.push(o)}wr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new pn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ui=new Sn,ef=new Ve(0.5,0.5),Tr=new W;class di{constructor(e=new xn,t=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],x=s[9],C=s[10],g=s[11],m=s[12],b=s[13],w=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,g-p,y-m).normalize(),i[1].setComponents(l+r,f+c,g+p,y+m).normalize(),i[2].setComponents(l+a,f+u,g+x,y+b).normalize(),i[3].setComponents(l-a,f-u,g-x,y-b).normalize(),n)i[4].setComponents(o,h,C,w).normalize(),i[5].setComponents(l-o,f-h,g-C,y-w).normalize();else if(i[4].setComponents(l-o,f-h,g-C,y-w).normalize(),t===2000)i[5].setComponents(l+o,f+h,g+C,y+w).normalize();else if(t===2001)i[5].setComponents(o,h,C,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=ef.distanceTo(e.center);return ui.radius=0.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Tr.x=i.normal.x>0?e.max.x:e.min.x,Tr.y=i.normal.y>0?e.max.y:e.min.y,Tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ac=new st;class Yr{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Ac.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new di;n[i].setFromProjectionMatrix(Ac,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new di;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Yr().copy(this)}}class rl extends On{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Rc=new st,$a=new qr,Ar=new Sn,Rr=new W;class Ls extends Gt{constructor(e=new _t,t=new rl){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=s,e.ray.intersectsSphere(Ar)===!1)return;Rc.copy(i).invert(),$a.copy(e.ray).applyMatrix4(Rc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=h,x=f;p<x;p++){let C=l.getX(p);Rr.fromBufferAttribute(u,C),Cc(Rr,C,o,i,e,t,this)}}else{let h=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=h,x=f;p<x;p++)Rr.fromBufferAttribute(u,p),Cc(Rr,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Cc(e,t,n,i,s,r,a){let o=$a.distanceSqToPoint(e);if(o<n){let l=new W;$a.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class $r extends Ft{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zn extends Ft{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zr extends Zn{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jr extends Ft{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jn extends _t{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function p(x,C,g,m,b,w,y,_,A,d,v){let M=w/A,I=y/d,T=w/2,P=y/2,L=_/2,N=A+1,B=d+1,q=0,F=0,te=new W;for(let Z=0;Z<B;Z++){let ne=Z*I-P;for(let _e=0;_e<N;_e++){let pe=_e*M-T;te[x]=pe*m,te[C]=ne*b,te[g]=L,l.push(te.x,te.y,te.z),te[x]=0,te[C]=0,te[g]=_>0?1:-1,c.push(te.x,te.y,te.z),u.push(_e/A),u.push(1-Z/d),q+=1}}for(let Z=0;Z<d;Z++)for(let ne=0;ne<A;ne++){let _e=h+ne+N*Z,pe=h+ne+N*(Z+1),he=h+(ne+1)+N*(Z+1),fe=h+(ne+1)+N*Z;o.push(_e,pe,fe),o.push(pe,he,fe),F+=6}a.addGroup(f,F,v),f+=F,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new W,c=new Ve;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mi extends _t{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],f=[],p=0,x=[],C=n/2,g=0;if(m(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2));function m(){let w=new W,y=new W,_=0,A=(t-e)/n;for(let d=0;d<=s;d++){let v=[],M=d/s,I=M*(t-e)+e;for(let T=0;T<=i;T++){let P=T/i,L=P*o+a,N=Math.sin(L),B=Math.cos(L);y.x=I*N,y.y=-M*n+C,y.z=I*B,u.push(y.x,y.y,y.z),w.set(N,A,B).normalize(),h.push(w.x,w.y,w.z),f.push(P,1-M),v.push(p++)}x.push(v)}for(let d=0;d<i;d++)for(let v=0;v<s;v++){let M=x[v][d],I=x[v+1][d],T=x[v+1][d+1],P=x[v][d+1];if(e>0||v!==0)c.push(M,I,P),_+=3;if(t>0||v!==s-1)c.push(I,T,P),_+=3}l.addGroup(g,_,0),g+=_}function b(w){let y=p,_=new Ve,A=new W,d=0,v=w===!0?e:t,M=w===!0?1:-1;for(let T=1;T<=i;T++)u.push(0,C*M,0),h.push(0,M,0),f.push(0.5,0.5),p++;let I=p;for(let T=0;T<=i;T++){let L=T/i*o+a,N=Math.cos(L),B=Math.sin(L);A.x=v*B,A.y=C*M,A.z=v*N,u.push(A.x,A.y,A.z),h.push(0,M,0),_.x=N*0.5+0.5,_.y=B*0.5*M+0.5,f.push(_.x,_.y),p++}for(let T=0;T<i;T++){let P=y+T,L=I+T;if(w===!0)c.push(L,L+1,P);else c.push(L+1,L,P);d+=3}l.addGroup(g,d,w===!0?1:2),g+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kn extends Mi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Kn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kr extends _t{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let b=new W,w=new W,y=new W;for(let _=0;_<t.length;_+=3)f(t[_+0],b),f(t[_+1],w),f(t[_+2],y),o(b,w,y,m)}function o(m,b,w,y){let _=y+1,A=[];for(let d=0;d<=_;d++){A[d]=[];let v=m.clone().lerp(w,d/_),M=b.clone().lerp(w,d/_),I=_-d;for(let T=0;T<=I;T++)if(T===0&&d===_)A[d][T]=v;else A[d][T]=v.clone().lerp(M,T/I)}for(let d=0;d<_;d++)for(let v=0;v<2*(_-d)-1;v++){let M=Math.floor(v/2);if(v%2===0)h(A[d][M+1]),h(A[d+1][M]),h(A[d][M]);else h(A[d][M+1]),h(A[d+1][M+1]),h(A[d+1][M])}}function l(m){let b=new W;for(let w=0;w<s.length;w+=3)b.x=s[w+0],b.y=s[w+1],b.z=s[w+2],b.normalize().multiplyScalar(m),s[w+0]=b.x,s[w+1]=b.y,s[w+2]=b.z}function c(){let m=new W;for(let b=0;b<s.length;b+=3){m.x=s[b+0],m.y=s[b+1],m.z=s[b+2];let w=C(m)/2/Math.PI+0.5,y=g(m)/Math.PI+0.5;r.push(w,1-y)}p(),u()}function u(){for(let m=0;m<r.length;m+=6){let b=r[m+0],w=r[m+2],y=r[m+4],_=Math.max(b,w,y),A=Math.min(b,w,y);if(_>0.9&&A<0.1){if(b<0.2)r[m+0]+=1;if(w<0.2)r[m+2]+=1;if(y<0.2)r[m+4]+=1}}}function h(m){s.push(m.x,m.y,m.z)}function f(m,b){let w=m*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function p(){let m=new W,b=new W,w=new W,y=new W,_=new Ve,A=new Ve,d=new Ve;for(let v=0,M=0;v<s.length;v+=9,M+=6){m.set(s[v+0],s[v+1],s[v+2]),b.set(s[v+3],s[v+4],s[v+5]),w.set(s[v+6],s[v+7],s[v+8]),_.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),d.set(r[M+4],r[M+5]),y.copy(m).add(b).add(w).divideScalar(3);let I=C(y);x(_,M+0,m,I),x(A,M+2,b,I),x(d,M+4,w,I)}}function x(m,b,w,y){if(y<0&&m.x===1)r[b]=m.x-1;if(w.x===0&&w.z===0)r[b]=y/2/Math.PI+0.5}function C(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.vertices,e.indices,e.radius,e.detail)}}class Ds extends Kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ds(e.radius,e.detail)}}class Ns extends _t{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,h=t/o,f=[],p=[],x=[],C=[];for(let g=0;g<c;g++){let m=g*h-r;for(let b=0;b<l;b++){let w=b*u-s;p.push(w,-m,0),x.push(0,0,1),C.push(b/a),C.push(1-g/o)}}for(let g=0;g<o;g++)for(let m=0;m<a;m++){let b=m+l*g,w=m+l*(g+1),y=m+1+l*(g+1),_=m+1+l*g;f.push(b,w,_),f.push(w,y,_)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(C,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends _t{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,h=(t-e)/i,f=new W,p=new Ve;for(let x=0;x<=i;x++){for(let C=0;C<=n;C++){let g=s+C/n*r;f.x=u*Math.cos(g),f.y=u*Math.sin(g),o.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,c.push(p.x,p.y)}u+=h}for(let x=0;x<i;x++){let C=x*(n+1);for(let g=0;g<n;g++){let m=g+C,b=m,w=m+n+1,y=m+n+2,_=m+1;a.push(b,w,_),a.push(w,y,_)}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bi extends _t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new W,h=new W,f=[],p=[],x=[],C=[];for(let g=0;g<=n;g++){let m=[],b=g/n,w=r+b*a,y=e*Math.cos(w),_=Math.sqrt(e*e-y*y),A=0;if(g===0&&r===0)A=0.5/t;else if(g===n&&o===Math.PI)A=-0.5/t;for(let d=0;d<=t;d++){let v=d/t,M=i+v*s;u.x=-_*Math.cos(M),u.y=y,u.z=_*Math.sin(M),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),C.push(v+A,1-b),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){let b=c[g][m+1],w=c[g][m],y=c[g+1][m],_=c[g+1][m+1];if(g!==0||r>0)f.push(b,w,_);if(g!==n-1||o<Math.PI)f.push(w,y,_)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(C,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Si(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ic(s))if(s.isRenderTargetTexture)Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Ic(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Bt(e){let t={};for(let n=0;n<e.length;n++){let i=Si(e[n]);for(let s in i)t[s]=i[s]}return t}function Ic(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function al(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Je.workingColorSpace}var Bh={clone:Si,merge:Bt},nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends On{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new st().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ol extends Pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Us extends On{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jr extends On{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rs extends On{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ll extends On{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Vi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Cr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ei{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class cl extends Ei{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,C=x*p,g=-h*C+2*h*x-h*p,m=(1+h)*C+(-1.5-2*h)*x+(-0.5+h)*p+1,b=(-1-f)*C+(1.5+f)*x+0.5*p,w=f*C-f*x;for(let y=0;y!==a;++y)s[y]=g*r[c+y]+m*r[l+y]+b*r[o+y]+w*r[u+y];return s}}class hl extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}}class ul extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dl extends Ei{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(i-t),x=1-p;for(let C=0;C!==a;++C)s[C]=r[l+C]*x+r[o+C]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let x=r[l+p],C=r[o+p],g=f*h+p*2,m=u[g],b=u[g+1],w=e*h+p*2,y=c[w],_=c[w+1],A=af(n,t,m,y,i);s[p]=zh(A,x,b,_,C)}return s}}function zh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function rf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function af(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=zh(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=rf(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Cr(e.settings))n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Cr(this.settings))Pc(this.settings.inTangents,e),Pc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Cr(this.settings))Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ze("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ze("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ze("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(vd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[f+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,h=r*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Cr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Pc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Lc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class wi extends an{constructor(e,t,n){super(e,t,n)}}wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=2300;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;class fl extends an{constructor(e,t,n,i){super(e,t,n,i)}}fl.prototype.ValueTypeName="color";class pl extends an{constructor(e,t,n,i){super(e,t,n,i)}}pl.prototype.ValueTypeName="number";class ml extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Jt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Qr extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}}Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ti extends an{constructor(e,t,n){super(e,t,n)}}Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=2300;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class gl extends an{constructor(e,t,n,i){super(e,t,n,i)}}gl.prototype.ValueTypeName="vector";class _l{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global)f.lastIndex=0;if(f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var kh=new _l;class xl{constructor(e){if(this.manager=e!==void 0?e:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}xl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Fs extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ea extends Fs{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Ya=new st,Dc=new W,Nc=new W;class ta{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ya,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ir=new W,Pr=new Jt,_n=new W;class na extends Gt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ir,Pr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ir,Pr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ir,Pr,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ir,Pr,_n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Vn=new W,Uc=new Ve,Fc=new Ve;class kt extends na{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(ys*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,Fc),t.subVectors(Fc,Uc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hh extends ta{constructor(){super(new kt(90,1,0.5,500));this.isPointLightShadow=!0}}class Os extends Fs{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ia extends na{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Gh extends ta{constructor(){super(new ia(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class sa extends Fs{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ra extends _t{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Xi=-90,qi=1;class Bs extends Gt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Xi,qi,e,t);i.layers=this.layers,this.add(i);let s=new kt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new kt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new kt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new kt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let l=new kt(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let C=!1;if(e.isWebGLRenderer===!0)C=e.state.buffers.depth.getReversed();else C=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),C&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),C&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),C&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),C&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),C&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),C&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vl extends kt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var yl="\\[\\]\\.:\\/",of=new RegExp("["+yl+"]","g"),Ml="[^"+yl+"]",lf="[^"+yl.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Ml),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],Lr=["__proto__","constructor","prototype"];class Wh{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ot(e,t,n);else return new ot.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(of,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(pf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ot.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lr.includes(n)||Lr.includes(t.objectIndex)||Lr.includes(i)||Lr.includes(s)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Wh;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);class Vh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Ln=mf();function mf(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function gf(e){if(Math.abs(e)>65504)Oe("DataUtils.toHalfFloat(): Value out of range.");e=$e(e,-65504,65504),Ln.floatView[0]=e;let t=Ln.uint32View[0],n=t>>23&511;return Ln.baseTable[n]+((t&8388607)>>Ln.shiftTable[n])}function _f(e){let t=e>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(e&1023)]+Ln.exponentTable[t],Ln.floatView[0]}class zs{static toHalfFloat(e){return gf(e)}static fromHalfFloat(e){return _f(e)}}function bl(e,t,n,i){let s=xf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Oe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function du(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function vf(e){let t=new WeakMap;function n(l,c){let{array:u,usage:h}=l,f=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=e.HALF_FLOAT;else if(u instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=e.SHORT;else if(u instanceof Uint32Array)x=e.UNSIGNED_INT;else if(u instanceof Int32Array)x=e.INT;else if(u instanceof Int8Array)x=e.BYTE;else if(u instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let{array:h,updateRanges:f}=c;if(e.bindBuffer(u,l),f.length===0)e.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let x=1;x<f.length;x++){let C=f[p],g=f[x];if(g.start<=C.start+C.count+1)C.count=Math.max(C.count,g.start+g.count-C.start);else++p,f[p]=g}f.length=p+1;for(let x=0,C=f.length;x<C;x++){let g=f[x];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ANISOTROPY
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var _m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform float backgroundBlurriness;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:bf,alphamap_pars_fragment:Sf,alphatest_fragment:Ef,alphatest_pars_fragment:wf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Lf,iridescence_fragment:Df,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Gf,common:Wf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:$f,colorspace_fragment:Zf,colorspace_pars_fragment:Jf,envmap_fragment:Kf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Qf,envmap_pars_vertex:ep,envmap_physical_pars_fragment:up,envmap_vertex:tp,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:vp,lights_fragment_end:yp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:wp,map_fragment:Tp,map_pars_fragment:Ap,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Up,morphtarget_vertex:Fp,normal_fragment_begin:Op,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:$p,premultiplied_alpha_fragment:Zp,project_vertex:Jp,dithering_fragment:Kp,dithering_pars_fragment:jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:xm,background_vert:vm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:bm,cube_vert:Sm,cube_frag:Em,depth_vert:wm,depth_frag:Tm,distance_vert:Am,distance_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Nm,meshlambert_vert:Um,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Hm,meshphong_frag:Gm,meshphysical_vert:Wm,meshphysical_frag:Vm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:$m,shadow_vert:Zm,shadow_frag:Jm,sprite_vert:Km,sprite_frag:jm};class ha extends rn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:pi});s.uniforms.tEquirect.value=t;let r=new Vt(i,s),a=t.minFilter;if(t.minFilter===Mn)t.minFilter=At;return new Bs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Tl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Vt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===gi||e.mapping===qn){if(this._cubemapMaterial===null)this._cubemapMaterial=qh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Xh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=qh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Xh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function la(e,t,n){return new ha(e,{minFilter:Mn,generateMipmaps:t,type:sn,colorSpace:Vo,depthBuffer:n})}function as(e,t,n){return new Pt({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:n,side:Zt,blending:pi,depthTest:!1,depthWrite:!1})}function Xh(e){return as(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qh(e){return as(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qm=256,Yh=256,e0=512;class fu{constructor(e){this._cubeMapGenerator=new Tl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Rs(6/s),16),Qm),a=Math.min(2*r,Yh),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=la(r,!1,!1),n.texture.minFilter=At;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=t0();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===gi||e.mapping===qn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Rs(i),Yh),e0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=la(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function t0(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ve(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},wn={basic:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([Se.points,Se.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([Se.common,Se.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([Se.sprite,Se.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Bt([Se.common,Se.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Bt([Se.lights,Se.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};wn.physical={uniforms:Bt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var aa={r:0,b:0,g:0},n0=new st,pu=new We;pu.set(-1,0,0,0,1,0,0,0,1);function i0(e,t,n,i,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,x=null;function C(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let d=A.mapping;if((d===gi||d===qn||d===ws||d===Ts)&&_.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=g(_);else A=t.get(A)}return A}function g(_){let A=_.background,d=p.get(_);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(_,d);let v=_.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==v){let M=A.image;if(!(M&&(A.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;if(x===null)x=new fu(e);if(d.renderTarget=x.fromTexture(A,v,d.renderTarget),d.texture!==A){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);A.addEventListener("dispose",d.onTextureDispose),d.texture=A}d.version=A.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function m(_){let A=!1,d=C(_);if(d===null)w(a,o);else if(d&&d.isColor)w(d,1),A=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(_,A){let d=C(A);if(d&&d.isCubeTexture){if(c===void 0)c=new Vt(new Jn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Si(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,M,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(pu);if(c.material.toneMapped=Je.getTransfer(d.colorSpace)!==dt,u!==d||h!==d.version||f!==e.toneMapping)c.material.needsUpdate=!0,u=d,h=d.version,f=e.toneMapping;c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Vt(new Ns(2,2),new Pt({name:"BackgroundMaterial",uniforms:Si(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Je.getTransfer(d.colorSpace)!==dt,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),u!==d||h!==d.version||f!==e.toneMapping)l.material.needsUpdate=!0,u=d,h=d.version,f=e.toneMapping;l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)}}function w(_,A){_.getRGB(aa,al(e)),n.buffers.color.setClear(aa.r,aa.g,aa.b,A,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,w(a,o)},render:m,addToRenderList:b,dispose:y}}function s0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(T,P,L,N,B){let q=!1,F=h(T,N,L,P);if(r!==F)r=F,c(r.object);if(q=p(T,N,L,B),q)x(T,N,L,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(q||a){if(a=!1,y(T,P,L,N),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function u(T){return e.deleteVertexArray(T)}function h(T,P,L,N){let B=N.wireframe===!0,q=i[P.id];if(q===void 0)q={},i[P.id]=q;let F=T.isInstancedMesh===!0?T.id:0,te=q[F];if(te===void 0)te={},q[F]=te;let Z=te[L.id];if(Z===void 0)Z={},te[L.id]=Z;let ne=Z[B];if(ne===void 0)ne=f(l()),Z[B]=ne;return ne}function f(T){let P=[],L=[],N=[];for(let B=0;B<n;B++)P[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:T,attributes:{},index:null}}function p(T,P,L,N){let B=r.attributes,q=P.attributes,F=0,te=L.getAttributes();for(let Z in te)if(te[Z].location>=0){let _e=B[Z],pe=q[Z];if(pe===void 0){if(Z==="instanceMatrix"&&T.instanceMatrix)pe=T.instanceMatrix;if(Z==="instanceColor"&&T.instanceColor)pe=T.instanceColor}if(_e===void 0)return!0;if(_e.attribute!==pe)return!0;if(pe&&_e.data!==pe.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==N)return!0;return!1}function x(T,P,L,N){let B={},q=P.attributes,F=0,te=L.getAttributes();for(let Z in te)if(te[Z].location>=0){let _e=q[Z];if(_e===void 0){if(Z==="instanceMatrix"&&T.instanceMatrix)_e=T.instanceMatrix;if(Z==="instanceColor"&&T.instanceColor)_e=T.instanceColor}let pe={};if(pe.attribute=_e,_e&&_e.data)pe.data=_e.data;B[Z]=pe,F++}r.attributes=B,r.attributesNum=F,r.index=N}function C(){let T=r.newAttributes;for(let P=0,L=T.length;P<L;P++)T[P]=0}function g(T){m(T,0)}function m(T,P){let L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;if(L[T]=1,N[T]===0)e.enableVertexAttribArray(T),N[T]=1;if(B[T]!==P)e.vertexAttribDivisor(T,P),B[T]=P}function b(){let T=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)if(P[L]!==T[L])e.disableVertexAttribArray(L),P[L]=0}function w(T,P,L,N,B,q,F){if(F===!0)e.vertexAttribIPointer(T,P,L,B,q);else e.vertexAttribPointer(T,P,L,N,B,q)}function y(T,P,L,N){C();let B=N.attributes,q=L.getAttributes(),F=P.defaultAttributeValues;for(let te in q){let Z=q[te];if(Z.location>=0){let ne=B[te];if(ne===void 0){if(te==="instanceMatrix"&&T.instanceMatrix)ne=T.instanceMatrix;if(te==="instanceColor"&&T.instanceColor)ne=T.instanceColor}if(ne!==void 0){let _e=ne.normalized,pe=ne.itemSize,he=t.get(ne);if(he===void 0)continue;let{buffer:fe,type:Te,bytesPerElement:Pe}=he,De=Te===e.INT||Te===e.UNSIGNED_INT||ne.gpuType===ao;if(ne.isInterleavedBufferAttribute){let Ee=ne.data,Ke=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,He=ne.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ge=0;Ge<Z.locationSize;Ge++)m(Z.location+Ge,Ee.meshPerAttribute);if(T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let Ge=0;Ge<Z.locationSize;Ge++)g(Z.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let Ge=0;Ge<Z.locationSize;Ge++)w(Z.location+Ge,pe/Z.locationSize,Te,_e,Ke*Pe,(He+pe/Z.locationSize*Ge)*Pe,De)}else{if(ne.isInstancedBufferAttribute){for(let Ee=0;Ee<Z.locationSize;Ee++)m(Z.location+Ee,ne.meshPerAttribute);if(T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=ne.meshPerAttribute*ne.count}else for(let Ee=0;Ee<Z.locationSize;Ee++)g(Z.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let Ee=0;Ee<Z.locationSize;Ee++)w(Z.location+Ee,pe/Z.locationSize,Te,_e,pe*Pe,pe/Z.locationSize*Ee*Pe,De)}}else if(F!==void 0){let _e=F[te];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(Z.location,_e);break;case 3:e.vertexAttrib3fv(Z.location,_e);break;case 4:e.vertexAttrib4fv(Z.location,_e);break;default:e.vertexAttrib1fv(Z.location,_e)}}}}b()}function _(){M();for(let T in i){let P=i[T];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let F in q)u(q[F].object),delete q[F];delete N[B]}}delete i[T]}}function A(T){if(i[T.id]===void 0)return;let P=i[T.id];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let F in q)u(q[F].object),delete q[F];delete N[B]}}delete i[T.id]}function d(T){for(let P in i){let L=i[P];for(let N in L){let B=L[N];if(B[T.id]===void 0)continue;let q=B[T.id];for(let F in q)u(q[F].object),delete q[F];delete B[T.id]}}}function v(T){for(let P in i){let L=i[P],N=T.isInstancedMesh===!0?T.id:0,B=L[N];if(B===void 0)continue;for(let q in B){let F=B[q];for(let te in F)u(F[te].object),delete F[te];delete B[q]}if(delete L[N],Object.keys(L).length===0)delete i[P]}}function M(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:I,dispose:_,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:C,enableAttribute:g,disableUnusedAttributes:b}}function r0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];n.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){if(d!==Wt&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(d){let v=d===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==fn&&d!==bn&&!v&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:C,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:y,maxSamples:_,samples:A}}function o0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new xn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,p){let{clippingPlanes:x,clipIntersection:C,clipShadows:g}=h,m=e.get(h);if(!s||x===null||x.length===0||r&&!g)if(r)u(null);else c();else{let b=r?0:i,w=b*4,y=m.clippingState||null;l.value=y,y=u(x,f,w,p);for(let _=0;_!==w;++_)y[_]=n[_];m.clippingState=y,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,f,p,x){let C=h!==null?h.length:0,g=null;if(C!==0){if(g=l.value,x!==!0||g===null){let m=p+C*4,b=f.matrixWorldInverse;if(o.getNormalMatrix(b),g===null||g.length<m)g=new Float32Array(m);for(let w=0,y=p;w!==C;++w,y+=4)a.copy(h[w]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,g}}var $h=256,l0=3,c0=20,mu=256,gu=16,h0=3,u0=new W,d0=new Ie;class ca{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=u0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:f,autoClearStencil:p}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(d0);let C=new Bs(n,i,c);if(C.position.copy(a),C.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=f,o.autoClearStencil=p,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($h,Rs(e))}_fromTexture(e,t){if(e.mapping===gi||e.mapping===qn)this._setSize(e.image.length===0?$h:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=la(e,!1,!1),n=Math.log2(e)-l0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=la(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=f0(),this._integrationMaterial=p0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/gu);for(let r=0;r<=n;r++){let a=ca.lodToRoughness(r,n);if(r>n-h0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(mu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=m0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function f0(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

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
	`)}function p0(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function m0(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`)}function g0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(f,p=!1){if(f===null||f===void 0)return null;if(p)return a(f);return r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ws||p===Ts)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let C=new ha(x.height);return C.fromEquirectangularTexture(e,f),t.set(f,C),f.addEventListener("dispose",c),o(C.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===ws||p===Ts,C=p===gi||p===qn;if(x||C){let g=n.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m){if(i===null)i=new ca(e);return g=x?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture}else if(g!==void 0)return g.texture;else{let b=f.image;if(x&&b&&b.height>0||C&&b&&l(b)){if(i===null)i=new ca(e);return g=x?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture}else return null}}}return f}function o(f,p){if(p===ws)f.mapping=gi;else if(p===Ts)f.mapping=qn;return f}function l(f){let p=0,x=6;for(let C=0;C<x;C++)if(f[C]!==void 0)p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=t.get(p);if(x!==void 0)t.delete(p),x.dispose()}function u(f){let p=f.target;p.removeEventListener("dispose",u);let x=n.get(p);if(x!==void 0)n.delete(p),x.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function _0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)vn("WebGLRenderer: "+i+" extension not supported.");return s}}}function x0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let C=r.get(x);if(C)t.remove(C),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,C){if(s[C.id]!==void 0)return C;return C.addEventListener("dispose",o),s[C.id]=new WeakRef(C),a.register(C,C.id,C),n.memory.geometries++,C}function u(x){let C=x.attributes;for(let g in C)t.update(C[g],e.ARRAY_BUFFER)}function h(x){let C=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let b=C!==null?C.count:g.count-1,y=new(g.count>=65535?Xr:Vr)(Math.ceil(b/3)*6,1),_=y.array;if(C!==null){let d=C.array;m=C.version;for(let v=0,M=0;v<b;v+=3){let I=d[v+0],T=d[v+1],P=d[v+2];_[M++]=I,_[M++]=T,_[M++]=T,_[M++]=P,_[M++]=P,_[M++]=I}}else{m=g.version;for(let d=0,v=0;d<b;d+=3){let M=d+0,I=d+1,T=d+2;_[v++]=M,_[v++]=I,_[v++]=I,_[v++]=T,_[v++]=T,_[v++]=M}}y.version=m;let A=r.get(x);if(A)t.remove(A);r.set(x,y)}function f(x){let C=r.get(x);if(C){let g=x.index;if(g!==null){if(C.version<g.version)h(x)}}else h(x);return r.get(x)}function p(){for(let x in s){let C=s[x].deref();if(C!==void 0)l(C)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function v0(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){e.drawElements(i,f,r,h*a),n.update(f,i,1)}function c(h,f,p){if(p===0)return;e.drawElementsInstanced(i,f,r,h*a,p),n.update(f,i,p)}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let C=0;for(let g=0;g<p;g++)C+=f[g];n.update(C,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function y0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function M0(e,t,n){let i=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let M=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",M)};if(f!==void 0)f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;if(p===!0)w=1;if(x===!0)w=2;if(C===!0)w=3;let y=o.attributes.position.count*w,_=1;if(y>t.maxTextureSize)_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let A=new Float32Array(y*_*4*h),d=new ts(A,y,_,h);d.type=bn,d.needsUpdate=!0;let v=w*4;for(let I=0;I<h;I++){let T=g[I],P=m[I],L=b[I],N=y*_*4*I;for(let B=0;B<T.count;B++){let q=B*v;if(p===!0)s.fromBufferAttribute(T,B),A[N+q+0]=s.x,A[N+q+1]=s.y,A[N+q+2]=s.z,A[N+q+3]=0;if(x===!0)s.fromBufferAttribute(P,B),A[N+q+4]=s.x,A[N+q+5]=s.y,A[N+q+6]=s.z,A[N+q+7]=0;if(C===!0)s.fromBufferAttribute(L,B),A[N+q+8]=s.x,A[N+q+9]=s.y,A[N+q+10]=s.z,A[N+q+11]=L.itemSize===4?s.w:1}}f={count:h,texture:d,size:new Ve(y,_)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let C=0;C<c.length;C++)p+=c[C];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function b0(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u)t.update(f),r.set(f,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return f}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var S0={[Qa]:"LINEAR_TONE_MAPPING",[eo]:"REINHARD_TONE_MAPPING",[to]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[io]:"AGX_TONE_MAPPING",[so]:"NEUTRAL_TONE_MAPPING",[no]:"CUSTOM_TONE_MAPPING"};function E0(e,t,n,i,s,r){let a=new rn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(u,h),p=new ia(-1,1,1,-1,0,1),x=null,C=null,g=!1,m,b=null,w=[],y=!1,_=performance.now();this.setSize=function(A,d){if(a.setSize(A,d),o!==null)o.setSize(A,d);if(l!==null)l.setSize(A,d);for(let v=0;v<w.length;v++){let M=w[v];if(M.setSize)M.setSize(A,d)}},this.setEffects=function(A){w=A,y=w.length>0&&w[0].isRenderPass===!0;let{width:d,height:v}=a;if(w.length>0&&o===null)o=new rn(d,v,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(d,v,{type:sn,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&w.some((I)=>I.needsDepthTexture===!0);if(M!==(a.depthTexture!==null)){if(M===!0&&c===null){if(c=new Zn(d,v),r===!0)c.format=Nn,c.type=_i}a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M}for(let I=0;I<w.length;I++){let T=w[I];if(T.setSize)T.setSize(d,v);if(M&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(c)}},this.begin=function(A,d){if(g)return!1;if(A.toneMapping===yn&&w.length===0)return!1;if(b=d,d!==null){let{width:v,height:M}=d;if(a.width!==v||a.height!==M)this.setSize(v,M)}if(y===!1)A.setRenderTarget(a);return m=A.toneMapping,A.toneMapping=yn,!0},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=m,g=!0;let d=performance.now(),v=(d-_)/1000;_=d;let M=a,I=o;for(let T=0;T<w.length;T++){let P=w[T];if(P.enabled===!1)continue;if(P.render(A,I,M,v),P.needsSwap!==!1)M=I,I=I===o?l:o}if(x!==A.outputColorSpace||C!==A.toneMapping){if(x=A.outputColorSpace,C=A.toneMapping,h.defines={},Je.getTransfer(x)===dt)h.defines.SRGB_TRANSFER="";let T=S0[C];if(T)h.defines[T]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,A.setRenderTarget(b),A.render(f,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var _u=new Ft,xu=new Zn(1,1),vu=new Zr(1),yu=new ts,Mu=new sl,bu=new $r,Zh=[],Jh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function os(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Zh[s];if(r===void 0)r=new Float32Array(s),Zh[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Rt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ct(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ua(e,t){let n=Jh[t];if(n===void 0)n=new Int32Array(t),Jh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function w0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function T0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2fv(this.addr,t),Ct(n,t)}}function A0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Rt(n,t))return;e.uniform3fv(this.addr,t),Ct(n,t)}}function R0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4fv(this.addr,t),Ct(n,t)}}function C0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;Qh.set(i),e.uniformMatrix2fv(this.addr,!1,Qh),Ct(n,i)}}function I0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;jh.set(i),e.uniformMatrix3fv(this.addr,!1,jh),Ct(n,i)}}function P0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;Kh.set(i),e.uniformMatrix4fv(this.addr,!1,Kh),Ct(n,i)}}function L0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function D0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2iv(this.addr,t),Ct(n,t)}}function N0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3iv(this.addr,t),Ct(n,t)}}function U0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4iv(this.addr,t),Ct(n,t)}}function F0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function O0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2uiv(this.addr,t),Ct(n,t)}}function B0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3uiv(this.addr,t),Ct(n,t)}}function z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4uiv(this.addr,t),Ct(n,t)}}function da(e){if(e.version===0)e.compareFunction=$o,e.needsUpdate=!0;return e}function k0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=da(xu);else r=_u;n.setTexture2D(t||r,s)}function H0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Mu,s)}function G0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=da(vu);else r=bu;n.setTextureCube(t||r,s)}function W0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||yu,s)}function V0(e){switch(e){case 5126:return w0;case 35664:return T0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return F0;case 36294:return O0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function X0(e,t){e.uniform1fv(this.addr,t)}function q0(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function Y0(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function $0(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function Z0(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function J0(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function K0(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function j0(e,t){e.uniform1iv(this.addr,t)}function Q0(e,t){e.uniform2iv(this.addr,t)}function eg(e,t){e.uniform3iv(this.addr,t)}function tg(e,t){e.uniform4iv(this.addr,t)}function ng(e,t){e.uniform1uiv(this.addr,t)}function ig(e,t){e.uniform2uiv(this.addr,t)}function sg(e,t){e.uniform3uiv(this.addr,t)}function rg(e,t){e.uniform4uiv(this.addr,t)}function ag(e,t,n){let i=this.cache,s=t.length,r=ua(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=da(xu);else a=_u;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function og(e,t,n){let i=this.cache,s=t.length,r=ua(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Mu,r[a])}function lg(e,t,n){let i=this.cache,s=t.length,r=ua(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=da(vu);else a=bu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function cg(e,t,n){let i=this.cache,s=t.length,r=ua(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||yu,r[a])}function hg(e){switch(e){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return $0;case 35674:return Z0;case 35675:return J0;case 35676:return K0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class Su{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V0(t.type)}}class Eu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}}class wu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Sl=/(\w+)(\])?(\[|\.)?/g;function eu(e,t){e.seq.push(t),e.map[t.id]=t}function ug(e,t,n){let i=e.name,s=i.length;Sl.lastIndex=0;while(!0){let r=Sl.exec(i),a=Sl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){eu(n,c===void 0?new Su(o,e,t):new Eu(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new wu(o),eu(n,h);n=h}}}class Gs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);ug(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function tu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var dg=37297,fg=0;function pg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var nu=new We;function mg(e){Je._getMatrix(nu,Je.workingColorSpace,e);let t=`mat3( ${nu.elements.map((n)=>n.toFixed(4))} )`;switch(Je.getTransfer(e)){case Xo:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function iu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+pg(e.getShaderSource(t),o)}else return r}function gg(e,t){let n=mg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _g={[Qa]:"Linear",[eo]:"Reinhard",[to]:"Cineon",[Es]:"ACESFilmic",[io]:"AgX",[so]:"Neutral",[no]:"Custom"};function xg(e,t){let n=_g[t];if(n===void 0)return Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var oa=new W;function vg(){Je.getLuminanceCoefficients(oa);let e=oa.x.toFixed(4),t=oa.y.toFixed(4),n=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function yg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Mg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function bg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Hs(e){return e!==""}function su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ru(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(e){return e.replace(Sg,Eg)}function Eg(e,t){let n=Xe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wl(n)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(e){return e.replace(wg,Tg)}function Tg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Ag={[fi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function Rg(e){return Ag[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[qn]:"ENVMAP_MODE_REFRACTION"};function Ig(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Cg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[ph]:"ENVMAP_BLENDING_MULTIPLY",[mh]:"ENVMAP_BLENDING_MIX",[gh]:"ENVMAP_BLENDING_ADD"};function Lg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Pg[e.combine]||"ENVMAP_BLENDING_NONE"}function Dg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Rg(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ig(n),h=Lg(n),f=yg(n),p=Mg(r),x=s.createProgram(),C,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(C=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Hs).join(`
`),C.length>0)C+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Hs).join(`
`),g.length>0)g+=`
`}else C=[ou(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[ou(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yn?"#define TONE_MAPPING":"",n.toneMapping!==yn?Xe.tonemapping_pars_fragment:"",n.toneMapping!==yn?xg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,gg("linearToOutputTexel",n.outputColorSpace),vg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Hs).join(`
`);if(a=wl(a),a=su(a,n),a=ru(a,n),o=wl(o),o=su(o,n),o=ru(o,n),a=au(a),o=au(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,C=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,g=["#define varying in",n.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let b=m+C+a,w=m+g+o,y=tu(s,s.VERTEX_SHADER,b),_=tu(s,s.FRAGMENT_SHADER,w);if(s.attachShader(x,y),s.attachShader(x,_),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function A(I){if(e.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(_)||"",N=T.trim(),B=P.trim(),q=L.trim(),F=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,y,_);else{let Z=iu(s,y,"vertex"),ne=iu(s,_,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+Z+`
`+ne)}else if(N!=="")Oe("WebGLProgram: Program Info Log:",N);else if(B===""||q==="")te=!1;if(te)I.diagnostics={runnable:F,programLog:N,vertexShader:{log:B,prefix:C},fragmentShader:{log:q,prefix:g}}}s.deleteShader(y),s.deleteShader(_),d=new Gs(s,x),v=bg(s,x)}let d;this.getUniforms=function(){if(d===void 0)A(this);return d};let v;this.getAttributes=function(){if(v===void 0)A(this);return v};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(x,dg);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=_,this}var Ng=0;class Tu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Au(e),t.set(e,n);return n}}class Au{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}}function Ug(e){return e===vi||e===kr||e===Hr}function Fg(e,t,n,i,s,r){let a=new Gr,o=new Tu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function x(d,v,M,I,T,P){let L=I.fog,N=T.geometry,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=t.get(d.envMap||B,q),te=f[d.type],Z=i.precision;if(d.precision!==null){if(Z=i.getMaxPrecision(d.precision),Z!==d.precision)Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead.")}let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,_e=ne!==void 0?ne.length:0,pe=0;if(N.morphAttributes.position!==void 0)pe=1;if(N.morphAttributes.normal!==void 0)pe=2;if(N.morphAttributes.color!==void 0)pe=3;let he,fe,Te,Pe;if(te){let me=wn[te];he=me.vertexShader,fe=me.fragmentShader}else{he=d.vertexShader,fe=d.fragmentShader;let me=o.getVertexShaderStage(d),Be=o.getFragmentShaderStage(d);o.update(d,me,Be),Te=me.id,Pe=Be.id}let De=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),Ke=T.isInstancedMesh===!0,He=T.isBatchedMesh===!0,Ge=!!d.map,nt=!!d.matcap,qe=!!F,lt=qe&&F.isPMREMTexture===!0,ht=!!d.aoMap,Fe=!!d.lightMap,je=!!d.bumpMap&&d.wireframe===!1,rt=!!d.normalMap,mt=!!d.displacementMap,xt=!!d.emissiveMap,St=!!d.metalnessMap,Xt=!!d.roughnessMap,z=d.anisotropy>0,qt=d.clearcoat>0,it=d.diffuseRoughness>0,yt=d.dispersion>0,be=d.retroreflectivity>0,H=d.iridescence>0,V=d.sheen>0,j=d.transmission>0,ue=z&&!!d.anisotropyMap,E=qt&&!!d.clearcoatMap,S=qt&&!!d.clearcoatNormalMap,U=qt&&!!d.clearcoatRoughnessMap,ee=it&&!!d.diffuseRoughnessMap,Q=H&&!!d.iridescenceMap,K=H&&!!d.iridescenceThicknessMap,ce=V&&!!d.sheenColorMap,k=V&&!!d.sheenRoughnessMap,ie=!!d.specularMap,ge=!!d.specularColorMap,Ae=!!d.specularIntensityMap,D=j&&!!d.transmissionMap,Y=j&&!!d.thicknessMap,oe=!!d.gradientMap,de=!!d.alphaMap,G=d.alphaTest>0,le=!!d.alphaHash,ae=!!d.extensions,re=yn;if(d.toneMapped){if(De===null||De.isXRRenderTarget===!0)re=e.toneMapping}let xe=lt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ve={shaderID:te,shaderType:d.type,shaderName:d.name,vertexShader:he,fragmentShader:fe,defines:d.defines,customVertexShaderID:Te,customFragmentShaderID:Pe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:He,batchingColor:He&&T._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&T.instanceColor!==null,instancingMorph:Ke&&T.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ge,matcap:nt,envMap:qe,envMapMode:qe&&F.mapping,envMapPMREM:lt,envMapMaxLod:lt?xe.length-1:null,envMapSize:lt?xe[0].width:null,aoMap:ht,lightMap:Fe,bumpMap:je,normalMap:rt,displacementMap:mt,emissiveMap:xt,normalMapObjectSpace:rt&&d.normalMapType===wh,normalMapTangentSpace:rt&&d.normalMapType===Wo,packedNormalMap:rt&&d.normalMapType===Wo&&Ug(d.normalMap.format),metalnessMap:St,roughnessMap:Xt,anisotropy:z,anisotropyMap:ue,clearcoat:qt,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:it,diffuseRoughnessMap:ee,dispersion:yt,retroreflection:be,iridescence:H,iridescenceMap:Q,iridescenceThicknessMap:K,sheen:V,sheenColorMap:ce,sheenRoughnessMap:k,specularMap:ie,specularColorMap:ge,specularIntensityMap:Ae,transmission:j,transmissionMap:D,thicknessMap:Y,gradientMap:oe,opaque:d.transparent===!1&&d.blending===mi&&d.alphaToCoverage===!1,alphaMap:de,alphaTest:G,alphaHash:le,combine:d.combine,mapUv:Ge&&p(d.map.channel),aoMapUv:ht&&p(d.aoMap.channel),lightMapUv:Fe&&p(d.lightMap.channel),bumpMapUv:je&&p(d.bumpMap.channel),normalMapUv:rt&&p(d.normalMap.channel),displacementMapUv:mt&&p(d.displacementMap.channel),emissiveMapUv:xt&&p(d.emissiveMap.channel),metalnessMapUv:St&&p(d.metalnessMap.channel),roughnessMapUv:Xt&&p(d.roughnessMap.channel),anisotropyMapUv:ue&&p(d.anisotropyMap.channel),clearcoatMapUv:E&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:k&&p(d.sheenRoughnessMap.channel),specularMapUv:ie&&p(d.specularMap.channel),specularColorMapUv:ge&&p(d.specularColorMap.channel),specularIntensityMapUv:Ae&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:Y&&p(d.thicknessMap.channel),alphaMapUv:de&&p(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(rt||z),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!N.attributes.uv&&(Ge||de),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&rt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ee,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:pe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((me)=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&M.length>0,shadowMapType:e.shadowMap.type,toneMapping:re,decodeVideoTexture:Ge&&d.map.isVideoTexture===!0&&Je.getTransfer(d.map.colorSpace)===dt,decodeVideoTextureEmissive:xt&&d.emissiveMap.isVideoTexture===!0&&Je.getTransfer(d.emissiveMap.colorSpace)===dt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ot,flipSided:d.side===Zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ae&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&d.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function C(d){let v=[];if(d.shaderID)v.push(d.shaderID);else v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let M in d.defines)v.push(M),v.push(d.defines[M]);if(d.isRawShaderMaterial===!1)g(v,d),m(v,d);return v.push(d.customProgramCacheKey),v.join()}function g(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function m(d,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(d.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);d.push(a.mask)}function b(d){let v=f[d.type],M;if(v){let I=wn[v];M=Bh.clone(I.uniforms)}else M=d.uniforms;return M}function w(d,v){let M=u.get(v);if(M!==void 0)++M.usedTimes;else M=new Dg(e,v,d,s),c.push(M),u.set(v,M);return M}function y(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function _(d){o.remove(d)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:C,getUniforms:b,acquireProgram:w,releaseProgram:y,releaseShaderCache:_,programs:c,dispose:A}}function Og(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Bg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function lu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function cu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(f){let p=0;if(f.isInstancedMesh)p+=2;if(f.isSkinnedMesh)p+=1;return p}function o(f,p,x,C,g,m){let b=e[t];if(b===void 0)b={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:C,renderOrder:f.renderOrder,z:g,group:m},e[t]=b;else b.id=f.id,b.object=f,b.geometry=p,b.material=x,b.materialVariant=a(f),b.groupOrder=C,b.renderOrder=f.renderOrder,b.z=g,b.group=m;return t++,b}function l(f,p,x,C,g,m,b){if(b.reversedDepth===!0)g=-g;let w=o(f,p,x,C,g,m);if(x.transmission>0)i.push(w);else if(x.transparent===!0)s.push(w);else n.push(w)}function c(f,p,x,C,g,m){let b=o(f,p,x,C,g,m);if(x.transmission>0)i.unshift(b);else if(x.transparent===!0)s.unshift(b);else n.unshift(b)}function u(f,p){if(n.length>1)n.sort(f||Bg);if(i.length>1)i.sort(p||lu);if(s.length>1)s.sort(p||lu)}function h(){for(let f=t,p=e.length;f<p;f++){let x=e[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function zg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new cu,e.set(i,[a]);else if(s>=r.length)a=new cu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function kg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new W,color:new Ie};break;case"SpotLight":n={position:new W,direction:new W,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=n,n}}}function Hg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Gg=0;function Wg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Vg(e){let t=new kg,n=Hg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new st,a=new st;function o(c){let u=0,h=0,f=0,p=0,x=0,C=0,g=0,m=0,b=0,w=0,y=0,_=0,A=0,d=0,v=0,M=0;c.sort(Wg);for(let T=0,P=c.length;T<P;T++){let L=c[T],{color:N,intensity:B,distance:q}=L,F=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===vi)F=L.shadow.map.texture;else F=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)u+=N.r*B,h+=N.g*B,f+=N.b*B;else if(L.isSunLight){let te=t.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,ne=n.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=ne,i.sunShadowMap[x]=F;let _e=Z.getViewportCount();for(let pe=0;pe<_e;pe++)i.sunShadowMatrix[C+pe]=Z.getMatrix(pe),i.sunShadowCascade[C+pe]=Z._cascadeData[pe];C+=_e,x++}i.sun[p]=te,p++}else if(L.isDirectionalLight){let te=t.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,ne=n.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=L.shadow.matrix,_++}i.directional[g]=te,g++}else if(L.isSpotLight){let te=t.get(L);te.position.setFromMatrixPosition(L.matrixWorld),te.color.copy(N).multiplyScalar(B),te.distance=q,te.coneCos=Math.cos(L.angle),te.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),te.decay=L.decay,i.spot[b]=te;let Z=L.shadow;if(L.map){if(i.spotLightMap[v]=L.map,v++,Z.updateMatrices(L),L.castShadow)M++}if(i.spotLightMatrix[b]=Z.matrix,L.castShadow){let ne=n.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,i.spotShadow[b]=ne,i.spotShadowMap[b]=F,d++}b++}else if(L.isRectAreaLight){let te=t.get(L);te.color.copy(N).multiplyScalar(B),te.halfWidth.set(L.width*0.5,0,0),te.halfHeight.set(0,L.height*0.5,0),i.rectArea[w]=te,w++}else if(L.isPointLight){let te=t.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),te.distance=L.distance,te.decay=L.decay,L.castShadow){let Z=L.shadow,ne=n.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,ne.shadowCameraNear=Z.camera.near,ne.shadowCameraFar=Z.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=L.shadow.matrix,A++}i.point[m]=te,m++}else if(L.isHemisphereLight){let te=t.get(L);te.skyColor.copy(L.color).multiplyScalar(B),te.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[y]=te,y++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2;else i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;if(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==b||I.rectAreaLength!==w||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==_||I.numPointShadows!==A||I.numSpotShadows!==d||I.numSpotMaps!==v)i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+v-M,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=M,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=b,I.rectAreaLength=w,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=_,I.numPointShadows=A,I.numSpotShadows=d,I.numSpotMaps=v,i.version=Gg++}function l(c,u){let h=0,f=0,p=0,x=0,C=0,g=0,m=u.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let y=c[b];if(y.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let _=i.rectArea[C];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*0.5,0,0),_.halfHeight.set(0,y.height*0.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),C++}else if(y.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function hu(e){let t=new Vg(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xg(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new hu(e),t.set(s,[o]);else if(r>=a.length)o=new hu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`,$g=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Zg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],uu=new st,ks=new W,El=new W;function Jg(e,t,n){let i=new di,s=new Ve,r=new Ve,a=new ct,o=new rs,l=new ll,c={},u=n.maxTextureSize,h={[Ki]:Zt,[Zt]:Ki,[Ot]:Ot},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new _t;x.setAttribute("position",new vt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let C=new Vt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let m=this.type;this.render=function(A,d,v){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===kc)Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi;let M=e.getRenderTarget(),I=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),P=e.state;if(P.setBlending(pi),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;if(L)d.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((B)=>B.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,B=A.length;N<B;N++){let q=A[N],F=q.shadow;if(F===void 0){Oe("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let te=F.getFrameExtents();if(s.multiply(te),r.copy(F.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/te.x),s.x=r.x*te.x,F.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/te.y),s.y=r.y*te.y,F.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Z,F.map===null||L===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Ji){if(q.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new rn(s.x,s.y,{format:vi,type:sn,minFilter:At,magFilter:At,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Zn(s.x,s.y,bn),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=xi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qt,F.map.depthTexture.magFilter=Qt}else{if(q.isPointLight)F.map=new ha(s.x),F.map.depthTexture=new Zr(s.x,Yn);else F.map=new rn(s.x,s.y),F.map.depthTexture=new Zn(s.x,s.y,Yn);if(F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=xi,this.type===fi)F.map.depthTexture.compareFunction=Z?Yo:qo,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qt,F.map.depthTexture.magFilter=Qt}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let ne=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(q.isPointLight!==!0)F.updateMatrices(q,v);let _e=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let pe=0;pe<ne;pe++){let he=F.getCamera(pe);if(q.isPointLight){let{camera:fe,matrix:Te}=F,Pe=q.distance||fe.far;if(Pe!==fe.far)fe.far=Pe,fe.updateProjectionMatrix();ks.setFromMatrixPosition(q.matrixWorld),fe.position.copy(ks),El.copy(fe.position),El.add($g[pe]),fe.up.copy(Zg[pe]),fe.lookAt(El),fe.updateMatrixWorld(),Te.makeTranslation(-ks.x,-ks.y,-ks.z),uu.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),F._frustum.setFromProjectionMatrix(uu,fe.coordinateSystem,fe.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,pe),e.clear();else{if(pe===0)e.setRenderTarget(F.map),e.clear();let fe=F.getViewport(pe);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),P.viewport(a)}i=F.getFrustum(pe),y(d,v,he,q,_e,this.type)}if(F.isPointLightShadow!==!0&&this.type===Ji)b(F,v);F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(M,I,T)};function b(A,d){let v=t.update(C);if(f.defines.VSM_SAMPLES!==A.blurSamples)f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new rn(s.x,s.y,{format:vi,type:sn});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,v,f,C,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,v,p,C,null)}function w(A,d,v,M){let I=null,T=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)I=T;else if(I=v.isPointLight===!0?l:o,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=I.uuid,L=d.uuid,N=c[P];if(N===void 0)N={},c[P]=N;let B=N[L];if(B===void 0)B=I.clone(),N[L]=B,d.addEventListener("dispose",_);I=B}if(I.visible=d.visible,I.wireframe=d.wireframe,M===Ji)I.side=d.shadowSide!==null?d.shadowSide:d.side;else I.side=d.shadowSide!==null?d.shadowSide:h[d.side];if(I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=e.properties.get(I);P.light=v}return I}function y(A,d,v,M,I,T){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&T===Ji)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let N=t.update(A),B=A.material;if(Array.isArray(B)){let q=N.groups;for(let F=0,te=q.length;F<te;F++){let Z=q[F],ne=B[Z.materialIndex];if(ne&&ne.visible){let _e=w(A,ne,M,T);A.onBeforeShadow(e,A,d,v,N,_e,Z),e.renderBufferDirect(v,null,N,_e,A,Z),A.onAfterShadow(e,A,d,v,N,_e,Z)}}}else if(B.visible){let q=w(A,B,M,T);A.onBeforeShadow(e,A,d,v,N,q,null),e.renderBufferDirect(v,null,N,q,A,null),A.onAfterShadow(e,A,d,v,N,q,null)}}}let L=A.children;for(let N=0,B=L.length;N<B;N++)y(L[N],d,v,M,I,T)}function _(A){A.target.removeEventListener("dispose",_);for(let v in c){let M=c[v],I=A.target.uuid;if(I in M)M[I].dispose(),delete M[I]}}}function Kg(e,t){function n(){let D=!1,Y=new ct,oe=null,de=new ct(0,0,0,0);return{setMask:function(G){if(oe!==G&&!D)e.colorMask(G,G,G,G),oe=G},setLocked:function(G){D=G},setClear:function(G,le,ae,re,xe){if(xe===!0)G*=re,le*=re,ae*=re;if(Y.set(G,le,ae,re),de.equals(Y)===!1)e.clearColor(G,le,ae,re),de.copy(Y)},reset:function(){D=!1,oe=null,de.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,oe=null,de=null,G=null;return{setReversed:function(le){if(Y!==le){let ae=t.get("EXT_clip_control");if(le)ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT);else ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);Y=le;let re=G;G=null,this.setClear(re)}},getReversed:function(){return Y},setTest:function(le){if(le)Ee(e.DEPTH_TEST);else Ke(e.DEPTH_TEST)},setMask:function(le){if(oe!==le&&!D)e.depthMask(le),oe=le},setFunc:function(le){if(Y)le=Nh[le];if(de!==le){switch(le){case oh:e.depthFunc(e.NEVER);break;case lh:e.depthFunc(e.ALWAYS);break;case ch:e.depthFunc(e.LESS);break;case ja:e.depthFunc(e.LEQUAL);break;case hh:e.depthFunc(e.EQUAL);break;case uh:e.depthFunc(e.GEQUAL);break;case dh:e.depthFunc(e.GREATER);break;case fh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=le}},setLocked:function(le){D=le},setClear:function(le){if(G!==le){if(G=le,Y)le=1-le;e.clearDepth(le)}},reset:function(){D=!1,oe=null,de=null,G=null,Y=!1}}}function s(){let D=!1,Y=null,oe=null,de=null,G=null,le=null,ae=null,re=null,xe=null;return{setTest:function(ve){if(!D)if(ve)Ee(e.STENCIL_TEST);else Ke(e.STENCIL_TEST)},setMask:function(ve){if(Y!==ve&&!D)e.stencilMask(ve),Y=ve},setFunc:function(ve,me,Be){if(oe!==ve||de!==me||G!==Be)e.stencilFunc(ve,me,Be),oe=ve,de=me,G=Be},setOp:function(ve,me,Be){if(le!==ve||ae!==me||re!==Be)e.stencilOp(ve,me,Be),le=ve,ae=me,re=Be},setLocked:function(ve){D=ve},setClear:function(ve){if(xe!==ve)e.clearStencil(ve),xe=ve},reset:function(){D=!1,Y=null,oe=null,de=null,G=null,le=null,ae=null,re=null,xe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,x=[],C=null,g=!1,m=null,b=null,w=null,y=null,_=null,A=null,d=null,v=new Ie(0,0,0),M=0,I=!1,T=null,P=null,L=null,N=null,B=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,te=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(Z)[1]),F=te>=1;else if(Z.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),F=te>=2;let ne=null,_e={},pe=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),fe=new ct().fromArray(pe),Te=new ct().fromArray(he);function Pe(D,Y,oe,de){let G=new Uint8Array(4),le=e.createTexture();e.bindTexture(D,le),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ae=0;ae<oe;ae++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,G);else e.texImage2D(Y+ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,G);return le}let De={};De[e.TEXTURE_2D]=Pe(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=Pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(e.DEPTH_TEST),a.setFunc(ja),rt(!1),mt(Za),Ee(e.CULL_FACE),Fe(pi);function Ee(D){if(u[D]!==!0)e.enable(D),u[D]=!0}function Ke(D){if(u[D]!==!1)e.disable(D),u[D]=!1}function He(D,Y){if(D===e.FRAMEBUFFER){if(f[e.DRAW_FRAMEBUFFER]===Y&&f[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),f[e.DRAW_FRAMEBUFFER]=Y,f[e.READ_FRAMEBUFFER]=Y,!0}if(f[D]===Y)return!1;return e.bindFramebuffer(D,Y),f[D]=Y,!0}function Ge(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return f[D]||null}function nt(D,Y){let oe=x,de=!1;if(D){if(oe=p.get(Y),oe===void 0)oe=[],p.set(Y,oe);let G=D.textures;if(oe.length!==G.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let le=0,ae=G.length;le<ae;le++)oe[le]=e.COLOR_ATTACHMENT0+le;oe.length=G.length,de=!0}}else if(oe[0]!==e.BACK)oe[0]=e.BACK,de=!0;if(de)e.drawBuffers(oe)}function qe(D){if(C!==D)return e.useProgram(D),C=D,!0;return!1}let lt={[ji]:e.FUNC_ADD,[Gc]:e.FUNC_SUBTRACT,[Wc]:e.FUNC_REVERSE_SUBTRACT};lt[Vc]=e.MIN,lt[Xc]=e.MAX;let ht={[qc]:e.ZERO,[Yc]:e.ONE,[$c]:e.SRC_COLOR,[Jc]:e.SRC_ALPHA,[nh]:e.SRC_ALPHA_SATURATE,[eh]:e.DST_COLOR,[jc]:e.DST_ALPHA,[Zc]:e.ONE_MINUS_SRC_COLOR,[Kc]:e.ONE_MINUS_SRC_ALPHA,[th]:e.ONE_MINUS_DST_COLOR,[Qc]:e.ONE_MINUS_DST_ALPHA,[ih]:e.CONSTANT_COLOR,[sh]:e.ONE_MINUS_CONSTANT_COLOR,[rh]:e.CONSTANT_ALPHA,[ah]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(D,Y,oe,de,G,le,ae,re,xe,ve){if(D===pi){if(g===!0)Ke(e.BLEND),g=!1;return}if(g===!1)Ee(e.BLEND),g=!0;if(D!==Hc){if(D!==m||ve!==I){if(b!==ji||_!==ji)e.blendEquation(e.FUNC_ADD),b=ji,_=ji;if(ve)switch(D){case mi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ss:e.blendFunc(e.ONE,e.ONE);break;case Ja:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case mi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ss:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ja:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ka:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}w=null,y=null,A=null,d=null,v.set(0,0,0),M=0,m=D,I=ve}return}if(G=G||Y,le=le||oe,ae=ae||de,Y!==b||G!==_)e.blendEquationSeparate(lt[Y],lt[G]),b=Y,_=G;if(oe!==w||de!==y||le!==A||ae!==d)e.blendFuncSeparate(ht[oe],ht[de],ht[le],ht[ae]),w=oe,y=de,A=le,d=ae;if(re.equals(v)===!1||xe!==M)e.blendColor(re.r,re.g,re.b,xe),v.copy(re),M=xe;m=D,I=!1}function je(D,Y){D.side===Ot?Ke(e.CULL_FACE):Ee(e.CULL_FACE);let oe=D.side===Zt;if(Y)oe=!oe;rt(oe),D.blending===mi&&D.transparent===!1?Fe(pi):Fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;if(o.setTest(de),de)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):Ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function rt(D){if(T!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);T=D}}function mt(D){if(D!==Bc){if(Ee(e.CULL_FACE),D!==P)if(D===Za)e.cullFace(e.BACK);else if(D===zc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ke(e.CULL_FACE);P=D}function xt(D){if(D!==L){if(F)e.lineWidth(D);L=D}}function St(D,Y,oe){if(D){if(Ee(e.POLYGON_OFFSET_FILL),N!==Y||B!==oe){if(N=Y,B=oe,a.getReversed())Y=-Y,oe=-oe;e.polygonOffset(Y,oe)}}else Ke(e.POLYGON_OFFSET_FILL)}function Xt(D){if(D)Ee(e.SCISSOR_TEST);else Ke(e.SCISSOR_TEST)}function z(D){if(D===void 0)D=e.TEXTURE0+q-1;if(ne!==D)e.activeTexture(D),ne=D}function qt(D,Y,oe){if(oe===void 0)if(ne===null)oe=e.TEXTURE0+q-1;else oe=ne;let de=_e[oe];if(de===void 0)de={type:void 0,texture:void 0},_e[oe]=de;if(de.type!==D||de.texture!==Y){if(ne!==oe)e.activeTexture(oe),ne=oe;e.bindTexture(D,Y||De[D]),de.type=D,de.texture=Y}}function it(){let D=_e[ne];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function yt(){try{e.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function H(){try{e.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function V(){try{e.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function ue(){try{e.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function E(){try{e.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function S(){try{e.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function U(){try{e.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function ee(){try{e.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Q(D){if(h[D]!==void 0)return h[D];else return e.getParameter(D)}function K(D,Y){if(h[D]!==Y)e.pixelStorei(D,Y),h[D]=Y}function ce(D){if(fe.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),fe.copy(D)}function k(D){if(Te.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),Te.copy(D)}function ie(D,Y){let oe=c.get(Y);if(oe===void 0)oe=new WeakMap,c.set(Y,oe);let de=oe.get(D);if(de===void 0)de=e.getUniformBlockIndex(Y,D.name),e.uniformBlockBinding(Y,de,de),oe.set(D,de)}function ge(D,Y,oe){let G=c.get(Y).get(D);if(l[G]!==oe)e.bindBufferBase(e.UNIFORM_BUFFER,G,oe),l[G]=oe}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,_e={},f={},l={},p=new WeakMap,x=[],C=null,g=!1,m=null,b=null,w=null,y=null,_=null,A=null,d=null,v=new Ie(0,0,0),M=0,I=!1,T=null,P=null,L=null,N=null,B=null,fe.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Ke,bindFramebuffer:He,getBoundFramebuffer:Ge,drawBuffers:nt,useProgram:qe,setBlending:Fe,setMaterial:je,setFlipSided:rt,setCullFace:mt,setLineWidth:xt,setPolygonOffset:St,setScissorTest:Xt,activeTexture:z,bindTexture:qt,unbindTexture:it,compressedTexImage2D:yt,compressedTexImage3D:be,texImage2D:U,texImage3D:ee,pixelStorei:K,getParameter:Q,updateUBOMapping:ie,uniformBlockBinding:ge,texStorage2D:E,texStorage3D:S,texSubImage2D:H,texSubImage3D:V,compressedTexSubImage2D:j,compressedTexSubImage3D:ue,scissor:ce,viewport:k,reset:Ae}}function jg(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,h=new Set,f,p=new WeakMap,x=new Set,C=new FinalizationRegistry((E)=>x.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function m(E,S){return g?new OffscreenCanvas(E,S):bs("canvas")}function b(E,S,U){let ee=1,Q=ue(E);if(Q.width>U||Q.height>U)ee=U/Math.max(Q.width,Q.height);if(ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(ee*Q.width),ce=Math.floor(ee*Q.height);if(f===void 0)f=m(K,ce);let k=S?m(K,ce):f;return k.width=K,k.height=ce,k.getContext("2d").drawImage(E,0,0,K,ce),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+ce+")."),k}else{if("data"in E)Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return E}return E}function w(E){if(E.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function y(E){e.generateMipmap(E)}function _(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(E,S,U,ee,Q,K=!1){if(E!==null){if(e[E]!==void 0)return e[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;if(ee){if(ce=t.get("EXT_texture_norm16"),!ce)Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let k=S;if(S===e.RED){if(U===e.FLOAT)k=e.R32F;if(U===e.HALF_FLOAT)k=e.R16F;if(U===e.UNSIGNED_BYTE)k=e.R8;if(U===e.UNSIGNED_SHORT&&ce)k=ce.R16_EXT;if(U===e.SHORT&&ce)k=ce.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)k=e.R8UI;if(U===e.UNSIGNED_SHORT)k=e.R16UI;if(U===e.UNSIGNED_INT)k=e.R32UI;if(U===e.BYTE)k=e.R8I;if(U===e.SHORT)k=e.R16I;if(U===e.INT)k=e.R32I}if(S===e.RG){if(U===e.FLOAT)k=e.RG32F;if(U===e.HALF_FLOAT)k=e.RG16F;if(U===e.UNSIGNED_BYTE)k=e.RG8;if(U===e.UNSIGNED_SHORT&&ce)k=ce.RG16_EXT;if(U===e.SHORT&&ce)k=ce.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)k=e.RG8UI;if(U===e.UNSIGNED_SHORT)k=e.RG16UI;if(U===e.UNSIGNED_INT)k=e.RG32UI;if(U===e.BYTE)k=e.RG8I;if(U===e.SHORT)k=e.RG16I;if(U===e.INT)k=e.RG32I}if(S===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)k=e.RGB8UI;if(U===e.UNSIGNED_SHORT)k=e.RGB16UI;if(U===e.UNSIGNED_INT)k=e.RGB32UI;if(U===e.BYTE)k=e.RGB8I;if(U===e.SHORT)k=e.RGB16I;if(U===e.INT)k=e.RGB32I}if(S===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)k=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)k=e.RGBA16UI;if(U===e.UNSIGNED_INT)k=e.RGBA32UI;if(U===e.BYTE)k=e.RGBA8I;if(U===e.SHORT)k=e.RGBA16I;if(U===e.INT)k=e.RGBA32I}if(S===e.RGB){if(U===e.UNSIGNED_SHORT&&ce)k=ce.RGB16_EXT;if(U===e.SHORT&&ce)k=ce.RGB16_SNORM_EXT;if(U===e.UNSIGNED_INT_5_9_9_9_REV)k=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)k=e.R11F_G11F_B10F}if(S===e.RGBA){let ie=K?Xo:Je.getTransfer(Q);if(U===e.FLOAT)k=e.RGBA32F;if(U===e.HALF_FLOAT)k=e.RGBA16F;if(U===e.UNSIGNED_BYTE)k=ie===dt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT&&ce)k=ce.RGBA16_EXT;if(U===e.SHORT&&ce)k=ce.RGBA16_SNORM_EXT;if(U===e.UNSIGNED_SHORT_4_4_4_4)k=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)k=e.RGB5_A1}if(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)t.get("EXT_color_buffer_float");return k}function d(E,S){let U;if(E){if(S===null||S===Yn||S===_i)U=e.DEPTH24_STENCIL8;else if(S===bn)U=e.DEPTH32F_STENCIL8;else if(S===As)U=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===Yn||S===_i)U=e.DEPTH_COMPONENT24;else if(S===bn)U=e.DEPTH_COMPONENT32F;else if(S===As)U=e.DEPTH_COMPONENT16;return U}function v(E,S){if(w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==At)return Math.log2(Math.max(S.width,S.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return S.mipmaps.length;else return 1}function M(E){let S=new WeakRef(E);i.get(E).__ref=S,x.add(S),C.register(E,S,S)}function I(E){let S=i.get(E).__ref;if(S===void 0)return;x.delete(S),C.unregister(S)}function T(E){L(E.target)}function P(E){N(E.target)}function L(E){if(E.removeEventListener("dispose",T),I(E),q(E),E.isVideoTexture)u.delete(E);if(E.isHTMLTexture)h.delete(E)}function N(E){E.removeEventListener("dispose",P),I(E),te(E)}function B(){for(let E of x){let S=E.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)N(S);else L(S)}x.clear(),h.clear()}function q(E){let S=i.get(E);if(S.__webglInit===void 0)return;let U=E.source,ee=p.get(U);if(ee){let Q=ee[S.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)F(E);if(Object.keys(ee).length===0)p.delete(U)}i.remove(E)}function F(E){let S=i.get(E);e.deleteTexture(S.__webglTexture);let U=E.source,ee=p.get(U);delete ee[S.__cacheKey],a.memory.textures--}function te(E){let S=i.get(E);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E)L(U);if(E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let K=0;K<S.__webglFramebuffer[Q].length;K++)e.deleteFramebuffer(S.__webglFramebuffer[Q][K]);else e.deleteFramebuffer(S.__webglFramebuffer[Q]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)e.deleteFramebuffer(S.__webglFramebuffer[Q]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)if(S.__webglColorRenderbuffer[Q])e.deleteRenderbuffer(S.__webglColorRenderbuffer[Q])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ee=E.textures;for(let Q=0,K=ee.length;Q<K;Q++){let ce=i.get(ee[Q]);if(ce.__webglTexture)e.deleteTexture(ce.__webglTexture),a.memory.textures--;i.remove(ee[Q])}i.remove(E)}let Z=0;function ne(){Z=0}function _e(){return Z}function pe(E){Z=E}function he(){let E=Z;if(E>=s.maxTextures)Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,E}function fe(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function Te(E,S){let U=i.get(E);if(E.isVideoTexture)V(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let ee=E.image;if(ee===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(U,E,S);return}}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+S)}function Pe(E,S){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Fe(U,E,S);return}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+S)}function De(E,S){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Fe(U,E,S);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+S)}function Ee(E,S){let U=i.get(E);if(E.version>0&&U.__version!==E.version){je(U,E,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+S)}let Ke={[Qi]:e.REPEAT,[Dr]:e.CLAMP_TO_EDGE,[_h]:e.MIRRORED_REPEAT},He={[Qt]:e.NEAREST,[Nr]:e.NEAREST_MIPMAP_NEAREST,[ro]:e.NEAREST_MIPMAP_LINEAR,[At]:e.LINEAR,[xh]:e.LINEAR_MIPMAP_NEAREST,[Mn]:e.LINEAR_MIPMAP_LINEAR},Ge={[Th]:e.NEVER,[$o]:e.ALWAYS,[Ah]:e.LESS,[qo]:e.LEQUAL,[Rh]:e.EQUAL,[Yo]:e.GEQUAL,[Ch]:e.GREATER,[Ih]:e.NOTEQUAL};function nt(E,S){let{magFilter:U,minFilter:ee}=S;if(S.type===bn&&S.format!==xi&&S.format!==Nn&&t.has("OES_texture_float_linear")===!1){if(U!==Qt||ee!==Qt&&ee!==Nr)vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");U=Qt,ee=ee!==Qt&&ee!==At&&S.mipmaps.length>0?Nr:Qt}if(e.texParameteri(E,e.TEXTURE_WRAP_S,Ke[S.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ke[S.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,Ke[S.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,He[U]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,He[ee]),S.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Ge[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt)return;if(S.minFilter!==ro&&S.minFilter!==Mn)return;if(S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(E,S){let U=!1;if(E.__webglInit===void 0)E.__webglInit=!0,S.addEventListener("dispose",T),M(S);let ee=S.source,Q=p.get(ee);if(Q===void 0)Q={},p.set(ee,Q);let K=fe(S);if(K!==E.__cacheKey){if(Q[K]===void 0)Q[K]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0;Q[K].usedTimes++;let ce=Q[E.__cacheKey];if(ce!==void 0){if(Q[E.__cacheKey].usedTimes--,ce.usedTimes===0)F(S)}E.__cacheKey=K,E.__webglTexture=Q[K].texture}return U}function lt(E,S,U){return Math.floor(Math.floor(E/U)/S)}function ht(E,S,U,ee){let K=E.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,U,ee,S.data);else{K.sort((Ae,D)=>Ae.start-D.start);let ce=0;for(let Ae=1;Ae<K.length;Ae++){let D=K[ce],Y=K[Ae],oe=D.start+D.count,de=lt(Y.start,S.width,4),G=lt(D.start,S.width,4);if(Y.start<=oe+1&&de===G&&lt(Y.start+Y.count-1,S.width,4)===de)D.count=Math.max(D.count,Y.start+Y.count-D.start);else++ce,K[ce]=Y}K.length=ce+1;let k=n.getParameter(e.UNPACK_ROW_LENGTH),ie=n.getParameter(e.UNPACK_SKIP_PIXELS),ge=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ae=0,D=K.length;Ae<D;Ae++){let Y=K[Ae],oe=Math.floor(Y.start/4),de=Math.ceil(Y.count/4),G=oe%S.width,le=Math.floor(oe/S.width),ae=de,re=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,G),n.pixelStorei(e.UNPACK_SKIP_ROWS,le),n.texSubImage2D(e.TEXTURE_2D,0,G,le,ae,1,U,ee,S.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,k),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function Fe(E,S,U){let ee=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)ee=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)ee=e.TEXTURE_3D;let Q=qe(E,S),K=S.source;n.bindTexture(ee,E.__webglTexture,e.TEXTURE0+U);let ce=i.get(K);if(K.version!==ce.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let re=Je.getPrimaries(Je.workingColorSpace),xe=S.colorSpace===yi?null:Je.getPrimaries(S.colorSpace),ve=S.colorSpace===yi||re===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=b(S.image,!1,s.maxTextureSize);ie=j(S,ie);let ge=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type),D=A(S.internalFormat,ge,Ae,S.normalized,S.colorSpace,S.isVideoTexture);nt(ee,S);let Y,oe=S.mipmaps,de=S.isVideoTexture!==!0,G=ce.__version===void 0||Q===!0,le=K.dataReady,ae=v(S,ie);if(S.isDepthTexture){if(D=d(S.format===Nn,S.type),G)if(de)n.texStorage2D(e.TEXTURE_2D,1,D,ie.width,ie.height);else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,ge,Ae,null)}else if(S.isDataTexture)if(oe.length>0){if(de&&G)n.texStorage2D(e.TEXTURE_2D,ae,D,oe[0].width,oe[0].height);for(let re=0,xe=oe.length;re<xe;re++)if(Y=oe[re],de){if(le)n.texSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,ge,Ae,Y.data)}else n.texImage2D(e.TEXTURE_2D,re,D,Y.width,Y.height,0,ge,Ae,Y.data);S.generateMipmaps=!1}else if(de){if(G)n.texStorage2D(e.TEXTURE_2D,ae,D,ie.width,ie.height);if(le)ht(S,ie,ge,Ae)}else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,ge,Ae,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(de&&G)n.texStorage3D(e.TEXTURE_2D_ARRAY,ae,D,oe[0].width,oe[0].height,ie.depth);for(let re=0,xe=oe.length;re<xe;re++)if(Y=oe[re],S.format!==Wt)if(ge!==null)if(de){if(le)if(S.layerUpdates.size>0){let ve=bl(Y.width,Y.height,S.format,S.type);for(let me of S.layerUpdates){let Be=Y.data.subarray(me*ve/Y.data.BYTES_PER_ELEMENT,(me+1)*ve/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,me,Y.width,Y.height,1,ge,Be)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,ie.depth,ge,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,D,Y.width,Y.height,ie.depth,0,Y.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,ie.depth,ge,Ae,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,re,D,Y.width,Y.height,ie.depth,0,ge,Ae,Y.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(de&&G)n.texStorage2D(e.TEXTURE_2D,ae,D,oe[0].width,oe[0].height);for(let re=0,xe=oe.length;re<xe;re++)if(Y=oe[re],S.format!==Wt)if(ge!==null)if(de){if(le)n.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,ge,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,re,D,Y.width,Y.height,0,Y.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(le)n.texSubImage2D(e.TEXTURE_2D,re,0,0,Y.width,Y.height,ge,Ae,Y.data)}else n.texImage2D(e.TEXTURE_2D,re,D,Y.width,Y.height,0,ge,Ae,Y.data)}else if(S.isDataArrayTexture)if(de){if(G)n.texStorage3D(e.TEXTURE_2D_ARRAY,ae,D,ie.width,ie.height,ie.depth);if(le)if(S.layerUpdates.size>0){let re=bl(ie.width,ie.height,S.format,S.type);for(let xe of S.layerUpdates){let ve=ie.data.subarray(xe*re/ie.data.BYTES_PER_ELEMENT,(xe+1)*re/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,ie.width,ie.height,1,ge,Ae,ve)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ae,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,ge,Ae,ie.data);else if(S.isData3DTexture)if(de){if(G)n.texStorage3D(e.TEXTURE_3D,ae,D,ie.width,ie.height,ie.depth);if(le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ae,ie.data)}else n.texImage3D(e.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,ge,Ae,ie.data);else if(S.isFramebufferTexture){if(G)if(de)n.texStorage2D(e.TEXTURE_2D,ae,D,ie.width,ie.height);else{let re=ie.width,xe=ie.height;for(let ve=0;ve<ae;ve++)n.texImage2D(e.TEXTURE_2D,ve,D,re,xe,0,ge,Ae,null),re>>=1,xe>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let re=e.canvas;if(re.getAttribute("content")!=="drawable")re.setAttribute("content","drawable");if(!ie.hasAttribute("drawable"))ie.setAttribute("drawable","");if(ie.parentNode!==re){re.appendChild(ie),h.add(S),re.onpaint=(Be)=>{let ft=Be.changedElements;for(let Yt of h)if(ft.includes(Yt.image))Yt.needsUpdate=!0},re.requestPaint();return}let xe;try{xe=re.getElementImageDefaultSize(ie)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;re.requestPaint();return}let ve=Math.ceil(xe.width),me=Math.ceil(xe.height);if(ve===0||me===0)return;if(G||E.__width!==ve||E.__height!==me)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ve,me,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=ve,E.__height=me;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ie,{width:ve,height:me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&G){let re=ue(oe[0]);n.texStorage2D(e.TEXTURE_2D,ae,D,re.width,re.height)}for(let re=0,xe=oe.length;re<xe;re++)if(Y=oe[re],de){if(le)n.texSubImage2D(e.TEXTURE_2D,re,0,0,ge,Ae,Y)}else n.texImage2D(e.TEXTURE_2D,re,D,ge,Ae,Y);S.generateMipmaps=!1}else if(de){if(G){let re=ue(ie);n.texStorage2D(e.TEXTURE_2D,ae,D,re.width,re.height)}if(le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Ae,ie)}else n.texImage2D(e.TEXTURE_2D,0,D,ge,Ae,ie);if(w(S)&&S.mipmapsAutoUpdate===!0)y(ee);if(ce.__version=K.version,S.onUpdate)S.onUpdate(S)}E.__version=S.version}function je(E,S,U){if(S.image.length!==6)return;let ee=qe(E,S),Q=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+U);let K=i.get(Q);if(Q.version!==K.__version||ee===!0){n.activeTexture(e.TEXTURE0+U);let ce=Je.getPrimaries(Je.workingColorSpace),k=S.colorSpace===yi?null:Je.getPrimaries(S.colorSpace),ie=S.colorSpace===yi||ce===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,Ae=S.image[0]&&S.image[0].isDataTexture,D=[];for(let me=0;me<6;me++){if(!ge&&!Ae)D[me]=b(S.image[me],!0,s.maxCubemapSize);else D[me]=Ae?S.image[me].image:S.image[me];D[me]=j(S,D[me])}let Y=D[0],oe=r.convert(S.format,S.colorSpace),de=r.convert(S.type),G=A(S.internalFormat,oe,de,S.normalized,S.colorSpace),le=S.isVideoTexture!==!0,ae=K.__version===void 0||ee===!0,re=Q.dataReady,xe=v(S,Y);nt(e.TEXTURE_CUBE_MAP,S);let ve;if(S.isDepthTexture){if(G=d(S.format===Nn,S.type),ae)if(le)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,G,Y.width,Y.height);else for(let me=0;me<6;me++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,G,Y.width,Y.height,0,oe,de,null)}else if(ge){if(le&&ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,G,Y.width,Y.height);for(let me=0;me<6;me++){ve=D[me].mipmaps;for(let Be=0;Be<ve.length;Be++){let ft=ve[Be];if(S.format!==Wt)if(oe!==null)if(le){if(re)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,ft.width,ft.height,oe,ft.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,G,ft.width,ft.height,0,ft.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(le){if(re)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,ft.width,ft.height,oe,de,ft.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,G,ft.width,ft.height,0,oe,de,ft.data)}}}else{if(ve=S.mipmaps,le&&ae){if(ve.length>0)xe++;let me=ue(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,G,me.width,me.height)}for(let me=0;me<6;me++)if(Ae){if(le){if(re)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,D[me].width,D[me].height,oe,de,D[me].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,G,D[me].width,D[me].height,0,oe,de,D[me].data);for(let Be=0;Be<ve.length;Be++){let Yt=ve[Be].image[me].image;if(le){if(re)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,Yt.width,Yt.height,oe,de,Yt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,G,Yt.width,Yt.height,0,oe,de,Yt.data)}}else{if(le){if(re)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,oe,de,D[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,G,oe,de,D[me]);for(let Be=0;Be<ve.length;Be++){let ft=ve[Be];if(le){if(re)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,oe,de,ft.image[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,G,oe,de,ft.image[me])}}}if(w(S)&&S.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(K.__version=Q.version,S.onUpdate)S.onUpdate(S)}E.__version=S.version}function rt(E,S,U,ee,Q,K){let ce=r.convert(U.format,U.colorSpace),k=r.convert(U.type),ie=A(U.internalFormat,ce,k,U.normalized,U.colorSpace),ge=i.get(S),Ae=i.get(U);if(Ae.__renderTarget=S,!ge.__hasExternalTextures){let D=Math.max(1,S.width>>K),Y=Math.max(1,S.height>>K);if(Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY)n.texImage3D(Q,K,ie,D,Y,S.depth,0,ce,k,null);else n.texImage2D(Q,K,ie,D,Y,0,ce,k,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),H(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Q,Ae.__webglTexture,0,be(S));else if(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ee,Q,Ae.__webglTexture,K);n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(E,S,U){if(e.bindRenderbuffer(e.RENDERBUFFER,E),S.depthBuffer){let ee=S.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,K=d(S.stencilBuffer,Q),ce=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(H(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(S),K,S.width,S.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(S),K,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,K,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,E)}else{let ee=S.textures;for(let Q=0;Q<ee.length;Q++){let K=ee[Q],ce=r.convert(K.format,K.colorSpace),k=r.convert(K.type),ie=A(K.internalFormat,ce,k,K.normalized,K.colorSpace);if(H(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(S),ie,S.width,S.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(S),ie,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ie,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(E,S,U){let ee=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let K=ee?S.depthTexture.image[0]:S.depthTexture.image;if(!Q.__webglTexture||K.width!==S.width||K.height!==S.height)K.width=S.width,K.height=S.height,S.depthTexture.needsUpdate=!0;if(ee)Ee(S.depthTexture,0);else Te(S.depthTexture,0);let ce=Q.__webglTexture,k=be(S),ie=ee?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,ge=S.depthTexture.format===Nn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===xi)if(H(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ie,ce,0,k);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ie,ce,0);else if(S.depthTexture.format===Nn)if(H(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ie,ce,0,k);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ie,ce,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(E){let S=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(ee){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ee}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let ee=0;ee<6;ee++)xt(S.__webglFramebuffer[ee],E,ee);else if(E.texture.mipmaps.length>0)xt(S.__webglFramebuffer[0],E,0);else xt(S.__webglFramebuffer,E,0);else if(U){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=e.createRenderbuffer(),mt(S.__webglDepthbuffer[ee],E,!1);else{let Q=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,K)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),mt(S.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(E,S,U){let ee=i.get(E);if(S!==void 0)rt(ee.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)St(E)}function z(E){let S=E.texture,U=i.get(E),ee=i.get(S);E.addEventListener("dispose",P),M(E);let Q=E.textures,K=E.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(!ce){if(ee.__webglTexture===void 0)ee.__webglTexture=e.createTexture();ee.__version=S.version,a.memory.textures++}if(K){U.__webglFramebuffer=[];for(let k=0;k<6;k++)if(S.mipmaps.length>0){U.__webglFramebuffer[k]=[];for(let ie=0;ie<S.mipmaps.length;ie++)U.__webglFramebuffer[k][ie]=e.createFramebuffer()}else U.__webglFramebuffer[k]=e.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)U.__webglFramebuffer[k]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ce)for(let k=0,ie=Q.length;k<ie;k++){let ge=i.get(Q[k]);if(ge.__webglTexture===void 0)ge.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&H(E)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let k=0;k<Q.length;k++){let ie=Q[k];U.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[k]);let ge=r.convert(ie.format,ie.colorSpace),Ae=r.convert(ie.type),D=A(ie.internalFormat,ge,Ae,ie.normalized,ie.colorSpace,E.isXRRenderTarget===!0),Y=be(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,D,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,U.__webglColorRenderbuffer[k])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),mt(U.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),nt(e.TEXTURE_CUBE_MAP,S);for(let k=0;k<6;k++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)rt(U.__webglFramebuffer[k][ie],E,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie);else rt(U.__webglFramebuffer[k],E,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);if(w(S))y(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(ce){for(let k=0,ie=Q.length;k<ie;k++){let ge=Q[k],Ae=i.get(ge),D=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)D=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,Ae.__webglTexture),nt(D,ge),rt(U.__webglFramebuffer,E,ge,e.COLOR_ATTACHMENT0+k,D,0),w(ge))y(D)}n.unbindTexture()}else{let k=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)k=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(k,ee.__webglTexture),nt(k,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)rt(U.__webglFramebuffer[ie],E,S,e.COLOR_ATTACHMENT0,k,ie);else rt(U.__webglFramebuffer,E,S,e.COLOR_ATTACHMENT0,k,0);if(w(S))y(k);else if(S.mipmaps.length>0)e.texParameteri(k,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)St(E)}function qt(E){let S=E.textures;for(let U=0,ee=S.length;U<ee;U++){let Q=S[U];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let K=_(E),ce=i.get(Q).__webglTexture;n.bindTexture(K,ce),y(K),n.unbindTexture()}}}let it=[];function yt(E){if(E.samples>0){if(H(E)===!1){let{textures:S,width:U,height:ee}=E,Q=e.COLOR_BUFFER_BIT,K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=i.get(E),k=S.length>1;if(k)for(let ge=0;ge<S.length;ge++)n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(E.resolveDepthBuffer){if(E.depthBuffer)Q|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)Q|=e.STENCIL_BUFFER_BIT}if(k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ge]);let Ae=i.get(S[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}if(e.blitFramebuffer(0,0,U,ee,0,0,U,ee,Q,e.NEAREST),l===!0){if(it.length=0,it.push(e.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)it.push(K);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ge=0;ge<S.length;ge++){n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ge]);let Ae=i.get(S[ge]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Ae,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function be(E){return Math.min(s.maxSamples,E.samples)}function H(E){let S=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function V(E){let S=a.render.frame;if(u.get(E)!==S)u.set(E,S),E.update()}function j(E,S){let{colorSpace:U,format:ee,type:Q}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return S;if(U!==Vo&&U!==yi)if(Je.getTransfer(U)===dt){if(ee!==Wt||Q!==fn)Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ze("WebGLTextures: Unsupported texture color space:",U);return S}function ue(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=he,this.resetTextureUnits=ne,this.getTextureUnits=_e,this.setTextureUnits=pe,this.setTexture2D=Te,this.setTexture2DArray=Pe,this.setTexture3D=De,this.setTextureCube=Ee,this.rebindTextures=Xt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=H,this.dispose=B}function Qg(e,t){function n(i,s=yi){let r,a=Je.getTransfer(s);if(i===fn)return e.UNSIGNED_BYTE;if(i===oo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return e.BYTE;if(i===yh)return e.SHORT;if(i===As)return e.UNSIGNED_SHORT;if(i===ao)return e.INT;if(i===Yn)return e.UNSIGNED_INT;if(i===bn)return e.FLOAT;if(i===sn)return e.HALF_FLOAT;if(i===Sh)return e.ALPHA;if(i===Eh)return e.RGB;if(i===Wt)return e.RGBA;if(i===xi)return e.DEPTH_COMPONENT;if(i===Nn)return e.DEPTH_STENCIL;if(i===Ur)return e.RED;if(i===co)return e.RED_INTEGER;if(i===vi)return e.RG;if(i===ho)return e.RG_INTEGER;if(i===uo)return e.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===zr)if(a===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_o||i===xo||i===vo||i===yo||i===Mo||i===kr||i===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_o||i===xo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yo)return r.COMPRESSED_R11_EAC;if(i===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===kr)return r.COMPRESSED_RG11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===So||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===So)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===Ho||i===Hr||i===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===_i)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class Ru{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Ns(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cu extends Un{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",C=new Ru,g={},m=t.getContextAttributes(),b=null,w=null,y=[],_=[],A=new Ve,d=null,v=null,M=new kt;M.viewport=new ct;let I=new kt;I.viewport=new ct;let T=[M,I],P=new vl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let fe=y[he];if(fe===void 0)fe=new Is,y[he]=fe;return fe.getTargetRaySpace()},this.getControllerGrip=function(he){let fe=y[he];if(fe===void 0)fe=new Is,y[he]=fe;return fe.getGripSpace()},this.getHand=function(he){let fe=y[he];if(fe===void 0)fe=new Is,y[he]=fe;return fe.getHandSpace()};function B(he){let fe=_.indexOf(he.inputSource);if(fe===-1)return;let Te=y[fe];if(Te!==void 0)Te.update(he.inputSource,he.frame,l||r),Te.dispatchEvent({type:he.type,data:he.inputSource})}function q(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",F);for(let he=0;he<y.length;he++){let fe=_[he];if(fe===null)continue;_[he]=null,y[he].disconnect(fe)}L=null,N=null,C.reset();for(let he in g)delete g[he];if(e.setRenderTarget(b),f=null,h=null,u=null,i=null,w=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(A.width,A.height,!1),v!==null){let he=v.camera;he.fov=v.fov,he.zoom=v.zoom,he.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){if(s=he,n.isPresenting===!0)Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){if(a=he,n.isPresenting===!0)Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(he){l=he},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(he){if(i=he,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",q),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(A),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new rn(f.framebufferWidth,f.framebufferHeight,{format:Wt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te=null,Pe=null,De=null;if(m.depth)De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=m.stencil?Nn:xi,Pe=m.stencil?_i:Yn;let Ee={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Ee),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new rn(h.textureWidth,h.textureHeight,{format:Wt,type:fn,depthTexture:new Zn(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function F(he){for(let fe=0;fe<he.removed.length;fe++){let Te=he.removed[fe],Pe=_.indexOf(Te);if(Pe>=0)_[Pe]=null,y[Pe].disconnect(Te)}for(let fe=0;fe<he.added.length;fe++){let Te=he.added[fe],Pe=_.indexOf(Te);if(Pe===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=_.length){_.push(Te),Pe=Ee;break}else if(_[Ee]===null){_[Ee]=Te,Pe=Ee;break}if(Pe===-1)break}let De=y[Pe];if(De)De.connect(Te)}}function te(he,fe){if(fe===null)he.matrixWorld.copy(he.matrix);else he.matrixWorld.multiplyMatrices(fe.matrixWorld,he.matrix);he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(i===null)return;let{near:fe,far:Te}=he;if(C.texture!==null){if(C.depthNear>0)fe=C.depthNear;if(C.depthFar>0)Te=C.depthFar}if(P.near=I.near=M.near=fe,P.far=I.far=M.far=Te,L!==P.near||N!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far;P.layers.mask=he.layers.mask|6,M.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Pe=he.parent,De=P.cameras;te(P,Pe);for(let Ee=0;Ee<De.length;Ee++)te(De[Ee],Pe);if(P.projectionMatrix.copy(M.projectionMatrix),P.projectionMatrixInverse.copy(M.projectionMatrixInverse),v===null&&he.isPerspectiveCamera)v={camera:he,fov:he.fov,zoom:he.zoom};Z(he,P,Pe)};function Z(he,fe,Te){if(Te===null)he.matrix.copy(fe.matrixWorld);else he.matrix.copy(Te.matrixWorld),he.matrix.invert(),he.matrix.multiply(fe.matrixWorld);if(he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(fe.projectionMatrix),he.projectionMatrixInverse.copy(fe.projectionMatrixInverse),he.isPerspectiveCamera)he.fov=Zi*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(h===null&&f===null)return;return o},this.setFoveation=function(he){if(o=he,h!==null)h.fixedFoveation=he;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=he},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(P)},this.getCameraTexture=function(he){return g[he]};let ne=null;function _e(he,fe){if(c=fe.getViewerPose(l||r),p=fe,c!==null){let Te=c.views;if(f!==null)e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w);let Pe=!1;if(Te.length!==P.cameras.length)P.cameras.length=0,Pe=!0;for(let He=0;He<Te.length;He++){let Ge=Te[He],nt=null;if(f!==null)nt=f.getViewport(Ge);else{let lt=u.getViewSubImage(h,Ge);if(nt=lt.viewport,He===0)e.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(w)}let qe=T[He];if(qe===void 0)qe=new kt,qe.layers.enable(He),qe.viewport=new ct,T[He]=qe;if(qe.matrix.fromArray(Ge.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ge.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0)P.matrix.copy(qe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Pe===!0)P.cameras.push(qe)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let He=u.getDepthInformation(Te[0]);if(He&&He.isValid&&He.texture)C.init(He,i.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let He=0;He<Te.length;He++){let Ge=Te[He].camera;if(Ge){let nt=g[Ge];if(!nt)nt=new Jr,g[Ge]=nt;let qe=u.getCameraImage(Ge);nt.sourceTexture=qe}}}}for(let Te=0;Te<y.length;Te++){let Pe=_[Te],De=y[Te];if(Pe!==null&&De!==void 0)De.update(Pe,fe,l||r)}if(ne)ne(he,fe);if(fe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:fe});p=null}let pe=new du;pe.setAnimationLoop(_e),this.setAnimationLoop=function(he){ne=he},this.dispose=function(){}}}var n_=new st,Iu=new We;Iu.set(-1,0,0,0,1,0,0,0,1);function i_(e,t){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,al(e)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,b,w,y){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),h(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),u(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),f(g,m),m.isMeshPhysicalMaterial)p(g,m,y)}else if(m.isMeshMatcapMaterial)r(g,m),x(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),C(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(a(g,m),m.isLineDashedMaterial)o(g,m)}else if(m.isPointsMaterial)l(g,m,b,w);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zt)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zt)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let b=t.get(m),{envMap:w,envMapRotation:y}=b;if(w){if(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Iu);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function a(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,w){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=w*0.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,0.0001)}function h(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function f(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function p(g,m,b){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function x(g,m){if(m.matcap)g.matcap.value=m.matcap}function C(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(e,t,n,i){let s={},r={};function a(b,w){let y=w.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,w){let y=s[b.id];if(y===void 0)x(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g);let _=w.program;i.updateUBOMapping(b,_);let A=t.render.frame;if(r[b.id]!==A)c(b),r[b.id]=A}function l(b){let w=e.createBuffer(),{__size:y,usage:_}=b;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,y,_),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],{uniforms:y,__cache:_}=b;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,d=y.length;A<d;A++){let v=y[A];if(Array.isArray(v))for(let M=0,I=v.length;M<I;M++)u(v[M],A,M,_);else u(v,A,0,_)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(b,w,y,_){if(f(b,w,y,_)===!0){let{__offset:A,value:d}=b;if(Array.isArray(d)){let v=0;for(let M=0;M<d.length;M++){let I=d[M],T=C(I,!0);h(I,b.__data,v),v+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,b.__data)}}function h(b,w,y){if(typeof b==="number"||typeof b==="boolean")w[y]=b;else if(b.isMatrix3)w[y]=b.elements[0],w[y+1]=b.elements[1],w[y+2]=b.elements[2],w[y+3]=0,w[y+4]=b.elements[3],w[y+5]=b.elements[4],w[y+6]=b.elements[5],w[y+7]=0,w[y+8]=b.elements[6],w[y+9]=b.elements[7],w[y+10]=b.elements[8],w[y+11]=0;else if(ArrayBuffer.isView(b))w.set(b.subarray(0,w.length-y),y);else b.toArray(w,y)}function f(b,w,y,_){let A=b.value,d=w+"_"+y;if(Array.isArray(A)){if(_[d]===void 0)_[d]=[];let v=_[d],M=!1;for(let I=0;I<A.length;I++)if(p(A[I],v,I)===!0)M=!0;return M}return p(A,_,d)}function p(b,w,y){if(w[y]===void 0){if(typeof b==="number"||typeof b==="boolean")w[y]=b;else if(ArrayBuffer.isView(b))w[y]=b.slice();else w[y]=b.clone();return!0}else{let _=w[y];if(typeof b==="number"||typeof b==="boolean"){if(_!==b)return w[y]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(_.equals(b)===!1)return _.copy(b),!0}return!1}function x(b){let w=b.uniforms,y=0,_=16;for(let d=0,v=w.length;d<v;d++){let M=Array.isArray(w[d])?w[d]:[w[d]];for(let I=0,T=M.length;I<T;I++){let P=M[I],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(w[d])||Array.isArray(P.value),B=y;for(let F=0,te=L.length;F<te;F++){let Z=L[F],ne=C(Z,N),_e=y%_,pe=_e%ne.boundary,he=_e+pe;if(y+=pe,he!==0&&_-he<ne.storage)y+=_-he;if(F===0)B=y;y+=ne.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let A=y%_;if(A>0)y+=_-A;return b.__size=y,b.__cache={},this}function C(b,w){let y={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")y.boundary=4,y.storage=4;else if(b.isVector2)y.boundary=8,y.storage=8;else if(b.isVector3||b.isColor)y.boundary=16,y.storage=12;else if(b.isVector4)y.boundary=16,y.storage=16;else if(b.isMatrix3)y.boundary=16,y.storage=48;else if(b.isMatrix4)y.boundary=16,y.storage=64;else if(b.isTexture)Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))y.boundary=16,y.storage=b.byteLength;else Oe("WebGLRenderer: Unsupported uniform value type.",b);if(w===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function g(b){let w=b.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function a_(){if(En===null)En=new pn(r_,16,16,vi,sn),En.name="DFG_LUT",En.minFilter=At,En.magFilter=At,En.wrapS=Dr,En.wrapT=Dr,En.generateMipmaps=!1,En.needsUpdate=!0;return En}class Al{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=f,C=new Set([uo,ho,co]),g=new Set([fn,Yn,As,_i,oo,lo]),m=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,A=[],d=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1,T=null,P=null,L=null,N=null;this._outputColorSpace=$n;let B=0,q=0,F=null,te=-1,Z=null,ne=new ct,_e=new ct,pe=null,he=new Ie(0),fe=0,{width:Te,height:Pe}=t,De=1,Ee=null,Ke=null,He=new ct(0,0,Te,Pe),Ge=new ct(0,0,Te,Pe),nt=!1,qe=new di,lt=new Yr,ht=!1,Fe=!1,je=new st,rt=new W,mt=new ct,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Xt(){return F===null?De:1}let z=n;function qt(R,O){return t.getContext(R,O)}let it,yt,be,H,V,j,ue,E,S,U,ee,Q,K,ce,k,ie,ge,Ae,D,Y,oe,de,G;try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Oc}`);if(t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){if(z=qt("webgl2",R),z===null)if(qt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(R){throw t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ze("WebGLRenderer: "+R.message),R}function le(){if(it=new _0(z),it.init(),oe=new Qg(z,it),yt=new a0(z,it,e,oe),be=new Kg(z,it),yt.reversedDepthBuffer&&h)be.buffers.depth.setReversed(!0);P=z.createFramebuffer(),L=z.createFramebuffer(),N=z.createFramebuffer(),H=new y0(z),V=new Og,j=new jg(z,it,be,V,yt,oe,H),ue=new g0(M),E=new vf(z),de=new s0(z,E),S=new x0(z,E,H,de),U=new b0(z,S,E,de,H),Ae=new M0(z,yt,j),k=new o0(V),ee=new Fg(M,ue,it,yt,de,k),Q=new i_(M,V),K=new zg,ce=new Xg(it),ge=new i0(M,ue,be,U,p,o),ie=new Jg(M,U,yt),G=new s_(z,H,yt,be),D=new r0(z,it,H),Y=new v0(z,it,H),H.programs=ee.programs,M.capabilities=yt,M.extensions=it,M.properties=V,M.renderLists=K,M.shadowMap=ie,M.state=be,M.info=H}if(x!==fn)v=new E0(x,t.width,t.height,a,i,s);let ae=new Cu(M,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");if(R)R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");if(R)R.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(R){if(R===void 0||R===De)return;De=R,this.setSize(Te,Pe,!1)},this.getSize=function(R){return R.set(Te,Pe)},this.setSize=function(R,O,se=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Te=R,Pe=O,t.width=Math.floor(R*De),t.height=Math.floor(O*De),se===!0)t.style.width=R+"px",t.style.height=O+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Te*De,Pe*De).floor()},this.setDrawingBufferSize=function(R,O,se){if(Te=R,Pe=O,De=se,t.width=Math.floor(R*se),t.height=Math.floor(O*se),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,R,O)},this.setEffects=function(R){if(x===fn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ne)},this.getViewport=function(R){return R.copy(He)},this.setViewport=function(R,O,se,X){if(R.isVector4)He.set(R.x,R.y,R.z,R.w);else He.set(R,O,se,X);be.viewport(ne.copy(He).multiplyScalar(Xt()).round())},this.getScissor=function(R){return R.copy(Ge)},this.setScissor=function(R,O,se,X){if(R.isVector4)Ge.set(R.x,R.y,R.z,R.w);else Ge.set(R,O,se,X);be.scissor(_e.copy(Ge).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(R){be.setScissorTest(nt=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){Ke=R},this.getClearColor=function(R){return R.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,se=!0){let X=0;if(R){let J=!1;if(F!==null){let ye=F.texture.format;J=C.has(ye)}if(J){let ye=F.texture.type,Re=g.has(ye),Me=ge.getClearColor(),we=ge.getClearAlpha(),{r:Ue,g:ke,b:Ze}=Me;if(Re)m[0]=Ue,m[1]=ke,m[2]=Ze,m[3]=we,z.clearBufferuiv(z.COLOR,0,m);else b[0]=Ue,b[1]=ke,b[2]=Ze,b[3]=we,z.clearBufferiv(z.COLOR,0,b)}else X|=z.COLOR_BUFFER_BIT}if(O)X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(se)X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),T=R},this.dispose=function(){if(t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),v!==null)v.dispose();ge.dispose(),K.dispose(),ce.dispose(),j.dispose(),V.dispose(),ue.dispose(),U.dispose(),S.dispose(),de.dispose(),G.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ql),ae.removeEventListener("sessionend",Yl),Qn.stop()};function re(R){R.preventDefault(),jo("WebGLRenderer: Context Lost."),I=!0}function xe(){jo("WebGLRenderer: Context Restored."),I=!1;let R=H.autoReset,O=ie.enabled,se=ie.autoUpdate,X=ie.needsUpdate,J=ie.type;le(),H.autoReset=R,ie.enabled=O,ie.autoUpdate=se,ie.needsUpdate=X,ie.type=J}function ve(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let O=R.target;O.removeEventListener("dispose",me),Be(O)}function Be(R){ft(R),V.remove(R)}function ft(R){let O=V.get(R).programs;if(O!==void 0){if(O.forEach(function(se){ee.releaseProgram(se)}),R.isShaderMaterial||R.isNodeMaterial)ee.releaseShaderCache(R)}}this.renderBufferDirect=function(R,O,se,X,J,ye){if(O===null)O=xt;let Re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Me=ud(R,O,se,X,J);be.setMaterial(X,Re);let we=se.index,Ue=1;if(X.wireframe===!0){if(we=S.getWireframeAttribute(se),we===void 0)return;Ue=2}let ke=se.drawRange,Ze=se.attributes.position,Le=ke.start*Ue,Ye=(ke.start+ke.count)*Ue;if(ye!==null)Le=Math.max(Le,ye.start*Ue),Ye=Math.min(Ye,(ye.start+ye.count)*Ue);if(we!==null)Le=Math.max(Le,0),Ye=Math.min(Ye,we.count);else if(Ze!==void 0&&Ze!==null)Le=Math.max(Le,0),Ye=Math.min(Ye,Ze.count);let Mt=Ye-Le;if(Mt<0||Mt===1/0)return;de.setup(J,X,Me,se,we);let pt,ut=D;if(we!==null)pt=E.get(we),ut=Y,ut.setIndex(pt);if(J.isMesh)if(X.wireframe===!0)be.setLineWidth(X.wireframeLinewidth*Xt()),ut.setMode(z.LINES);else ut.setMode(z.TRIANGLES);else if(J.isLine){let Lt=X.linewidth;if(Lt===void 0)Lt=1;if(be.setLineWidth(Lt*Xt()),J.isLineSegments)ut.setMode(z.LINES);else if(J.isLineLoop)ut.setMode(z.LINE_LOOP);else ut.setMode(z.LINE_STRIP)}else if(J.isPoints)ut.setMode(z.POINTS);else if(J.isSprite)ut.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(!it.get("WEBGL_multi_draw")){let{_multiDrawStarts:Lt,_multiDrawCounts:Ce,_multiDrawCount:zt}=J,at=we?E.get(we).bytesPerElement:1,ei=V.get(X).currentProgram.getUniforms();for(let Dt=0;Dt<zt;Dt++)ei.setValue(z,"_gl_DrawID",Dt),ut.render(Lt[Dt]/at,Ce[Dt])}else ut.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)ut.renderInstances(Le,Mt,J.count);else if(se.isInstancedBufferGeometry){let Lt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ce=Math.min(se.instanceCount,Lt);ut.renderInstances(Le,Mt,Ce)}else ut.render(Le,Mt)};function Yt(R,O,se,X){if(T!==null&&R.isNodeMaterial)T.setObject(X,R);if(ht===!0)k.setState(R,se,!1);if(R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1)R.side=Zt,R.needsUpdate=!0,us(R,O,X),R.side=Ki,R.needsUpdate=!0,us(R,O,X),R.side=Ot;else us(R,O,X)}this.compile=function(R,O,se=null){if(se===null)se=R;if(T!==null)T.renderStart(R,O,se);if(_=ce.get(se),_.init(O),d.push(_),se.traverseVisible(function(J){if(J.isLight&&J.layers.test(O.layers)){if(_.pushLight(J),J.castShadow)_.pushShadow(J)}}),R!==se)R.traverseVisible(function(J){if(J.isLight&&J.layers.test(O.layers)){if(_.pushLight(J),J.castShadow)_.pushShadow(J)}});if(_.setupLights(),T!==null)T.updateLights(_.state.lightsArray);if(Fe=this.localClippingEnabled,ht=k.init(this.clippingPlanes,Fe),ht===!0)k.setGlobalState(this.clippingPlanes,O);if(T!==null)ie.render(_.state.shadowsArray,se,O);let X=new Set;if(R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let Me=ye[Re];Yt(Me,se,O,J),X.add(Me)}else Yt(ye,se,O,J),X.add(ye)}),_=d.pop(),T!==null)T.renderEnd();return X},this.compileAsync=function(R,O,se=null){let X=this.compile(R,O,se);return new Promise((J)=>{function ye(){if(X.forEach(function(Re){let we=V.get(Re).currentProgram;if(we===void 0||we.isReady())X.delete(Re)}),X.size===0){J(R);return}setTimeout(ye,10)}if(it.get("KHR_parallel_shader_compile")!==null)ye();else setTimeout(ye,10)})};let ya=null;function cd(R){if(ya)ya(R)}function ql(){Qn.stop()}function Yl(){Qn.start()}let Qn=new du;if(Qn.setAnimationLoop(cd),typeof self<"u")Qn.setContext(self);this.setAnimationLoop=function(R){ya=R,ae.setAnimationLoop(R),R===null?Qn.stop():Qn.start()},ae.addEventListener("sessionstart",ql),ae.addEventListener("sessionend",Yl),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T!==null)T.renderStart(R,O);let se=ae.enabled===!0&&ae.isPresenting===!0,X=v!==null&&(F===null||se)&&v.begin(M,F);if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(ae.enabled===!0&&ae.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(ae.cameraAutoUpdate===!0)ae.updateCamera(O);O=ae.getCamera()}if(R.isScene===!0)R.onBeforeRender(M,R,O,F);if(_=ce.get(R,d.length),_.init(O),_.state.textureUnits=j.getTextureUnits(),d.push(_),je.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)lt.setFromArrayCamera(O);else qe.setFromProjectionMatrix(je,Ko,O.reversedDepth);if(Fe=this.localClippingEnabled,ht=k.init(this.clippingPlanes,Fe),y=K.get(R,A.length),y.init(),A.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Re=M.xr.getDepthSensingMesh();if(Re!==null)Ma(Re,O,-1/0,M.sortObjects)}if(Ma(R,O,0,M.sortObjects),y.finish(),T!==null)T.updateLights(_.state.lightsArray);if(M.sortObjects===!0)y.sort(Ee,Ke);if(St=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,St)ge.addToRenderList(y,R);if(this.info.autoReset===!0)this.info.reset();if(ht===!0)k.beginShadows();let J=_.state.shadowsArray;if(ie.render(J,R,O),ht===!0)k.endShadows();if((X&&v.hasRenderPass())===!1){let Re=y.opaque,Me=y.transmissive;if(_.setupLights(),O.isArrayCamera){let we=O.cameras;if(Me.length>0)for(let Ue=0,ke=we.length;Ue<ke;Ue++){let Ze=we[Ue];Zl(Re,Me,R,Ze)}if(St)ge.render(R);for(let Ue=0,ke=we.length;Ue<ke;Ue++){let Ze=we[Ue];$l(y,R,Ze,Ze.viewport)}}else{if(Me.length>0)Zl(Re,Me,R,O);if(St)ge.render(R);$l(y,R,O)}}if(F!==null&&q===0)j.updateMultisampleRenderTarget(F),j.updateRenderTargetMipmap(F);if(X)v.end(M);if(R.isScene===!0)R.onAfterRender(M,R,O);if(de.resetDefaultState(),te=-1,Z=null,d.pop(),d.length>0){if(_=d[d.length-1],j.setTextureUnits(_.state.textureUnits),ht===!0)k.setGlobalState(M.clippingPlanes,_.state.camera)}else _=null;if(A.pop(),A.length>0)y=A[A.length-1];else y=null;if(T!==null)T.renderEnd()};function Ma(R,O,se,X){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD){if(R.autoUpdate===!0)R.update(O)}else if(R.isLight){if(_.pushLight(R),R.castShadow)_.pushShadow(R)}else if(R.isSprite){let Re=O.isArrayCamera?lt:qe;if(!R.frustumCulled||R.intersectsFrustum(Re)){if(X)mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(je);let Me=U.update(R),we=R.material;if(we.visible)y.push(R,Me,we,se,mt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Re=O.isArrayCamera?lt:qe;if(!R.frustumCulled||R.intersectsFrustum(Re)){let Me=U.update(R),we=R.material;if(X){if(R.boundingSphere!==void 0){if(R.boundingSphere===null)R.computeBoundingSphere();mt.copy(R.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();mt.copy(Me.boundingSphere.center)}mt.applyMatrix4(R.matrixWorld).applyMatrix4(je)}if(Array.isArray(we)){let Ue=Me.groups;for(let ke=0,Ze=Ue.length;ke<Ze;ke++){let Le=Ue[ke],Ye=we[Le.materialIndex];if(Ye&&Ye.visible)y.push(R,Me,Ye,se,mt.z,Le,O)}}else if(we.visible)y.push(R,Me,we,se,mt.z,null,O)}}}let ye=R.children;for(let Re=0,Me=ye.length;Re<Me;Re++)Ma(ye[Re],O,se,X)}function $l(R,O,se,X){let{opaque:J,transmissive:ye,transparent:Re}=R;if(_.setupLightsView(se),ht===!0)k.setGlobalState(M.clippingPlanes,se);if(X)be.viewport(ne.copy(X));if(J.length>0)$s(J,O,se);if(ye.length>0)$s(ye,O,se);if(Re.length>0)$s(Re,O,se);be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Zl(R,O,se,X){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){let Le=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new rn(1,1,{generateMipmaps:!0,type:Le?sn:fn,minFilter:Mn,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ye=_.state.transmissionRenderTarget[X.id],Re=X.viewport||ne;ye.setSize(Re.z*M.transmissionResolutionScale,Re.w*M.transmissionResolutionScale);let Me=M.getRenderTarget(),we=M.getActiveCubeFace(),Ue=M.getActiveMipmapLevel();if(M.setRenderTarget(ye),M.getClearColor(he),fe=M.getClearAlpha(),fe<1)M.setClearColor(16777215,0.5);if(M.clear(),St)ge.render(se);let ke=M.toneMapping;M.toneMapping=yn;let Ze=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(_.setupLightsView(X),ht===!0)k.setGlobalState(M.clippingPlanes,X);if($s(R,se,X),j.updateMultisampleRenderTarget(ye),j.updateRenderTargetMipmap(ye),it.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ye=0,Mt=O.length;Ye<Mt;Ye++){let pt=O[Ye],{object:ut,geometry:Lt,material:Ce,group:zt}=pt;if(Ce.side===Ot&&ut.layers.test(X.layers)){let at=Ce.side;Ce.side=Zt,Ce.needsUpdate=!0,Jl(ut,se,X,Lt,Ce,zt),Ce.side=at,Ce.needsUpdate=!0,Le=!0}}if(Le===!0)j.updateMultisampleRenderTarget(ye),j.updateRenderTargetMipmap(ye)}if(M.setRenderTarget(Me,we,Ue),M.setClearColor(he,fe),Ze!==void 0)X.viewport=Ze;M.toneMapping=ke}function $s(R,O,se){let X=O.isScene===!0?O.overrideMaterial:null;for(let J=0,ye=R.length;J<ye;J++){let Re=R[J],{object:Me,geometry:we,group:Ue}=Re,ke=Re.material;if(ke.allowOverride===!0&&X!==null)ke=X;if(Me.layers.test(se.layers))Jl(Me,O,se,we,ke,Ue)}}function Jl(R,O,se,X,J,ye){if(T!==null&&J.isNodeMaterial)T.setObject(R,J);if(R.onBeforeRender(M,O,se,X,J,ye),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(M,O,se,X,R,ye),J.transparent===!0&&J.side===Ot&&J.forceSinglePass===!1)J.side=Zt,J.needsUpdate=!0,M.renderBufferDirect(se,O,X,J,R,ye),J.side=Ki,J.needsUpdate=!0,M.renderBufferDirect(se,O,X,J,R,ye),J.side=Ot;else M.renderBufferDirect(se,O,X,J,R,ye);R.onAfterRender(M,O,se,X,J,ye)}function Kl(R){let O=0;for(let se of R)if(se.texture!==null)O++;return O}function us(R,O,se){if(O.isScene!==!0)O=xt;let X=V.get(R),J=_.state.lights,ye=_.state.shadowsArray,Re=J.state.version,Me=ee.getParameters(R,J.state,ye,O,se,_.state.lightProbeGridArray),we=ee.getProgramCacheKey(Me),Ue=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;if(X.envMap=ue.get(R.envMap||X.environment,ke),X.envMapRotation=X.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ue===void 0)R.addEventListener("dispose",me),Ue=new Map,X.programs=Ue,X.programVariants=new Map;let Ze=Ue.get(we);if(Ze!==void 0){if(X.currentProgram===Ze&&X.lightsStateVersion===Re)return Ql(R,Me),Ze}else{if(Me.uniforms=ee.getUniforms(R),T!==null&&R.isNodeMaterial)T.build(R,se,Me);R.onBeforeCompile(Me,M),Ze=ee.acquireProgram(Me,we),Ue.set(we,Ze),X.uniforms=Me.uniforms}let Le=X.uniforms;if(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)Le.clippingPlanes=k.uniform;if(Ql(R,Me),X.needsLights=fd(R),X.lightsStateVersion=Re,X.needsLights)Le.ambientLightColor.value=J.state.ambient,Le.sunLights.value=J.state.sun,Le.sunLightShadows.value=J.state.sunShadow,Le.directionalLights.value=J.state.directional,Le.directionalLightShadows.value=J.state.directionalShadow,Le.spotLights.value=J.state.spot,Le.spotLightShadows.value=J.state.spotShadow,Le.rectAreaLights.value=J.state.rectArea,Le.ltc_1.value=J.state.rectAreaLTC1,Le.ltc_2.value=J.state.rectAreaLTC2,Le.pointLights.value=J.state.point,Le.pointLightShadows.value=J.state.pointShadow,Le.hemisphereLights.value=J.state.hemi,Le.sunShadowMatrix.value=J.state.sunShadowMatrix,Le.sunShadowCascade.value=J.state.sunShadowCascade,Le.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Le.spotLightMatrix.value=J.state.spotLightMatrix,Le.spotLightMap.value=J.state.spotLightMap,Le.pointShadowMatrix.value=J.state.pointShadowMatrix;return X.numLightProbeGrids=Kl(_.state.lightProbeGridArray),X.currentProgram=Ze,X.uniformsList=null,Ze}function hd(R,O,se,X,J){let ye=V.get(R),Re=ye.currentProgram.id+","+X+","+J,Me=ye.programVariants.get(Re);if(Me===void 0)Me=us(R,O,se),ye.programVariants.set(Re,Me);else ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=X,ye.toneMapping=J;return Me}function jl(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Ql(R,O){let se=V.get(R);se.outputColorSpace=O.outputColorSpace,se.batching=O.batching,se.batchingColor=O.batchingColor,se.instancing=O.instancing,se.instancingColor=O.instancingColor,se.instancingMorph=O.instancingMorph,se.skinning=O.skinning,se.morphTargets=O.morphTargets,se.morphNormals=O.morphNormals,se.morphColors=O.morphColors,se.morphTargetsCount=O.morphTargetsCount,se.numClippingPlanes=O.numClippingPlanes,se.numIntersection=O.numClipIntersection,se.vertexAlphas=O.vertexAlphas,se.vertexTangents=O.vertexTangents,se.toneMapping=O.toneMapping}function ud(R,O,se,X,J){if(O.isScene!==!0)O=xt;j.resetTextureUnits();let ye=O.fog,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Me=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Je.workingColorSpace,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ue=ue.get(X.envMap||Re,we),ke=X.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ze=!!se.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!se.morphAttributes.position,Ye=!!se.morphAttributes.normal,Mt=!!se.morphAttributes.color,pt=yn;if(X.toneMapped){if(F===null||F.isXRRenderTarget===!0)pt=M.toneMapping}let ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Lt=ut!==void 0?ut.length:0,Ce=V.get(X),zt=_.state.lights;if(ht===!0){if(Fe===!0||R!==Z){let gt=R===Z&&X.id===te;k.setState(X,R,gt)}}let at=!1,ei=!1;if(X.version===Ce.__version){if(Ce.needsLights&&Ce.lightsStateVersion!==zt.state.version)at=!0;else if(J.isBatchedMesh&&Ce.batching===!1)at=!0;else if(!J.isBatchedMesh&&Ce.batching===!0)at=!0;else if(J.isBatchedMesh&&Ce.batchingColor===!0&&J._colorsTexture===null)at=!0;else if(J.isBatchedMesh&&Ce.batchingColor===!1&&J._colorsTexture!==null)at=!0;else if(J.isInstancedMesh&&Ce.instancing===!1)at=!0;else if(!J.isInstancedMesh&&Ce.instancing===!0)at=!0;else if(J.isSkinnedMesh&&Ce.skinning===!1)at=!0;else if(!J.isSkinnedMesh&&Ce.skinning===!0)at=!0;else if(J.isInstancedMesh&&Ce.instancingColor===!0&&J.instanceColor===null)at=!0;else if(J.isInstancedMesh&&Ce.instancingColor===!1&&J.instanceColor!==null)at=!0;else if(J.isInstancedMesh&&Ce.instancingMorph===!0&&J.morphTexture===null)at=!0;else if(J.isInstancedMesh&&Ce.instancingMorph===!1&&J.morphTexture!==null)at=!0;else if(Ce.envMap!==Ue)at=!0;else if(X.fog===!0&&Ce.fog!==ye)at=!0;else if(Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==k.numPlanes||Ce.numIntersection!==k.numIntersection))at=!0;else if(Ce.vertexAlphas!==ke)at=!0;else if(Ce.vertexTangents!==Ze)at=!0;else if(Ce.morphTargets!==Le)at=!0;else if(Ce.morphNormals!==Ye)at=!0;else if(Ce.morphColors!==Mt)at=!0;else if(Ce.morphTargetsCount!==Lt)at=!0;else if(Ce.numLightProbeGrids!==Kl(_.state.lightProbeGridArray))at=!0;else if(Ce.outputColorSpace!==Me||Ce.toneMapping!==pt)ei=!0}else at=!0,Ce.__version=X.version;let Dt=Ce.currentProgram;if(at===!0||ei===!0){if(Dt=ei===!0?hd(X,O,J,Me,pt):us(X,O,J),T&&X.isNodeMaterial)T.onUpdateProgram(X,Dt,Ce)}let Zs=!1,zn=!1,ti=!1,tt=Dt.getUniforms(),It=Ce.uniforms;if(be.useProgram(Dt.program))Zs=!0,zn=!0,ti=!0;if(X.id!==te)te=X.id,zn=!0;if(Zs||Z!==R){if(be.buffers.depth.getReversed()&&R.reversedDepth!==!0)R._reversedDepth=!0,R.updateProjectionMatrix();tt.setValue(z,"projectionMatrix",R.projectionMatrix),tt.setValue(z,"viewMatrix",R.matrixWorldInverse);let Tt=tt.map.cameraPosition;if(Tt!==void 0)Tt.setValue(z,rt.setFromMatrixPosition(R.matrixWorld));if(yt.logarithmicDepthBuffer)tt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)tt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0);if(Z!==R)Z=R,zn=!0,ti=!0}if(Ce.needsLights){if(zt.state.sunShadowMap.length>0)tt.setValue(z,"sunShadowMap",zt.state.sunShadowMap,j);if(zt.state.directionalShadowMap.length>0)tt.setValue(z,"directionalShadowMap",zt.state.directionalShadowMap,j);if(zt.state.spotShadowMap.length>0)tt.setValue(z,"spotShadowMap",zt.state.spotShadowMap,j);if(zt.state.pointShadowMap.length>0)tt.setValue(z,"pointShadowMap",zt.state.pointShadowMap,j)}if(J.isSkinnedMesh){tt.setOptional(z,J,"bindMatrix"),tt.setOptional(z,J,"bindMatrixInverse");let gt=J.skeleton;if(gt){if(gt.boneTexture===null)gt.computeBoneTexture();tt.setValue(z,"boneTexture",gt.boneTexture,j)}}if(J.isBatchedMesh){if(tt.setOptional(z,J,"batchingTexture"),tt.setValue(z,"batchingTexture",J._matricesTexture,j),tt.setOptional(z,J,"batchingIdTexture"),tt.setValue(z,"batchingIdTexture",J._indirectTexture,j),tt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null)tt.setValue(z,"batchingColorTexture",J._colorsTexture,j)}let on=se.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)Ae.update(J,se,Dt);if(zn||Ce.receiveShadow!==J.receiveShadow)Ce.receiveShadow=J.receiveShadow,tt.setValue(z,"receiveShadow",J.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null)It.envMapIntensity.value=O.environmentIntensity;if(It.dfgLUT!==void 0)It.dfgLUT.value=a_();if(zn){if(tt.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ce.needsLights)dd(It,ti);if(ye&&X.fog===!0)Q.refreshFogUniforms(It,ye);if(Q.refreshMaterialUniforms(It,X,De,Pe,_.state.transmissionRenderTarget[R.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let gt=w,Tt=0;for(let mn of _.state.lightProbeGridArray){if(mn.texture===null)continue;gt.textures[Tt]=mn.texture,gt.min[Tt]=mn.boundingBox.min,gt.max[Tt]=mn.boundingBox.max,gt.resolution[Tt]=mn.resolution,gt.intensity[Tt]=mn.intensity,Tt++}for(let mn in gt)gt[mn].length=Tt;It.probesSH.value=gt.textures,It.probesMin.value=gt.min,It.probesMax.value=gt.max,It.probesResolution.value=gt.resolution,It.probesIntensity.value=gt.intensity}Gs.upload(z,jl(Ce),It,j)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Gs.upload(z,jl(Ce),It,j),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)tt.setValue(z,"center",J.center);if(tt.setValue(z,"modelViewMatrix",J.modelViewMatrix),tt.setValue(z,"normalMatrix",J.normalMatrix),tt.setValue(z,"modelMatrix",J.matrixWorld),X.uniformsGroups!==void 0){let gt=X.uniformsGroups;for(let Tt=0,mn=gt.length;Tt<mn;Tt++){let tc=gt[Tt];G.update(tc,Dt),G.bind(tc,Dt)}}return Dt}function dd(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function fd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,O,se){let X=V.get(R);if(X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;V.get(R.texture).__webglTexture=O,V.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:se,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let se=V.get(R);se.__webglFramebuffer=O,se.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,se=0){F=R,B=O,q=se;let X=null,J=!1,ye=!1;if(R){let Me=V.get(R);if(Me.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(z.FRAMEBUFFER,Me.__webglFramebuffer),ne.copy(R.viewport),_e.copy(R.scissor),pe=R.scissorTest,be.viewport(ne),be.scissor(_e),be.setScissorTest(pe),te=-1;return}else if(Me.__webglFramebuffer===void 0)j.setupRenderTarget(R);else if(Me.__hasExternalTextures)j.rebindTextures(R,V.get(R.texture).__webglTexture,V.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(Me.__boundDepthTexture!==ke){if(ke!==null&&V.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(R)}}let we=R.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)ye=!0;let Ue=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget){if(Array.isArray(Ue[O]))X=Ue[O][se];else X=Ue[O];J=!0}else if(R.samples>0&&j.useMultisampledRTT(R)===!1)X=V.get(R).__webglMultisampledFramebuffer;else if(Array.isArray(Ue))X=Ue[se];else X=Ue;ne.copy(R.viewport),_e.copy(R.scissor),pe=R.scissorTest}else ne.copy(He).multiplyScalar(De).round(),_e.copy(Ge).multiplyScalar(De).round(),pe=nt;if(se!==0)X=P;if(be.bindFramebuffer(z.FRAMEBUFFER,X))be.drawBuffers(R,X);if(be.viewport(ne),be.scissor(_e),be.setScissorTest(pe),J){let Me=V.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,se)}else if(ye){let Me=O;for(let we=0;we<R.textures.length;we++){let Ue=V.get(R.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Ue.__webglTexture,se,Me)}}else if(R!==null&&se!==0){let Me=V.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,se)}te=-1};function ec(R){let O=V.get(R);if(O.__readFormat!==R.format||O.__readType!==R.type)O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=yt.textureFormatReadable(R.format),O.__typeReadable=yt.textureTypeReadable(R.type);return O}if(this.readRenderTargetPixels=function(R,O,se,X,J,ye,Re,Me=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we){let Ue=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,we);try{let ke=R.textures[Me],{format:Ze,type:Le}=ke;if(R.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+Me);let Ye=ec(ke);if(Ye.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=R.width-X&&(se>=0&&se<=R.height-J))z.readPixels(O,se,X,J,oe.convert(Ze),oe.convert(Le),ye)}finally{be.bindFramebuffer(z.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(R,O,se,X,J,ye,Re,Me=0){if(!(R&&R.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we)if(O>=0&&O<=R.width-X&&(se>=0&&se<=R.height-J)){let Ue=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,we);let ke=R.textures[Me],{format:Ze,type:Le}=ke;if(R.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+Me);let Ye=ec(ke);if(Ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(O,se,X,J,oe.convert(Ze),oe.convert(Le),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Dh(z,pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Mt),z.deleteSync(pt),ye}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,se=0){let X=Math.pow(2,-se),J=Math.floor(R.image.width*X),ye=Math.floor(R.image.height*X),Re=O!==null?O.x:0,Me=O!==null?O.y:0;j.setTexture2D(R,0),be.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,se,0,0,Re,Me,J,ye),be.unbindTexture()},this.copyTextureToTexture=function(R,O,se=null,X=null,J=0,ye=0){let Re,Me,we,Ue,ke,Ze,Le,Ye,Mt,pt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(se!==null)Re=se.max.x-se.min.x,Me=se.max.y-se.min.y,we=se.isBox3?se.max.z-se.min.z:1,Ue=se.min.x,ke=se.min.y,Ze=se.isBox3?se.min.z:0;else{let tt=Math.pow(2,-J);if(Re=Math.floor(R.width*tt),Me=Math.floor(R.height*tt),R.isDataArrayTexture)we=pt.depth;else if(R.isData3DTexture)we=Math.floor(pt.depth*tt);else we=1;Ue=0,ke=0,Ze=0}if(X!==null)Le=X.x,Ye=X.y,Mt=X.z;else Le=0,Ye=0,Mt=0;let ut=oe.convert(O.format),Lt=oe.convert(O.type),Ce;if(O.isData3DTexture)j.setTexture3D(O,0),Ce=z.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)j.setTexture2DArray(O,0),Ce=z.TEXTURE_2D_ARRAY;else j.setTexture2D(O,0),Ce=z.TEXTURE_2D;be.activeTexture(z.TEXTURE0),be.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let zt=be.getParameter(z.UNPACK_ROW_LENGTH),at=be.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=be.getParameter(z.UNPACK_SKIP_PIXELS),Dt=be.getParameter(z.UNPACK_SKIP_ROWS),Zs=be.getParameter(z.UNPACK_SKIP_IMAGES);be.pixelStorei(z.UNPACK_ROW_LENGTH,pt.width),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt.height),be.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),be.pixelStorei(z.UNPACK_SKIP_ROWS,ke),be.pixelStorei(z.UNPACK_SKIP_IMAGES,Ze);let zn=R.isDataArrayTexture||R.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let tt=V.get(R),It=V.get(O),on=V.get(tt.__renderTarget),gt=V.get(It.__renderTarget);be.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Tt=0;Tt<we;Tt++){if(zn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(R).__webglTexture,J,Ze+Tt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(O).__webglTexture,ye,Mt+Tt);z.blitFramebuffer(Ue,ke,Ue+Re,ke+Me,Le,Ye,Le+Re,Ye+Me,z.DEPTH_BUFFER_BIT,z.NEAREST)}be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||V.has(R)){let tt=V.get(R),It=V.get(O);be.bindFramebuffer(z.READ_FRAMEBUFFER,L),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let on=0;on<we;on++){if(zn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tt.__webglTexture,J,Ze+on);else z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tt.__webglTexture,J);if(ti)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.__webglTexture,ye,Mt+on);else z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,ye);if(J!==0)z.blitFramebuffer(Ue,ke,Ue+Re,ke+Me,Le,Ye,Le+Re,Ye+Me,z.COLOR_BUFFER_BIT,z.NEAREST);else if(ti)z.copyTexSubImage3D(Ce,ye,Le,Ye,Mt+on,Ue,ke,Re,Me);else z.copyTexSubImage2D(Ce,ye,Le,Ye,Ue,ke,Re,Me)}be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ti)if(R.isDataTexture||R.isData3DTexture)z.texSubImage3D(Ce,ye,Le,Ye,Mt,Re,Me,we,ut,Lt,pt.data);else if(O.isCompressedArrayTexture)z.compressedTexSubImage3D(Ce,ye,Le,Ye,Mt,pt.width,pt.height,we,ut,pt.data);else z.texSubImage3D(Ce,ye,Le,Ye,Mt,Re,Me,we,ut,Lt,pt);else if(R.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,ye,Le,Ye,Re,Me,ut,Lt,pt.data);else if(R.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Le,Ye,pt.width,pt.height,ut,pt.data);else z.texSubImage2D(z.TEXTURE_2D,ye,Le,Ye,Re,Me,ut,Lt,pt);if(be.pixelStorei(z.UNPACK_ROW_LENGTH,zt),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at),be.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),be.pixelStorei(z.UNPACK_SKIP_ROWS,Dt),be.pixelStorei(z.UNPACK_SKIP_IMAGES,Zs),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)z.generateMipmap(Ce);be.unbindTexture()},this.initRenderTarget=function(R){if(V.get(R).__webglFramebuffer===void 0)j.setupRenderTarget(R)},this.initTexture=function(R){if(R.isCubeTexture)j.setTextureCube(R,0);else if(R.isData3DTexture)j.setTexture3D(R,0);else if(R.isDataArrayTexture||R.isCompressedArrayTexture)j.setTexture2DArray(R,0);else j.setTexture2D(R,0);be.unbindTexture()},this.resetState=function(){B=0,q=0,F=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ko}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}async function o_(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let h=(c*a.width+u)*4,f=s+(c*t+u)*4;i[f]=l[h],i[f+1]=l[h+1],i[f+2]=l[h+2],i[f+3]=n?l[h+t*4]:255}}async function Pu(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:w,value:y}=await o.read();if(w)break;if(l+y.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(y,l),l+=y.length,i(l/s.size*0.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let c=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,h=0,f=()=>i(0.7+ ++h/u*0.3),p={},x=[];for(let w of["ground","big","small"]){let y=s.tex[w],_=w==="big"&&t?y.size/2:y.size,A=new Uint8Array(_*_*4*y.files.length),d=new ts(A,_,_,y.files.length);d.colorSpace=$n,d.wrapS=d.wrapT=Qi,d.magFilter=At,d.minFilter=Mn,d.generateMipmaps=!0,d.anisotropy=n,p[w]=d,y.files.forEach((v,M)=>x.push(()=>o_(new Blob([a.subarray(v[0],v[0]+v[1])],{type:"image/webp"}),_,w!=="ground",A,_*_*4*M).then(f)))}await Promise.all(Array.from({length:6},async()=>{for(let w=x.shift();w;w=x.shift())await w()}));for(let w of["ground","big","small"])p[w].needsUpdate=!0;let C={},g={},m=new DataView(c),b=s.stride;for(let[w,y]of Object.entries(s.models))if(C[w]=y.parts.map((_)=>{let A=_.v[1],d=new Uint16Array(A*4),v=new Int8Array(A*4),M=new Float32Array(A*2),I=new Uint8Array(A*4);for(let P=0;P<A;P++){let L=(_.v[0]+P)*b;for(let N=0;N<3;N++)d[P*4+N]=m.getUint16(L+N*2,!0),v[P*4+N]=m.getInt8(L+8+N);M[P*2]=zs.fromHalfFloat(m.getUint16(L+12,!0)),M[P*2+1]=zs.fromHalfFloat(m.getUint16(L+14,!0)),I[P*4]=m.getUint8(L+7),I[P*4+1]=m.getUint8(L+11),I[P*4+2]=m.getUint8(L+16),I[P*4+3]=m.getUint8(L+17)+4*Math.round(m.getUint8(L+6)/255*63)}let T=new _t;return T.setAttribute("position",new vt(d,4,!0)),T.setAttribute("normal",new vt(v,4,!0)),T.setAttribute("aUv",new vt(M,2)),T.setAttribute("aInf",new vt(I,4)),T.setIndex(new vt(new Uint16Array(c,s.off[1]+_.i[0]*2,_.i[1]).slice(),1)),{g:T,arr:_.arr}}),y.a&&y.bones){let _=y.a[1],A=y.bones*3,d=new pn(new Uint16Array(c,s.off[2]+y.a[0]*2,A*_*4).slice(),A,_,Wt,sn);d.needsUpdate=!0,g[w]=d}return{models:s.models,geo:C,bones:g,tex:p}}var et=null,Bn,fa,pa,Ws,Ai=!1;try{Ai=localStorage.getItem("gw-mute")==="1"}catch{}var Lu={};function ma(){if(et){if(et.state==="suspended")et.resume();return}try{et=new AudioContext,Bn=et.createGain(),Bn.gain.value=Ai?0:0.55,Bn.connect(et.destination),fa=et.createBuffer(1,et.sampleRate*2,et.sampleRate);let e=fa.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=et.createBufferSource(),n=et.createBiquadFilter(),i=et.createOscillator(),s=et.createGain();t.buffer=fa,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=0.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),pa=et.createGain(),pa.gain.value=0,t.connect(n).connect(pa).connect(Bn),t.start(),Ws=et.createGain(),Ws.gain.value=0,Ws.connect(Bn)}catch{et=null}}var Du=()=>et?.state==="running";function Nu(){if(Ai=!Ai,et)Bn.gain.value=Ai?0:0.55;try{localStorage.setItem("gw-mute",Ai?"1":"0")}catch{}}function Uu(e,t){if(!et||et.state!=="running")return;if(pa.gain.setTargetAtTime(e*0.5,et.currentTime,0.8),Ws.gain.setTargetAtTime(t,et.currentTime,0.3),t>0.1&&Math.random()<0.16)bt(et.currentTime,0.02+Math.random()*0.03,0.12+Math.random()*0.12,1800+Math.random()*2600,4,Ws)}function wt(e,t,n,i,s="sine",r=e){let a=et.createOscillator(),o=et.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.01),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Bn),a.start(t),a.stop(t+n+0.02)}function bt(e,t,n,i,s=1,r=Bn){let a=et.createBufferSource(),o=et.createBiquadFilter(),l=et.createGain();a.buffer=fa,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(0.0008,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+0.02)}function Rl(e,t,n){let i=et.createOscillator(),s=et.createGain(),r=et.createOscillator(),a=et.createGain();i.type="triangle",i.frequency.setValueAtTime(t*0.62,e),i.frequency.exponentialRampToValueAtTime(t,e+0.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*0.7,e+2),r.frequency.value=5.5,a.gain.value=t*0.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+0.4),s.gain.linearRampToValueAtTime(n*0.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Bn),i.start(e),i.stop(e+2.2)}var jn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>wt(a,e+o*n,s,i,r)),l_={chop:0.1,pick:0.12,mine:0.1,hit:0.08,swing:0.1,bite:0.1,shot:0.08,eat:0.6};function Cl(e){if(!et||Ai||et.state!=="running")return;let t=et.currentTime+0.005,n=0.9+Math.random()*0.2;if(t-(Lu[e]??-9)<(l_[e]??0.04))return;switch(Lu[e]=t,e){case"chop":bt(t,0.07,0.35,900*n,2),wt(170*n,t,0.08,0.22,"triangle",90);break;case"pick":bt(t,0.12,0.2,2600*n,1.5);break;case"mine":wt(1500*n,t,0.12,0.09,"triangle",1350),bt(t,0.04,0.2,3200,3);break;case"swing":bt(t,0.12,0.12,1500*n,1.2);break;case"hit":bt(t,0.08,0.4,600*n,1.5),wt(130*n,t,0.1,0.3,"triangle",70);break;case"bite":wt(190*n,t,0.16,0.13,"sawtooth",95),bt(t,0.1,0.18,800,1);break;case"hurt":wt(240*n,t,0.16,0.2,"square",120);break;case"kill":wt(280*n,t,0.3,0.16,"sawtooth",80);break;case"shot":bt(t,0.16,0.22,2600*n,1.4),wt(420,t,0.06,0.1,"triangle",210);break;case"gone":bt(t,0.5,0.35,380,0.7);break;case"eat":wt(330,t,0.05,0.06,"triangle");break;case"feed":case"build":wt(240*n,t,0.08,0.24,"square",130),bt(t,0.05,0.22,1500,2);break;case"crack":bt(t,0.1,0.35,700*n,2);break;case"crash":bt(t,0.5,0.6,420,0.7),wt(100,t,0.4,0.4,"sine",38);break;case"out":bt(t,0.9,0.3,3200,0.8);break;case"open":jn(t,[523,659,784],0.08,0.14,0.5);break;case"upgrade":jn(t,[392,523,659,784],0.09,0.15,0.6),bt(t,0.06,0.2,3000,3);break;case"up":jn(t,[330,440,587],0.09,0.15,0.5);break;case"down":jn(t,[294,247,196],0.16,0.2,0.5,"sawtooth");break;case"dawn":jn(t,[294,370,440,587],0.22,0.12,1.4);break;case"lit":bt(t,1.2,0.5,700,0.6),jn(t+0.1,[262,330,392,523,659],0.14,0.2,1.5);break;case"storm":bt(t,2.4,0.5,500,0.6);break;case"howl":Rl(t,520,0.13),Rl(t+0.7,610,0.09),Rl(t+1.3,450,0.08);break;case"roar":wt(110,t,1.3,0.5,"sawtooth",46),wt(83,t,1.4,0.4,"square",38),bt(t,1.3,0.5,320,0.7);break;case"charge":wt(150,t,0.4,0.2,"sawtooth",230);break;case"warn":wt(196,t,0.9,0.2,"sawtooth",392);break;case"frost":bt(t,0.45,0.45,2600,1.2),wt(1250,t,0.3,0.12,"triangle",420),wt(90,t,0.35,0.4,"sine",40);break;case"spit":bt(t,0.6,0.35,900,0.8);break;case"inhale":bt(t,1.1,0.4,500,0.6),wt(120,t,1.1,0.25,"sawtooth",260);break;case"flyby":bt(t,2.4,0.55,260,0.5),wt(95,t+0.6,1.8,0.45,"sawtooth",52);break;case"stomp":wt(70,t,0.6,0.8,"sine",28),bt(t,0.5,0.7,240,0.7);break;case"won":jn(t,[392,494,587,784,587,784,988],0.17,0.2,1.2);break;case"lost":jn(t,[330,294,247,196],0.35,0.2,0.9);break}}var ga=12,Il=`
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
}`,Pl=`
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;function Fu(e,t,n,i,s){let r=e.models[t];return new Pt({side:Ot,uniforms:{...i,uLo:{value:new W(...r.lo)},uExt:{value:new W(r.hi[0]-r.lo[0],r.hi[1]-r.lo[1],r.hi[2]-r.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]}},vertexShader:`${Il}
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
      ${Pl}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${s.build?"if (vBuild < 0.) discard;":""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${s.leaf?".34":".45"}) discard;
        mediump vec3 c = t.rgb;
        ${s.leaf?"c *= .45 + c;":"if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`})}function Ou(e,t,n,i,s){return new Pt({vertexColors:!0,uniforms:{...e,uHide:{value:t}},vertexShader:`${Il}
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
      }`,fragmentShader:`varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${Pl}
void main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`})}function Bu(){return new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60,vertexShader:"varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }"})}function zu(e){let{data:t,width:n,height:i,depth:s}=e.tex.ground.image,r=n*i;return Array.from({length:s},(a,o)=>{let l=0,c=0,u=0,h=0;for(let f=0;f<r;f+=37,h++){let p=(o*r+f)*4;l+=t[p],c+=t[p+1],u+=t[p+2]}return new Ie().setRGB(l/h/255,c/h/255,u/h/255,$n)})}function ku(e,t,n){let i=(s)=>(s.r+s.g+s.b)/3;return new Pt({uniforms:{...t,uGround:{value:e.tex.ground},uSlush:{value:n[6]??n[0]},uLum:{value:new Ve(i(n[0]),i(n[4]))}},vertexShader:`${Il}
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
      ${Pl}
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
      }`})}function Hu(){if(/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent))return!0;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),/mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(n)}catch{return!0}}var Ll=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function Dl(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let M of e)for(let I of[M.a,M.b])for(let T=0;T<3;T++){let P=Math.max(...M.r)*(T===2?Math.max(1,M.wide??1):1)+s+i*2;o[T]=Math.min(o[T],I[T]-P),l[T]=Math.max(l[T],I[T]+P)}o[1]=Math.max(o[1],-i*2);let c=10,u=new Float64Array(n*c);e.forEach((M,I)=>{let T=M.wide??1,P=M.b[0]-M.a[0],L=M.b[1]-M.a[1],N=(M.b[2]-M.a[2])/T;u.set([...M.a,P,L,N,1/(P*P+L*L+N*N||1),M.r[0],M.r[1]-M.r[0],1/T],I*c)});let h=(M,I,T)=>{let P=1e9;for(let N=0;N<n;N++){let B=N*c,q=M-u[B],F=I-u[B+1],te=(T-u[B+2])*u[B+9],Z=u[B+3],ne=u[B+4],_e=u[B+5],pe=(q*Z+F*ne+te*_e)*u[B+6];pe=pe<0?0:pe>1?1:pe;let he=q-Z*pe,fe=F-ne*pe,Te=te-_e*pe,Pe=Math.sqrt(he*he+fe*fe+Te*Te)-u[B+7]-u[B+8]*pe;if(a[N]=Pe,Pe<P)P=Pe}let L=0;for(let N=0;N<n;N++)if(a[N]-P<s*6)L+=Math.exp((P-a[N])/s);return P-s*(Math.log(L)-0.2)+(r?r*Ll(M*1.4,I*2.6,T*2.6):0)},f=[0,1,2].map((M)=>Math.ceil((l[M]-o[M])/i/4)*4+1),[p,x,C]=f,g=new Float32Array(p*x*C),m=(M,I,T)=>(T*x+I)*p+M;for(let M=0;M<C;M+=4)for(let I=0;I<x;I+=4)for(let T=0;T<p;T+=4){let P=h(o[0]+(T+1.5)*i,o[1]+(I+1.5)*i,o[2]+(M+1.5)*i),L=Math.abs(P)<i*4.2+r;for(let N=M;N<Math.min(C,M+4);N++)for(let B=I;B<Math.min(x,I+4);B++)for(let q=T;q<Math.min(p,T+4);q++)g[m(q,B,N)]=L?h(o[0]+q*i,o[1]+B*i,o[2]+N*i):P}let b={pos:[],nrm:[],col:[],part:[],idx:[]},w=new Int32Array(p*x*C).fill(-1),y=e.map((M)=>new Ie(M.c)),_=new Ie(t.belly??"#888"),A=new Ie(t.back??"#888"),d=new Ie;for(let M=0;M<C-1;M++)for(let I=0;I<x-1;I++)for(let T=0;T<p-1;T++){let P=0,L=0,N=0,B=0,q=(Fe)=>g[m(T+(Fe&1),I+(Fe>>1&1),M+(Fe>>2))];for(let Fe=0;Fe<8;Fe++)for(let je of[1,2,4]){if(Fe&je)continue;let rt=q(Fe),mt=q(Fe|je);if(rt<0===mt<0)continue;let xt=rt/(rt-mt);P+=(Fe&1)+(je===1?xt:0),L+=(Fe>>1&1)+(je===2?xt:0),N+=(Fe>>2)+(je===4?xt:0),B++}if(!B)continue;let F=o[0]+(T+P/B)*i,te=o[1]+(I+L/B)*i,Z=o[2]+(M+N/B)*i;w[m(T,I,M)]=b.pos.length/3,b.pos.push(F,Math.max(0,te),Z);let ne=0,_e=0,pe=0;for(let Fe=0;Fe<8;Fe++){let je=q(Fe);ne+=Fe&1?je:-je,_e+=Fe&2?je:-je,pe+=Fe&4?je:-je}let he=Math.hypot(ne,_e,pe)||1;ne/=he,_e/=he,pe/=he,b.nrm.push(ne,_e,pe),h(F,te,Z);let fe=0,Te=0,Pe=0,De=0,Ee=0,Ke=-1,He=0,Ge=Math.min(...a),nt=new Map;for(let Fe=0;Fe<n;Fe++){let je=Math.exp((Ge-a[Fe])/(s*0.8));if(je<0.01)continue;fe+=je,Te+=y[Fe].r*je,Pe+=y[Fe].g*je,De+=y[Fe].b*je;let rt=e[Fe];if(!rt.part){Ee+=je;continue}let mt=rt.part+"|"+rt.pivot.join(),xt=(nt.get(mt)??0)+je;if(nt.set(mt,xt),xt>He)He=xt,Ke=Fe}d.setRGB(Te/fe,Pe/fe,De/fe);let qe=Math.min(1,Ee/fe+0.35);d.lerp(A,Math.max(0,_e-0.35)*0.85*qe).lerp(_,Math.max(0,-_e-0.1)*0.8*qe);let lt=1+Ll(F*3.1+2,te*3.7,Z*3.3)*0.16+Ll(F*0.9,te*1.3+1,Z)*0.14,ht=1-Math.max(0,-_e)*0.22;if(b.col.push(d.r*lt*ht,d.g*lt*ht,d.b*lt*ht),Ke<0)b.part.push(0,0,0,0);else{let Fe=e[Ke];b.part.push(...Fe.pivot,Fe.part+0.98*(He/(He+Ee)))}}let v=(M,I,T,P,L)=>{if(M<0||I<0||T<0||P<0)return;if(L)b.idx.push(M,T,I,I,T,P);else b.idx.push(M,I,T,I,P,T)};for(let M=1;M<C-1;M++)for(let I=1;I<x-1;I++)for(let T=1;T<p-1;T++){let P=g[m(T,I,M)]<0;if(P!==g[m(T+1,I,M)]<0)v(w[m(T,I-1,M-1)],w[m(T,I,M-1)],w[m(T,I-1,M)],w[m(T,I,M)],!P);if(P!==g[m(T,I+1,M)]<0)v(w[m(T-1,I,M-1)],w[m(T,I,M-1)],w[m(T-1,I,M)],w[m(T,I,M)],P);if(P!==g[m(T,I,M+1)]<0)v(w[m(T-1,I-1,M)],w[m(T,I-1,M)],w[m(T-1,I,M)],w[m(T,I,M)],!P)}return b}function Vs(e,t,n){let i=Math.hypot(...n),s=n.map((u)=>u/i),r=[];for(let u=0;u<e.pos.length;u+=3){let h=[e.pos[u]-t[0],e.pos[u+1]-t[1],e.pos[u+2]-t[2]],f=h[0]*s[0]+h[1]*s[1]+h[2]*s[2];if(f<=0||e.nrm[u]*s[0]+e.nrm[u+1]*s[1]+e.nrm[u+2]*s[2]<0.1)continue;r.push({off:Math.hypot(h[0]-s[0]*f,h[1]-s[1]*f,h[2]-s[2]*f),i:u})}r.sort((u,h)=>u.off-h.off);let a=0,o=0,l=[0,0,0];for(let{off:u,i:h}of r.slice(0,5)){let f=1/(u+0.001),p=(e.pos[h]-t[0])*s[0]+(e.pos[h+1]-t[1])*s[1]+(e.pos[h+2]-t[2])*s[2];a+=p*f,o+=f;for(let x=0;x<3;x++)l[x]+=e.nrm[h+x]*f}let c=Math.hypot(...l)||1;return{p:[0,1,2].map((u)=>t[u]+s[u]*a/o),n:l.map((u)=>u/c)}}function Gu(){let t=new Float32Array(16384).fill(0.5),n=new Uint8Array(65536),i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<2600;a++){let o=s()*128,l=s()*128,c=7+s()*14,u=s(),h=(s()-0.5)*0.5;for(let f=0;f<c;f++){let p=((l+f*h|0)&127)*128+((o+f|0)&127);t[p]+=(u-t[p])*0.6*Math.sin(f/c*Math.PI)}}for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.floor(a/16),u=((o+c%2*8)%16-8)/8,h=a%16/16,f=Math.hypot(u,h*0.9);n[l*4]=t[l]*255,n[l*4+1]=Math.max(0,Math.min(1,f>0.98?0.12:0.35+(1-h)*0.5+(1-Math.abs(u))*0.12))*255,n[l*4+3]=255}let r=new pn(n,128,128,Wt);return r.wrapS=r.wrapT=Qi,r.magFilter=At,r.minFilter=Mn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var _a=new Ie,Nl=new st,h_=new Jt,Wu=new Ht;class Ri{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),c=new We;Wu.set(...r.rot??[0,0,0]),Nl.compose(new W(n,i,s),h_.setFromEuler(Wu),new W(...r.s??[1,1,1])),c.getNormalMatrix(Nl);let u=new W;_a.set(t);let h=1,f=this.pos.length/3;for(let p=0;p<o.count;p++)this.idx.push(f+p);for(let p=0;p<o.count;p++){if(u.fromBufferAttribute(o,p).applyMatrix4(Nl),r.jitter&&p%3===0)h=1+Math.sin(p*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(_a.r*h,_a.g*h,_a.b*h),this.mat.push(r.hide??0,r.glow??0),u.fromBufferAttribute(l,p).applyMatrix3(c).normalize(),this.nrm.push(u.x,u.y,u.z);let x=r.pivot??[0,0,0];this.part.push(x[0],x[1],x[2],r.part?r.part+0.98:0)}return this}skin(e,t){let n=this.pos.length/3,i=e.pos.length/3;for(let s of e.idx)this.idx.push(n+s);for(let[s,r]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let a of r)s.push(a);for(let s=0;s<i;s++)this.mat.push(t,0);return this}sheet(e,t,n,i={}){let s=[];for(let a=0;a<e.length;a+=3){let[o,l,c]=[e[a],e[a+1],e[a+2]],u=l.map((p,x)=>p-o[x]),h=c.map((p,x)=>p-o[x]),f=(u[1]*h[2]-u[2]*h[1])*n[0]+(u[2]*h[0]-u[0]*h[2])*n[1]+(u[0]*h[1]-u[1]*h[0])*n[2];s.push(...o,...f<0?c:l,...f<0?l:c)}let r=new _t;return r.setAttribute("position",new Qe(s,3)),r.computeVertexNormals(),this.add(r,t,0,0,0,i)}thorn(e,t,n,i,s,r,a,o,l,c={},u=0){let h=new Kn(r,s,6,4),f=h.getAttribute("position");for(let p=0;p<f.count;p++){let x=f.getY(p)/s+0.5;f.setX(p,f.getX(p)+o*x*x*s),f.setY(p,f.getY(p)+s/2)}return h.computeVertexNormals(),this.add(h,l,e,t,n,{...c,s:[1,1,a],rot:[u,0,i-Math.PI/2]})}rod(e,t,n,i,s,r={}){let a=new W(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=a.length(),l=new Ht().setFromQuaternion(new Jt().setFromUnitVectors(new W(0,1,0),a.divideScalar(o)));return this.add(new Mi(i,n,o,7,5),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[l.x,l.y,l.z]})}box(e,t,n,i,s,r,a,o){return this.add(new Jn(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Mi(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Kn(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new bi(e,e<0.07?8:12,e<0.07?6:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Ds(e,0),t,n,i,s,r)}build(){let e=new _t;return e.setAttribute("position",new Qe(this.pos,3)),e.setAttribute("color",new Qe(this.col,3)),e.setAttribute("aMat",new Qe(this.mat,2)),e.setAttribute("aPart",new Qe(this.part,4)),e.setAttribute("normal",new Qe(this.nrm,3)),e.setIndex(this.idx),e}}var Vu="#5e4128",u_="#6f747c",Xu="#e8eef7";function d_(e){let t=e.len/2,n=[],i=e.top-e.chest,s=e.hip-e.rump,[r,a,o]=e.head,l=(f,p,x,C,g,m={})=>n.push({a:f,b:p,r:[x,C],c:g,...m});if(l([t*0.82,i,0],[t*0.1,i-0.01,0],e.chest,e.chest*0.95,e.fur,{wide:e.wide}),l([t*0.1,i,0],[-t*0.5,s+e.rump-e.waist,0],e.chest*0.92,e.waist,e.fur,{wide:e.wide}),l([-t*0.45,s,0],[-t*0.9,s-0.01,0],e.rump,e.rump*0.88,e.fur,{wide:e.wide}),e.hump)l([t*0.75,e.top-e.hump*0.4,0],[t*0.3,e.top-e.hump*0.7,0],e.hump,e.hump*0.8,e.back,{wide:0.9});let c=[t*0.8,i+e.chest*0.3,0],u={part:3,pivot:c};l([t*0.8,i+e.chest*0.25,0],[r-o*0.5,a-o*0.1,0],e.neck[0],e.neck[1],e.fur,{...u,wide:e.neck[2]}),l([r-o*0.2,a,0],[r+o*0.45,a-o*0.08,0],o,o*0.82,e.fur,u),l([r+o*0.6,a-o*0.2,0],[r+o+e.snout,a-o*0.42,0],o*0.62,e.muzzle,e.face,u),l([r+o*0.3,a-o*0.6,0],[r+o*0.8+e.snout*0.8,a-o*0.42-e.muzzle*0.8,0],o*0.45,e.muzzle*0.62,e.belly,u);for(let f of[-1,1]){l([r+o*0.15,a-o*0.35,f*o*0.55],[r+o*0.5,a-o*0.35,f*o*0.4],o*0.5,o*0.35,e.fur,u);let p=f*e.stance,x=e.leg,C={part:f>0?1:2,pivot:[t*0.72,i,e.top*0.3]},g={part:f>0?2:1,pivot:[-t*0.72,s,e.hip*0.3]},m=e.bold??1;l([t*0.68,i+e.chest*0.25,p*0.95],[t*0.6,e.top*0.5,p],x*2.5*m,x*1.5,e.fur,C),l([t*0.6,e.top*0.5,p],[t*0.7,e.top*0.25,p],x*1.4,x,e.legs,C),l([t*0.7,e.top*0.25,p],[t*0.71,x*0.9,p],x*0.95,x*0.9,e.legs,C),l([t*0.71,x*0.75,p],[t*0.71+e.foot,x*0.6,p],x*1.05,x*0.8,e.legs,{...C,wide:1.15}),l([-t*0.72,s+e.rump*0.1,p*0.9],[-t*0.55,e.hip*0.5,p],x*3.1*m,x*1.7,e.fur,g),l([-t*0.55,e.hip*0.5,p],[-t*0.92,e.hip*0.29,p],x*1.55,x*0.95,e.legs,g),l([-t*0.92,e.hip*0.29,p],[-t*0.84,x*0.9,p],x*0.95,x*0.85,e.legs,g),l([-t*0.84,x*0.75,p],[-t*0.84+e.foot,x*0.6,p],x*1.05,x*0.8,e.legs,{...g,wide:1.15})}let h={part:4,pivot:[-t*0.9,s+e.rump*0.5,0]};for(let f=1;f<e.tail.length;f++){let[p,x,C]=e.tail[f-1],[g,m,b]=e.tail[f];l([-t-p,x,0],[-t-g,m,0],C,b,f>1?e.dark:e.back,h)}return n}var qs=(e)=>({x:e.head[0],y:e.head[1],r:e.head[2],o:{part:3,hide:e.hide*0.5,pivot:[e.len*0.4,e.top-e.chest*0.7,0]}});function qu(e,t,n,i,s,r){let{p:a,n:o}=Vs(t,n,i),l=(d,v)=>d[0]*v[0]+d[1]*v[1]+d[2]*v[2],c=Math.cos(s.tilt??0),u=-Math.sin(s.tilt??0),h=[c,u,0],f=l(h,o),p=h.map((d,v)=>d-o[v]*f),x=Math.hypot(...p)||1,C=p.map((d)=>d/x),g=[o[1]*C[2]-o[2]*C[1],o[2]*C[0]-o[0]*C[2],o[0]*C[1]-o[1]*C[0]];if(g[1]<0)g=g.map((d)=>-d);let m=(d,v,M)=>[0,1,2].map((I)=>a[I]+C[I]*d+g[I]*v+o[I]*M),b=14,w=(d,v)=>[Math.cos(d)*s.long*v,Math.sign(Math.sin(d))*Math.abs(Math.sin(d))**1.25*s.high*v],y=(d,v,M,I,T=0,P=1,L=1,N=0,B=0,q=!1)=>{let F=[];for(let te=0;te<b;te++){let Z=(ne)=>{let _e=ne/b*6.2832,[pe,he]=q?[Math.cos(_e)*s.high*d,Math.sin(_e)*s.high*d]:w(_e,d);return m(pe*P+N,he*L+B,M)};F.push(m(N,B,v),Z(te),Z(te+1))}e.sheet(F,I,o,{...r,hide:0,glow:T})},_=s.high;if(y(1.32,_*0.3,-_*0.25,"#0c0a09"),y(1,_*0.46,_*0.16,s.white??s.iris,s.glow??0),s.white)y(0.86,_*0.5,_*0.3,s.iris,s.glow??0,1,1,_*0.1,0,!0);y(0.52,_*0.56,_*0.44,"#060505",0,s.slit??1,1.25,_*0.1,0,!0),y(0.17,_*0.66,_*0.6,"#ffffff",0.8,1,1,_*0.42,_*0.34,!0);let A=[];for(let d=0;d<8;d++){let v=d/8*3.1416,M=(d+1)/8*3.1416,I=(B,q,F,te)=>{let[Z,ne]=w(B,q);return m(Z,ne-te*Math.sin(B),F)},[T,P,L,N]=[I(v,1.12,_*0.62,_*0.22),I(M,1.12,_*0.62,_*0.22),I(v,1.75,-_*0.2,0),I(M,1.75,-_*0.2,0)];A.push(T,P,L,P,N,L)}e.sheet(A,s.lid,[o[0]+g[0],o[1]+g[1],o[2]+g[2]],r)}function cs(e,t){let n=Dl(d_(e),{cell:e.cell,blend:e.cell*0.72,shag:e.shag,belly:e.belly,back:e.back}),i=new Ri().skin(n,e.hide),{x:s,y:r,r:a,o}=qs(e),l=Vs(n,[s+a*0.6,r-a*0.3,0],[1,0.04,0]).p,c=e.muzzle,u={...o,hide:0};i.ball(c*0.72,"#171312",l[0]-c*0.3,l[1]+c*0.22,0,{...u,s:[0.72,0.62,1]});for(let h of[-1,1])i.ball(c*0.17,"#000000",l[0]+c*0.16,l[1]+c*0.2,h*c*0.32,{...u,s:[0.6,1,0.8]}),qu(i,n,[s+a*0.28,r+a*0.02,0],[0.5,0.42,h*(t.side??0.85)],{...t,long:a*t.long,high:a*t.high,lid:e.back},o);return i}function Xs(e,t,n,i,s,r=0.1){let{x:a,y:o,r:l,o:c}=qs(t);for(let u of[-1,1])if(s)e.cone(i,n,8,t.fur,a-l*0.3,o+l*0.75+n*0.32,u*l*0.55,{...c,s:[0.55,1,1],rot:[u*0.22,0,r]}),e.cone(i*0.62,n*0.75,6,t.belly,a-l*0.3+i*0.3,o+l*0.75+n*0.26,u*l*0.57,{...c,s:[0.5,1,1],rot:[u*0.22,0,r]});else e.ball(i,t.fur,a-l*0.25,o+l*0.85,u*l*0.72,{...c,s:[0.55,n/i,1]}),e.ball(i*0.6,t.dark,a-l*0.25+i*0.32,o+l*0.85,u*l*0.74,{...c,s:[0.5,n/i,1]});return e}function f_(e){let{x:t,y:n,r:i,o:s}=qs(zl);for(let r of[-1,1]){let a=(l,c=0)=>[t-i*0.35-l*0.42+c,n+i*0.8+l,r*(i*0.38+l*0.16)],o={...s,rot:[r*0.16,0,0.4]};e.ball(0.105,zl.fur,...a(0.075),{...o,s:[0.2,1,0.36]}).ball(0.08,"#c79c8b",...a(0.075,0.013),{...o,s:[0.16,1,0.3]}).ball(0.028,"#2c2621",...a(0.165),{...o,s:[0.4,1,0.75]})}return e}function Ul(e,t,n,i="#1d1916"){let s=t.len/2,r=t.leg;for(let a of[-1,1])for(let[o,l,c]of[[s*0.71,a>0?1:2,[s*0.72,t.top-t.chest,t.top*0.3]],[-s*0.84,a>0?2:1,[-s*0.72,t.hip-t.rump,t.hip*0.3]]])for(let u of[-1,0,1])e.cone(n*0.3,n,5,i,o+t.foot+r*0.75,n*0.32,a*t.stance+u*r*0.62,{part:l,pivot:c,rot:[0,0,-1.9]});return e}var Fl={fur:"#7f7e7d",dark:"#2f2f34",belly:"#cfcac0",back:"#34353b",legs:"#b0a899",face:"#a39d93",len:1,top:0.84,hip:0.81,chest:0.2,waist:0.135,rump:0.155,wide:0.8,neck:[0.17,0.12,0.85],head:[0.8,0.98,0.125],snout:0.15,muzzle:0.045,leg:0.042,foot:0.07,stance:0.115,tail:[[-0.06,0.74,0.05],[0.14,0.6,0.085],[0.3,0.4,0.075],[0.36,0.27,0.025]],cell:0.0377,shag:0.016,hide:1},va={fur:"#54493f",dark:"#1f1a17",belly:"#6b5d50",back:"#332b26",legs:"#2a2420",face:"#71635a",len:1.02,top:0.86,hip:0.74,chest:0.29,waist:0.24,rump:0.21,wide:0.72,neck:[0.24,0.17,0.8],head:[0.8,0.6,0.165],snout:0.22,muzzle:0.07,leg:0.044,foot:0.045,stance:0.13,tail:[[-0.05,0.6,0.025],[0.06,0.48,0.016],[0.08,0.36,0.024]],hump:0.13,cell:0.0416,shag:0.02,hide:1.2},xa={fur:"#4f4036",dark:"#241c18",belly:"#3a2f28",back:"#7b6857",legs:"#2f2620",face:"#94806c",len:1.5,top:1.24,hip:1.12,chest:0.4,waist:0.38,rump:0.36,wide:0.86,neck:[0.32,0.23,0.9],head:[1.16,1.12,0.23],snout:0.17,muzzle:0.085,leg:0.105,foot:0.15,stance:0.24,tail:[[-0.08,0.86,0.07],[0.02,0.8,0.05]],hump:0.22,cell:0.065,shag:0.026,hide:1.1,bold:0.95},Ol={...xa,fur:"#b9c1cb",dark:"#5d6877",belly:"#8a95a5",back:"#e9eef4",legs:"#8b97a8",face:"#d3d9e0",shag:0.036,hump:0.27,chest:0.43},Bl={fur:"#806a57",dark:"#43362c",belly:"#d8cbb8",back:"#5d4b3d",legs:"#6e5c4d",face:"#66564a",len:1,top:1.12,hip:1.1,chest:0.205,waist:0.17,rump:0.175,wide:0.78,neck:[0.15,0.085,0.8],head:[0.82,1.5,0.095],snout:0.15,muzzle:0.042,leg:0.033,foot:0.035,stance:0.105,tail:[[-0.05,1,0.04],[0.05,0.9,0.035]],cell:0.0351,shag:0.006,hide:0.7},zl={fur:"#b9ad9b",dark:"#6d6153",belly:"#f1ece2",back:"#94876f",legs:"#cfc5b4",face:"#c4b8a5",len:0.36,top:0.29,hip:0.33,chest:0.085,waist:0.095,rump:0.12,wide:0.88,neck:[0.07,0.055,0.9],head:[0.27,0.37,0.068],snout:0.02,muzzle:0.03,leg:0.019,foot:0.05,stance:0.055,tail:[[-0.02,0.2,0.035],[0.02,0.24,0.045]],cell:0.01755,shag:0.004,hide:0.8};function p_(e){let{x:t,y:n,r:i,o:s}=qs(va),r={...s,hide:0};for(let a of[-1,1])e.cone(0.024,0.15,6,"#efe6cf",t+i+0.13,n-0.05,a*0.095,{...r,rot:[a*0.45,0,-0.15]});for(let a=0;a<17;a++){let o=a/16;e.cone(0.028,0.15-o*0.06,4,va.dark,0.5-o*0.85,0.93-o*0.17,(a%2-0.5)*0.04,{rot:[(a%2-0.5)*0.5,0,0.75]})}return e}function m_(e){let{x:t,y:n,r:i,o:s}=qs(Bl),r={...s,hide:0};for(let l of[-1,1]){let c=(h,f,p)=>[t-i*0.3+h,n+i*0.8+f,l*(i*0.4+p)],u=[c(0,0,0),c(-0.1,0.17,0.12),c(-0.1,0.38,0.22),c(0.02,0.58,0.24)];for(let h=1;h<4;h++)e.rod(u[h-1],u[h],0.026-h*0.004,0.022-h*0.004,"#a98f68",r);for(let[h,f]of[[c(0,0.03,0.02),c(0.15,0.12,0.05)],[c(-0.1,0.18,0.12),c(0.08,0.3,0.16)],[c(-0.1,0.38,0.22),c(-0.17,0.56,0.27)]])e.rod(h,f,0.015,0.004,"#e0d0ae",r)}return e}function g_(e){for(let t=0;t<22;t++){let n=t/21,i=0.72-n*1.4,s=t%3-1;e.cone(0.05,0.26+t*7%5*0.06,5,t%2?"#bfe6ff":"#8fd0ff",i,1.3-n*0.16-Math.abs(s)*0.07,s*0.2,{rot:[s*0.6,0,0.55],glow:0.35})}return e}function __(){let o=[],l=(b,w,y={})=>{for(let _=1;_<b.length;_++)o.push({a:b[_-1].slice(0,3),b:b[_].slice(0,3),r:[b[_-1][3],b[_][3]],c:w,...y})},c={part:8,pivot:[0.8,2,0]},u={part:9,pivot:[-1.05,1.25,0]},h=[[0.72,1.78,0,0.55],[0.2,1.62,0,0.52],[-0.4,1.42,0,0.42],[-0.95,1.32,0,0.42]];l(h,"#b4c6d4",{wide:0.88}),o.push({a:[0.85,1.62,0],b:[0.45,1.36,0],r:[0.46,0.42],c:"#b4c6d4",wide:0.85});let f=[[0.82,2,0,0.44],[1.12,2.46,0,0.33],[1.16,2.92,0,0.265],[1.2,3.34,0,0.235],[1.42,3.62,0,0.22]],p=[[-1,1.26,0,0.38],[-1.6,0.86,0.06,0.3],[-2.2,0.48,0.26,0.225],[-2.8,0.26,0.66,0.17],[-3.2,0.2,1.22,0.125],[-3.25,0.22,1.85,0.085],[-2.9,0.3,2.35,0.04]];l(f,"#b4c6d4",c),l(p,"#b4c6d4",u),l([[1.42,3.62,0,0.23],[1.68,3.58,0,0.2]],"#b4c6d4",c),l([[1.72,3.56,0,0.165],[2.12,3.42,0,0.115]],"#b4c6d4",{...c,wide:1.15}),l([[1.6,3.4,0,0.14],[2.02,3.22,0,0.065]],"#b4c6d4",{...c,wide:1.2});for(let b of[-1,1]){l([[1.58,3.74,b*0.15,0.075],[1.86,3.62,b*0.14,0.05]],"#86a3b9",c),l([[1.45,3.5,b*0.16,0.11],[1.66,3.42,b*0.14,0.08]],"#b4c6d4",c),o.push({a:[2.1,3.48,b*0.075],b:[2.16,3.47,b*0.075],r:[0.055,0.045],c:"#b4c6d4",...c});let w={part:7,pivot:[0.6,1.6,0]},y={part:7,pivot:[-0.8,1.35,0]},_=(A,d,v="#b4c6d4")=>l(A.map(([M,I,T,P])=>[M,I,b*T,P]),v,d);_([[0.62,1.72,0.4,0.34],[0.5,1.2,0.54,0.235]],w),_([[0.5,1.2,0.54,0.215],[0.66,0.66,0.55,0.15],[0.7,0.2,0.55,0.135]],w),_([[-0.82,1.32,0.36,0.46],[-0.52,0.86,0.56,0.3]],y),_([[-0.5,0.82,0.57,0.26],[-0.98,0.46,0.57,0.15],[-0.86,0.17,0.57,0.13]],y);for(let[A,d]of[[0.7,w],[-0.84,y]])for(let v of[-1,0,1])_([[A,0.14,0.555,0.13],[A+0.32-Math.abs(v)*0.05,0.1,0.555+v*0.15,0.085]],d)}let x=Dl(o,{cell:0.078,blend:0.045,belly:"#e9f0f4",back:"#86a3b9"}),C=new Ri().skin(x,-1),g=(b,w)=>{let y=Math.min(0.9999,w)*(b.length-1),_=Math.floor(y),A=y-_,d=b[_],v=b[_+1];return{p:d.map((I,T)=>I+(v[T]-I)*A),a:Math.atan2(v[1]-d[1],v[0]-d[0]),yaw:Math.atan2(v[2]-d[2],v[0]-d[0])}},m=(b,w,y,_,A,d)=>{for(let v=0;v<w;v++){let M=(v+0.5)/w,{p:I,a:T}=g(b,M),P=d.part?T-Math.PI/2:y+(_-y)*M,L=Vs(x,[I[0],I[1],0],[Math.cos(P),Math.sin(P),0]).p,N=I[3]*A;if(d.part&&L[0]>I[0]+I[3]*1.35)continue;C.ball(N,v%2?"#d9e4eb":"#e9f0f4",L[0]-Math.cos(P)*N*0.2,L[1]-Math.sin(P)*N*0.2,0,{...d,s:[0.3,0.5,1],rot:[0,0,P+0.22]})}};m(f.slice(0,4),10,0,0,0.7,c),m([[0.7,2,0,0.44],[0.6,1.78,0,0.5],[0.3,1.62,0,0.5],[-0.2,1.5,0,0.44],[-0.6,1.42,0,0.36]],13,-0.05,-1.65,0.72,{});for(let b=0;b<9;b++){let{p:w,a:y}=g(f,(b+0.4)/9),_=y+Math.PI/2,A=0.3+Math.sin(b/9*3)*0.12;C.thorn(w[0]+Math.cos(_)*w[3]*0.85,w[1]+Math.sin(_)*w[3]*0.85,0,_+0.5,A,A*0.34,0.32,0.35,"#46708f",c)}for(let b=0;b<9;b++){let{p:w,a:y}=g(h,(b+0.3)/9),_=y-Math.PI/2;C.thorn(w[0]+Math.cos(_)*w[3]*0.9,w[1]+Math.sin(_)*w[3]*0.9,0,_+0.45,0.36,0.13,0.32,0.4,"#46708f")}for(let b=0;b<17;b++){let{p:w,yaw:y}=g(p,(b+0.3)/17),_=0.32-b*0.012;C.thorn(w[0],w[1]+w[3]*0.82,w[2],Math.PI/2+0.5*-Math.cos(y),_,_*0.36,0.34,0.3,"#46708f",u,-0.5*Math.sin(y))}for(let b of[-0.6,0,0.6])C.add(new Kn(0.1,0.55,4),"#46708f",-2.72+Math.abs(b)*-0.05,0.36+b*0.16,2.6,{...u,s:[0.35,1,1],rot:[1.35-b*0.7,0.5,0]});for(let b of[-1,1]){let w=(I,T,P)=>{for(let L=1;L<I.length;L++){let N=T*(1-(L-1)/(I.length-1))+0.004,B=[I[L-1][0],I[L-1][1],b*I[L-1][2]];C.rod(B,[I[L][0],I[L][1],b*I[L][2]],N,T*(1-L/(I.length-1))+0.004,P,c).add(new bi(N,7,5),P,B[0],B[1],B[2],c)}};w([[1.48,3.78,0.13],[1.24,3.94,0.2],[0.98,4,0.27],[0.76,4.14,0.3],[0.64,4.36,0.29]],0.085,"#e6e0cf"),w([[1.42,3.66,0.2],[1.2,3.72,0.32],[0.98,3.86,0.4]],0.05,"#e6e0cf"),[[1.4,3.6,0.42,0.1],[1.38,3.48,0.38,-0.25],[1.42,3.36,0.32,-0.6],[1.5,3.28,0.22,-0.95]].forEach(([I,T,P,L])=>{let N=Vs(x,[I+0.08,T,0],[-0.25,0,b]).p,B=[N[0]+0.05,N[1],N[2]-b*0.04],q=[I-Math.cos(L)*P,T+Math.sin(L)*P+0.08,B[2]+b*P*0.55],F=[(I+q[0])/2+0.03,(T+q[1])/2+0.11,(B[2]+q[2])/2],te=[(I+q[0])/2-0.02,(T+q[1])/2-0.09,(B[2]+q[2])/2];for(let Z of[[0.4,0.3,b],[-0.4,-0.3,-b]])C.sheet([B,F,q,B,q,te],"#46708f",Z,c)});for(let I=0;I<3;I++)C.thorn(1.9-I*0.13,3.58+I*0.045,b*0.05,1.9,0.11+I*0.03,0.035,0.6,0.3,"#e6e0cf",c);C.ball(0.022,"#16222c",2.2,3.485,b*0.085,{...c,s:[0.8,0.7,1]});for(let[I,T,P,L]of[[2.12,3.33,0.1,0.12],[1.98,3.35,0.125,0.08],[1.86,3.38,0.14,0.07],[1.75,3.4,0.145,0.06]])C.cone(0.022,L,5,"#fbf8ef",I,T-L*0.4,b*P,{...c,rot:[Math.PI,0,0.12]});C.cone(0.02,0.1,5,"#fbf8ef",2,3.31,b*0.075,c),qu(C,x,[1.66,3.55,0],[0.42,0.2,b],{iris:"#8fe0ff",long:0.085,high:0.05,tilt:0.35,slit:0.35,glow:0.9,lid:"#4f7391"},{...c,hide:-1}),C.thorn(0.36,1.22,b*0.62,2.7,0.3,0.07,0.6,-0.2,"#46708f",{part:7,pivot:[0.6,1.6,0]}).thorn(-1.08,0.5,b*0.6,2.7,0.26,0.06,0.6,-0.2,"#46708f",{part:7,pivot:[-0.8,1.35,0]});for(let[I,T,P]of[[0.7,0.6,1.6],[-0.84,-0.8,1.35]])for(let L of[-1,0,1])C.thorn(I+0.37-Math.abs(L)*0.05,0.13,b*0.555+L*0.165,0.05,0.2,0.05,0.8,-0.35,"#2b3a46",{part:7,pivot:[T,P,0]});let y={part:b>0?5:6,pivot:[0.35,2.05,b*0.32]},_=(I,T,P)=>[0.35+I,2.05+T,b*(0.32+P)],A=_(-0.5,0.16,1.05),d=_(0.3,0.3,2.2),v=[_(-0.15,0.2,4.35),_(-1.05,0.12,4),_(-1.8,0.06,3.25),_(-2.2,0,2.3),_(-2.2,-0.05,1.25),_(-1.65,-0.2,0.05)];C.rod(_(0.05,-0.05,-0.12),A,0.19,0.1,"#b4c6d4",{...y,hide:-1}).rod(A,d,0.115,0.075,"#b4c6d4",{...y,hide:-1}).ball(0.115,"#b4c6d4",...A,{...y,hide:-1}).ball(0.095,"#b4c6d4",...d,{...y,hide:-1}),C.thorn(d[0]+0.03,d[1]+0.05,d[2],0.7,0.32,0.055,0.8,-0.4,"#e6e0cf",y),v.slice(0,5).forEach((I)=>{C.rod(d,I,0.055,0.014,"#86a3b9",y),C.cone(0.022,0.13,5,"#e6e0cf",I[0]-0.03,I[1],I[2]+b*0.03,{...y,rot:[b*1.1,0,0.8]})});let M=(I,T,P,L=1)=>{let q=(F,te)=>{let Z=F/5,ne=te/6,_e=1-0.17*L*Math.sin(ne*Math.PI)*Z;return[0,1,2].map((pe)=>I[pe]+(T[pe]+(P[pe]-T[pe])*ne-I[pe])*Z*_e-(pe===1?Math.sin(ne*Math.PI)*Z*0.13*L:0))};for(let F=0;F<5;F++){let te=[];for(let ne=0;ne<6;ne++){let[_e,pe,he,fe]=[q(F,ne),q(F+1,ne),q(F,ne+1),q(F+1,ne+1)];te.push(_e,pe,he,pe,fe,he)}let Z="#"+new Ie("#3f6885").lerp(new Ie("#8fb6cd"),L?F/4:0.25).getHexString();for(let ne of[1,-1])C.sheet(te,Z,[0,ne,0],{...y,hide:0.35})}};for(let I=0;I<5;I++)M(d,v[I],v[I+1]);M(v[5],d,A,0),M(v[5],A,_(0,0,0),0)}return C}var Yu={hare:()=>f_(cs(zl,{iris:"#2f1d12",long:0.27,high:0.2,side:1.3})),deer:()=>m_(Xs(cs(Bl,{iris:"#2b1a10",long:0.3,high:0.21,side:1.3}),Bl,0.2,0.06,!0,0.5)),wolf:()=>Ul(Xs(cs(Fl,{iris:"#c98a34",long:0.23,high:0.125,tilt:0.4,glow:0.25}),Fl,0.2,0.075,!0),Fl,0.05),boar:()=>p_(Xs(cs(va,{iris:"#4a3322",long:0.17,high:0.11,tilt:0.2,side:1.1}),va,0.18,0.08,!0,0.5)),bear:()=>Ul(Xs(cs(xa,{iris:"#5c4028",long:0.16,high:0.105,tilt:0.25}),xa,0.1,0.1,!1),xa,0.1),boss:()=>g_(Ul(Xs(cs(Ol,{iris:"#58c8ff",long:0.19,high:0.115,tilt:0.45,glow:0.8}),Ol,0.1,0.1,!1),Ol,0.13)),dragon:__};function $u(){let e=new Ri;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(0.13+t%3*0.02,u_,Math.cos(n)*0.52,0.07,Math.sin(n)*0.52,{rot:[t,t*2,0],jitter:0.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(0.055,0.075,0.72,7,Vu,Math.cos(n)*0.17,0.27,Math.sin(n)*0.17,{rot:[Math.sin(n)*0.75,0,-Math.cos(n)*-0.75],jitter:0.25})}return e.ball(0.3,"#2a1a12",0,0.03,0,{s:[1.3,0.25,1.3]})}function Zu(){let e=new Ri;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*0.5)/7*6.283,s=0.48-t*0.045;e.box(0.44-t*0.03,0.27,0.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,0.14+t*0.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:0.35})}e.cyl(0.36,0.5,1.4,12,"#50555d",0,0.7,0),e.cyl(0.62,0.36,0.34,10,"#3c332c",0,1.52,0).cyl(0.66,0.66,0.07,10,"#8a6a3a",0,1.7,0).ball(0.5,"#1c1512",0,1.66,0,{s:[1,0.25,1]});for(let t=0;t<6;t++)e.cyl(0.05,0.06,0.8,6,Vu,Math.cos(t*1.05)*0.2,1.8,Math.sin(t*1.05)*0.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:0.2});for(let t=0;t<4;t++)e.ball(0.16,Xu,Math.cos(t*1.57+0.4)*0.62,0.05,Math.sin(t*1.57+0.4)*0.62,{s:[1.6,0.6,1.6]});return e}function kl(e){let t=new Ri().box(0.74,0.36,0.48,"#6b4526",0,0.2,0,{jitter:0.2});for(let i of[-0.27,0.27])t.box(0.08,0.38,0.5,"#8b8f97",i,0.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(0.76,0.13,0.5,"#7d5330",0,e?0.56:0.44,e?-0.3:0,{...n,jitter:0.2}),e)return t.box(0.64,0.02,0.38,"#1b120b",0,0.385,0);return t.box(0.1,0.14,0.05,"#d9a94a",0,0.36,0.26,{glow:0.5}).box(0.7,0.05,0.42,Xu,0,0.525,-0.02)}var ed=`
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
`,td="{ vec3 pp = position; animate(pp, objectNormal); }",nd="vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();",x_="{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }",Gl=`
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
}`,id=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function Ju(e,t,n,i,s,r){let a=r?new rs({side:Ot}):new Us({color:"#ffffff",specular:new Ie(s.shine,s.shine,s.shine),shininess:34,side:Ot}),o=e.models[t],l={uLo:{value:new W(...o.lo)},uExt:{value:new W(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
      ${r?"":id}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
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
`+Gl)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class sd{name;cap;n=0;meshes=[];mat4;team;anim;looks=[];constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new nn(new Float32Array(n*3),3),this.anim=new nn(new Float32Array(n*4),4),this.mat4=new nn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o={full:Ju(e,t,r.arr,i,s,!1),lite:Fu(e,t,r.arr,i,s)};this.looks.push(o);let l=new ns(a,o.full,1);l.instanceMatrix=this.mat4,l.customDepthMaterial=Ju(e,t,r.arr,i,s,!0),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.count=0,this.meshes.push(l)}}setLite(e){this.meshes.forEach((t,n)=>{t.material=this.looks[n][e?"lite":"full"]})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,u=s,h=s){if(this.n>=this.cap)return;let f=this.mat4.array,p=this.n*16,x=Math.cos(i)*s,C=Math.sin(i)*s;f[p]=x/s*h,f[p+1]=0,f[p+2]=-C/s*h,f[p+3]=0,f[p+4]=0,f[p+5]=u,f[p+6]=0,f[p+7]=0,f[p+8]=C,f[p+9]=0,f[p+10]=x,f[p+11]=0,f[p+12]=e,f[p+13]=t,f[p+14]=n,f[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var rd=Gu();function Ku(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uHide:{value:rd}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+ed).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":td)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+nd).replace("#include <color_vertex>",`vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <color_fragment>",`#include <color_fragment>
`+x_).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Gl)},e.customProgramCacheKey=()=>JSON.stringify(n)}class ad{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new nn(new Float32Array(t*3),3),this.anim=new nn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new ns(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,h=0){if(this.n>=this.cap)return;let f=this.mesh.instanceMatrix.array,p=this.n*16,x=Math.cos(i),C=Math.sin(i),g=Math.cos(h),m=Math.sin(h);f[p]=x*g*s,f[p+1]=m*s,f[p+2]=-C*g*s,f[p+3]=0,f[p+4]=-x*m*u,f[p+5]=g*u,f[p+6]=C*m*u,f[p+7]=0,f[p+8]=C*s,f[p+9]=0,f[p+10]=x*s,f[p+11]=0,f[p+12]=e,f[p+13]=t,f[p+14]=n,f[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Hl=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],ju=/^(tree|bush|mine|rock|arrow)/,Qu=1100,v_=4;class Wl{canvas;renderer;scene=new Wr;camera=new kt(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new ct(0.36,0.43,0.55,0)},uSunC:{value:new Ie},uSkyC:{value:new Ie},uGndC:{value:new Ie},uFire:{value:ga},uGlow:{value:new W},uBig:{value:[0,1,2,3].map(()=>new ct)}};bigN=0;a;models={};things={};teams=en.map((e)=>new Ie(e));white=new Ie("#ffffff");size=64;target=new W(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;liteMat;grounds=[];groundLook=null;tones=[];shade=new Float32Array(1);mapDirty=!1;litAt=-1;near=[];blobs;blobN=0;rows=720;get lite(){return this.quality===0}wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new W(-99,0,0);puffs=[];pGeo=new _t;shots=[];snow;rings;ringN=0;bars;discs;warns;warnN=0;yaw=Math.PI/4;shake=0;constructor(e,t=!1){this.canvas=e;this.renderer=new Al({canvas:e,antialias:!t,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$n,this.renderer.toneMapping=Es,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fi,this.scene.background=new Ie(0.03,0.04,0.055),this.scene.add(this.sky=new ea("#9fbbe8","#565a68",1.35)),this.sun=new sa("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target);for(let c=0;c<v_;c++){let u=new Os("#ff9a45",0,17,1.5);this.lamps.push(u),this.scene.add(u)}this.scene.add(this.glow=new Os("#ffc48a",0,20,1.2)),this.uMat=new jr({vertexColors:!0}),this.uDepth=new rs,Ku(this.uMat,this.u,{}),Ku(this.uDepth,this.u,{}),this.liteMat=Ou(this.u,rd,ed,nd,td);for(let[c,u]of Object.entries(Yu))this.things[c]=this.batch(u().build(),c==="dragon"?2:60);this.things.fire=this.batch($u().build(),40),this.things.beacon=this.batch(Zu().build(),8),this.things.chest=this.batch(kl(!1).build(),30),this.things.chestOpen=this.batch(kl(!0).build(),30);for(let[c,u]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(c,new vt(new Float32Array(Qu*u),u).setUsage(Zo));let n=new Pt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),i=new Ls(this.pGeo,n);i.frustumCulled=!1,i.renderOrder=3,i.name="puffs",this.scene.add(i);let s=new _t,r=new Float32Array(7800);for(let c=0;c<r.length;c++)r[c]=Math.random();s.setAttribute("position",new vt(r,3));let a=new Pt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Ls(s,a),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let o=(c,u,h,f=!1)=>{let p=new ns(c,new Ps({transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,side:Ot,blending:f?Ss:mi}),h);return p.frustumCulled=!1,p.count=0,p.renderOrder=1,p.setColorAt(0,this.white),this.scene.add(p),p};this.rings=o(new ss(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.discs=o(new is(1,40).rotateX(-Math.PI/2),0.3,24),this.warns=o(new ss(0.93,1,44).rotateX(-Math.PI/2),0.95,24);for(let c of[this.discs,this.warns])c.material.depthTest=!1;this.blobs=o(new is(1,14).rotateX(-Math.PI/2),0.34,160),this.blobs.material=Bu(),this.blobs.renderOrder=0;let l=new ra;l.setAttribute("position",new Qe([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",new nn(new Float32Array(1200),4)),l.setAttribute("iBar",new nn(new Float32Array(600),2)),this.bars=new Vt(l,new Pt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e,this.tones=zu(e);let t=(a,o,l)=>{let c=new sd(e,a,o,this.u,l);this.models[a]=c;for(let u of c.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of Hl)t(a,8,n);let i={skin:!1,snow:0.85,relief:0.05,build:!0,shine:0.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?0.4:0.85});t("w1_wall",180,{...i,snow:0.35});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new ad(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((b)=>{if(b instanceof Vt)b.geometry.dispose()});this.root=new Xn,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(b,w)=>b>=0&&w>=0&&b<e&&w<e&&t[w*e+b]==="1";for(let b=0;b<o;b++)for(let w=0;w<o;w++){let y=w-a,_=b-a,A=ln(y/10,_/10,s+40)*1.9+ln(y/3.5,_/3.5,s+41)*0.32;for(let T of n){let P=Math.hypot(y-T.x,_-T.y);if(P<7)A=0.95+(A-0.95)*Math.max(0,Math.min(1,(P-3)/4))}let d=0;for(let[T,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(y+T,_+P))d++;if(d)A=d===4?0.02:0.3;let v=Math.max(0,-y,-_,y-e,_-e),M=Math.max(-y,-_,0)>=Math.max(y-e,_-e,0)?1.25:0.42,I=0.35+ln(y/4.2,_/4.2,s+3)*1.1+Math.abs(ln(y/1.7,_/1.7,s+4)-0.5)*0.7;this.h[b*o+w]=A+(v>1?Math.min(9,(v-1)*0.8)*I*M:0)}let c=new Float32Array(e*e);for(let[,b,w,y]of i)if(b===0){for(let _=-2;_<=2;_++)for(let A=-2;A<=2;A++)if(w+A>=0&&y+_>=0&&w+A<e&&y+_<e)c[(y+_)*e+w+A]+=0.16/(1+Math.hypot(A,_))}let u=new Float32Array(o*o*3),h=new Float32Array(o*o*4),f=new Float32Array(o*o*4),p=new Float32Array(o*o*4),x=this.tones.map((b)=>0.35+(b.r+b.g+b.b)/3);for(let b=0;b<o;b++)for(let w=0;w<o;w++){let y=w-a,_=b-a,A=b*o+w;u[A*3]=y,u[A*3+1]=this.h[A],u[A*3+2]=_;let d=this.h[b*o+Math.min(o-1,w+1)]-this.h[b*o+Math.max(0,w-1)],v=this.h[Math.min(o-1,b+1)*o+w]-this.h[Math.max(0,b-1)*o+w],M=Math.hypot(d,v)/2,I=0;for(let[q,F]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(y+q,_+F))I++;let T=ln(y/5.5,_/5.5,s+22)*0.65+ln(y/2,_/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(T-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(M-0.42)*5)),y>=0&&_>=0&&y<e&&_<e)P[4]=Math.min(1.1,Math.max(0,c[_*e+y]-0.42)*1.5);if(I===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(I)P[5]=0.55,P[6]=0.35;h.set(P.slice(0,4),A*4),f.set(P.slice(4),A*4);let N=x.map((q,F)=>Math.pow(P[F]*q,3.5)),B=N.reduce((q,F)=>q+F,0)-N[0]||0.000000001;for(let q=1;q<N.length;q++){let F=this.tones[q];p[A*4]+=F.r*N[q]/B,p[A*4+1]+=F.g*N[q]/B,p[A*4+2]+=F.b*N[q]/B}p[A*4+3]=B/(B+N[0])}let C=new _t;C.setAttribute("position",new vt(u,3)),C.setAttribute("wA",new vt(h,4)),C.setAttribute("wB",new vt(f,4)),C.setAttribute("aOther",new vt(p,4));let g=[];for(let b=0;b<o-1;b++)for(let w=0;w<o-1;w++){let y=b*o+w;g.push(y,y+o,y+1,y+1,y+o,y+o+1)}C.setIndex(g),C.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let b of n)this.tread(b.x,b.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new pn(this.wear,e,e,Ur),this.wearTex.magFilter=this.wearTex.minFilter=At,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.groundLook?.full.dispose(),this.groundLook?.lite.dispose(),this.groundLook={full:this.groundMaterial(),lite:ku(this.a,this.u,this.tones)},this.grounds=[];for(let b=0;b<o-1;b+=18)for(let w=0;w<o-1;w+=18){let y=[],_=Math.min(o-1,w+18),A=Math.min(o-1,b+18),d=0;for(let I=b;I<A;I++)for(let T=w;T<_;T++){let P=I*o+T;y.push(P,P+o,P+1,P+1,P+o,P+o+1),d=Math.max(d,this.h[P],this.h[P+o+1])}let v=new _t;for(let I in C.attributes)v.setAttribute(I,C.attributes[I]);v.setIndex(y),v.boundingSphere=new Sn(new W((w+_)/2-a,d/2,(b+A)/2-a),Math.hypot(_-w,A-b,d)/2+0.5);let M=new Vt(v,this.lite?this.groundLook.lite:this.groundLook.full);M.receiveShadow=!0,M.renderOrder=0.5,this.grounds.push(M),this.root.add(M)}this.stones=[];let m=new Set(i.map(([,,b,w])=>w*e+b));for(let b=0;b<e*1.6;b++){let w=(A)=>ln(b*13.7+A*31.1,A*7.3+b*0.91,s+77),y=w(1)*e*1.3-e*0.15,_=w(2)*e*1.3-e*0.15;if(m.has((_|0)*e+(y|0))||l(y|0,_|0)||n.some((A)=>Math.hypot(A.x-y,A.y-_)<7))continue;this.stones.push({x:y,y:_,r:w(3)*6.3,k:b})}this.nodes.clear(),this.shade=new Float32Array(e*e);for(let[b,w,y,_]of i)if(this.nodes.set(b,{t:w,x:y,y:_}),w===0)this.cast(y,_,1);this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new pn(new Uint8Array(e*e*4),e,e,Wt);for(let b=0;b<r.length;b++)if(r[b]==="1")this.fogCur[b]=0.5;this.mapDirty=!0,this.litAt=-1,this.fogTex.magFilter=this.fogTex.minFilter=At,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}cast(e,t,n){let i=this.size;for(let[s,r,a]of[[0,0,0.34],[1,-1,0.3],[0,-1,0.24],[1,0,0.14],[1,-2,0.14]])if(e+s>=0&&t+r>=0&&e+s<i&&t+r<i)this.shade[(t+r)*i+e+s]+=a*n;this.mapDirty=!0}bakeMap(){if(this.time-this.litAt<0.1&&this.litAt>=0)return;this.litAt=this.time;let e=this.fogTex.image.data,t=this.size;for(let n=0,i=1;n<t*t;n++,i+=4)e[i]=0;if(this.mapDirty){for(let n=0;n<t*t;n++)e[n*4+3]=Math.min(0.8,this.shade[n])*255;this.mapDirty=!1}for(let n=0;n<t*t;n++)e[n*4+2]=this.wear[n];for(let n of this.near.slice(0,10)){let s=n.power*(3+this.dark*13);for(let r=Math.max(0,Math.floor(n.z-10));r<=Math.min(t-1,n.z+10);r++)for(let a=Math.max(0,Math.floor(n.x-10));a<=Math.min(t-1,n.x+10);a++){let o=Math.hypot(a+0.5-n.x,r+0.5-n.z),l=Math.hypot(o,1.3);if(o>10)continue;let c=(r*t+a)*4+1,u=e[c]/255,h=s*Math.pow(l,-1.5)*(0.1+0.9*(1.3/l))*(1-(o/10)**2)/Math.PI;e[c]=Math.min(1,Math.sqrt(u*u+h/ga))*255}}this.fogTex.needsUpdate=!0}wearChanged(){if(this.wearTex&&!this.lite)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new Us({specular:new Ie(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${id}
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
`+Gl)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;if(this.nodes.delete(e),t.t===0)this.cast(t.x,t.y,-1);return this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(u<0.02&&s[l]>=0.02)o=!0;r[l*4]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,h=this.height(o,l);if(a.t===0){let f=u<0.68?"tree0":u<0.78?"tree1":"tree2",p=0.72+c*0.42;n[f].add(o+(c-0.5)*0.5,h-0.05,l+(u-0.5)*0.5,c*6.28,p,s,1,1,0,r%7,p*(0.9+u*0.3))}else if(a.t===1)n.bush.add(o,h-0.03,l,c*6.28,1.05+u*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,h-0.04,l,c*6.28,0.95+u*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!ju.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.blobN=0,this.bigN=0;for(let e of this.u.uBig.value)e.w=0;this.discN=0,this.warnN=0,this.barN=0}discN=0;barN=0;mat4=new st;inView(e,t,n=0){let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=Hl[e%Hl.length],c=this.a.models[l].clips,[u,h]=c[r]??c.idle,f=(a%1+1)%1*h,p=Math.floor(f),x=this.height(t,n);if(this.blob(t,n,0.42),!o){this.models[l].add(t,x,n,-i,1.3,this.teams[s],u+p,u+(p+1)%h,f-p,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*0.6,x+0.22,n+Math.sin(i)*0.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1,c=0){let u=(e==="hare"?0.3:e==="bear"||e==="boss"?0.95:e==="dragon"?2.2:0.6)*l;if(u>0.9&&this.bigN<4)this.u.uBig.value[this.bigN++].set(t+c*0.6,n-c*0.9,u*1.1,0.55/(1+c*0.12));else this.blob(t,n,u);this.things[e].add(t,this.height(t,n)+c,n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){if(e!=="w1_wall")this.blob(t+0.2,n-0.2,e==="w1_post"?0.5:e==="tower"?1.2:1.9);this.models[e].add(t,this.height(t,n)-0.06,n,i,s,this.white,1,9,0,0,s,r)}blob(e,t,n){if(!this.lite||this.blobN>=this.blobs.instanceMatrix.count)return;let i=this.mat4.makeScale(n*1.25,1,n*1.25).setPosition(e,this.height(e,t)+0.1,t).elements;i[1]=(this.height(e+n,t)-this.height(e-n,t))*0.625,i[9]=(this.height(e,t+n)-this.height(e,t-n))*0.625,this.blobs.setMatrixAt(this.blobN++,this.mat4)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}warn(e,t,n,i){this.disc(e,t,n*i,"#ff3b20"),this.flat(this.warns,this.warnN++,e,this.height(e,t)+0.12,t,n,n,"#ff3b20")}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+0.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,this.paint.set(o))}paint=new Ie;bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=Qu)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r=0.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*0.12,c=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,h=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(c,h,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(e.x/c)*c,h=Math.round(e.z/c)*c;o.target.position.set(u,0,h),o.position.set(u-17,25,h+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new W;qt=new Jt;upv=new W(0,1,0);one=new W(1.6,1.6,1.6);big=new W(1.3,1.3,1.3);eu=new Ht;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.lite?Math.min(devicePixelRatio||1,this.rows/t):Math.min(devicePixelRatio||1,this.quality>1?2:1.4);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;for(let i in this.models)this.models[i].setLite(!t);for(let i in this.things)this.things[i].mesh.material=t?this.uMat:this.liteMat;if(this.groundLook)for(let i of this.grounds)i.material=t?this.groundLook.full:this.groundLook.lite;if(this.mapDirty=!0,this.litAt=-1,this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=tl.lerp;this.sun.intensity=i(i(3.7,0.75,e),0.7,n*0.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*0.6),this.sky.intensity=i(1.35,0.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(0.36,0.06,e),i(0.43,0.09,e),i(0.55,0.17,e),n*i(0.34,0.22,e)),this.snow.material.uniforms.uW.value=n>0.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n)*(this.lite?0.4:1))),this.glow.intensity=e*9,this.dark=e;let r=this.u,a=1/Math.PI;r.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*a),r.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity*a),r.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity*a)}dark=0;tint=new Ie;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));if(this.near=n,this.lite){this.u.uFire.value=ga*(0.92+Math.sin(this.time*11)*0.05+Math.sin(this.time*17.3)*0.04);return}this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(0.9+Math.sin(this.time*11+s*2)*0.06+Math.sin(this.time*17.3+s)*0.05)})}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.u.uGlow.value.set(this.target.x,this.target.z,this.glow.intensity),this.lite&&this.fogTex)this.bakeMap();this.fillNodes();for(let n in this.models)if(!ju.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN],[this.warns,this.warnN],[this.blobs,this.blobN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var Ci=(e,t,n)=>e+(t-e)*n,y_=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,M_=["idle","chop","pick","mine","attack","build","attack"],Ys=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function od(e){document.body.className="tv",Ne("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${ir.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let t=(H)=>{try{return localStorage.getItem(H)??""}catch{return""}},n=(H,V)=>{try{localStorage.setItem(H,V)}catch{}},i=["auto","flott","schoen"],s={auto:"automatisch",flott:"flüssig",schoen:"schön"},r=[432,540,648,720,900],a=[new URLSearchParams(location.search).get("bild")??"",t("glut.bild")].find((H)=>i.includes(H))??"auto",o=Hu()||t("glut.schwach")==="1",l=a==="flott"||a==="auto"&&o,c=Math.max(0,r.indexOf(Number(t("glut.zeilen"))||720)),u=r.length-1,h=new Wl(Ne("#view"),l);function f(H){h.rows=r[c],h.setQuality(H),document.body.classList.toggle("lite",H===0),x=C=0}function p(){if(a=i[(i.indexOf(a)+1)%i.length],n("glut.bild",a),v)f(a==="flott"||a==="auto"&&o?0:1);pe()}let x=0,C=0,g=2;function m(H){if(H>3){x=C=0;return}if(x+=H,C++,x<(C<4?2.5:1.5))return;let V=x/C*1000,j=x>12;if(V>29)if(h.quality>0)if(a!=="schoen"){if(h.quality===1)n("glut.schwach","1");else g=1;f(h.quality-1)}else x=C=0;else if(c>0)u=c-1,c-=V>55&&c>1?2:1,n("glut.zeilen",String(r[c])),f(0);else x=C=0;else if(j)if(V<18&&h.quality===0&&c<u)c++,n("glut.zeilen",String(r[c])),f(0);else if(V<17.5&&h.quality<g&&h.quality===1)f(2);else x=C=0}let b=null,w=null,y=null,_=null,A=0,d=50,v=!1,M="",I="",T=!1,P=new Uint8Array(1),L=new Uint8Array(1),N=[],B=new Map,q=new Map,F=[],te=null,Z=Js({pid:e,watch:"1"},(H)=>{if(H.t==="lobby"){if(b=H,!H.running){if(w=y=_=null,v&&!T)ne()}pe()}else if(H.t==="world"){if(w=H,y=_=null,v)_e();pe()}else if(H.t==="s"){let V=performance.now();if(_)d=d*0.9+Math.min(200,V-A)*0.1;y=_??H,_=H,A=V,fe(H)}});Ks("/join").then((H)=>{I=H;let V=window.qrcode(0,"M");V.addData(H),V.make(),M=V.createSvgTag({cellSize:4,margin:2,scalable:!0}),pe()}),Pu("/g/glutwacht/world/",!0,4,(H)=>{Ne("#load i").style.width=H*100+"%"}).then((H)=>{if(h.setAssets(H),v=!0,Ne("#load").hidden=!0,f(l?0:1),w)_e();else ne();nt=performance.now(),requestAnimationFrame(je)}).catch((H)=>{console.error(H),Ne("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function ne(){T=!0;let H=rc(si.klein.tiles,3,11),V=H.sites.map((j)=>j);h.loadMap(H.size,H.terrain.join(""),V,H.nodes.map((j,ue)=>[ue,j.t,j.x,j.y]),H.seed,""),h.u.uFogOn.value=0,h.target.set(H.sites[0].x,0,H.sites[0].y)}function _e(){let H=w;T=!1,h.u.uFogOn.value=1,h.loadMap(H.size,H.terrain,H.sites,H.nodes.map(([V,j])=>[V,j,V%H.size,Math.floor(V/H.size)]),H.seed,H.explored),P=new Uint8Array(H.size*H.size),L=Uint8Array.from(H.explored,(V)=>Number(V)),B.clear(),q.clear(),F=[],te=null,Ne("#news").innerHTML="",h.target.set(H.sites[0].x,0,H.sites[0].y),He.reset(H)}function pe(){let H=b,V=_?.over;if(Ne("#hud").hidden=!H?.running,Ne("#lobby").hidden=!!H?.running&&!V,document.body.classList.toggle("over",!!V),!H)return;if(N=H.people,V&&_?.result){let j=(E)=>Math.max(1,..._.result.map((S)=>S[E])),ue=(E,S)=>`<td class="${E===j(S)?"top":""}">${E}</td>`;Ne("#lobby").innerHTML=`<div class="end"><h1>${V==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${V==="won"?"Urbär und Drache sind besiegt, alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${_.day}, ${Math.round(_.k/nc/60)} Minuten, ${_.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${_.result.map((E)=>`<tr><th><i style="background:${en[E.color]}"></i>${$t(E.name)}</th>${ue(E.wood,"wood")}${ue(E.food,"food")}${ue(E.stone,"stone")}${ue(E.kills,"kills")}${ue(E.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${$t(H.people.find((E)=>E.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(H.running)return;Ne("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, haltet die Glut am Leben und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${H.people.map((j)=>`<li class="${j.on?"":"off"}" style="--c:${en[j.color]}"><i></i>${$t(j.name)}</li>`).join("")}${H.people.length<8?`<li class="free">${H.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${H.people.length?`Karte ${si[H.size].label.split(",")[0].toLowerCase()}, Winter ${tr[H.mood].label.toLowerCase()}. ${$t(H.people.find((j)=>j.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${M}<small>${$t(I.replace(/^https?:\/\//,""))}</small></aside>
      ${Du()?"":'<button class="sound">Ton einschalten</button>'}<button class="look">Bild: ${s[a]}</button>`}window.addEventListener("pointerdown",()=>{ma(),setTimeout(pe,200)}),Ne("#lobby").addEventListener("click",(H)=>{if(H.target.closest(".look"))p()}),window.addEventListener("keydown",(H)=>{if(ma(),H.code==="KeyM")Nu();if(H.code==="KeyB")p();if(H.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(H.code==="Enter"&&b&&(!b.running||_?.over))Z({t:"start"})}),ma();let he={v:""};function fe(H){if(!w||!v)return;for(let V of H.tiles)L[V]=1;for(let V of H.gone)h.removeNode(V);if(H.tiles.length||H.gone.length)He.touch(H.tiles,H.gone);for(let V of H.ev)Pe(V);for(let V of H.news){let j=document.createElement("p");j.textContent=V.text,j.className=V.tone,Ne("#news").append(j);while(Ne("#news").children.length>2)Ne("#news").firstElementChild.remove();setTimeout(()=>j.classList.add("bye"),5200),setTimeout(()=>j.remove(),6000)}if(H.over!==he.v)if(he.v=H.over,H.over)Cl(H.over),setTimeout(pe,1800);else pe();if(H.k%4===0||H.ev.length)Ke(H)}let Te=(H,V,j,ue="")=>{let E=h.screen(V,1.6,j),S=document.createElement("span");S.className="float "+ue,S.textContent=H,S.style.left=E.x+"px",S.style.top=E.y+"px",Ne("#tags").append(S),setTimeout(()=>S.remove(),1700)};function Pe([H,V,j,ue,E]){Cl(H);let S=(U,ee)=>{let Q=null,K=1.5;for(let[ce,k]of U){let ie=Math.hypot(k.x-V,k.y-j);if(ee(ce)&&ie<K)K=ie,Q=k}if(Q)Q.flash=1};switch(H){case"chop":h.burst(V,j,6,[0.75,0.55,0.33],0.8,0.8),h.burst(V,j,5,[0.95,0.97,1],0.6,2.2);break;case"pick":h.burst(V,j,4,[0.35,0.5,0.25],0.6);break;case"mine":h.burst(V,j,7,[0.62,0.66,0.72],0.9);break;case"gone":h.burst(V,j,ue===0?22:10,[0.93,0.96,1],1.5,1);break;case"hit":h.burst(V,j,7,[0.85,0.2,0.15],0.9,0.6),S(q,()=>!0);break;case"kill":h.burst(V,j,16,[0.9,0.93,1],1.3,0.4);break;case"hurt":S(B,(U)=>U===ue),h.burst(V,j,6,[0.9,0.25,0.18],0.9,0.9);break;case"shot":h.shoot(V,j,Number(ue),Number(E),Math.max(0.12,Math.hypot(Number(ue)-V,Number(E)-j)/22));break;case"loot":Te(String(ue),V,j);break;case"upgrade":Te(String(ue),V,j,"gut"),h.burst(V,j,24,[1,0.75,0.3],1.4,0.8);break;case"feed":h.burst(V,j,12,[1,0.6,0.2],1.1,0.4);break;case"build":case"crack":h.burst(V,j,8,[0.6,0.45,0.3],0.8);break;case"crash":h.burst(V,j,26,[0.5,0.38,0.26],1.7),h.shake=0.15;break;case"lit":h.burst(V,j,70,[1,0.62,0.2],3,1.8),h.shake=0.25;break;case"warn":F.push({x:V,y:j,r:Number(ue),t:0,dur:Number(E)});break;case"flyby":te={x:V,y:j,t:0};break;case"frost":{let U=Number(ue),ee=h.height(V,j),Q=h.lite?12:26;F=F.filter((K)=>Math.hypot(K.x-V,K.y-j)>0.3),h.shake=Math.max(h.shake,0.18);for(let K=0;K<Q;K++){let ce=Math.random()*6.283,k=Math.sqrt(Math.random())*U;h.puff(V+Math.cos(ce)*k,ee+0.15,j+Math.sin(ce)*k,{vx:Math.cos(ce)*1.6,vz:Math.sin(ce)*1.6,vy:1.6+Math.random()*2.6,max:0.5+Math.random()*0.5,size:0.3+Math.random()*0.5,r:0.62,g:0.86,b:1,a:0.75})}break}case"stomp":F=F.filter((U)=>Math.hypot(U.x-V,U.y-j)>0.6),h.shake=0.5;for(let U=0;U<40;U++){let ee=U/40*6.283;h.puff(V+Math.cos(ee)*1.5,h.height(V,j)+0.2,j+Math.sin(ee)*1.5,{vx:Math.cos(ee)*5,vz:Math.sin(ee)*5,vy:1,max:0.7,size:0.45,r:0.9,g:0.94,b:1,a:0.8})}break;case"roar":h.shake=0.4;break;case"out":Te("Feuer erloschen",V,j,"schlecht");for(let U=0;U<6;U++)h.smoke(V,h.height(V,j)+0.4,j);break}}let De={},Ee=(H,V)=>{if(De[H]!==V)De[H]=V,Ne(H).innerHTML=V};function Ke(H){Ee("#hud .stock",H.stock.map((E,S)=>`<span title="${er[Ii[S]]}">${ii[S]}<b>${E}</b></span>`).join("")+`<span class="ember" title="Glut">${fs}<b>${H.embers}</b></span>`);let V=H.si.filter((E,S)=>w.sites[S].kind===1&&E[0]).length,j=w.sites.filter((E)=>E.kind===1).length;Ee("#hud .time b",H.boss?"Die letzte Nacht":`Tag ${H.day}${H.storm?", Schneesturm":H.night?", Nacht":H.clock>kn-20?", es dämmert":""}`),Ee("#hud .time p",H.boss?H.boss>1?"Besiegt den Frostdrachen":"Besiegt den Urbären":`Leuchtfeuer ${V} von ${j}`),Ne("#hud .day").style.setProperty("--day",kn/(kn+nr)*100+"%"),Ne("#hud .day i").style.left=(H.boss?98:H.clock/(kn+nr)*100)+"%",Ee("#hud .party",H.pl.map(([E,,,,S,U,ee,,Q])=>{let K=N[E]??_?.result?.[E];return`<li class="${Q?"down":""}" style="--c:${en[K?.color??0]}"><b>${$t(K?.name??"")}</b>${Q?`<em>Am Boden, noch ${Q} s</em>`:`<div class="mini ${S<30?"low":""}">${js}<i style="--v:${S}%;--k:#ef5a4c"></i></div><div class="mini ${U<30?"low":""}">${Qs}<i style="--v:${U}%;--k:#ff9a4a"></i></div><div class="mini ${ee<30?"low":""}">${ii[1]}<i style="--v:${ee}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let ue=H.be.find((E)=>Pi[E[1]]==="boss"||Pi[E[1]]==="dragon");if(Ne("#hud .boss").hidden=!ue,Ne("#hud").classList.toggle("fight",!!ue),ue)Ne("#hud .boss i").style.width=ue[5]*100+"%",Ee("#hud .boss b",ir[Pi[ue[1]]].name);Ee(".map figcaption",`${H.seen} % entdeckt`)}let He=(()=>{let H=document.createElement("canvas"),V=H.getContext("2d"),j=Ne(".map canvas"),ue=j.getContext("2d"),E=0,S="",U=new Map,ee,Q=(K)=>{let ce=U.get(K),k=(K*2654435761>>>0)%14,ie=!L[K]?[30,41,46,255]:ce===0?[62+k,92+k,80+k,255]:ce===1?[176,84,74,255]:ce===2?[116,124,134,255]:S[K]==="1"?[138+k,188+k,212,255]:[214+k,221+k,222+k,255];ee.data.set(ie,K*4)};return{reset(K){E=K.size,S=K.terrain,U=new Map(K.nodes),H.width=H.height=E,ee=V.createImageData(E,E);for(let ce=0;ce<E*E;ce++)Q(ce);V.putImageData(ee,0,0)},touch(K,ce){for(let k of ce)U.delete(k);for(let k of[...K,...ce])Q(k);V.putImageData(ee,0,0)},draw(K,ce){let k=Math.round(j.clientWidth*Math.min(2,devicePixelRatio||1));if(!k)return;if(j.width!==k)j.width=j.height=k;let ie=k/(E*Math.SQRT2);ue.setTransform(1,0,0,1,0,0),ue.clearRect(0,0,k,k),ue.translate(k/2,k/2),ue.scale(ie,ie),ue.rotate(Math.PI/4),ue.translate(-E/2,-E/2),ue.imageSmoothingEnabled=!1,ue.drawImage(H,0,0);let ge=(Y,oe)=>({x:k/2+(Y-oe)*Math.SQRT1_2*ie,y:k/2+(Y+oe-E)*Math.SQRT1_2*ie});ue.setTransform(1,0,0,1,0,0);let Ae=k/100,D=(Y,oe,de,G,le="#10191c")=>{let ae=ge(Y,oe);ue.beginPath(),ue.arc(ae.x,ae.y,de*Ae,0,7),ue.fillStyle=G,ue.fill(),ue.lineWidth=0.9*Ae,ue.strokeStyle=le,ue.stroke()};w.sites.forEach((Y,oe)=>{let[de,G]=K.si[oe],le=Ea[Y.kind];if(!G||le==="camp"||le==="chest"&&de)return;if(le==="beacon"){if(!de){let xe=ge(Y.x,Y.y);ue.beginPath(),ue.arc(xe.x,xe.y,(3.4+ce*0.9%1*5)*Ae,0,7),ue.lineWidth=0.9*Ae,ue.strokeStyle=`rgba(255,138,61,${1-ce*0.9%1})`,ue.stroke()}let ae=ge(Y.x,Y.y),re=3.4*Ae;ue.beginPath(),ue.moveTo(ae.x,ae.y-re*1.35),ue.lineTo(ae.x+re,ae.y),ue.lineTo(ae.x,ae.y+re*1.1),ue.lineTo(ae.x-re,ae.y),ue.closePath(),ue.fillStyle=de?"#ff8a3d":"#fff3dc",ue.fill(),ue.lineWidth=1.1*Ae,ue.strokeStyle="#10191c",ue.stroke()}else if(le==="hut"){let ae=ge(Y.x,Y.y),re=2.6*Ae;ue.beginPath(),ue.moveTo(ae.x-re,ae.y+re),ue.lineTo(ae.x-re,ae.y-re*0.2),ue.lineTo(ae.x,ae.y-re*1.3),ue.lineTo(ae.x+re,ae.y-re*0.2),ue.lineTo(ae.x+re,ae.y+re),ue.closePath(),ue.fillStyle=de?"#ffb066":"#8a5a31",ue.fill(),ue.lineWidth=0.9*Ae,ue.strokeStyle="#10191c",ue.stroke()}else D(Y.x,Y.y,1.4,"#d9a94a")});for(let[,Y,oe,de,,G]of K.st)if(Li[Y]==="fire")D(oe,de,1.6,G?"#ff8a3d":"#5b5552");for(let[Y,,,,,,,,oe]of K.pl){let de=B.get(Y);if(de)D(de.x,de.y,2.3,oe?"#5b5552":en[N[Y]?.color??0],"#ffffff")}}}})(),Ge=(H,V,j,ue,E,S,U,ee,Q)=>{let K=H.get(V);if(!K||Math.hypot(K.x-j,K.y-ue)>4)H.set(V,K={x:j,y:ue,dir:E,phase:0,walk:0,act:S,since:ee,flash:0,seen:ee});let ce=Math.hypot(j-K.x,ue-K.y),k=U>0?ce/U:0;if(K.walk+=(Math.min(1,k/1.6)-K.walk)*Math.min(1,U*10),K.phase+=ce*Q,K.x=j,K.y=ue,K.dir=y_(K.dir,E,Math.min(1,U*14)),K.act!==S)K.act=S,K.since=ee;return K.flash=Math.max(0,K.flash-U*6),K.seen=ee,K},nt=performance.now(),qe=0,lt=0,ht=0,Fe=(H,V,j,ue,E)=>{let S=h.height(H,V)+j,U=h.lite?0.45:1,ee=h.lite?1.3:1;for(let Q=E*34*ue*U;Q>0;Q--)if(Math.random()<Q){let K=Math.random()*6.283,ce=Math.random()*0.24*ue,k=Math.random();h.puff(H+Math.cos(K)*ce,S,V+Math.sin(K)*ce,{vy:1.1+Math.random()*0.9*ue,vx:0.12,max:0.45+Math.random()*0.35,size:(0.32+Math.random()*0.2)*ue*ee,grow:-0.32*ue,r:1,g:0.38+k*0.45,b:0.08+k*0.18,a:0.75})}if(Math.random()<E*5)h.puff(H,S+0.4,V,{vx:0.4+Math.random()*0.5,vz:(Math.random()-0.5)*0.6,vy:1.8,max:1.6,size:0.05,grow:0.001,r:1,g:0.7,b:0.25,a:1});if(Math.random()<E*2.4)h.smoke(H,S+0.9*ue,V,!0)};function je(H){requestAnimationFrame(je);let V=Math.max(0,(H-nt)/1000),j=Math.min(0.1,V),ue=H/1000;if(nt=H,innerWidth!==lt||innerHeight!==ht)lt=innerWidth,ht=innerHeight,h.resize();if(m(V),h.beginFrame(),T)rt(j,ue);else if(w&&y&&_)xt(j,H,ue);if(h.render(j),w&&_&&!T)be(_)}function rt(H,V){let j=mt;h.mood(0.78,0.5,0),h.dist=19,h.target.x+=(j.x-4.5+Math.sin(V*0.09)*1.2-h.target.x)*0.02,h.target.z+=(j.y+3+Math.cos(V*0.07)*1.2-h.target.z)*0.02,h.thing("fire",j.x,j.y,0),Fe(j.x,j.y,0.25,1,H),h.fires([{x:j.x,z:j.y,y:1,power:1}]),h.model("a1_depot",j.x+2.4,j.y-2.6,0.5,1.2);let ue=b?.people.filter((E)=>E.on)??[];ue.forEach((E,S)=>{let U=0.9+S/Math.max(4,ue.length)*6.283,ee=j.x+Math.cos(U)*1.7,Q=j.y+Math.sin(U)*1.7;h.person(S,ee,Q,U+Math.PI,E.color,"idle",V/4+S*0.3,!1),h.ring(ee,Q,0.42,en[E.color])})}let mt={x:si.klein.tiles/2,y:si.klein.tiles/2};function xt(H,V,j){let ue=y,E=_,S=Math.min(1.1,(V-A)/Math.max(20,d)),U=w,ee=E.boss?1:E.night?1-Ys((E.clock-(kn+nr-9))/9)*0.6:Math.max(Ys((E.clock-(kn-16))/16),0.4*(1-Ys(E.clock/9))*(E.day>1?1:0)),Q=E.boss?0:Math.max(0,1-Math.abs(E.clock-(kn-9))/14,E.day>1?1-E.clock/14:0);St+=((E.storm?1:0)-St)*Math.min(1,H*0.8),h.mood(ee,Q,St);let K=E.pl.filter((G)=>!G[8]),ce=K.length?K:E.pl,k=1e9,ie=-1e9,ge=1e9,Ae=-1e9;for(let[,G,le]of ce){let ae=G-le,re=G+le;k=Math.min(k,ae),ie=Math.max(ie,ae),ge=Math.min(ge,re),Ae=Math.max(Ae,re)}if(ce.length){let G=(k+ie)/2,le=(ge+Ae)/2,ae=Math.min(1,H*2.6);h.target.x+=((G+le)/2-h.target.x)*ae,h.target.z+=((le-G)/2+0.6-h.target.z)*ae;let re=Math.max(17,12+(ie-k)*Math.SQRT1_2*1.15/Math.max(1,h.camera.aspect/1.4),12+(Ae-ge)*Math.SQRT1_2*1.75,E.boss>1?27:E.boss?25:0);h.dist+=(re-h.dist)*Math.min(1,H*1.4)}if(V-qe>90){let G=U.size,le=(ae,re,xe)=>{for(let ve=Math.max(0,Math.floor(re-xe));ve<=Math.min(G-1,re+xe);ve++)for(let me=Math.max(0,Math.floor(ae-xe));me<=Math.min(G-1,ae+xe);me++)if(Math.hypot(me+0.5-ae,ve+0.5-re)<xe)P[ve*G+me]=1};P.fill(0);for(let[,ae,re,,,,,,xe]of E.pl)le(ae,re,xe?3:E.sight);E.si.forEach((ae,re)=>{if(ae[0]&&U.sites[re].kind===1)le(U.sites[re].x,U.sites[re].y,7)}),h.updateFog(P,L,qe?(V-qe)/1000:0.1),qe=V}for(let G of E.pl){let le=ue.pl.find((Yt)=>Yt[0]===G[0])??G,ae=Math.hypot(le[1]-G[1],le[2]-G[2])>3,re=ae?G[1]:Ci(le[1],G[1],S),xe=ae?G[2]:Ci(le[2],G[2],S),ve=Ge(B,G[0],re,xe,G[3],G[7],H,V,0.42),me=N[G[0]]?.color??0,Be=G[7],ft=Be?M_[Be]:ve.walk>0.25?"walk":"idle";if(h.person(G[0],re,xe,ve.dir,me,ft,Be===5?j*1.6:Be?(V-ve.since)/500:ve.walk>0.25?ve.phase:j/4+G[0]*0.3,G[8]>0),h.ring(re,xe,0.46,ve.flash>0.4?"#ffffff":en[me]),G[8]&&G[9]>0)h.bar(re,1.2,xe,1.2,G[9],2);if(ve.walk>0.4){if(h.tread(re,xe,0.75,9),Math.random()<H*5)h.puff(re,h.height(re,xe)+0.08,xe,{vy:0.7,max:0.4,size:0.12,r:0.95,g:0.97,b:1,a:0.6})}if(ee>0.5&&Math.random()<H*0.6)h.puff(re,h.height(re,xe)+1.25,xe,{vy:0.2,vx:0.15,max:1.1,size:0.1,grow:0.16,a:0.28})}if(E.k%10===0)h.wearChanged();for(let G of E.be){if(Pi[G[1]]==="dragon"){z(ue.be.find((ft)=>ft[0]===G[0])??G,G,S,H,V,j);continue}let le=ue.be.find((ft)=>ft[0]===G[0])??G,ae=Ci(le[2],G[2],S),re=Ci(le[3],G[3],S),xe=Pi[G[1]],ve=xe==="boss",me=Ge(q,G[0],ae,re,G[4],G[6],H,V,xe==="bear"?3.6:ve?2.2:xe==="hare"?9:5.2),Be=G[6]===1?Math.min(1,(V-me.since)/450):0;if(h.beast(xe,ae,re,me.dir,me.phase+(me.walk<0.05?j*0.8:0),me.walk,Be,me.flash*0.75,ve?1.75:1.12),G[5]<1&&!ve)h.bar(ae,xe==="bear"?1.9:1.25,re,xe==="bear"?1.4:0.9,G[5],1);if(G[6]===2&&Math.random()<H*30)h.puff(ae,h.height(ae,re)+0.2,re,{vy:1,max:0.6,size:0.3,r:0.95,g:0.97,b:1,a:0.7})}for(let G of[B,q])for(let[le,ae]of G)if(V-ae.seen>1500)G.delete(le);F=F.filter((G)=>(G.t+=H)<G.dur+0.3);for(let G of F)h.warn(G.x,G.y,G.r,Math.min(1,G.t/G.dur));if(te){te.t+=H;let G=te.t/4.5,le=(G-0.5)*44;if(G>1)te=null;else h.beast("dragon",te.x+le*0.94,te.y+le*0.34,0.347,j*5.5,1,0,0,1.15,6)}let D=[],Y=0,oe=(G,le)=>h.inView(G,le,0.25),de=new Set(E.st.filter((G)=>Li[G[1]]==="wall").map((G)=>`${Math.floor(G[2])},${Math.floor(G[3])}`));for(let[,G,le,ae,re,xe]of E.st){let ve=Li[G];if(ve==="fire"){let me=xe>0?0.55+Math.min(1,xe/90)*0.5:0;if(D.push({x:le,z:ae,y:1.1,power:me}),!oe(le,ae))continue;if(h.thing("fire",le,ae,le),me){if(Fe(le,ae,0.25,me,H),Y=Math.max(Y,me),xe<25)h.bar(le,1.5,ae,0.9,xe/25,2)}}else if(oe(le,ae)){if(ve==="tower")h.model("tower",le,ae,0);else{h.model("w1_post",le,ae,0,0.72);let me=Math.floor(le),Be=Math.floor(ae);if(de.has(`${me+1},${Be}`))h.model("w1_wall",le+0.5,ae,0,0.95,1);if(de.has(`${me},${Be+1}`))h.model("w1_wall",le,ae+0.5,Math.PI/2,0.95,1)}if(re<1)h.bar(le,ve==="tower"?4.2:1.7,ae,1,re,0)}}if(U.sites.forEach((G,le)=>{let[ae,,re]=E.si[le],xe=Ea[G.kind];if(xe==="camp"){if(oe(G.x,G.y))h.model("a1_depot",G.x+3.1,G.y-2.2,0.5,1.1);return}if(xe==="beacon"&&ae)D.push({x:G.x,z:G.y,y:3.6,power:2});if(xe==="hut"&&ae)D.push({x:G.x+1.2,z:G.y+1.4,y:1,power:0.5});if(!L[Math.floor(G.y)*U.size+Math.floor(G.x)]||!oe(G.x,G.y))return;if(xe==="beacon"){if(h.thing("beacon",G.x,G.y,le),ae||re>0)Fe(G.x,G.y,1.75,ae?1.7:0.3+re*0.7,H);if(re>0&&!ae)h.bar(G.x,3,G.y,1.8,re,2)}else if(xe==="hut"){if(h.model(le%2?"a1_house":"a1_house2",G.x,G.y,0,1.15),ae&&Math.random()<H*2)h.smoke(G.x,h.height(G.x,G.y)+1.9,G.y)}else h.thing(ae?"chestOpen":"chest",G.x,G.y,Math.PI/4+le%3*0.3)}),h.fires(D),Uu(0.12+ee*0.12+St*0.7,Y*0.8),V-Xt>(h.lite?400:120))Xt=V,He.draw(E,j)}let St=0,Xt=0;function z(H,V,j,ue,E,S){let U=Ci(H[2],V[2],j),ee=Ci(H[3],V[3],j),Q=Math.max(0,Ci(H[7],V[7],j)),K=V[6]===3,ce=Ge(q,V[0],U,ee,V[4],V[6],ue,E,1.6),k=Ys(Q*1.6),ie=V[6]===1?Math.min(1,(E-ce.since)/700):K?0.5*Math.min(1,(E-ce.since)/450):0,ge=Q*4.4+(Q>0.5?Math.sin(S*5.5-0.8)*0.18:0),Ae=1.15;h.beast("dragon",U,ee,ce.dir,k>0.02?S*(V[7]<1?9:5.5):S*1.2+ce.phase,k,ie,ce.flash*0.6,1.15,ge);let D=Math.cos(ce.dir),Y=Math.sin(ce.dir),oe=-0.55*k-(ie>0?0.8*Math.sin(ie*Math.PI)*(1-0.6*k):0),de=(0.8+1.4*Math.cos(oe)-1.35*Math.sin(oe))*1.15,G=U+D*de,le=ee+Y*de,ae=h.height(U,ee)+(2+1.4*Math.sin(oe)+1.35*Math.cos(oe))*1.15+ge,re=K?Ys((E-ce.since)/1000):0;for(let xe=ue*(K?20+re*90:5)*(h.lite?0.5:1);xe>0;xe--)if(Math.random()<xe){let ve=K?3+re*9:0.6,me=ce.dir+(Math.random()-0.5)*(K?0.35:1);h.puff(G,ae,le,{vx:Math.cos(me)*ve,vz:Math.sin(me)*ve,vy:K?-2.6*re:-0.2,max:K?0.75:0.9,size:0.16,grow:K?1.1:0.25,r:0.66,g:0.88,b:1,a:K?0.6:0.3})}}let qt=(H,V)=>{let j=[],ue=0;return{begin(){ue=0},next(){let E=j[ue];if(!E)E=document.createElement("div"),E.className=V,H.append(E),j.push(E);return ue++,E.hidden=!1,E},end(){for(let E=ue;E<j.length;E++)j[E].hidden=!0}}},it=qt(Ne("#tags"),"tag"),yt=qt(Ne("#arrows"),"arrow");function be(H){it.begin(),yt.begin();let V=innerWidth,j=innerHeight,ue=(E,S,U,ee)=>{let Q=h.screen(E,1,S),K=V*0.07,ce=j*0.13;if(Q.x>K*0.6&&Q.x<V-K*0.6&&Q.y>ce*0.6&&Q.y<j-ce*0.6)return;let k={x:V/2,y:j/2},ie=Q.x-k.x,ge=Q.y-k.y,Ae=Math.min((V/2-K)/Math.abs(ie||1),(j/2-ce*1.35)/Math.abs(ge||1)),D=yt.next(),Y=k.x+ie*Ae,oe=k.y+ge*Ae;if(Y>V-j*0.42&&oe>j*0.58)Y=V-j*0.45;if(D.style.transform=`translate(${Y}px, ${oe}px)`,D.style.setProperty("--c",ee),D.style.setProperty("--w",Math.atan2(ge,ie)+"rad"),D.dataset.h!==U)D.dataset.h=U,D.innerHTML=`<i></i>${U}`};for(let E of H.pl){let S=B.get(E[0]),U=N[E[0]];if(!S||!U)continue;let ee=h.screen(S.x,E[8]?0.9:1.75,S.y),Q=it.next(),K=E[8]?`${U.name}: Hilfe!`:U.name;if(Q.style.transform=`translate(${ee.x}px, ${ee.y}px)`,Q.style.setProperty("--c",en[U.color]),Q.classList.toggle("down",!!E[8]),Q.textContent!==K)Q.textContent=K;if(E[8])ue(S.x,S.y,$t(U.name),"#ef5a4c")}H.si.forEach(([E,S],U)=>{let ee=w.sites[U];if(ee.kind===1&&S&&!E)ue(ee.x,ee.y,fs,"#ff8a3d")}),it.end(),yt.end()}window.glut={scene:h,pace:m,get s(){return _}}}var hs=new URLSearchParams(location.search),Xl=(hs.get("name")??ds.get("gw-name")??"").trim().slice(0,14),ld=hs.get("pid")??hs.get("partyPid")??ds.get("gw-pid")??ba(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!hs.has("pid")&&!hs.has("partyPid"))ds.set("gw-pid",ld);function Vl(e,t=Xl){let n=new URL(location.href);if(e)n.searchParams.set("watch","1");if(t&&!e)n.searchParams.set("name",t),ds.set("gw-name",t);if(history.replaceState(null,"",n),e)od("tv"+ba(10,"abcdefghijkmnpqrstuvwxyz"));else sc(ld,t)}if(hs.get("watch")==="1")Vl(!0);else if(Xl)Vl(!1);else document.body.className="pad",Ne("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${$t(Xl)}" required></label>
    <button class="go">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Ne("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)Vl(!1,n)});
