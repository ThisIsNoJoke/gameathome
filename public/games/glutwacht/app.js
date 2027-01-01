var kt=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Ne=(e)=>document.querySelector(e),ms={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},Aa=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function tr(e,t){let n,i=()=>{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),n.onopen=()=>{Ne("#net").hidden=!0},n.onmessage=(s)=>t(JSON.parse(s.data)),n.onclose=()=>{Ne("#net").hidden=!1,setTimeout(i,1e3)}};return i(),(s)=>{if(n.readyState===1)n.send(JSON.stringify(s))}}async function nr(e){let t=await fetch("/api/info").then((i)=>i.json()).catch(()=>null),n=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${n&&t?.advertisedHost?t.advertisedHost:location.host}${e}`}var _n=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,Vn=[_n('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),_n('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),_n('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),_n('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>'),_n('<path d="M3 18c0-5 3-6 5-9 2-2 5-2 7 0 1 3 6 4 6 9 0 2-18 2-18 0z" fill="#b4623c"/><path d="M8 10c2-2 5-2 6 0" stroke="#dd9268" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M6 17c3-1 5 1 8 0" stroke="#82411f" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),_n('<path d="M4 16l2-8 7-4 7 6-1 8-7 3-6-1z" fill="#5d6570"/><path d="M8 10l3-1 1 3-3 1zM14 8l3 2-2 2zM13 15l3-1 1 3-3 1zM7 16l2-1 1 2z" fill="#f0a05a"/>'),_n('<path d="M6 10h9l6 7H3z" fill="#b9c6d2"/><path d="M6 10h9l1.500 2H5z" fill="#e8f0f6"/><path d="M3 17h18v2H3z" fill="#77848f"/>')],gs=_n('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),ir=_n('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),sr=_n('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var hc=20;var en=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],li=["wood","food","stone","fur","clay","ore","iron"],xs={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell",clay:"Lehm",ore:"Erz",iron:"Eisen"},ci={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},rr={mild:{label:"Mild",beasts:.65,damage:.65,cold:.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},Xn=105,ar=65;var ln={tree:0,bush:1,mine:2,clay:3};var or={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:.3,rest:.9,radius:.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:.5,rest:1.2,radius:.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:.65,rest:1.3,radius:.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:850,speed:2.7,damage:26,reach:2.3,windup:.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"},dragon:{hp:1400,speed:1.9,damage:24,reach:2.9,windup:.75,rest:1.1,radius:1.3,shy:!1,notice:99,loot:{},name:"Rauhgrimm, der Frostdrache"}},Li=Object.keys(or);var qn={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110,pass:!0},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{stone:10,clay:4},hp:260},spikes:{name:"Stachelbarrikade",text:"Hält auf und verletzt, wer dagegen anrennt.",cost:{wood:4,stone:2},hp:90,pass:!0},mud:{name:"Lehmwall",text:"Hält dreimal so viel aus wie eine Palisade.",cost:{wood:3,clay:3},hp:330,pass:!0},oven:{name:"Ofen",text:"Wärmt weit, spart Holz, gart Essen und schmilzt Erz zu Eisen.",cost:{wood:6,stone:8,clay:6},hp:320}},Yn=Object.keys(qn);var _s={blade:[{name:"Steinklingen",text:"Alle schlagen härter zu.",cost:{stone:4,fur:1}},{name:"Eisenklingen",text:"Alle schlagen viel härter zu.",cost:{iron:3,wood:6}},{name:"Geschliffene Klingen",text:"Die schärfsten Klingen der Wildnis.",cost:{iron:4,stone:10}}],coat:[{name:"Pelzmäntel",text:"Alle frieren langsamer.",cost:{fur:7}},{name:"Beschlagene Mäntel",text:"Noch wärmer, und Bisse tun weniger weh.",cost:{fur:8,iron:2}}],bow:[{name:"Bögen",text:"Alle können schießen.",cost:{wood:10,fur:2}},{name:"Eisenpfeile",text:"Pfeile treffen viel härter.",cost:{wood:8,fur:2,iron:2}}],axe:[{name:"Steinaxt",text:"Jeder Hieb bringt doppelt Holz.",cost:{wood:3,stone:4}}],pick:[{name:"Spitzhacke",text:"Doppelt Stein, und im Fels steckt Erz.",cost:{wood:5,stone:6,fur:2}}],torch:[{name:"Fackeln",text:"Nachts seht ihr weiter und friert weniger.",cost:{wood:6,food:3}}]},Ra=Object.keys(_s);var Di={name:"Heilsalbe",text:"Heilt alle in der Nähe sofort.",cost:{food:3,clay:2},heal:45,radius:7},uc=[...Yn.map((e)=>({id:e,...qn[e]})),{id:"salve",...Di},...Ra.flatMap((e)=>_s[e].map((t,n)=>({id:e+(n+1),...t})))],Ca=["fire","wall"],Ia=3;var Pa=["camp","beacon","hut","chest"];var lr=(e,t)=>li.every((n)=>e[n]>=(t[n]??0));var La=()=>window.howFull,Ni=(e)=>{try{navigator.vibrate?.(e)}catch{}};function dc(e,t){let n=null,i=null,s="",r="",a=null,o=new Set,l=null,c=2,u=!1,h=(C)=>C.had.filter(Boolean).length,d={x:0,y:0,a:!1,b:!1},p=new Set;document.body.className="pad";let _=tr({pid:e,name:t},(C)=>{if(C.t==="lobby"){if(n=C,!C.running)i=null,c=2,o.clear(),l=null;g()}else if(C.t==="hand"){let O=i?.over;if(i=C,C.buzz)Ni(C.buzz===3?[200,80,300]:C.buzz===2?[40,40,40]:55);if(s!=="play"||C.over!==(O??""))g();else v()}else if(C.t==="say")if(C.ok){if(Ni(30),x(!1),o.clear(),l=null,a&&Ne("#again"))Ne("#again").textContent="+ "+qn[a].name,Ne("#again").dataset.build=a,Ne("#again").hidden=!1}else f(C.text);else if(C.t==="mixed"){if(l=C,C.ok)Ni([30,40,80]),o.clear();else Ni(20);if(i&&Ne("#sheet")&&!Ne("#sheet").hidden)E()}});nr("/").then((C)=>{if(r=C,s==="lobby")g()});let T=(C,O)=>`<span class="cost">${li.map((B,U)=>C[B]?`<i class="${O[B]<C[B]?"short":""}" title="${xs[B]}">${Vn[U]}${C[B]}</i>`:"").join("")}</span>`;function g(){let C=n;if(!C)return;let O=C.you<0,B=!!i?.over;if(C.running&&!O&&!B){if(s!=="play")m();v();return}s="lobby",y();let U=(Q,q,ee)=>`<div class="pick">${Object.keys(q).map((xe)=>`<button data-set="${Q}" data-v="${xe}" aria-pressed="${xe===ee}">${q[xe].label}</button>`).join("")}</div>`;Ne("#ui").innerHTML=`<section class="wait"><header><h1>${B?i.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1></header>
      ${O?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!C.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${kt(r.replace(/^https?:\/\//,""))}</b></p>`:B?`<p>${i.over==="won"?"Der Drache ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${C.people.map((Q,q)=>`<li class="${Q.on?"":"off"}" style="--c:${en[Q.color]}">${q===C.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${kt(Q.name)}</li>`).join("")}</ul>
      ${C.boss?`<h2>Karte</h2>${U("size",ci,C.size)}<h2>Winter</h2>${U("mood",rr,C.mood)}<button class="go" data-do="start" ${C.screens?"":"disabled"}>${B?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${kt(C.people.find((Q)=>Q.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function m(){s="play",Ne("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${ir}<i></i></div><div class="bar warm" aria-label="Wärme">${sr}<i></i></div><div class="bar food" aria-label="Sättigung">${Vn[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,R(Ne("#stick")),P(Ne("#a"),"a"),P(Ne("#b"),"b")}function v(){if(s!=="play"||!i)return;let C=i;for(let[Q,q]of[["hp",C.hp],["warm",C.warm],["food",C.food]]){let ee=Ne(`.bar.${Q}`);ee.style.setProperty("--v",q+"%"),ee.classList.toggle("low",q<30)}let O=C.stock.map((Q,q)=>q<3||C.had[q]?`<span>${Vn[q]}${Q}</span>`:"").join("")+`<span>${gs}${C.embers}</span>`;if(Ne(".stock").innerHTML!==O)Ne(".stock").innerHTML=O;let B=Ne("#a span");if(B.textContent!==C.verb)B.textContent=C.verb;Ne("#a").classList.toggle("ready",C.verb!=="Schlagen"&&!C.verb.startsWith("Braucht")),Ne("#b").hidden=!C.up[2],Ne("button.build").classList.toggle("new",h(C)>c),Ne("#ui").classList.toggle("fallen",C.down>0);let U=Ne(".lying");if(U.hidden=C.down<=0,U.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${C.down} Sekunden.`,C.down>0)x(!1);if(!Ne("#sheet").hidden)E()}let S="";function E(){let C=i,O=Object.fromEntries(li.map((ue,ie)=>[ue,C.stock[ie]])),B=(ue)=>C.known.includes(ue),U=uc.length-Ca.length,Q=C.known.length-Ca.length,q=(ue,ie,fe,_e,we,Ce=!1)=>`<button ${ue} class="${ie?"":"poor"}" ${Ce?"disabled":""}><b>${fe}</b><small>${_e}</small>${we}</button>`,ee=Ra.map((ue,ie)=>{let fe=C.up[ie],_e=_s[ue][fe],we=_s[ue][fe-1];if(_e&&B(ue+(fe+1)))return q(`data-up="${ue}"`,(_e.cost.iron?C.oven:C.fire)&&lr(O,_e.cost),_e.name,_e.text+(_e.cost.iron?" Nur am Ofen.":""),T(_e.cost,O));return we?q("",!1,we.name,we.text,'<span class="cost">Habt ihr</span>',!0):""}).join(""),xe=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Yn.filter(B).map((ue)=>q(`data-build="${ue}"`,lr(O,qn[ue].cost),qn[ue].name,qn[ue].text,T(qn[ue].cost,O))).join("")}${B("salve")?q('data-craft="salve"',lr(O,Di.cost),Di.name,Di.text,T(Di.cost,O)):""}</div>
      <h2>Kombinieren <small>${Q} von ${U} Ideen</small></h2>
      <div class="mix"><div class="goods">${li.map((ue,ie)=>C.had[ie]?`<button data-mix="${ue}" aria-pressed="${o.has(ue)}">${Vn[ie]}${xs[ue]}</button>`:"").join("")}</div>
        <button class="go" data-do="mix" ${o.size?"":"disabled"}>Ausprobieren</button>
        <p class="${l?l.ok?"gut":"nix":""}" role="status">${l?kt(l.text):`Was passt zusammen? Wählt bis zu ${Ia} Rohstoffe, Ausprobieren kostet nichts.`}</p></div>
      ${ee?`<h2>Ausrüstung für alle${C.fire?"":" <small>fertigen nur an einem Feuer</small>"}</h2><div class="cards">${ee}</div>`:""}`;if(u)return;if(xe!==S||!Ne("#sheet").innerHTML)S=xe,Ne("#sheet").innerHTML=xe}function x(C){let O=Ne("#sheet");if(!O||O.hidden===!C)return;if(C)y(),l=null,c=h(i),E();O.hidden=!C}let w=0;function f(C){let O=Ne("#say");if(!O)return;O.textContent=C,O.hidden=!1,Ni(20),clearTimeout(w),w=window.setTimeout(()=>{O.hidden=!0},1900)}document.addEventListener("pointerdown",()=>{u=!0},!0);for(let C of["pointerup","pointercancel"])document.addEventListener(C,()=>setTimeout(()=>{u=!1},60),!0);document.addEventListener("click",(C)=>{u=!1;let O=C.target.closest("[data-do],[data-set],[data-build],[data-up],[data-craft],[data-mix]");if(!O)return;let B=O.dataset;if(B.set)return _({t:B.set,v:B.v});if(B.build)return a=B.build,_({t:"build",kind:B.build});if(B.up)return a=null,_({t:"upgrade",kind:B.up});if(B.craft)return a=null,_({t:"craft",kind:B.craft});if(B.mix){let U=B.mix;if(!o.delete(U)){if(o.size>=Ia)o.delete([...o][0]);o.add(U)}return l=null,E()}if(B.do==="mix")return _({t:"mix",goods:[...o]});if(B.do==="sheet")return x(Ne("#sheet").hidden);if(B.do==="menu"){let U=Ne("#menu");return U.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled||La()?'<button data-do="full">Vollbild</button>':""}${n?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,U.showModal()}if(B.do==="close"||B.do==="full"||B.do==="stop")Ne("#menu").close();if(B.do==="full"&&La())return La()();if(B.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(B.do==="close")return;_({t:B.do})});function y(){d.x=d.y=0,d.a=d.b=!1,N(!0)}function R(C){let O=-1,B=0,U=0,Q=C.querySelector("i"),q=C.querySelector("b"),ee=54,xe=(ie,fe)=>{let _e=C.getBoundingClientRect();Q.style.transform=`translate(${B-_e.left}px, ${U-_e.top}px)`,q.style.transform=`translate(${ie-_e.left}px, ${fe-_e.top}px)`};C.addEventListener("pointerdown",(ie)=>{if(O>=0)return;O=ie.pointerId;try{C.setPointerCapture(O)}catch{}B=ie.clientX,U=ie.clientY,C.classList.add("on"),xe(B,U)}),C.addEventListener("pointermove",(ie)=>{if(ie.pointerId!==O)return;let fe=ie.clientX-B,_e=ie.clientY-U,we=Math.hypot(fe,_e);if(we>ee)B+=fe*(1-ee/we),U+=_e*(1-ee/we),fe*=ee/we,_e*=ee/we;xe(ie.clientX,ie.clientY);let Ce=Math.hypot(fe,_e)<9;d.x=Ce?0:fe/ee,d.y=Ce?0:_e/ee,N()});let ue=(ie)=>{if(ie.pointerId!==O)return;O=-1,C.classList.remove("on"),Q.style.transform=q.style.transform="",d.x=d.y=0,N(!0)};C.addEventListener("pointerup",ue),C.addEventListener("pointercancel",ue)}function P(C,O){C.addEventListener("pointerdown",(U)=>{U.preventDefault();try{C.setPointerCapture(U.pointerId)}catch{}d[O]=!0,C.classList.add("on"),Ni(12),N(!0)});let B=()=>{d[O]=!1,C.classList.remove("on"),N(!0)};C.addEventListener("pointerup",B),C.addEventListener("pointercancel",B)}window.addEventListener("keydown",(C)=>{if(s!=="play"||C.repeat)return;if(C.code==="Space"||C.code.startsWith("Arrow"))C.preventDefault();p.add(C.code),N(!0)}),window.addEventListener("keyup",(C)=>{if(p.delete(C.code),s==="play")N(!0)}),window.addEventListener("blur",()=>p.clear()),window.addEventListener("contextmenu",(C)=>{if(s==="play")C.preventDefault()}),document.addEventListener("touchmove",(C)=>{if(s==="play"&&!C.target.closest("#sheet, dialog"))C.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(C)=>C.preventDefault());let I=0,L=0;function N(C=!1){let O=performance.now();if(!C&&O-I<45){L||=window.setTimeout(()=>{L=0,N(!0)},45);return}I=O;let B=(...q)=>Number(q.some((ee)=>p.has(ee))),U=B("KeyD","ArrowRight")-B("KeyA","ArrowLeft"),Q=B("KeyS","ArrowDown")-B("KeyW","ArrowUp");_({t:"in",x:Math.round((U||d.x)*100)/100,y:Math.round((Q||d.y)*100)/100,a:d.a||!!B("Space"),b:d.b||!!B("KeyE")})}}function Ed(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function cn(e,t,n){let i=(d,p)=>{let _=Math.imul(d,374761393)+Math.imul(p,668265263)+Math.imul(n|0,1274126177);return _=Math.imul(_^_>>>13,1274126177),((_^_>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,h=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(h-u)*c}function wd(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function Td(e,t,n){let i=Ed(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(x,w)=>w*e+x,c=(x,w)=>x>=1&&w>=1&&x<e-1&&w<e-1,u=(x,w,f)=>{let y=Math.floor(w),R=Math.floor(f);if(!c(y,R)||r[l(y,R)]||s[l(y,R)])return;r[l(y,R)]=1,a.push({t:x,x:y,y:R})},h=[{kind:"camp",x:o,y:o}],d=i()*Math.PI*2;for(let x=0;x<t;x++){let w=d+(x+(i()-.5)*.35)/t*Math.PI*2,f=e*(.33+i()*.08);h.push({kind:"beacon",x:Math.floor(o+Math.cos(w)*f)+.5,y:Math.floor(o+Math.sin(w)*f)+.5})}let p=(x,w,f)=>{for(let y=0,R=0;y<w&&R<400;R++){let P=Math.floor(5+i()*(e-10)),I=Math.floor(5+i()*(e-10));if(h.some((L)=>Math.hypot(L.x-P,L.y-I)<f))continue;h.push(x==="hut"?{kind:x,x:P,y:I}:{kind:x,x:P+.5,y:I+.5}),y++}};p("hut",Math.round(e/26),13),p("chest",Math.round(e/9),8);let _=[];for(let x=0;x<t+1;x++){let w=d+(x+.5)/t*Math.PI*2+i()*.3,f=e*(.17+i()*.22),y=o+Math.cos(w)*f,R=o+Math.sin(w)*f,P=4+i()*3;_.push({x:y,y:R});for(let I=1;I<e-1;I++)for(let L=1;L<e-1;L++)if(Math.hypot(L-y,I-R)+(cn(L/3,I/3,n+5)-.5)*3.5<P&&!h.some((N)=>Math.hypot(N.x-L-.5,N.y-I-.5)<4))s[l(L,I)]=1}for(let x of h)for(let[w,f]of wd(x))r[l(w,f)]=1;let T=(x,w,f,y)=>{let R=i()*6;for(let P=0;P<y;P++)u(x,w+Math.cos(R+P*2.4)*Math.sqrt(P)*.8,f+Math.sin(R+P*2.4)*Math.sqrt(P)*.8)},g=(x,w)=>[o+Math.cos(w)*x,o+Math.sin(w)*x];T(ln.bush,...g(6,d+1),4),T(ln.mine,...g(7,d+3),2),T(ln.tree,...g(8,d+5),14),T(ln.clay,...g(8,d+4),2);let m=[];for(let x=0;x<e/5;x++){let w=4+i()*(e-8),f=4+i()*(e-8);if(Math.hypot(w-o,f-o)<10||[...m,...h].some((y)=>Math.hypot(y.x-w,y.y-f)<6))continue;m.push({x:w,y:f}),T(x%2?ln.bush:ln.mine,w,f,3+x%3)}for(let x of _){let w=i()*6.283;for(let f=0,y=2;f<12&&y;f++){let R=w+f*2.4;for(let P=2;P<12;P+=.5){let I=Math.floor(x.x+Math.cos(R)*P),L=Math.floor(x.y+Math.sin(R)*P);if(!c(I,L))break;if(s[l(I,L)])continue;let N=a.length;if(!h.some((C)=>Math.hypot(C.x-I-.5,C.y-L-.5)<4))T(ln.clay,I+.5,L+.5,3);if(a.length>N)y--;break}}}for(let x=1;x<e-1;x++)for(let w=1;w<e-1;w++){if(Math.hypot(w-o,x-o)<7.5||m.some((R)=>Math.hypot(w-R.x,x-R.y)<3.5))continue;if(h.some((R)=>Math.hypot(w+.5-R.x,x+.5-R.y)<(R.kind==="beacon"?5:2.6)))continue;let f=cn(w/6.5,x/6.5,n)*.7+cn(w/2.5,x/2.5,n+9)*.3,y=Math.min(w,x,e-1-w,e-1-x)<3?.14:0;if(f+y>.62?i()<.82:i()<.02)u(ln.tree,w,x)}let v=new Uint8Array(e*e),S=[l(Math.floor(o),Math.floor(o))];v[S[0]]=1;while(S.length){let x=S.pop(),w=x%e,f=x/e|0;for(let[y,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=w+y,I=f+R,L=l(P,I);if(!c(P,I)||v[L]||r[L])continue;v[L]=1,S.push(L)}}let E=(x)=>{for(let w=-2;w<=2;w++)for(let f=-2;f<=2;f++)if(v[l(Math.floor(x.x)+w,Math.floor(x.y)+f)])return!0;return!1};return h.every((x)=>x.kind!=="beacon"||E(x))?{size:e,seed:n,terrain:s,nodes:a,sites:h.filter((x)=>x.kind==="camp"||E(x))}:null}function fc(e,t,n){for(let i=0;i<50;i++){let s=Td(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Xc="188";var qc=0,no=1,Yc=2;var gi=1,$c=2,ji=3,Qi=0,Zt=1,Ot=2,xi=0,_i=1,Rs=2,io=3,so=4,Zc=5;var es=100,Jc=101,Kc=102,jc=103,Qc=104,eh=200,th=201,nh=202,ih=203,sh=204,rh=205,ah=206,oh=207,lh=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,mh=0,gh=1,xh=2,ro=3,_h=4,vh=5,yh=6,Mh=7,bh=0,Sh=1,Eh=2,Sn=0,ao=1,oo=2,lo=3,Cs=4,co=5,ho=6,uo=7;var vi=301,Qn=302,Is=303,Ps=304,ts=1e3,Or=1001,wh=1002,Qt=1003,Br=1004;var fo=1005;var At=1006,Th=1007;var En=1008;var pn=1009,Ah=1010,Rh=1011,Ls=1012,po=1013,ei=1014,wn=1015,sn=1016,mo=1017,go=1018,yi=1020,Ch=35902,Ih=35899,Ph=1021,Lh=1022,Vt=1023,Mi=1026,Bn=1027,zr=1028,xo=1029,bi=1030,_o=1031;var vo=1033,kr=33776,Hr=33777,Gr=33778,Wr=33779,yo=35840,Mo=35841,bo=35842,So=35843,Eo=36196,wo=37492,To=37496,Ao=37488,Ro=37489,Vr=37490,Co=37491,Io=37808,Po=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Ho=37819,Go=37820,Wo=37821,Vo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Xr=36285,Zo=36286;var Jo=0,Dh=1,Si="",ti="srgb",Ko="srgb-linear",jo="linear",dt="srgb";var Nh=512,Uh=513,Fh=514,Qo=515,Oh=516,Bh=517,el=518,tl=519;var nl=35048;var il="300 es",sl=2e3;function Ad(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Rd.Float16Array=Float16Array;function Cd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function As(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function zh(){let e=As("canvas");return e.style.display="block",e}var pc={},Ji=null;function rl(...e){let t="THREE."+e.shift();if(Ji)Ji("log",t,...e);else console.log(t,...e)}function kh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=kh(e);let t="THREE."+e.shift();if(Ji)Ji("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ze(...e){e=kh(e);let t="THREE."+e.shift();if(Ji)Ji("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function bn(...e){let t=e.join(" ");if(t in pc)return;pc[t]=!0,Oe(...e)}function Hh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Gh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class zn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mc=1234567,ws=Math.PI/180,Ki=180/Math.PI;function ns(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[e&255]+Nt[e>>8&255]+Nt[e>>16&255]+Nt[e>>24&255]+"-"+Nt[t&255]+Nt[t>>8&255]+"-"+Nt[t>>16&15|64]+Nt[t>>24&255]+"-"+Nt[n&63|128]+Nt[n>>8&255]+"-"+Nt[n>>16&255]+Nt[n>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function al(e,t){return(e%t+t)%t}function Id(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Pd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ts(e,t,n){return(1-n)*e+n*t}function Ld(e,t,n,i){return Ts(e,t,1-Math.exp(-n*i))}function Dd(e,t=1){return t-Math.abs(al(e,t*2)-t)}function Nd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Ud(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Fd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Od(e,t){return e+Math.random()*(t-e)}function Bd(e){return e*(.5-Math.random())}function zd(e){if(e!==void 0)mc=e;let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(e){return e*ws}function Hd(e){return e*Ki}function Gd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Wd(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Ds(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*h,l*d,o*c);break;case"YZY":e.set(l*d,o*u,l*h,o*c);break;case"ZXZ":e.set(l*h,l*d,o*u,o*c);break;case"XZX":e.set(o*u,l*_,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*_,o*c);break;case"ZYZ":e.set(l*_,l*p,o*u,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ol(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=ol(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Vh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=ol(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var ll={DEG2RAD:ws,RAD2DEG:Ki,generateUUID:ns,clamp:$e,euclideanModulo:al,mapLinear:Id,inverseLerp:Pd,lerp:Ts,damp:Ld,pingpong:Dd,smoothstep:Nd,smootherstep:Ud,randInt:Fd,randFloat:Od,randFloatSpread:Bd,seededRandom:zd,degToRad:kd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Ds,setQuaternionFromProperEuler:Vd,normalize:Vh,denormalize:Wh};class Ve{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],p=s[r+2],_=s[r+3];if(u!==_||o!==h||l!==d||c!==p){let T=o*h+l*d+c*p+u*_;if(T<0)h=-h,d=-d,p=-p,_=-_,T=-T;let g=1-a;if(T<.9995){let m=Math.acos(T),v=Math.sin(m);g=Math.sin(g*m)/v,a=Math.sin(a*m)/v,o=o*g+h*a,l=l*g+d*a,c=c*g+p*a,u=u*g+_*a}else{o=o*g+h*a,l=l*g+d*a,c=c*g+p*a,u=u*g+_*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],p=s[r+3];return e[t]=a*p+c*u+o*d-l*h,e[t+1]=o*p+c*h+l*u-a*d,e[t+2]=l*p+c*d+a*h-o*u,e[t+3]=c*p-a*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),h=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Da=new V,gc=new Jt;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=i[0],T=i[3],g=i[6],m=i[1],v=i[4],S=i[7],E=i[2],x=i[5],w=i[8];return s[0]=r*_+a*m+o*E,s[3]=r*T+a*v+o*x,s[6]=r*g+a*S+o*w,s[1]=l*_+c*m+u*E,s[4]=l*T+c*v+u*x,s[7]=l*g+c*S+u*w,s[2]=h*_+d*m+p*E,s[5]=h*T+d*v+p*x,s[8]=h*g+d*S+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,h=a*o-c*s,d=l*s-r*o,p=t*u+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=h*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(e,t)),this}rotate(e){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Na=new We,xc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=On(s.r),s.g=On(s.g),s.b=On(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:xc,fromXYZ:_c,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:xc,fromXYZ:_c,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Je=Xd();function On(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zi(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ui;class cl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ui===void 0)Ui=As("canvas");Ui.width=e.width,Ui.height=e.height;let i=Ui.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(On(t[n]/255)*255);else t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var qd=0;class Ns{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ua(i[r].image));else s.push(Ua(i[r]))}else s=Ua(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ua(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return cl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Oe("Texture: Unable to serialize Texture."),{}}var Yd=0,Fa=new V;class Ft extends zn{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ft.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ns(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=300;Ft.DEFAULT_ANISOTROPY=1;class ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],p=o[9],_=o[2],T=o[6],g=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-T)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+T)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,S=(d+1)/2,E=(g+1)/2,x=(c+h)/4,w=(u+_)/4,f=(p+T)/4;if(v>S&&v>E)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=x/n,s=w/n;else if(S>E)if(S<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(S),n=x/i,s=f/i;else if(E<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(E),n=w/s,i=f/s;return this.set(n,i,s,t),this}let m=Math.sqrt((T-p)*(T-p)+(u-_)*(u-_)+(h-c)*(h-c));if(Math.abs(m)<.001)m=1;return this.x=(T-p)/m,this.y=(u-_)/m,this.z=(h-c)/m,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hl extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ft({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class is extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ul extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class st{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,h,d,p,_,T){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,h,d,p,_,T)}set(e,t,n,i,s,r,a,o,l,c,u,h,d,p,_,T){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=T,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),r=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*u,p=a*c,_=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*o,t[2]=_-h*l,t[6]=p+d*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,d=o*u,p=l*c,_=l*u;t[0]=h+_*a,t[4]=p*a-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,d=o*u,p=l*c,_=l*u;t[0]=h-_*a,t[4]=-r*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*c,t[9]=_-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,d=r*u,p=a*c,_=a*u;t[0]=o*c,t[4]=p*l-d,t[8]=h*l+_,t[1]=o*u,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,d=r*l,p=a*o,_=a*l;t[0]=o*c,t[4]=_-h*u,t[8]=p*u+d,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*u+p,t[10]=h-_*u}else if(e.order==="XZY"){let h=r*o,d=r*l,p=a*o,_=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+_,t[5]=r*c,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Zd)}lookAt(e,t,n){let i=this.elements;if(Kt.subVectors(e,t),Kt.lengthSq()===0)Kt.z=1;if(Kt.normalize(),$n.crossVectors(n,Kt),$n.lengthSq()===0){if(Math.abs(n.z)===1)Kt.x+=1e-4;else Kt.z+=1e-4;Kt.normalize(),$n.crossVectors(n,Kt)}return $n.normalize(),cr.crossVectors(Kt,$n),i[0]=$n.x,i[4]=cr.x,i[8]=Kt.x,i[1]=$n.y,i[5]=cr.y,i[9]=Kt.y,i[2]=$n.z,i[6]=cr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],T=n[10],g=n[14],m=n[3],v=n[7],S=n[11],E=n[15],x=i[0],w=i[4],f=i[8],y=i[12],R=i[1],P=i[5],I=i[9],L=i[13],N=i[2],C=i[6],O=i[10],B=i[14],U=i[3],Q=i[7],q=i[11],ee=i[15];return s[0]=r*x+a*R+o*N+l*U,s[4]=r*w+a*P+o*C+l*Q,s[8]=r*f+a*I+o*O+l*q,s[12]=r*y+a*L+o*B+l*ee,s[1]=c*x+u*R+h*N+d*U,s[5]=c*w+u*P+h*C+d*Q,s[9]=c*f+u*I+h*O+d*q,s[13]=c*y+u*L+h*B+d*ee,s[2]=p*x+_*R+T*N+g*U,s[6]=p*w+_*P+T*C+g*Q,s[10]=p*f+_*I+T*O+g*q,s[14]=p*y+_*L+T*B+g*ee,s[3]=m*x+v*R+S*N+E*U,s[7]=m*w+v*P+S*C+E*Q,s[11]=m*f+v*I+S*O+E*q,s[15]=m*y+v*L+S*B+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],p=e[3],_=e[7],T=e[11],g=e[15],m=o*d-l*h,v=a*d-l*u,S=a*h-o*u,E=r*d-l*c,x=r*h-o*c,w=r*u-a*c;return t*(_*m-T*v+g*S)-n*(p*m-T*E+g*x)+i*(p*v-_*E+g*w)-s*(p*S-_*x+T*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],p=e[12],_=e[13],T=e[14],g=e[15],m=t*a-n*r,v=t*o-i*r,S=t*l-s*r,E=n*o-i*a,x=n*l-s*a,w=i*l-s*o,f=c*_-u*p,y=c*T-h*p,R=c*g-d*p,P=u*T-h*_,I=u*g-d*_,L=h*g-d*T,N=m*L-v*I+S*P+E*R-x*y+w*f;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return e[0]=(a*L-o*I+l*P)*C,e[1]=(i*I-n*L-s*P)*C,e[2]=(_*w-T*x+g*E)*C,e[3]=(h*x-u*w-d*E)*C,e[4]=(o*R-r*L-l*y)*C,e[5]=(t*L-i*R+s*y)*C,e[6]=(T*S-p*w-g*v)*C,e[7]=(c*w-h*S+d*v)*C,e[8]=(r*I-a*R+l*f)*C,e[9]=(n*R-t*I-s*f)*C,e[10]=(p*x-_*S+g*m)*C,e[11]=(u*S-c*x-d*m)*C,e[12]=(a*y-r*P-o*f)*C,e[13]=(t*P-n*y+i*f)*C,e[14]=(_*v-p*E-T*m)*C,e[15]=(c*E-u*v+h*m)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,h=s*l,d=s*c,p=s*u,_=r*c,T=r*u,g=a*u,m=o*l,v=o*c,S=o*u,{x:E,y:x,z:w}=n;return i[0]=(1-(_+g))*E,i[1]=(d+S)*E,i[2]=(p-v)*E,i[3]=0,i[4]=(d-S)*x,i[5]=(1-(h+g))*x,i[6]=(T+m)*x,i[7]=0,i[8]=(p+v)*w,i[9]=(T-m)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Fi.set(i[0],i[1],i[2]).length(),a=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;hn.copy(this);let l=1/r,c=1/a,u=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(o)p=s/(r-s),_=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(o)p=1/(r-s),_=r/(r-s);else if(a===2e3)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Fi=new V,hn=new st,$d=new V(0,0,0),Zd=new V(1,1,1),$n=new V,cr=new V,Kt=new V,vc=new st,yc=new Jt;class Gt{constructor(e=0,t=0,n=0,i=Gt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gt.DEFAULT_ORDER="XYZ";class qr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Jd=0,Mc=new V,Oi=new Jt,In=new st,hr=new V,vs=new V,Kd=new V,jd=new Jt,bc=new V(1,0,0),Sc=new V(0,1,0),Ec=new V(0,0,1),wc={type:"added"},Qd={type:"removed"},Bi={type:"childadded",child:null},Oa={type:"childremoved",child:null},Ba=!0,za=!0;class Wt extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let e=new V,t=new Gt,n=new Jt,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new We}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Ba,this.matrixWorldAutoUpdate=za,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)hr.copy(e);else hr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)In.lookAt(vs,hr,this.up);else In.lookAt(hr,vs,this.up);if(this.quaternion.setFromRotationMatrix(In),i)In.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(In),this.quaternion.premultiply(Oi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ze("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null;else ze("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld);return e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ba}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ba=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za=e}}Wt.DEFAULT_UP=new V(0,1,0);class jn extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ef={type:"move"};class Us{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let T=t.getJointPose(_,n),g=this._getHandJoint(l,_);if(T!==null)g.matrix.fromArray(T.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=T.radius;g.visible=T!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;if(l.inputState.pinching&&h>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(ef)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},hi={h:0,s:0,l:0};function ka(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=al(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ka(r,s,e+.3333333333333333),this.g=ka(r,s,e),this.b=ka(r,s,e-.3333333333333333)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Xh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Oe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Je.workingToColorSpace(Ut.copy(this),e),Math.round($e(Ut.r*255,0,255))*65536+Math.round($e(Ut.g*255,0,255))*256+Math.round($e(Ut.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ut.copy(this),t);let{r:n,g:i,b:s}=Ut,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e="srgb"){Je.workingToColorSpace(Ut.copy(this),e);let{r:t,g:n,b:i}=Ut;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(un),this.setHSL(un.h+e,un.s+t,un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(un),e.getHSL(hi),un.s===0)un.h=hi.h;if(hi.s===0)hi.h=un.h;let n=Ts(un.h,hi.h,t),i=Ts(un.s,hi.s,t),s=Ts(un.l,hi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ut=new Le;Le.NAMES=Xh;class Yr extends Wt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var dn=new V,Pn=new V,Ha=new V,Ln=new V,zi=new V,ki=new V,Tc=new V,Ga=new V,Wa=new V,Va=new V,Xa=new ct,qa=new ct,Ya=new ct;class Un{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){dn.subVectors(i,t),Pn.subVectors(n,t),Ha.subVectors(e,t);let r=dn.dot(dn),a=dn.dot(Pn),o=dn.dot(Ha),l=Pn.dot(Pn),c=Pn.dot(Ha),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*o-a*c)*h,p=(r*c-a*o)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ln)===null)return!1;return Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ln)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ln.x),o.addScaledVector(r,Ln.y),o.addScaledVector(a,Ln.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Xa,s.x),r.addScaledVector(qa,s.y),r.addScaledVector(Ya,s.z),r}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Pn.subVectors(e,t),dn.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;zi.subVectors(i,n),ki.subVectors(s,n),Ga.subVectors(e,n);let o=zi.dot(Ga),l=ki.dot(Ga);if(o<=0&&l<=0)return t.copy(n);Wa.subVectors(e,i);let c=zi.dot(Wa),u=ki.dot(Wa);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(zi,r);Va.subVectors(e,s);let d=zi.dot(Va),p=ki.dot(Va);if(p>=0&&d<=p)return t.copy(s);let _=d*l-o*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ki,a);let T=c*p-d*u;if(T<=0&&u-c>=0&&d-p>=0)return Tc.subVectors(s,i),a=(u-c)/(u-c+(d-p)),t.copy(i).addScaledVector(Tc,a);let g=1/(T+_+h);return r=_*g,a=h*g,t.copy(n).addScaledVector(zi,r).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,fn);else fn.fromBufferAttribute(s,r);fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ur.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ur.copy(n.boundingBox)}ur.applyMatrix4(e.matrixWorld),this.union(ur)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(ys),dr.subVectors(this.max,ys),Hi.subVectors(e.a,ys),Gi.subVectors(e.b,ys),Wi.subVectors(e.c,ys),!$a(tf,Hi,Gi,Wi,dr))return!1;Zn.subVectors(Gi,Hi),Jn.subVectors(Wi,Gi),ui.subVectors(Hi,Wi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];if(!$a(t,Hi,Gi,Wi,dr))return!1;return fr.crossVectors(Zn,Jn),t=[fr.x,fr.y,fr.z],$a(t,Hi,Gi,Wi,dr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Dn=[new V,new V,new V,new V,new V,new V,new V,new V],fn=new V,ur=new kn,Hi=new V,Gi=new V,Wi=new V,Zn=new V,Jn=new V,ui=new V,ys=new V,dr=new V,fr=new V,di=new V,tf=[1,0,0,0,1,0,0,0,1];function $a(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){di.fromArray(e,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=n.dot(di),u=i.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var wt=new V,pr=new Ve,nf=0;class vt extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ol(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}}class $r extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zr extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var sf=new kn,Ms=new V,Za=new V;class Tn{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else sf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Za)),this.expandByPoint(Ms.copy(e.center).sub(Za));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var rf=0,tn=new st,Ja=new Wt,Vi=new V,jt=new kn,bs=new kn,vn=new V,mr=new V,gr=new V;class xt extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Ad(e)?Zr:$r)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(jt.setFromBufferAttribute(s),this.morphTargetsRelative)mr.addVectors(this.boundingBox.min,jt.min),gr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(gr);else this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Tn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(bs.setFromBufferAttribute(a),this.morphTargetsRelative)mr.addVectors(jt.min,bs.min),gr.addVectors(jt.max,bs.max),jt.expandByPoint(mr),jt.expandByPoint(gr);else jt.expandByPoint(bs.min),jt.expandByPoint(bs.max)}jt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)vn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(vn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(vn.fromBufferAttribute(a,l),o)Vi.fromBufferAttribute(e,l),vn.add(Vi);i=Math.max(i,n.distanceToSquared(vn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new V,o[y]=new V;let c=new V,u=new V,h=new V,d=new Ve,p=new Ve,_=new Ve,T=new V,g=new V;function m(y,R,P){l[y]=l[R]=l[P]=1,c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),d.fromBufferAttribute(s,y),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,P),u.sub(c),h.sub(c),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);if(!isFinite(I))return;T.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),a[y].add(T),a[R].add(T),a[P].add(T),o[y].add(g),o[R].add(g),o[P].add(g)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let y=0,R=v.length;y<R;++y){let P=v[y],{start:I,count:L}=P;for(let N=I,C=Math.min(e.count,I+L);N<C;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new V,E=new V,x=new V,w=new V;function f(y){x.fromBufferAttribute(i,y),w.copy(x);let R=a[y];if(S.copy(R),S.sub(x.multiplyScalar(x.dot(R))).normalize(),S.lengthSq()===0){if(Math.abs(w.x)<.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(w,S).normalize()}E.crossVectors(w,R);let I=E.dot(o[y])<0?-1:1;r.setXYZW(y,S.x,S.y,S.z,I)}for(let y=0,R=n.count;y<R;++y)if(l[y])f(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new V,s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),T=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,T),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,h=new l.constructor(o.length*c),d=0,p=0;for(let _=0,T=o.length;_<T;_++){if(a.isInterleavedBufferAttribute)d=o[_]*a.data.stride+a.offset;else d=o[_]*c;for(let g=0;g<c;g++)h[p++]=l[d++]}return new vt(h,c,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new xt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=e(h,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ka=new V,af=new V,of=new We;class Mn{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ka.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ka),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||of.getNormalMatrix(e),i=this.coplanarPoint(Ka).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var lf=0;class Hn extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Le().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Mn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ve().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Nn=new V,ja=new V,xr=new V,_r=new V;class Jr{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ja.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(ja);let s=e.distanceTo(t)*.5,r=-this.direction.dot(xr),a=_r.dot(this.direction),o=-_r.dot(xr),l=_r.lengthSq(),c=Math.abs(1-r*r),u,h,d,p;if(c>0)if(u=r*o-a,h=r*a-o,p=s*c,u>=0)if(h>=-p)if(h<=p){let _=1/c;u*=_,h*=_,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else if(h<=-p)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else if(h<=p)u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+l;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(ja).addScaledVector(xr,h);return d}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u;else a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,p=t.x-r.x,_=t.y-r.y,T=t.z-r.z,g=n.x-r.x,m=n.y-r.y,v=n.z-r.z,S=Math.abs(o),E=Math.abs(l),x=Math.abs(c),w,f,y,R,P,I,L,N,C,O,B,U;if(S>=E&&S>=x)if(y=o,I=u,C=p,U=g,o>=0)w=l,f=c,R=h,P=d,L=_,N=T,O=m,B=v;else w=c,f=l,R=d,P=h,L=T,N=_,O=v,B=m;else if(E>=x)if(y=l,I=h,C=_,U=m,l>=0)w=c,f=o,R=d,P=u,L=T,N=p,O=v,B=g;else w=o,f=c,R=u,P=d,L=p,N=T,O=g,B=v;else if(y=c,I=d,C=T,U=v,c>=0)w=o,f=l,R=u,P=h,L=p,N=_,O=g,B=m;else w=l,f=o,R=h,P=u,L=_,N=p,O=m,B=g;if(y===0)return null;let Q=w/y,q=f/y,ee=1/y,xe=R-Q*I,ue=P-q*I,ie=L-Q*C,fe=N-q*C,_e=O-Q*U,we=B-q*U,Ce=_e*fe-we*ie,Te=xe*we-ue*_e,Ke=ie*ue-fe*xe;if(i){if(Ce<0||Te<0||Ke<0)return null}else if((Ce<0||Te<0||Ke<0)&&(Ce>0||Te>0||Ke>0))return null;let He=Ce+Te+Ke;if(He===0)return null;let Ge=ee*(Ce*I+Te*C+Ke*U);if(He>0?Ge<0:Ge>0)return null;return this.at(Ge/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ac=new st,fi=new Jr,vr=new Tn,Rc=new V,yr=new V,Mr=new V,br=new V,Cc=new V,Ic=new V,Pc=new V,Sr=new Ve,Er=new Ve,wr=new Ve,Qa=new ct,Tr=new ct,Lc=new V,Ar=new V;class Xt extends Wt{constructor(e=new xt,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(Qa.fromBufferAttribute(r[l],t),a)Tr.addScaledVector(Qa,u);else Tr.addScaledVector(Qa.sub(n),u)}n.add(Tr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(vr.copy(n.boundingSphere),vr.applyMatrix4(s),fi.copy(e.ray).recast(e.near),vr.containsPoint(fi.origin)===!1){if(fi.intersectSphere(vr,Rc)===null)return;if(fi.origin.distanceToSquared(Rc)>(e.far-e.near)**2)return}if(Ac.copy(s).invert(),fi.copy(e.ray).applyMatrix4(Ac),n.boundingBox!==null){if(fi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,fi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let T=h[p],g=r[T.materialIndex],m=Math.max(T.start,d.start),v=Math.min(a.count,Math.min(T.start+T.count,d.start+d.count));for(let S=m,E=v;S<E;S+=3){let x=a.getX(S),w=a.getX(S+1),f=a.getX(S+2);if(i=Rr(this,g,e,n,l,c,u,x,w,f),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=T.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let T=p,g=_;T<g;T+=3){let m=a.getX(T),v=a.getX(T+1),S=a.getX(T+2);if(i=Rr(this,r,e,n,l,c,u,m,v,S),i)i.faceIndex=Math.floor(T/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let T=h[p],g=r[T.materialIndex],m=Math.max(T.start,d.start),v=Math.min(o.count,Math.min(T.start+T.count,d.start+d.count));for(let S=m,E=v;S<E;S+=3){let x=S,w=S+1,f=S+2;if(i=Rr(this,g,e,n,l,c,u,x,w,f),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=T.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let T=p,g=_;T<g;T+=3){let m=T,v=T+1,S=T+2;if(i=Rr(this,r,e,n,l,c,u,m,v,S),i)i.faceIndex=Math.floor(T/3),t.push(i)}}}}function cf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ar.copy(o),Ar.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ar);if(c<n.near||c>n.far)return null;return{distance:c,point:Ar.clone(),object:e}}function Rr(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,yr),e.getVertexAttribute("position",l,Mr),e.getVertexAttribute("position",c,br);let u=cf(e,t,n,i,yr,Mr,br,Lc);if(u){let h=new V;if(Un.getBarycoord(Lc,yr,Mr,br,h),s)e.getVertexAttribute("uv",o,Sr),e.getVertexAttribute("uv",l,Er),e.getVertexAttribute("uv",c,wr),u.uv=new Ve().addScaledVector(Sr,h.x).addScaledVector(Er,h.y).addScaledVector(wr,h.z);if(r)e.getVertexAttribute("uv1",o,Sr),e.getVertexAttribute("uv1",l,Er),e.getVertexAttribute("uv1",c,wr),u.uv1=new Ve().addScaledVector(Sr,h.x).addScaledVector(Er,h.y).addScaledVector(wr,h.z);if(a){if(e.getVertexAttribute("normal",o,Cc),e.getVertexAttribute("normal",l,Ic),e.getVertexAttribute("normal",c,Pc),u.normal=new V().addScaledVector(Cc,h.x).addScaledVector(Ic,h.y).addScaledVector(Pc,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new V,materialIndex:0};Un.getNormal(yr,Mr,br,d.normal),u.face=d,u.barycoord=h}return u}class mn extends Ft{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,h){super(null,r,a,o,l,c,i,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Xi=new st,Dc=new st,Cr=[],Nc=new kn,hf=new st,Ss=new Xt,Es=new Tn;class ss extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hf)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new kn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Nc.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Nc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Tn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Es.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Xi),Dc.multiplyMatrices(n,Xi),Ss.matrixWorld=Dc,Ss.raycast(e,Cr);for(let r=0,a=Cr.length;r<a;r++){let o=Cr[r];o.instanceId=s,o.object=this,t.push(o)}Cr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var pi=new Tn,uf=new Ve(.5,.5),Ir=new V;class mi{constructor(e=new Mn,t=new Mn,n=new Mn,i=new Mn,s=new Mn,r=new Mn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],T=s[10],g=s[11],m=s[12],v=s[13],S=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,g-p,E-m).normalize(),i[1].setComponents(l+r,d+c,g+p,E+m).normalize(),i[2].setComponents(l+a,d+u,g+_,E+v).normalize(),i[3].setComponents(l-a,d-u,g-_,E-v).normalize(),n)i[4].setComponents(o,h,T,S).normalize(),i[5].setComponents(l-o,d-h,g-T,E-S).normalize();else if(i[4].setComponents(l-o,d-h,g-T,E-S).normalize(),t===2e3)i[5].setComponents(l+o,d+h,g+T,E+S).normalize();else if(t===2001)i[5].setComponents(o,h,T,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=uf.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ir.x=i.normal.x>0?e.max.x:e.min.x,Ir.y=i.normal.y>0?e.max.y:e.min.y,Ir.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Uc=new st;class Kr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Uc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new mi;n[i].setFromProjectionMatrix(Uc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new mi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Kr().copy(this)}}class dl extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Fc=new st,to=new Jr,Pr=new Tn,Lr=new V;class Os extends Wt{constructor(e=new xt,t=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=s,e.ray.intersectsSphere(Pr)===!1)return;Fc.copy(i).invert(),to.copy(e.ray).applyMatrix4(Fc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=h,_=d;p<_;p++){let T=l.getX(p);Lr.fromBufferAttribute(u,T),Oc(Lr,T,o,i,e,t,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=h,_=d;p<_;p++)Lr.fromBufferAttribute(u,p),Oc(Lr,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Oc(e,t,n,i,s,r,a){let o=to.distanceSqToPoint(e);if(o<n){let l=new V;to.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class jr extends Ft{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ni extends Ft{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qr extends ni{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ea extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ii extends xt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function p(_,T,g,m,v,S,E,x,w,f,y){let R=S/w,P=E/f,I=S/2,L=E/2,N=x/2,C=w+1,O=f+1,B=0,U=0,Q=new V;for(let q=0;q<O;q++){let ee=q*P-L;for(let xe=0;xe<C;xe++){let ue=xe*R-I;Q[_]=ue*m,Q[T]=ee*v,Q[g]=N,l.push(Q.x,Q.y,Q.z),Q[_]=0,Q[T]=0,Q[g]=x>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(xe/w),u.push(1-q/f),B+=1}}for(let q=0;q<f;q++)for(let ee=0;ee<w;ee++){let xe=h+ee+C*q,ue=h+ee+C*(q+1),ie=h+(ee+1)+C*(q+1),fe=h+(ee+1)+C*q;o.push(xe,ue,fe),o.push(ue,ie,fe),U+=6}a.addGroup(d,U,y),d+=U,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rs extends xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new V,c=new Ve;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ei extends xt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],p=0,_=[],T=n/2,g=0;if(m(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function m(){let S=new V,E=new V,x=0,w=(t-e)/n;for(let f=0;f<=s;f++){let y=[],R=f/s,P=R*(t-e)+e;for(let I=0;I<=i;I++){let L=I/i,N=L*o+a,C=Math.sin(N),O=Math.cos(N);E.x=P*C,E.y=-R*n+T,E.z=P*O,u.push(E.x,E.y,E.z),S.set(C,w,O).normalize(),h.push(S.x,S.y,S.z),d.push(L,1-R),y.push(p++)}_.push(y)}for(let f=0;f<i;f++)for(let y=0;y<s;y++){let R=_[y][f],P=_[y+1][f],I=_[y+1][f+1],L=_[y][f+1];if(e>0||y!==0)c.push(R,P,L),x+=3;if(t>0||y!==s-1)c.push(P,I,L),x+=3}l.addGroup(g,x,0),g+=x}function v(S){let E=p,x=new Ve,w=new V,f=0,y=S===!0?e:t,R=S===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,T*R,0),h.push(0,R,0),d.push(.5,.5),p++;let P=p;for(let I=0;I<=i;I++){let N=I/i*o+a,C=Math.cos(N),O=Math.sin(N);w.x=y*O,w.y=T*R,w.z=y*C,u.push(w.x,w.y,w.z),h.push(0,R,0),x.x=C*.5+.5,x.y=O*.5*R+.5,d.push(x.x,x.y),p++}for(let I=0;I<i;I++){let L=E+I,N=P+I;if(S===!0)c.push(N,N+1,L);else c.push(N+1,N,L);f+=3}l.addGroup(g,f,S===!0?1:2),g+=f}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class si extends Ei{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new si(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let v=new V,S=new V,E=new V;for(let x=0;x<t.length;x+=3)d(t[x+0],v),d(t[x+1],S),d(t[x+2],E),o(v,S,E,m)}function o(m,v,S,E){let x=E+1,w=[];for(let f=0;f<=x;f++){w[f]=[];let y=m.clone().lerp(S,f/x),R=v.clone().lerp(S,f/x),P=x-f;for(let I=0;I<=P;I++)if(I===0&&f===x)w[f][I]=y;else w[f][I]=y.clone().lerp(R,I/P)}for(let f=0;f<x;f++)for(let y=0;y<2*(x-f)-1;y++){let R=Math.floor(y/2);if(y%2===0)h(w[f][R+1]),h(w[f+1][R]),h(w[f][R]);else h(w[f][R+1]),h(w[f+1][R+1]),h(w[f+1][R])}}function l(m){let v=new V;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(m),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function c(){let m=new V;for(let v=0;v<s.length;v+=3){m.x=s[v+0],m.y=s[v+1],m.z=s[v+2];let S=T(m)/2/Math.PI+.5,E=g(m)/Math.PI+.5;r.push(S,1-E)}p(),u()}function u(){for(let m=0;m<r.length;m+=6){let v=r[m+0],S=r[m+2],E=r[m+4],x=Math.max(v,S,E),w=Math.min(v,S,E);if(x>.9&&w<.1){if(v<.2)r[m+0]+=1;if(S<.2)r[m+2]+=1;if(E<.2)r[m+4]+=1}}}function h(m){s.push(m.x,m.y,m.z)}function d(m,v){let S=m*3;v.x=e[S+0],v.y=e[S+1],v.z=e[S+2]}function p(){let m=new V,v=new V,S=new V,E=new V,x=new Ve,w=new Ve,f=new Ve;for(let y=0,R=0;y<s.length;y+=9,R+=6){m.set(s[y+0],s[y+1],s[y+2]),v.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),x.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),f.set(r[R+4],r[R+5]),E.copy(m).add(v).add(S).divideScalar(3);let P=T(E);_(x,R+0,m,P),_(w,R+2,v,P),_(f,R+4,S,P)}}function _(m,v,S,E){if(E<0&&m.x===1)r[v]=m.x-1;if(S.x===0&&S.z===0)r[v]=E/2/Math.PI+.5}function T(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.vertices,e.indices,e.radius,e.detail)}}class Bs extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bs(e.radius,e.detail)}}class zs extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,h=t/o,d=[],p=[],_=[],T=[];for(let g=0;g<c;g++){let m=g*h-r;for(let v=0;v<l;v++){let S=v*u-s;p.push(S,-m,0),_.push(0,0,1),T.push(v/a),T.push(1-g/o)}}for(let g=0;g<o;g++)for(let m=0;m<a;m++){let v=m+l*g,S=m+l*(g+1),E=m+1+l*(g+1),x=m+1+l*g;d.push(v,S,x),d.push(S,E,x)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.width,e.height,e.widthSegments,e.heightSegments)}}class as extends xt{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,h=(t-e)/i,d=new V,p=new Ve;for(let _=0;_<=i;_++){for(let T=0;T<=n;T++){let g=s+T/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}u+=h}for(let _=0;_<i;_++){let T=_*(n+1);for(let g=0;g<n;g++){let m=g+T,v=m,S=m+n+1,E=m+n+2,x=m+1;a.push(v,S,x),a.push(S,E,x)}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class wi extends xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new V,h=new V,d=[],p=[],_=[],T=[];for(let g=0;g<=n;g++){let m=[],v=g/n,S=r+v*a,E=e*Math.cos(S),x=Math.sqrt(e*e-E*E),w=0;if(g===0&&r===0)w=.5/t;else if(g===n&&o===Math.PI)w=-.5/t;for(let f=0;f<=t;f++){let y=f/t,R=i+y*s;u.x=-x*Math.cos(R),u.y=E,u.z=x*Math.sin(R),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),T.push(y+w,1-v),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){let v=c[g][m+1],S=c[g][m],E=c[g+1][m],x=c[g+1][m+1];if(g!==0||r>0)d.push(v,S,x);if(g!==n-1||o<Math.PI)d.push(S,E,x)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ti(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Bc(s))if(s.isRenderTargetTexture)Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Bc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Bt(e){let t={};for(let n=0;n<e.length;n++){let i=Ti(e[n]);for(let s in i)t[s]=i[s]}return t}function Bc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function df(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Je.workingColorSpace}var qh={clone:Ti,merge:Bt},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends Hn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new st().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class pl extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ks extends Hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class na extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class os extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ml extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function qi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Dr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ai{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class gl extends Ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,T=_*p,g=-h*T+2*h*_-h*p,m=(1+h)*T+(-1.5-2*h)*_+(-.5+h)*p+1,v=(-1-d)*T+(1.5+d)*_+.5*p,S=d*T-d*_;for(let E=0;E!==a;++E)s[E]=g*r[c+E]+m*r[l+E]+v*r[o+E]+S*r[u+E];return s}}class xl extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}}class _l extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class vl extends Ai{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(i-t),_=1-p;for(let T=0;T!==a;++T)s[T]=r[l+T]*_+r[o+T]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=r[l+p],T=r[o+p],g=d*h+p*2,m=u[g],v=u[g+1],S=e*h+p*2,E=c[S],x=c[S+1],w=gf(n,t,m,E,i);s[p]=Yh(w,_,v,x,T)}return s}}function Yh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function mf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function gf(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Yh(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=mf(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Dr(e.settings))n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Dr(this.settings))zc(this.settings.inTangents,e),zc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Dr(this.settings))kc(this.settings.inTangents,e),kc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ze("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ze("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ze("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Cd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[h+p]||_!==t[d+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Dr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function zc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function kc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ri extends an{constructor(e,t,n){super(e,t,n)}}Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=2300;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;class yl extends an{constructor(e,t,n,i){super(e,t,n,i)}}yl.prototype.ValueTypeName="color";class Ml extends an{constructor(e,t,n,i){super(e,t,n,i)}}Ml.prototype.ValueTypeName="number";class bl extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Jt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ia extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}}ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;class Ci extends an{constructor(e,t,n){super(e,t,n)}}Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=2300;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;class Sl extends an{constructor(e,t,n,i){super(e,t,n,i)}}Sl.prototype.ValueTypeName="vector";class El{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var $h=new El;class wl{constructor(e){if(this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}wl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Hs extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sa extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var eo=new st,Hc=new V,Gc=new V;class ra{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Nr=new V,Ur=new Jt,yn=new V;class aa extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Ur,yn),yn.x===1&&yn.y===1&&yn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Nr,Ur,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Nr,Ur,yn),yn.x===1&&yn.y===1&&yn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Nr,Ur,yn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Kn=new V,Wc=new Ve,Vc=new Ve;class Ht extends aa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Vc),t.subVectors(Vc,Wc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zh extends ra{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}}class Gs extends Hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class oa extends aa{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Jh extends ra{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class la extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ca extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Yi=-90,$i=1;class Ws extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(Yi,$i,e,t);i.layers=this.layers,this.add(i);let s=new Ht(Yi,$i,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Yi,$i,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Yi,$i,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Yi,$i,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Yi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let T=!1;if(e.isWebGLRenderer===!0)T=e.state.buffers.depth.getReversed();else T=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),T&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Tl extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Al="\\[\\]\\.:\\/",xf=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",_f="[^"+Al.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",Rl),yf=/(WCOD+)?/.source.replace("WCOD",_f),Mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),Sf=new RegExp("^"+vf+yf+Mf+bf+"$"),Ef=["material","materials","bones","map"],Fr=["__proto__","constructor","prototype"];class Kh{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ot(e,t,n);else return new ot.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Ef.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ot.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fr.includes(n)||Fr.includes(t.objectIndex)||Fr.includes(i)||Fr.includes(s)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Kh;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);class jh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Fn=wf();function wf(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Tf(e){if(Math.abs(e)>65504)Oe("DataUtils.toHalfFloat(): Value out of range.");e=$e(e,-65504,65504),Fn.floatView[0]=e;let t=Fn.uint32View[0],n=t>>23&511;return Fn.baseTable[n]+((t&8388607)>>Fn.shiftTable[n])}function Af(e){let t=e>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(e&1023)]+Fn.exponentTable[t],Fn.floatView[0]}class Vs{static toHalfFloat(e){return Tf(e)}static fromHalfFloat(e){return Af(e)}}function Cl(e,t,n,i){let s=Rf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Rf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Oe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function yu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Cf(e){let t=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let T=d[p],g=d[_];if(g.start<=T.start+T.count+1)T.count=Math.max(T.count,g.start+g.count-T.start);else++p,d[p]=g}d.length=p+1;for(let _=0,T=d.length;_<T;_++){let g=d[_];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ANISOTROPY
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`uniform sampler2D dfgLUT;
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:If,alphahash_pars_fragment:Pf,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Hf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:$f,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:jf,common:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Ep,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Ip,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:$p,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:bm,transmission_fragment:Sm,transmission_pars_fragment:Em,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Am,worldpos_vertex:Rm,background_vert:Cm,background_frag:Im,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Nm,depth_vert:Um,depth_frag:Fm,distance_vert:Om,distance_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Vm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:$m,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:jm,meshphysical_vert:Qm,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0};class pa extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:xi});s.uniforms.tEquirect.value=t;let r=new Xt(i,s),a=t.minFilter;if(t.minFilter===En)t.minFilter=At;return new Ws(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Dl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Xt(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===vi||e.mapping===Qn){if(this._cubemapMaterial===null)this._cubemapMaterial=eu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Qh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Qh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function da(e,t,n){return new pa(e,{minFilter:En,generateMipmaps:t,type:sn,colorSpace:Ko,depthBuffer:n})}function ls(e,t,n){return new Pt({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:n,side:Zt,blending:xi,depthTest:!1,depthWrite:!1})}function Qh(e){return ls(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(e){return ls(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c0=256,tu=256,h0=512;class Mu{constructor(e){this._cubeMapGenerator=new Dl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ds(6/s),16),c0),a=Math.min(2*r,tu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=da(r,!1,!1),n.texture.minFilter=At;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=u0();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===vi||e.mapping===Qn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ds(i),tu),h0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=da(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function u0(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Rn={basic:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([Ee.points,Ee.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([Ee.common,Ee.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([Ee.sprite,Ee.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Bt([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Bt([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:Bt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var ha={r:0,b:0,g:0},d0=new st,bu=new We;bu.set(-1,0,0,0,1,0,0,0,1);function f0(e,t,n,i,s,r){let a=new Le(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,_=null;function T(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let f=w.mapping;if((f===vi||f===Qn||f===Is||f===Ps)&&x.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=g(x);else w=t.get(w)}return w}function g(x){let w=x.background,f=p.get(x);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(x,f);let y=x.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==y){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new Mu(e);if(f.renderTarget=_.fromTexture(w,y,f.renderTarget),f.texture!==w){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);w.addEventListener("dispose",f.onTextureDispose),f.texture=w}f.version=w.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function m(x){let w=!1,f=T(x);if(f===null)S(a,o);else if(f&&f.isColor)S(f,1),w=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(x,w){let f=T(w);if(f&&f.isCubeTexture){if(c===void 0)c=new Xt(new ii(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ti(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(bu);if(c.material.toneMapped=Je.getTransfer(f.colorSpace)!==dt,u!==f||h!==f.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new Xt(new zs(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ti(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Je.getTransfer(f.colorSpace)!==dt,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),u!==f||h!==f.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping;l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)}}function S(x,w){x.getRGB(ha,fl(e)),n.buffers.color.setClear(ha.r,ha.g,ha.b,w,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,S(a,o)},render:m,addToRenderList:v,dispose:E}}function p0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,L,N,C,O){let B=!1,U=h(I,C,N,L);if(r!==U)r=U,c(r.object);if(B=p(I,C,N,O),B)_(I,C,N,O);if(O!==null)t.update(O,e.ELEMENT_ARRAY_BUFFER);if(B||a){if(a=!1,E(I,L,N,C),O!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function h(I,L,N,C){let O=C.wireframe===!0,B=i[L.id];if(B===void 0)B={},i[L.id]=B;let U=I.isInstancedMesh===!0?I.id:0,Q=B[U];if(Q===void 0)Q={},B[U]=Q;let q=Q[N.id];if(q===void 0)q={},Q[N.id]=q;let ee=q[O];if(ee===void 0)ee=d(l()),q[O]=ee;return ee}function d(I){let L=[],N=[],C=[];for(let O=0;O<n;O++)L[O]=0,N[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:C,object:I,attributes:{},index:null}}function p(I,L,N,C){let O=r.attributes,B=L.attributes,U=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let xe=O[q],ue=B[q];if(ue===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)ue=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)ue=I.instanceColor}if(xe===void 0)return!0;if(xe.attribute!==ue)return!0;if(ue&&xe.data!==ue.data)return!0;U++}if(r.attributesNum!==U)return!0;if(r.index!==C)return!0;return!1}function _(I,L,N,C){let O={},B=L.attributes,U=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let xe=B[q];if(xe===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)xe=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)xe=I.instanceColor}let ue={};if(ue.attribute=xe,xe&&xe.data)ue.data=xe.data;O[q]=ue,U++}r.attributes=O,r.attributesNum=U,r.index=C}function T(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function g(I){m(I,0)}function m(I,L){let N=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;if(N[I]=1,C[I]===0)e.enableVertexAttribArray(I),C[I]=1;if(O[I]!==L)e.vertexAttribDivisor(I,L),O[I]=L}function v(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,C=L.length;N<C;N++)if(L[N]!==I[N])e.disableVertexAttribArray(N),L[N]=0}function S(I,L,N,C,O,B,U){if(U===!0)e.vertexAttribIPointer(I,L,N,O,B);else e.vertexAttribPointer(I,L,N,C,O,B)}function E(I,L,N,C){T();let O=C.attributes,B=N.getAttributes(),U=L.defaultAttributeValues;for(let Q in B){let q=B[Q];if(q.location>=0){let ee=O[Q];if(ee===void 0){if(Q==="instanceMatrix"&&I.instanceMatrix)ee=I.instanceMatrix;if(Q==="instanceColor"&&I.instanceColor)ee=I.instanceColor}if(ee!==void 0){let xe=ee.normalized,ue=ee.itemSize,ie=t.get(ee);if(ie===void 0)continue;let{buffer:fe,type:_e,bytesPerElement:we}=ie,Ce=_e===e.INT||_e===e.UNSIGNED_INT||ee.gpuType===po;if(ee.isInterleavedBufferAttribute){let Te=ee.data,Ke=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,He=ee.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ge=0;Ge<q.locationSize;Ge++)m(q.location+Ge,Te.meshPerAttribute);if(I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let Ge=0;Ge<q.locationSize;Ge++)g(q.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let Ge=0;Ge<q.locationSize;Ge++)S(q.location+Ge,ue/q.locationSize,_e,xe,Ke*we,(He+ue/q.locationSize*Ge)*we,Ce)}else{if(ee.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te,ee.meshPerAttribute);if(I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let Te=0;Te<q.locationSize;Te++)S(q.location+Te,ue/q.locationSize,_e,xe,ue*we,ue/q.locationSize*Te*we,Ce)}}else if(U!==void 0){let xe=U[Q];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(q.location,xe);break;case 3:e.vertexAttrib3fv(q.location,xe);break;case 4:e.vertexAttrib4fv(q.location,xe);break;default:e.vertexAttrib1fv(q.location,xe)}}}}v()}function x(){R();for(let I in i){let L=i[I];for(let N in L){let C=L[N];for(let O in C){let B=C[O];for(let U in B)u(B[U].object),delete B[U];delete C[O]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let N in L){let C=L[N];for(let O in C){let B=C[O];for(let U in B)u(B[U].object),delete B[U];delete C[O]}}delete i[I.id]}function f(I){for(let L in i){let N=i[L];for(let C in N){let O=N[C];if(O[I.id]===void 0)continue;let B=O[I.id];for(let U in B)u(B[U].object),delete B[U];delete O[I.id]}}}function y(I){for(let L in i){let N=i[L],C=I.isInstancedMesh===!0?I.id:0,O=N[C];if(O===void 0)continue;for(let B in O){let U=O[B];for(let Q in U)u(U[Q].object),delete U[Q];delete O[B]}if(delete N[C],Object.keys(N).length===0)delete i[L]}}function R(){if(P(),a=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:T,enableAttribute:g,disableUnusedAttributes:v}}function m0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){if(f!==Vt&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(f){let y=f===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(f!==pn&&f!==wn&&!y&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:E,maxSamples:x,samples:w}}function x0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Mn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){let{clippingPlanes:_,clipIntersection:T,clipShadows:g}=h,m=e.get(h);if(!s||_===null||_.length===0||r&&!g)if(r)u(null);else c();else{let v=r?0:i,S=v*4,E=m.clippingState||null;l.value=E,E=u(_,d,S,p);for(let x=0;x!==S;++x)E[x]=n[x];m.clippingState=E,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,p,_){let T=h!==null?h.length:0,g=null;if(T!==0){if(g=l.value,_!==!0||g===null){let m=p+T*4,v=d.matrixWorldInverse;if(o.getNormalMatrix(v),g===null||g.length<m)g=new Float32Array(m);for(let S=0,E=p;S!==T;++S,E+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,g}}var nu=256,_0=3,v0=20,Su=256,Eu=16,y0=3,M0=new V,b0=new Le;class fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=M0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:p}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(b0);let T=new Ws(n,i,c);if(T.position.copy(a),T.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=p,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nu,Ds(e))}_fromTexture(e,t){if(e.mapping===vi||e.mapping===Qn)this._setSize(e.image.length===0?nu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=da(e,!1,!1),n=Math.log2(e)-_0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=da(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=S0(),this._integrationMaterial=E0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Eu);for(let r=0;r<=n;r++){let a=fa.lodToRoughness(r,n);if(r>n-y0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Su*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=w0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function S0(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Su}u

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
	`)}function E0(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eu}},`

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
	`)}function w0(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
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
	`)}function T0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Is||p===Ps)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let T=new pa(_.height);return T.fromEquirectangularTexture(e,d),t.set(d,T),d.addEventListener("dispose",c),o(T.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===Is||p===Ps,T=p===vi||p===Qn;if(_||T){let g=n.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m){if(i===null)i=new fa(e);return g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture}else if(g!==void 0)return g.texture;else{let v=d.image;if(_&&v&&v.height>0||T&&v&&l(v)){if(i===null)i=new fa(e);return g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",u),g.texture}else return null}}}return d}function o(d,p){if(p===Is)d.mapping=vi;else if(p===Ps)d.mapping=Qn;return d}function l(d){let p=0,_=6;for(let T=0;T<_;T++)if(d[T]!==void 0)p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=t.get(p);if(_!==void 0)t.delete(p),_.dispose()}function u(d){let p=d.target;p.removeEventListener("dispose",u);let _=n.get(p);if(_!==void 0)n.delete(p),_.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function A0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)bn("WebGLRenderer: "+i+" extension not supported.");return s}}}function R0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);if(T)t.remove(T),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,T){if(s[T.id]!==void 0)return T;return T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),n.memory.geometries++,T}function u(_){let T=_.attributes;for(let g in T)t.update(T[g],e.ARRAY_BUFFER)}function h(_){let T=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let v=T!==null?T.count:g.count-1,E=new(g.count>=65535?Zr:$r)(Math.ceil(v/3)*6,1),x=E.array;if(T!==null){let f=T.array;m=T.version;for(let y=0,R=0;y<v;y+=3){let P=f[y+0],I=f[y+1],L=f[y+2];x[R++]=P,x[R++]=I,x[R++]=I,x[R++]=L,x[R++]=L,x[R++]=P}}else{m=g.version;for(let f=0,y=0;f<v;f+=3){let R=f+0,P=f+1,I=f+2;x[y++]=R,x[y++]=P,x[y++]=P,x[y++]=I,x[y++]=I,x[y++]=R}}E.version=m;let w=r.get(_);if(w)t.remove(w);r.set(_,E)}function d(_){let T=r.get(_);if(T){let g=_.index;if(g!==null){if(T.version<g.version)h(_)}}else h(_);return r.get(_)}function p(){for(let _ in s){let T=s[_].deref();if(T!==void 0)l(T)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function C0(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,h*a,p),n.update(d,i,p)}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let T=0;for(let g=0;g<p;g++)T+=d[g];n.update(T,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function I0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function P0(e,t,n){let i=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;if(p===!0)S=1;if(_===!0)S=2;if(T===!0)S=3;let E=o.attributes.position.count*S,x=1;if(E>t.maxTextureSize)x=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize;let w=new Float32Array(E*x*4*h),f=new is(w,E,x,h);f.type=wn,f.needsUpdate=!0;let y=S*4;for(let P=0;P<h;P++){let I=g[P],L=m[P],N=v[P],C=E*x*4*P;for(let O=0;O<I.count;O++){let B=O*y;if(p===!0)s.fromBufferAttribute(I,O),w[C+B+0]=s.x,w[C+B+1]=s.y,w[C+B+2]=s.z,w[C+B+3]=0;if(_===!0)s.fromBufferAttribute(L,O),w[C+B+4]=s.x,w[C+B+5]=s.y,w[C+B+6]=s.z,w[C+B+7]=0;if(T===!0)s.fromBufferAttribute(N,O),w[C+B+8]=s.x,w[C+B+9]=s.y,w[C+B+10]=s.z,w[C+B+11]=N.itemSize===4?s.w:1}}d={count:h,texture:f,size:new Ve(E,x)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let T=0;T<c.length;T++)p+=c[T];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function L0(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u)t.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return d}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var D0={[ao]:"LINEAR_TONE_MAPPING",[oo]:"REINHARD_TONE_MAPPING",[lo]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[ho]:"AGX_TONE_MAPPING",[uo]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};function N0(e,t,n,i,s,r){let a=new rn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new xt;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(u,h),p=new oa(-1,1,1,-1,0,1),_=null,T=null,g=!1,m,v=null,S=[],E=!1,x=performance.now();this.setSize=function(w,f){if(a.setSize(w,f),o!==null)o.setSize(w,f);if(l!==null)l.setSize(w,f);for(let y=0;y<S.length;y++){let R=S[y];if(R.setSize)R.setSize(w,f)}},this.setEffects=function(w){S=w,E=S.length>0&&S[0].isRenderPass===!0;let{width:f,height:y}=a;if(S.length>0&&o===null)o=new rn(f,y,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(f,y,{type:sn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&S.some((P)=>P.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new ni(f,y),r===!0)c.format=Bn,c.type=yi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let P=0;P<S.length;P++){let I=S[P];if(I.setSize)I.setSize(f,y);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(w,f){if(g)return!1;if(w.toneMapping===Sn&&S.length===0)return!1;if(v=f,f!==null){let{width:y,height:R}=f;if(a.width!==y||a.height!==R)this.setSize(y,R)}if(E===!1)w.setRenderTarget(a);return m=w.toneMapping,w.toneMapping=Sn,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=m,g=!0;let f=performance.now(),y=(f-x)/1e3;x=f;let R=a,P=o;for(let I=0;I<S.length;I++){let L=S[I];if(L.enabled===!1)continue;if(L.render(w,P,R,y),L.needsSwap!==!1)R=P,P=P===o?l:o}if(_!==w.outputColorSpace||T!==w.toneMapping){if(_=w.outputColorSpace,T=w.toneMapping,h.defines={},Je.getTransfer(_)===dt)h.defines.SRGB_TRANSFER="";let I=D0[T];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(v),w.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var wu=new Ft,Tu=new ni(1,1),Au=new Qr(1),Ru=new is,Cu=new ul,Iu=new jr,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function cs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=iu[s];if(r===void 0)r=new Float32Array(s),iu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Rt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ct(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ma(e,t){let n=su[t];if(n===void 0)n=new Int32Array(t),su[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function U0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function F0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2fv(this.addr,t),Ct(n,t)}}function O0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Rt(n,t))return;e.uniform3fv(this.addr,t),Ct(n,t)}}function B0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4fv(this.addr,t),Ct(n,t)}}function z0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;ou.set(i),e.uniformMatrix2fv(this.addr,!1,ou),Ct(n,i)}}function k0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;au.set(i),e.uniformMatrix3fv(this.addr,!1,au),Ct(n,i)}}function H0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;ru.set(i),e.uniformMatrix4fv(this.addr,!1,ru),Ct(n,i)}}function G0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function W0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2iv(this.addr,t),Ct(n,t)}}function V0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3iv(this.addr,t),Ct(n,t)}}function X0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4iv(this.addr,t),Ct(n,t)}}function q0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Y0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2uiv(this.addr,t),Ct(n,t)}}function $0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3uiv(this.addr,t),Ct(n,t)}}function Z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4uiv(this.addr,t),Ct(n,t)}}function ga(e){if(e.version===0)e.compareFunction=tl,e.needsUpdate=!0;return e}function J0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ga(Tu);else r=wu;n.setTexture2D(t||r,s)}function K0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Cu,s)}function j0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ga(Au);else r=Iu;n.setTextureCube(t||r,s)}function Q0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ru,s)}function eg(e){switch(e){case 5126:return U0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return V0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return $0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function tg(e,t){e.uniform1fv(this.addr,t)}function ng(e,t){let n=cs(t,this.size,2);e.uniform2fv(this.addr,n)}function ig(e,t){let n=cs(t,this.size,3);e.uniform3fv(this.addr,n)}function sg(e,t){let n=cs(t,this.size,4);e.uniform4fv(this.addr,n)}function rg(e,t){let n=cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ag(e,t){let n=cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function og(e,t){let n=cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lg(e,t){e.uniform1iv(this.addr,t)}function cg(e,t){e.uniform2iv(this.addr,t)}function hg(e,t){e.uniform3iv(this.addr,t)}function ug(e,t){e.uniform4iv(this.addr,t)}function dg(e,t){e.uniform1uiv(this.addr,t)}function fg(e,t){e.uniform2uiv(this.addr,t)}function pg(e,t){e.uniform3uiv(this.addr,t)}function mg(e,t){e.uniform4uiv(this.addr,t)}function gg(e,t,n){let i=this.cache,s=t.length,r=ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=ga(Tu);else a=wu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function xg(e,t,n){let i=this.cache,s=t.length,r=ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Cu,r[a])}function _g(e,t,n){let i=this.cache,s=t.length,r=ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=ga(Au);else a=Iu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function vg(e,t,n){let i=this.cache,s=t.length,r=ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ru,r[a])}function yg(e){switch(e){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}class Pu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}}class Lu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}}class Du{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Il=/(\w+)(\])?(\[|\.)?/g;function lu(e,t){e.seq.push(t),e.map[t.id]=t}function Mg(e,t,n){let i=e.name,s=i.length;Il.lastIndex=0;while(!0){let r=Il.exec(i),a=Il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){lu(n,c===void 0?new Pu(o,e,t):new Lu(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new Du(o),lu(n,h);n=h}}}class Ys{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Mg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function cu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var bg=37297,Sg=0;function Eg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var hu=new We;function wg(e){Je._getMatrix(hu,Je.workingColorSpace,e);let t=`mat3( ${hu.elements.map((n)=>n.toFixed(4))} )`;switch(Je.getTransfer(e)){case jo:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function uu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Eg(e.getShaderSource(t),o)}else return r}function Tg(e,t){let n=wg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ag={[ao]:"Linear",[oo]:"Reinhard",[lo]:"Cineon",[Cs]:"ACESFilmic",[ho]:"AgX",[uo]:"Neutral",[co]:"Custom"};function Rg(e,t){let n=Ag[t];if(n===void 0)return Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ua=new V;function Cg(){Je.getLuminanceCoefficients(ua);let e=ua.x.toFixed(4),t=ua.y.toFixed(4),n=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ig(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Pg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Lg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qs(e){return e!==""}function du(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(e){return e.replace(Dg,Ng)}function Ng(e,t){let n=Xe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(n)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(Ug,Fg)}function Fg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Og={[gi]:"SHADOWMAP_TYPE_PCF",[ji]:"SHADOWMAP_TYPE_VSM"};function Bg(e){return Og[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[Qn]:"ENVMAP_MODE_REFRACTION"};function kg(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return zg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[bh]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[Eh]:"ENVMAP_BLENDING_ADD"};function Gg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Hg[e.combine]||"ENVMAP_BLENDING_NONE"}function Wg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Bg(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kg(n),h=Gg(n),d=Ig(n),p=Pg(r),_=s.createProgram(),T,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(T=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(qs).join(`
`),T.length>0)T+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(qs).join(`
`),g.length>0)g+=`
`}else T=[mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sn?"#define TONE_MAPPING":"",n.toneMapping!==Sn?Xe.tonemapping_pars_fragment:"",n.toneMapping!==Sn?Rg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Tg("linearToOutputTexel",n.outputColorSpace),Cg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qs).join(`
`);if(a=Ll(a),a=du(a,n),a=fu(a,n),o=Ll(o),o=du(o,n),o=fu(o,n),a=pu(a),o=pu(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,T=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",n.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let v=m+T+a,S=m+g+o,E=cu(s,s.VERTEX_SHADER,v),x=cu(s,s.FRAGMENT_SHADER,S);if(s.attachShader(_,E),s.attachShader(_,x),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function w(P){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(x)||"",C=I.trim(),O=L.trim(),B=N.trim(),U=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,E,x);else{let q=uu(s,E,"vertex"),ee=uu(s,x,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+q+`
`+ee)}else if(C!=="")Oe("WebGLProgram: Program Info Log:",C);else if(O===""||B==="")Q=!1;if(Q)P.diagnostics={runnable:U,programLog:C,vertexShader:{log:O,prefix:T},fragmentShader:{log:B,prefix:g}}}s.deleteShader(E),s.deleteShader(x),f=new Ys(s,_),y=Lg(s,_)}let f;this.getUniforms=function(){if(f===void 0)w(this);return f};let y;this.getAttributes=function(){if(y===void 0)w(this);return y};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,bg);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=x,this}var Vg=0;class Nu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Uu(e),t.set(e,n);return n}}class Uu{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}}function Xg(e){return e===bi||e===Vr||e===Xr}function qg(e,t,n,i,s,r){let a=new qr,o=new Nu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,y,R,P,I,L){let N=P.fog,C=I.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,U=t.get(f.envMap||O,B),Q=d[f.type],q=i.precision;if(f.precision!==null){if(q=i.getMaxPrecision(f.precision),q!==f.precision)Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead.")}let ee=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,xe=ee!==void 0?ee.length:0,ue=0;if(C.morphAttributes.position!==void 0)ue=1;if(C.morphAttributes.normal!==void 0)ue=2;if(C.morphAttributes.color!==void 0)ue=3;let ie,fe,_e,we;if(Q){let me=Rn[Q];ie=me.vertexShader,fe=me.fragmentShader}else{ie=f.vertexShader,fe=f.fragmentShader;let me=o.getVertexShaderStage(f),Be=o.getFragmentShaderStage(f);o.update(f,me,Be),_e=me.id,we=Be.id}let Ce=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Ke=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,Ge=!!f.map,nt=!!f.matcap,qe=!!U,lt=qe&&U.isPMREMTexture===!0,ht=!!f.aoMap,Ue=!!f.lightMap,je=!!f.bumpMap&&f.wireframe===!1,rt=!!f.normalMap,mt=!!f.displacementMap,_t=!!f.emissiveMap,Et=!!f.metalnessMap,qt=!!f.roughnessMap,k=f.anisotropy>0,Yt=f.clearcoat>0,it=f.diffuseRoughness>0,Mt=f.dispersion>0,Se=f.retroreflectivity>0,G=f.iridescence>0,X=f.sheen>0,J=f.transmission>0,de=k&&!!f.anisotropyMap,b=Yt&&!!f.clearcoatMap,M=Yt&&!!f.clearcoatNormalMap,F=Yt&&!!f.clearcoatRoughnessMap,ne=it&&!!f.diffuseRoughnessMap,te=G&&!!f.iridescenceMap,j=G&&!!f.iridescenceThicknessMap,he=X&&!!f.sheenColorMap,H=X&&!!f.sheenRoughnessMap,re=!!f.specularMap,ge=!!f.specularColorMap,Re=!!f.specularIntensityMap,D=J&&!!f.transmissionMap,Y=J&&!!f.thicknessMap,ce=!!f.gradientMap,pe=!!f.alphaMap,W=f.alphaTest>0,le=!!f.alphaHash,se=!!f.extensions,oe=Sn;if(f.toneMapped){if(Ce===null||Ce.isXRRenderTarget===!0)oe=e.toneMapping}let ve=lt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ye={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:fe,defines:f.defines,customVertexShaderID:_e,customFragmentShaderID:we,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&I.instanceColor!==null,instancingMorph:Ke&&I.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ge,matcap:nt,envMap:qe,envMapMode:qe&&U.mapping,envMapPMREM:lt,envMapMaxLod:lt?ve.length-1:null,envMapSize:lt?ve[0].width:null,aoMap:ht,lightMap:Ue,bumpMap:je,normalMap:rt,displacementMap:mt,emissiveMap:_t,normalMapObjectSpace:rt&&f.normalMapType===Dh,normalMapTangentSpace:rt&&f.normalMapType===Jo,packedNormalMap:rt&&f.normalMapType===Jo&&Xg(f.normalMap.format),metalnessMap:Et,roughnessMap:qt,anisotropy:k,anisotropyMap:de,clearcoat:Yt,clearcoatMap:b,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:it,diffuseRoughnessMap:ne,dispersion:Mt,retroreflection:Se,iridescence:G,iridescenceMap:te,iridescenceThicknessMap:j,sheen:X,sheenColorMap:he,sheenRoughnessMap:H,specularMap:re,specularColorMap:ge,specularIntensityMap:Re,transmission:J,transmissionMap:D,thicknessMap:Y,gradientMap:ce,opaque:f.transparent===!1&&f.blending===_i&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:W,alphaHash:le,combine:f.combine,mapUv:Ge&&p(f.map.channel),aoMapUv:ht&&p(f.aoMap.channel),lightMapUv:Ue&&p(f.lightMap.channel),bumpMapUv:je&&p(f.bumpMap.channel),normalMapUv:rt&&p(f.normalMap.channel),displacementMapUv:mt&&p(f.displacementMap.channel),emissiveMapUv:_t&&p(f.emissiveMap.channel),metalnessMapUv:Et&&p(f.metalnessMap.channel),roughnessMapUv:qt&&p(f.roughnessMap.channel),anisotropyMapUv:de&&p(f.anisotropyMap.channel),clearcoatMapUv:b&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:j&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(f.sheenRoughnessMap.channel),specularMapUv:re&&p(f.specularMap.channel),specularColorMapUv:ge&&p(f.specularColorMap.channel),specularIntensityMapUv:Re&&p(f.specularIntensityMap.channel),transmissionMapUv:D&&p(f.transmissionMap.channel),thicknessMapUv:Y&&p(f.thicknessMap.channel),alphaMapUv:pe&&p(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(rt||k),vertexNormals:!!C.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ge||pe),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||C.attributes.normal===void 0&&rt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((me)=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ge&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:_t&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ot,flipSided:f.side===Zt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:se&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&f.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function T(f){let y=[];if(f.shaderID)y.push(f.shaderID);else y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let R in f.defines)y.push(R),y.push(f.defines[R]);if(f.isRawShaderMaterial===!1)g(y,f),m(y,f);return y.push(f.customProgramCacheKey),y.join()}function g(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function m(f,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(f.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);f.push(a.mask)}function v(f){let y=d[f.type],R;if(y){let P=Rn[y];R=qh.clone(P.uniforms)}else R=f.uniforms;return R}function S(f,y){let R=u.get(y);if(R!==void 0)++R.usedTimes;else R=new Wg(e,y,f,s),c.push(R),u.set(y,R);return R}function E(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function x(f){o.remove(f)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:x,programs:c,dispose:w}}function Yg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function $g(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function gu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function xu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function o(d,p,_,T,g,m){let v=e[t];if(v===void 0)v={id:d.id,object:d,geometry:p,material:_,materialVariant:a(d),groupOrder:T,renderOrder:d.renderOrder,z:g,group:m},e[t]=v;else v.id=d.id,v.object=d,v.geometry=p,v.material=_,v.materialVariant=a(d),v.groupOrder=T,v.renderOrder=d.renderOrder,v.z=g,v.group=m;return t++,v}function l(d,p,_,T,g,m,v){if(v.reversedDepth===!0)g=-g;let S=o(d,p,_,T,g,m);if(_.transmission>0)i.push(S);else if(_.transparent===!0)s.push(S);else n.push(S)}function c(d,p,_,T,g,m){let v=o(d,p,_,T,g,m);if(_.transmission>0)i.unshift(v);else if(_.transparent===!0)s.unshift(v);else n.unshift(v)}function u(d,p){if(n.length>1)n.sort(d||$g);if(i.length>1)i.sort(p||gu);if(s.length>1)s.sort(p||gu)}function h(){for(let d=t,p=e.length;d<p;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Zg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new xu,e.set(i,[a]);else if(s>=r.length)a=new xu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Jg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Le};break;case"SpotLight":n={position:new V,direction:new V,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Kg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var jg=0;function Qg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ex(e){let t=new Jg,n=Kg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new st,a=new st;function o(c){let u=0,h=0,d=0,p=0,_=0,T=0,g=0,m=0,v=0,S=0,E=0,x=0,w=0,f=0,y=0,R=0;c.sort(Qg);for(let I=0,L=c.length;I<L;I++){let N=c[I],{color:C,intensity:O,distance:B}=N,U=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===bi)U=N.shadow.map.texture;else U=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)u+=C.r*O,h+=C.g*O,d+=C.b*O;else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=n.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=U;let xe=q.getViewportCount();for(let ue=0;ue<xe;ue++)i.sunShadowMatrix[T+ue]=q.getMatrix(ue),i.sunShadowCascade[T+ue]=q._cascadeData[ue];T+=xe,_++}i.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=n.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=N.shadow.matrix,x++}i.directional[g]=Q,g++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(C).multiplyScalar(O),Q.distance=B,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[v]=Q;let q=N.shadow;if(N.map){if(i.spotLightMap[y]=N.map,y++,q.updateMatrices(N),N.castShadow)R++}if(i.spotLightMatrix[v]=q.matrix,N.castShadow){let ee=n.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=U,f++}v++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(C).multiplyScalar(O),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=Q,S++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let q=N.shadow,ee=n.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=Q,m++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(O),Q.groundColor.copy(N.groundColor).multiplyScalar(O),i.hemi[E]=Q,E++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2;else i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==E||P.numSunShadows!==_||P.numDirectionalShadows!==x||P.numPointShadows!==w||P.numSpotShadows!==f||P.numSpotMaps!==y)i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=E,P.numSunShadows=_,P.numDirectionalShadows=x,P.numPointShadows=w,P.numSpotShadows=f,P.numSpotMaps=y,i.version=jg++}function l(c,u){let h=0,d=0,p=0,_=0,T=0,g=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let E=c[v];if(E.isSunLight){let x=i.sun[h];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),h++}else if(E.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isSpotLight){let x=i.spot[_];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let x=i.rectArea[T];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),T++}else if(E.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function _u(e){let t=new ex(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new _u(e),t.set(s,[o]);else if(r>=a.length)o=new _u(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],vu=new st,Xs=new V,Pl=new V;function ax(e,t,n){let i=new mi,s=new Ve,r=new Ve,a=new ct,o=new os,l=new ml,c={},u=n.maxTextureSize,h={[Qi]:Zt,[Zt]:Qi,[Ot]:Ot},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new xt;_.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Xt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gi;let m=this.type;this.render=function(w,f,y){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(w.length===0)return;if(this.type===$c)Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gi;let R=e.getRenderTarget(),P=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),L=e.state;if(L.setBlending(xi),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;if(N)f.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((O)=>O.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,O=w.length;C<O;C++){let B=w[C],U=B.shadow;if(U===void 0){Oe("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Q=U.getFrameExtents();if(s.multiply(Q),r.copy(U.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,U.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,U.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=q,U.map===null||N===!0){if(U.map!==null){if(U.map.depthTexture!==null)U.map.depthTexture.dispose(),U.map.depthTexture=null;U.map.dispose()}if(this.type===ji){if(B.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new rn(s.x,s.y,{format:bi,type:sn,minFilter:At,magFilter:At,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new ni(s.x,s.y,wn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt}else{if(B.isPointLight)U.map=new pa(s.x),U.map.depthTexture=new Qr(s.x,ei);else U.map=new rn(s.x,s.y),U.map.depthTexture=new ni(s.x,s.y,ei);if(U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Mi,this.type===gi)U.map.depthTexture.compareFunction=q?el:Qo,U.map.depthTexture.minFilter=At,U.map.depthTexture.magFilter=At;else U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt}U.camera.updateProjectionMatrix()}if(U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y))U.map.setSize(s.x,s.y);let ee=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();if(B.isPointLight!==!0)U.updateMatrices(B,y);let xe=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let ue=0;ue<ee;ue++){let ie=U.getCamera(ue);if(B.isPointLight){let{camera:fe,matrix:_e}=U,we=B.distance||fe.far;if(we!==fe.far)fe.far=we,fe.updateProjectionMatrix();Xs.setFromMatrixPosition(B.matrixWorld),fe.position.copy(Xs),Pl.copy(fe.position),Pl.add(sx[ue]),fe.up.copy(rx[ue]),fe.lookAt(Pl),fe.updateMatrixWorld(),_e.makeTranslation(-Xs.x,-Xs.y,-Xs.z),vu.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(vu,fe.coordinateSystem,fe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,ue),e.clear();else{if(ue===0)e.setRenderTarget(U.map),e.clear();let fe=U.getViewport(ue);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),L.viewport(a)}i=U.getFrustum(ue),E(f,y,ie,B,xe,this.type)}if(U.isPointLightShadow!==!0&&this.type===ji)v(U,y);U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(R,P,I)};function v(w,f){let y=t.update(T);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new rn(s.x,s.y,{format:bi,type:sn});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(f,null,y,d,T,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(f,null,y,p,T,null)}function S(w,f,y,R){let P=null,I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)P=I;else if(P=y.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=P.uuid,N=f.uuid,C=c[L];if(C===void 0)C={},c[L]=C;let O=C[N];if(O===void 0)O=P.clone(),C[N]=O,f.addEventListener("dispose",x);P=O}if(P.visible=f.visible,P.wireframe=f.wireframe,R===ji)P.side=f.shadowSide!==null?f.shadowSide:f.side;else P.side=f.shadowSide!==null?f.shadowSide:h[f.side];if(P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let L=e.properties.get(P);L.light=y}return P}function E(w,f,y,R,P,I){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&I===ji)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let C=t.update(w),O=w.material;if(Array.isArray(O)){let B=C.groups;for(let U=0,Q=B.length;U<Q;U++){let q=B[U],ee=O[q.materialIndex];if(ee&&ee.visible){let xe=S(w,ee,R,I);w.onBeforeShadow(e,w,f,y,C,xe,q),e.renderBufferDirect(y,null,C,xe,w,q),w.onAfterShadow(e,w,f,y,C,xe,q)}}}else if(O.visible){let B=S(w,O,R,I);w.onBeforeShadow(e,w,f,y,C,B,null),e.renderBufferDirect(y,null,C,B,w,null),w.onAfterShadow(e,w,f,y,C,B,null)}}}let N=w.children;for(let C=0,O=N.length;C<O;C++)E(N[C],f,y,R,P,I)}function x(w){w.target.removeEventListener("dispose",x);for(let y in c){let R=c[y],P=w.target.uuid;if(P in R)R[P].dispose(),delete R[P]}}}function ox(e,t){function n(){let D=!1,Y=new ct,ce=null,pe=new ct(0,0,0,0);return{setMask:function(W){if(ce!==W&&!D)e.colorMask(W,W,W,W),ce=W},setLocked:function(W){D=W},setClear:function(W,le,se,oe,ve){if(ve===!0)W*=oe,le*=oe,se*=oe;if(Y.set(W,le,se,oe),pe.equals(Y)===!1)e.clearColor(W,le,se,oe),pe.copy(Y)},reset:function(){D=!1,ce=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,ce=null,pe=null,W=null;return{setReversed:function(le){if(Y!==le){let se=t.get("EXT_clip_control");if(le)se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT);else se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);Y=le;let oe=W;W=null,this.setClear(oe)}},getReversed:function(){return Y},setTest:function(le){if(le)Te(e.DEPTH_TEST);else Ke(e.DEPTH_TEST)},setMask:function(le){if(ce!==le&&!D)e.depthMask(le),ce=le},setFunc:function(le){if(Y)le=Gh[le];if(pe!==le){switch(le){case mh:e.depthFunc(e.NEVER);break;case gh:e.depthFunc(e.ALWAYS);break;case xh:e.depthFunc(e.LESS);break;case ro:e.depthFunc(e.LEQUAL);break;case _h:e.depthFunc(e.EQUAL);break;case vh:e.depthFunc(e.GEQUAL);break;case yh:e.depthFunc(e.GREATER);break;case Mh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=le}},setLocked:function(le){D=le},setClear:function(le){if(W!==le){if(W=le,Y)le=1-le;e.clearDepth(le)}},reset:function(){D=!1,ce=null,pe=null,W=null,Y=!1}}}function s(){let D=!1,Y=null,ce=null,pe=null,W=null,le=null,se=null,oe=null,ve=null;return{setTest:function(ye){if(!D)if(ye)Te(e.STENCIL_TEST);else Ke(e.STENCIL_TEST)},setMask:function(ye){if(Y!==ye&&!D)e.stencilMask(ye),Y=ye},setFunc:function(ye,me,Be){if(ce!==ye||pe!==me||W!==Be)e.stencilFunc(ye,me,Be),ce=ye,pe=me,W=Be},setOp:function(ye,me,Be){if(le!==ye||se!==me||oe!==Be)e.stencilOp(ye,me,Be),le=ye,se=me,oe=Be},setLocked:function(ye){D=ye},setClear:function(ye){if(ve!==ye)e.clearStencil(ye),ve=ye},reset:function(){D=!1,Y=null,ce=null,pe=null,W=null,le=null,se=null,oe=null,ve=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,_=[],T=null,g=!1,m=null,v=null,S=null,E=null,x=null,w=null,f=null,y=new Le(0,0,0),R=0,P=!1,I=null,L=null,N=null,C=null,O=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=Q>=1;else if(q.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=Q>=2;let ee=null,xe={},ue=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),fe=new ct().fromArray(ue),_e=new ct().fromArray(ie);function we(D,Y,ce,pe){let W=new Uint8Array(4),le=e.createTexture();e.bindTexture(D,le),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<ce;se++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,W);else e.texImage2D(Y+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,W);return le}let Ce={};Ce[e.TEXTURE_2D]=we(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=we(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=we(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=we(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(ro),rt(!1),mt(no),Te(e.CULL_FACE),Ue(xi);function Te(D){if(u[D]!==!0)e.enable(D),u[D]=!0}function Ke(D){if(u[D]!==!1)e.disable(D),u[D]=!1}function He(D,Y){if(D===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===Y&&d[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),d[e.DRAW_FRAMEBUFFER]=Y,d[e.READ_FRAMEBUFFER]=Y,!0}if(d[D]===Y)return!1;return e.bindFramebuffer(D,Y),d[D]=Y,!0}function Ge(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return d[D]||null}function nt(D,Y){let ce=_,pe=!1;if(D){if(ce=p.get(Y),ce===void 0)ce=[],p.set(Y,ce);let W=D.textures;if(ce.length!==W.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let le=0,se=W.length;le<se;le++)ce[le]=e.COLOR_ATTACHMENT0+le;ce.length=W.length,pe=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(ce)}function qe(D){if(T!==D)return e.useProgram(D),T=D,!0;return!1}let lt={[es]:e.FUNC_ADD,[Jc]:e.FUNC_SUBTRACT,[Kc]:e.FUNC_REVERSE_SUBTRACT};lt[jc]=e.MIN,lt[Qc]=e.MAX;let ht={[eh]:e.ZERO,[th]:e.ONE,[nh]:e.SRC_COLOR,[sh]:e.SRC_ALPHA,[hh]:e.SRC_ALPHA_SATURATE,[lh]:e.DST_COLOR,[ah]:e.DST_ALPHA,[ih]:e.ONE_MINUS_SRC_COLOR,[rh]:e.ONE_MINUS_SRC_ALPHA,[ch]:e.ONE_MINUS_DST_COLOR,[oh]:e.ONE_MINUS_DST_ALPHA,[uh]:e.CONSTANT_COLOR,[dh]:e.ONE_MINUS_CONSTANT_COLOR,[fh]:e.CONSTANT_ALPHA,[ph]:e.ONE_MINUS_CONSTANT_ALPHA};function Ue(D,Y,ce,pe,W,le,se,oe,ve,ye){if(D===xi){if(g===!0)Ke(e.BLEND),g=!1;return}if(g===!1)Te(e.BLEND),g=!0;if(D!==Zc){if(D!==m||ye!==P){if(v!==es||x!==es)e.blendEquation(e.FUNC_ADD),v=es,x=es;if(ye)switch(D){case _i:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rs:e.blendFunc(e.ONE,e.ONE);break;case io:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case so:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case _i:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case io:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case so:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}S=null,E=null,w=null,f=null,y.set(0,0,0),R=0,m=D,P=ye}return}if(W=W||Y,le=le||ce,se=se||pe,Y!==v||W!==x)e.blendEquationSeparate(lt[Y],lt[W]),v=Y,x=W;if(ce!==S||pe!==E||le!==w||se!==f)e.blendFuncSeparate(ht[ce],ht[pe],ht[le],ht[se]),S=ce,E=pe,w=le,f=se;if(oe.equals(y)===!1||ve!==R)e.blendColor(oe.r,oe.g,oe.b,ve),y.copy(oe),R=ve;m=D,P=!1}function je(D,Y){D.side===Ot?Ke(e.CULL_FACE):Te(e.CULL_FACE);let ce=D.side===Zt;if(Y)ce=!ce;rt(ce),D.blending===_i&&D.transparent===!1?Ue(xi):Ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;if(o.setTest(pe),pe)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);Et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):Ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function rt(D){if(I!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);I=D}}function mt(D){if(D!==qc){if(Te(e.CULL_FACE),D!==L)if(D===no)e.cullFace(e.BACK);else if(D===Yc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ke(e.CULL_FACE);L=D}function _t(D){if(D!==N){if(U)e.lineWidth(D);N=D}}function Et(D,Y,ce){if(D){if(Te(e.POLYGON_OFFSET_FILL),C!==Y||O!==ce){if(C=Y,O=ce,a.getReversed())Y=-Y,ce=-ce;e.polygonOffset(Y,ce)}}else Ke(e.POLYGON_OFFSET_FILL)}function qt(D){if(D)Te(e.SCISSOR_TEST);else Ke(e.SCISSOR_TEST)}function k(D){if(D===void 0)D=e.TEXTURE0+B-1;if(ee!==D)e.activeTexture(D),ee=D}function Yt(D,Y,ce){if(ce===void 0)if(ee===null)ce=e.TEXTURE0+B-1;else ce=ee;let pe=xe[ce];if(pe===void 0)pe={type:void 0,texture:void 0},xe[ce]=pe;if(pe.type!==D||pe.texture!==Y){if(ee!==ce)e.activeTexture(ce),ee=ce;e.bindTexture(D,Y||Ce[D]),pe.type=D,pe.texture=Y}}function it(){let D=xe[ee];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function Mt(){try{e.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function G(){try{e.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function X(){try{e.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function de(){try{e.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function b(){try{e.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function M(){try{e.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function F(){try{e.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function ne(){try{e.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function te(D){if(h[D]!==void 0)return h[D];else return e.getParameter(D)}function j(D,Y){if(h[D]!==Y)e.pixelStorei(D,Y),h[D]=Y}function he(D){if(fe.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),fe.copy(D)}function H(D){if(_e.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),_e.copy(D)}function re(D,Y){let ce=c.get(Y);if(ce===void 0)ce=new WeakMap,c.set(Y,ce);let pe=ce.get(D);if(pe===void 0)pe=e.getUniformBlockIndex(Y,D.name),e.uniformBlockBinding(Y,pe,pe),ce.set(D,pe)}function ge(D,Y,ce){let W=c.get(Y).get(D);if(l[W]!==ce)e.bindBufferBase(e.UNIFORM_BUFFER,W,ce),l[W]=ce}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,xe={},d={},l={},p=new WeakMap,_=[],T=null,g=!1,m=null,v=null,S=null,E=null,x=null,w=null,f=null,y=new Le(0,0,0),R=0,P=!1,I=null,L=null,N=null,C=null,O=null,fe.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ke,bindFramebuffer:He,getBoundFramebuffer:Ge,drawBuffers:nt,useProgram:qe,setBlending:Ue,setMaterial:je,setFlipSided:rt,setCullFace:mt,setLineWidth:_t,setPolygonOffset:Et,setScissorTest:qt,activeTexture:k,bindTexture:Yt,unbindTexture:it,compressedTexImage2D:Mt,compressedTexImage3D:Se,texImage2D:F,texImage3D:ne,pixelStorei:j,getParameter:te,updateUBOMapping:re,uniformBlockBinding:ge,texStorage2D:b,texStorage3D:M,texSubImage2D:G,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:de,scissor:he,viewport:H,reset:Re}}function lx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,h=new Set,d,p=new WeakMap,_=new Set,T=new FinalizationRegistry((b)=>_.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(b){}function m(b,M){return g?new OffscreenCanvas(b,M):As("canvas")}function v(b,M,F){let ne=1,te=de(b);if(te.width>F||te.height>F)ne=F/Math.max(te.width,te.height);if(ne<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let j=Math.floor(ne*te.width),he=Math.floor(ne*te.height);if(d===void 0)d=m(j,he);let H=M?m(j,he):d;return H.width=j,H.height=he,H.getContext("2d").drawImage(b,0,0,j,he),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+he+")."),H}else{if("data"in b)Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return b}return b}function S(b){if(b.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return b.generateMipmaps}function E(b){e.generateMipmap(b)}function x(b){if(b.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(b.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(b,M,F,ne,te,j=!1){if(b!==null){if(e[b]!==void 0)return e[b];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let he;if(ne){if(he=t.get("EXT_texture_norm16"),!he)Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let H=M;if(M===e.RED){if(F===e.FLOAT)H=e.R32F;if(F===e.HALF_FLOAT)H=e.R16F;if(F===e.UNSIGNED_BYTE)H=e.R8;if(F===e.UNSIGNED_SHORT&&he)H=he.R16_EXT;if(F===e.SHORT&&he)H=he.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(F===e.UNSIGNED_BYTE)H=e.R8UI;if(F===e.UNSIGNED_SHORT)H=e.R16UI;if(F===e.UNSIGNED_INT)H=e.R32UI;if(F===e.BYTE)H=e.R8I;if(F===e.SHORT)H=e.R16I;if(F===e.INT)H=e.R32I}if(M===e.RG){if(F===e.FLOAT)H=e.RG32F;if(F===e.HALF_FLOAT)H=e.RG16F;if(F===e.UNSIGNED_BYTE)H=e.RG8;if(F===e.UNSIGNED_SHORT&&he)H=he.RG16_EXT;if(F===e.SHORT&&he)H=he.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(F===e.UNSIGNED_BYTE)H=e.RG8UI;if(F===e.UNSIGNED_SHORT)H=e.RG16UI;if(F===e.UNSIGNED_INT)H=e.RG32UI;if(F===e.BYTE)H=e.RG8I;if(F===e.SHORT)H=e.RG16I;if(F===e.INT)H=e.RG32I}if(M===e.RGB_INTEGER){if(F===e.UNSIGNED_BYTE)H=e.RGB8UI;if(F===e.UNSIGNED_SHORT)H=e.RGB16UI;if(F===e.UNSIGNED_INT)H=e.RGB32UI;if(F===e.BYTE)H=e.RGB8I;if(F===e.SHORT)H=e.RGB16I;if(F===e.INT)H=e.RGB32I}if(M===e.RGBA_INTEGER){if(F===e.UNSIGNED_BYTE)H=e.RGBA8UI;if(F===e.UNSIGNED_SHORT)H=e.RGBA16UI;if(F===e.UNSIGNED_INT)H=e.RGBA32UI;if(F===e.BYTE)H=e.RGBA8I;if(F===e.SHORT)H=e.RGBA16I;if(F===e.INT)H=e.RGBA32I}if(M===e.RGB){if(F===e.UNSIGNED_SHORT&&he)H=he.RGB16_EXT;if(F===e.SHORT&&he)H=he.RGB16_SNORM_EXT;if(F===e.UNSIGNED_INT_5_9_9_9_REV)H=e.RGB9_E5;if(F===e.UNSIGNED_INT_10F_11F_11F_REV)H=e.R11F_G11F_B10F}if(M===e.RGBA){let re=j?jo:Je.getTransfer(te);if(F===e.FLOAT)H=e.RGBA32F;if(F===e.HALF_FLOAT)H=e.RGBA16F;if(F===e.UNSIGNED_BYTE)H=re===dt?e.SRGB8_ALPHA8:e.RGBA8;if(F===e.UNSIGNED_SHORT&&he)H=he.RGBA16_EXT;if(F===e.SHORT&&he)H=he.RGBA16_SNORM_EXT;if(F===e.UNSIGNED_SHORT_4_4_4_4)H=e.RGBA4;if(F===e.UNSIGNED_SHORT_5_5_5_1)H=e.RGB5_A1}if(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)t.get("EXT_color_buffer_float");return H}function f(b,M){let F;if(b){if(M===null||M===ei||M===yi)F=e.DEPTH24_STENCIL8;else if(M===wn)F=e.DEPTH32F_STENCIL8;else if(M===Ls)F=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===ei||M===yi)F=e.DEPTH_COMPONENT24;else if(M===wn)F=e.DEPTH_COMPONENT32F;else if(M===Ls)F=e.DEPTH_COMPONENT16;return F}function y(b,M){if(S(b)===!0||b.isFramebufferTexture&&b.minFilter!==Qt&&b.minFilter!==At)return Math.log2(Math.max(M.width,M.height))+1;else if(b.mipmaps.length>0)return b.mipmaps.length;else if(b.isCompressedTexture&&Array.isArray(b.image))return M.mipmaps.length;else return 1}function R(b){let M=new WeakRef(b);i.get(b).__ref=M,_.add(M),T.register(b,M,M)}function P(b){let M=i.get(b).__ref;if(M===void 0)return;_.delete(M),T.unregister(M)}function I(b){N(b.target)}function L(b){C(b.target)}function N(b){if(b.removeEventListener("dispose",I),P(b),B(b),b.isVideoTexture)u.delete(b);if(b.isHTMLTexture)h.delete(b)}function C(b){b.removeEventListener("dispose",L),P(b),Q(b)}function O(){for(let b of _){let M=b.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)C(M);else N(M)}_.clear(),h.clear()}function B(b){let M=i.get(b);if(M.__webglInit===void 0)return;let F=b.source,ne=p.get(F);if(ne){let te=ne[M.__cacheKey];if(te.usedTimes--,te.usedTimes===0)U(b);if(Object.keys(ne).length===0)p.delete(F)}i.remove(b)}function U(b){let M=i.get(b);e.deleteTexture(M.__webglTexture);let F=b.source,ne=p.get(F);delete ne[M.__cacheKey],a.memory.textures--}function Q(b){let M=i.get(b);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let F=b.depthTexture;if(F&&F.renderTarget===b)N(F);if(b.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let j=0;j<M.__webglFramebuffer[te].length;j++)e.deleteFramebuffer(M.__webglFramebuffer[te][j]);else e.deleteFramebuffer(M.__webglFramebuffer[te]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)e.deleteFramebuffer(M.__webglFramebuffer[te]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let te=0;te<M.__webglColorRenderbuffer.length;te++)if(M.__webglColorRenderbuffer[te])e.deleteRenderbuffer(M.__webglColorRenderbuffer[te])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=b.textures;for(let te=0,j=ne.length;te<j;te++){let he=i.get(ne[te]);if(he.__webglTexture)e.deleteTexture(he.__webglTexture),a.memory.textures--;i.remove(ne[te])}i.remove(b)}let q=0;function ee(){q=0}function xe(){return q}function ue(b){q=b}function ie(){let b=q;if(b>=s.maxTextures)Oe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,b}function fe(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.mipmapsAutoUpdate),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function _e(b,M){let F=i.get(b);if(b.isVideoTexture)X(b);if(b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let ne=b.image;if(ne===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(F,b,M);return}}else if(b.isExternalTexture)F.__webglTexture=b.sourceTexture?b.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+M)}function we(b,M){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ue(F,b,M);return}else if(b.isExternalTexture)F.__webglTexture=b.sourceTexture?b.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+M)}function Ce(b,M){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ue(F,b,M);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+M)}function Te(b,M){let F=i.get(b);if(b.version>0&&F.__version!==b.version){je(F,b,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+M)}let Ke={[ts]:e.REPEAT,[Or]:e.CLAMP_TO_EDGE,[wh]:e.MIRRORED_REPEAT},He={[Qt]:e.NEAREST,[Br]:e.NEAREST_MIPMAP_NEAREST,[fo]:e.NEAREST_MIPMAP_LINEAR,[At]:e.LINEAR,[Th]:e.LINEAR_MIPMAP_NEAREST,[En]:e.LINEAR_MIPMAP_LINEAR},Ge={[Nh]:e.NEVER,[tl]:e.ALWAYS,[Uh]:e.LESS,[Qo]:e.LEQUAL,[Fh]:e.EQUAL,[el]:e.GEQUAL,[Oh]:e.GREATER,[Bh]:e.NOTEQUAL};function nt(b,M){let{magFilter:F,minFilter:ne}=M;if(M.type===wn&&M.format!==Mi&&M.format!==Bn&&t.has("OES_texture_float_linear")===!1){if(F!==Qt||ne!==Qt&&ne!==Br)bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");F=Qt,ne=ne!==Qt&&ne!==At&&M.mipmaps.length>0?Br:Qt}if(e.texParameteri(b,e.TEXTURE_WRAP_S,Ke[M.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Ke[M.wrapT]),b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)e.texParameteri(b,e.TEXTURE_WRAP_R,Ke[M.wrapR]);if(e.texParameteri(b,e.TEXTURE_MAG_FILTER,He[F]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,He[ne]),M.compareFunction)e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Ge[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt)return;if(M.minFilter!==fo&&M.minFilter!==En)return;if(M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qe(b,M){let F=!1;if(b.__webglInit===void 0)b.__webglInit=!0,M.addEventListener("dispose",I),R(M);let ne=M.source,te=p.get(ne);if(te===void 0)te={},p.set(ne,te);let j=fe(M);if(j!==b.__cacheKey){if(te[j]===void 0)te[j]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,F=!0;te[j].usedTimes++;let he=te[b.__cacheKey];if(he!==void 0){if(te[b.__cacheKey].usedTimes--,he.usedTimes===0)U(M)}b.__cacheKey=j,b.__webglTexture=te[j].texture}return F}function lt(b,M,F){return Math.floor(Math.floor(b/F)/M)}function ht(b,M,F,ne){let j=b.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,F,ne,M.data);else{j.sort((Re,D)=>Re.start-D.start);let he=0;for(let Re=1;Re<j.length;Re++){let D=j[he],Y=j[Re],ce=D.start+D.count,pe=lt(Y.start,M.width,4),W=lt(D.start,M.width,4);if(Y.start<=ce+1&&pe===W&&lt(Y.start+Y.count-1,M.width,4)===pe)D.count=Math.max(D.count,Y.start+Y.count-D.start);else++he,j[he]=Y}j.length=he+1;let H=n.getParameter(e.UNPACK_ROW_LENGTH),re=n.getParameter(e.UNPACK_SKIP_PIXELS),ge=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Re=0,D=j.length;Re<D;Re++){let Y=j[Re],ce=Math.floor(Y.start/4),pe=Math.ceil(Y.count/4),W=ce%M.width,le=Math.floor(ce/M.width),se=pe,oe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,W),n.pixelStorei(e.UNPACK_SKIP_ROWS,le),n.texSubImage2D(e.TEXTURE_2D,0,W,le,se,1,F,ne,M.data)}b.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,H),n.pixelStorei(e.UNPACK_SKIP_PIXELS,re),n.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function Ue(b,M,F){let ne=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ne=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ne=e.TEXTURE_3D;let te=qe(b,M),j=M.source;n.bindTexture(ne,b.__webglTexture,e.TEXTURE0+F);let he=i.get(j);if(j.version!==he.__version||te===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let oe=Je.getPrimaries(Je.workingColorSpace),ve=M.colorSpace===Si?null:Je.getPrimaries(M.colorSpace),ye=M.colorSpace===Si||oe===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let re=v(M.image,!1,s.maxTextureSize);re=J(M,re);let ge=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),D=w(M.internalFormat,ge,Re,M.normalized,M.colorSpace,M.isVideoTexture);nt(ne,M);let Y,ce=M.mipmaps,pe=M.isVideoTexture!==!0,W=he.__version===void 0||te===!0,le=j.dataReady,se=y(M,re);if(M.isDepthTexture){if(D=f(M.format===Bn,M.type),W)if(pe)n.texStorage2D(e.TEXTURE_2D,1,D,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,D,re.width,re.height,0,ge,Re,null)}else if(M.isDataTexture)if(ce.length>0){if(pe&&W)n.texStorage2D(e.TEXTURE_2D,se,D,ce[0].width,ce[0].height);for(let oe=0,ve=ce.length;oe<ve;oe++)if(Y=ce[oe],pe){if(le)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,Y.width,Y.height,ge,Re,Y.data)}else n.texImage2D(e.TEXTURE_2D,oe,D,Y.width,Y.height,0,ge,Re,Y.data);M.generateMipmaps=!1}else if(pe){if(W)n.texStorage2D(e.TEXTURE_2D,se,D,re.width,re.height);if(le)ht(M,re,ge,Re)}else n.texImage2D(e.TEXTURE_2D,0,D,re.width,re.height,0,ge,Re,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(pe&&W)n.texStorage3D(e.TEXTURE_2D_ARRAY,se,D,ce[0].width,ce[0].height,re.depth);for(let oe=0,ve=ce.length;oe<ve;oe++)if(Y=ce[oe],M.format!==Vt)if(ge!==null)if(pe){if(le)if(M.layerUpdates.size>0){let ye=Cl(Y.width,Y.height,M.format,M.type);for(let me of M.layerUpdates){let Be=Y.data.subarray(me*ye/Y.data.BYTES_PER_ELEMENT,(me+1)*ye/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,me,Y.width,Y.height,1,ge,Be)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,re.depth,ge,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,D,Y.width,Y.height,re.depth,0,Y.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,re.depth,ge,Re,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,oe,D,Y.width,Y.height,re.depth,0,ge,Re,Y.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(pe&&W)n.texStorage2D(e.TEXTURE_2D,se,D,ce[0].width,ce[0].height);for(let oe=0,ve=ce.length;oe<ve;oe++)if(Y=ce[oe],M.format!==Vt)if(ge!==null)if(pe){if(le)n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,Y.width,Y.height,ge,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,oe,D,Y.width,Y.height,0,Y.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(le)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,Y.width,Y.height,ge,Re,Y.data)}else n.texImage2D(e.TEXTURE_2D,oe,D,Y.width,Y.height,0,ge,Re,Y.data)}else if(M.isDataArrayTexture)if(pe){if(W)n.texStorage3D(e.TEXTURE_2D_ARRAY,se,D,re.width,re.height,re.depth);if(le)if(M.layerUpdates.size>0){let oe=Cl(re.width,re.height,M.format,M.type);for(let ve of M.layerUpdates){let ye=re.data.subarray(ve*oe/re.data.BYTES_PER_ELEMENT,(ve+1)*oe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ve,re.width,re.height,1,ge,Re,ye)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Re,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,re.width,re.height,re.depth,0,ge,Re,re.data);else if(M.isData3DTexture)if(pe){if(W)n.texStorage3D(e.TEXTURE_3D,se,D,re.width,re.height,re.depth);if(le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Re,re.data)}else n.texImage3D(e.TEXTURE_3D,0,D,re.width,re.height,re.depth,0,ge,Re,re.data);else if(M.isFramebufferTexture){if(W)if(pe)n.texStorage2D(e.TEXTURE_2D,se,D,re.width,re.height);else{let oe=re.width,ve=re.height;for(let ye=0;ye<se;ye++)n.texImage2D(e.TEXTURE_2D,ye,D,oe,ve,0,ge,Re,null),oe>>=1,ve>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let oe=e.canvas;if(oe.getAttribute("content")!=="drawable")oe.setAttribute("content","drawable");if(!re.hasAttribute("drawable"))re.setAttribute("drawable","");if(re.parentNode!==oe){oe.appendChild(re),h.add(M),oe.onpaint=(Be)=>{let ft=Be.changedElements;for(let $t of h)if(ft.includes($t.image))$t.needsUpdate=!0},oe.requestPaint();return}let ve;try{ve=oe.getElementImageDefaultSize(re)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;oe.requestPaint();return}let ye=Math.ceil(ve.width),me=Math.ceil(ve.height);if(ye===0||me===0)return;if(W||b.__width!==ye||b.__height!==me)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ye,me,0,e.RGBA,e.UNSIGNED_BYTE,null),b.__width=ye,b.__height=me;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,re,{width:ye,height:me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&W){let oe=de(ce[0]);n.texStorage2D(e.TEXTURE_2D,se,D,oe.width,oe.height)}for(let oe=0,ve=ce.length;oe<ve;oe++)if(Y=ce[oe],pe){if(le)n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ge,Re,Y)}else n.texImage2D(e.TEXTURE_2D,oe,D,ge,Re,Y);M.generateMipmaps=!1}else if(pe){if(W){let oe=de(re);n.texStorage2D(e.TEXTURE_2D,se,D,oe.width,oe.height)}if(le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Re,re)}else n.texImage2D(e.TEXTURE_2D,0,D,ge,Re,re);if(S(M)&&M.mipmapsAutoUpdate===!0)E(ne);if(he.__version=j.version,M.onUpdate)M.onUpdate(M)}b.__version=M.version}function je(b,M,F){if(M.image.length!==6)return;let ne=qe(b,M),te=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+F);let j=i.get(te);if(te.version!==j.__version||ne===!0){n.activeTexture(e.TEXTURE0+F);let he=Je.getPrimaries(Je.workingColorSpace),H=M.colorSpace===Si?null:Je.getPrimaries(M.colorSpace),re=M.colorSpace===Si||he===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,Re=M.image[0]&&M.image[0].isDataTexture,D=[];for(let me=0;me<6;me++){if(!ge&&!Re)D[me]=v(M.image[me],!0,s.maxCubemapSize);else D[me]=Re?M.image[me].image:M.image[me];D[me]=J(M,D[me])}let Y=D[0],ce=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),W=w(M.internalFormat,ce,pe,M.normalized,M.colorSpace),le=M.isVideoTexture!==!0,se=j.__version===void 0||ne===!0,oe=te.dataReady,ve=y(M,Y);nt(e.TEXTURE_CUBE_MAP,M);let ye;if(M.isDepthTexture){if(W=f(M.format===Bn,M.type),se)if(le)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,W,Y.width,Y.height);else for(let me=0;me<6;me++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,W,Y.width,Y.height,0,ce,pe,null)}else if(ge){if(le&&se)n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,W,Y.width,Y.height);for(let me=0;me<6;me++){ye=D[me].mipmaps;for(let Be=0;Be<ye.length;Be++){let ft=ye[Be];if(M.format!==Vt)if(ce!==null)if(le){if(oe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,ft.width,ft.height,ce,ft.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,W,ft.width,ft.height,0,ft.data);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(le){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,ft.width,ft.height,ce,pe,ft.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,W,ft.width,ft.height,0,ce,pe,ft.data)}}}else{if(ye=M.mipmaps,le&&se){if(ye.length>0)ve++;let me=de(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,W,me.width,me.height)}for(let me=0;me<6;me++)if(Re){if(le){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,D[me].width,D[me].height,ce,pe,D[me].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,W,D[me].width,D[me].height,0,ce,pe,D[me].data);for(let Be=0;Be<ye.length;Be++){let $t=ye[Be].image[me].image;if(le){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,$t.width,$t.height,ce,pe,$t.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,W,$t.width,$t.height,0,ce,pe,$t.data)}}else{if(le){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce,pe,D[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,W,ce,pe,D[me]);for(let Be=0;Be<ye.length;Be++){let ft=ye[Be];if(le){if(oe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,ce,pe,ft.image[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,W,ce,pe,ft.image[me])}}}if(S(M)&&M.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(j.__version=te.version,M.onUpdate)M.onUpdate(M)}b.__version=M.version}function rt(b,M,F,ne,te,j){let he=r.convert(F.format,F.colorSpace),H=r.convert(F.type),re=w(F.internalFormat,he,H,F.normalized,F.colorSpace),ge=i.get(M),Re=i.get(F);if(Re.__renderTarget=M,!ge.__hasExternalTextures){let D=Math.max(1,M.width>>j),Y=Math.max(1,M.height>>j);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,j,re,D,Y,M.depth,0,he,H,null);else n.texImage2D(te,j,re,D,Y,0,he,H,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,b),G(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,te,Re.__webglTexture,0,Se(M));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ne,te,Re.__webglTexture,j);n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(b,M,F){if(e.bindRenderbuffer(e.RENDERBUFFER,b),M.depthBuffer){let ne=M.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,j=f(M.stencilBuffer,te),he=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(G(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(M),j,M.width,M.height);else if(F)e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(M),j,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,j,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,b)}else{let ne=M.textures;for(let te=0;te<ne.length;te++){let j=ne[te],he=r.convert(j.format,j.colorSpace),H=r.convert(j.type),re=w(j.internalFormat,he,H,j.normalized,j.colorSpace);if(G(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(M),re,M.width,M.height);else if(F)e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(M),re,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,re,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _t(b,M,F){let ne=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(M.depthTexture);te.__renderTarget=M;let j=ne?M.depthTexture.image[0]:M.depthTexture.image;if(!te.__webglTexture||j.width!==M.width||j.height!==M.height)j.width=M.width,j.height=M.height,M.depthTexture.needsUpdate=!0;if(ne)Te(M.depthTexture,0);else _e(M.depthTexture,0);let he=te.__webglTexture,H=Se(M),re=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,ge=M.depthTexture.format===Bn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Mi)if(G(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,re,he,0,H);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,re,he,0);else if(M.depthTexture.format===Bn)if(G(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,re,he,0,H);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,re,he,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(b){let M=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let ne=b.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(ne){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=ne}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let ne=0;ne<6;ne++)_t(M.__webglFramebuffer[ne],b,ne);else if(b.texture.mipmaps.length>0)_t(M.__webglFramebuffer[0],b,0);else _t(M.__webglFramebuffer,b,0);else if(F){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=e.createRenderbuffer(),mt(M.__webglDepthbuffer[ne],b,!1);else{let te=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,j)}}else{if(b.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),mt(M.__webglDepthbuffer,b,!1);else{let te=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function qt(b,M,F){let ne=i.get(b);if(M!==void 0)rt(ne.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(F!==void 0)Et(b)}function k(b){let M=b.texture,F=i.get(b),ne=i.get(M);b.addEventListener("dispose",L),R(b);let te=b.textures,j=b.isWebGLCubeRenderTarget===!0,he=te.length>1;if(!he){if(ne.__webglTexture===void 0)ne.__webglTexture=e.createTexture();ne.__version=M.version,a.memory.textures++}if(j){F.__webglFramebuffer=[];for(let H=0;H<6;H++)if(M.mipmaps.length>0){F.__webglFramebuffer[H]=[];for(let re=0;re<M.mipmaps.length;re++)F.__webglFramebuffer[H][re]=e.createFramebuffer()}else F.__webglFramebuffer[H]=e.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let H=0;H<M.mipmaps.length;H++)F.__webglFramebuffer[H]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(he)for(let H=0,re=te.length;H<re;H++){let ge=i.get(te[H]);if(ge.__webglTexture===void 0)ge.__webglTexture=e.createTexture(),a.memory.textures++}if(b.samples>0&&G(b)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let H=0;H<te.length;H++){let re=te[H];F.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let ge=r.convert(re.format,re.colorSpace),Re=r.convert(re.type),D=w(re.internalFormat,ge,Re,re.normalized,re.colorSpace,b.isXRRenderTarget===!0),Y=Se(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,D,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,F.__webglColorRenderbuffer[H])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer)F.__webglDepthRenderbuffer=e.createRenderbuffer(),mt(F.__webglDepthRenderbuffer,b,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),nt(e.TEXTURE_CUBE_MAP,M);for(let H=0;H<6;H++)if(M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)rt(F.__webglFramebuffer[H][re],b,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re);else rt(F.__webglFramebuffer[H],b,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);if(S(M))E(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(he){for(let H=0,re=te.length;H<re;H++){let ge=te[H],Re=i.get(ge),D=e.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)D=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,Re.__webglTexture),nt(D,ge),rt(F.__webglFramebuffer,b,ge,e.COLOR_ATTACHMENT0+H,D,0),S(ge))E(D)}n.unbindTexture()}else{let H=e.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)H=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(H,ne.__webglTexture),nt(H,M),M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)rt(F.__webglFramebuffer[re],b,M,e.COLOR_ATTACHMENT0,H,re);else rt(F.__webglFramebuffer,b,M,e.COLOR_ATTACHMENT0,H,0);if(S(M))E(H);else if(M.mipmaps.length>0)e.texParameteri(H,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(b.depthBuffer)Et(b)}function Yt(b){let M=b.textures;for(let F=0,ne=M.length;F<ne;F++){let te=M[F];if(S(te)&&te.mipmapsAutoUpdate===!0){let j=x(b),he=i.get(te).__webglTexture;n.bindTexture(j,he),E(j),n.unbindTexture()}}}let it=[];function Mt(b){if(b.samples>0){if(G(b)===!1){let{textures:M,width:F,height:ne}=b,te=e.COLOR_BUFFER_BIT,j=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(b),H=M.length>1;if(H)for(let ge=0;ge<M.length;ge++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(b.resolveDepthBuffer){if(b.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(b.stencilBuffer&&b.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ge]);let Re=i.get(M[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Re,0)}if(e.blitFramebuffer(0,0,F,ne,0,0,F,ne,te,e.NEAREST),l===!0){if(it.length=0,it.push(e.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1)it.push(j);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ge=0;ge<M.length;ge++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,he.__webglColorRenderbuffer[ge]);let Re=i.get(M[ge]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let M=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Se(b){return Math.min(s.maxSamples,b.samples)}function G(b){let M=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function X(b){let M=a.render.frame;if(u.get(b)!==M)u.set(b,M),b.update()}function J(b,M){let{colorSpace:F,format:ne,type:te}=b;if(b.isCompressedTexture===!0||b.isVideoTexture===!0)return M;if(F!==Ko&&F!==Si)if(Je.getTransfer(F)===dt){if(ne!==Vt||te!==pn)Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ze("WebGLTextures: Unsupported texture color space:",F);return M}function de(b){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement)c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height;else if(typeof VideoFrame<"u"&&b instanceof VideoFrame)c.width=b.displayWidth,c.height=b.displayHeight;else c.width=b.width,c.height=b.height;return c}this.allocateTextureUnit=ie,this.resetTextureUnits=ee,this.getTextureUnits=xe,this.setTextureUnits=ue,this.setTexture2D=_e,this.setTexture2DArray=we,this.setTexture3D=Ce,this.setTextureCube=Te,this.rebindTextures=qt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=G,this.dispose=O}function cx(e,t){function n(i,s=Si){let r,a=Je.getTransfer(s);if(i===pn)return e.UNSIGNED_BYTE;if(i===mo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===go)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return e.BYTE;if(i===Rh)return e.SHORT;if(i===Ls)return e.UNSIGNED_SHORT;if(i===po)return e.INT;if(i===ei)return e.UNSIGNED_INT;if(i===wn)return e.FLOAT;if(i===sn)return e.HALF_FLOAT;if(i===Ph)return e.ALPHA;if(i===Lh)return e.RGB;if(i===Vt)return e.RGBA;if(i===Mi)return e.DEPTH_COMPONENT;if(i===Bn)return e.DEPTH_STENCIL;if(i===zr)return e.RED;if(i===xo)return e.RED_INTEGER;if(i===bi)return e.RG;if(i===_o)return e.RG_INTEGER;if(i===vo)return e.RGBA_INTEGER;if(i===kr||i===Hr||i===Gr||i===Wr)if(a===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===Mo||i===bo||i===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Vr||i===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eo||i===wo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return r.COMPRESSED_R11_EAC;if(i===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Ho||i===Go||i===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Xo||i===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yo||i===$o||i===Xr||i===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===yi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`;class Fu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new zs(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ou extends zn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",T=new Fu,g={},m=t.getContextAttributes(),v=null,S=null,E=[],x=[],w=new Ve,f=null,y=null,R=new Ht;R.viewport=new ct;let P=new Ht;P.viewport=new ct;let I=[R,P],L=new Tl,N=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=E[ie];if(fe===void 0)fe=new Us,E[ie]=fe;return fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=E[ie];if(fe===void 0)fe=new Us,E[ie]=fe;return fe.getGripSpace()},this.getHand=function(ie){let fe=E[ie];if(fe===void 0)fe=new Us,E[ie]=fe;return fe.getHandSpace()};function O(ie){let fe=x.indexOf(ie.inputSource);if(fe===-1)return;let _e=E[fe];if(_e!==void 0)_e.update(ie.inputSource,ie.frame,l||r),_e.dispatchEvent({type:ie.type,data:ie.inputSource})}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",U);for(let ie=0;ie<E.length;ie++){let fe=x[ie];if(fe===null)continue;x[ie]=null,E[ie].disconnect(fe)}N=null,C=null,T.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(v),d=null,h=null,u=null,i=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(f),e.setSize(w.width,w.height,!1),y!==null){let ie=y.camera;ie.fov=y.fov,ie.zoom=y.zoom,ie.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(s=ie,n.isPresenting===!0)Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(a=ie,n.isPresenting===!0)Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0)await t.makeXRCompatible();if(f=e.getPixelRatio(),e.getSize(w),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new rn(d.framebufferWidth,d.framebufferHeight,{format:Vt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e=null,we=null,Ce=null;if(m.depth)Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=m.stencil?Bn:Mi,we=m.stencil?yi:ei;let Te={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Te),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new rn(h.textureWidth,h.textureHeight,{format:Vt,type:pn,depthTexture:new ni(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function U(ie){for(let fe=0;fe<ie.removed.length;fe++){let _e=ie.removed[fe],we=x.indexOf(_e);if(we>=0)x[we]=null,E[we].disconnect(_e)}for(let fe=0;fe<ie.added.length;fe++){let _e=ie.added[fe],we=x.indexOf(_e);if(we===-1){for(let Te=0;Te<E.length;Te++)if(Te>=x.length){x.push(_e),we=Te;break}else if(x[Te]===null){x[Te]=_e,we=Te;break}if(we===-1)break}let Ce=E[we];if(Ce)Ce.connect(_e)}}function Q(ie,fe){if(fe===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:fe,far:_e}=ie;if(T.texture!==null){if(T.depthNear>0)fe=T.depthNear;if(T.depthFar>0)_e=T.depthFar}if(L.near=P.near=R.near=fe,L.far=P.far=R.far=_e,N!==L.near||C!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,C=L.far;L.layers.mask=ie.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let we=ie.parent,Ce=L.cameras;Q(L,we);for(let Te=0;Te<Ce.length;Te++)Q(Ce[Te],we);if(L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&ie.isPerspectiveCamera)y={camera:ie,fov:ie.fov,zoom:ie.zoom};q(ie,L,we)};function q(ie,fe,_e){if(_e===null)ie.matrix.copy(fe.matrixWorld);else ie.matrix.copy(_e.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=Ki*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(h===null&&d===null)return;return o},this.setFoveation=function(ie){if(o=ie,h!==null)h.fixedFoveation=ie;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ie},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(L)},this.getCameraTexture=function(ie){return g[ie]};let ee=null;function xe(ie,fe){if(c=fe.getViewerPose(l||r),p=fe,c!==null){let _e=c.views;if(d!==null)e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S);let we=!1;if(_e.length!==L.cameras.length)L.cameras.length=0,we=!0;for(let He=0;He<_e.length;He++){let Ge=_e[He],nt=null;if(d!==null)nt=d.getViewport(Ge);else{let lt=u.getViewSubImage(h,Ge);if(nt=lt.viewport,He===0)e.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(S)}let qe=I[He];if(qe===void 0)qe=new Ht,qe.layers.enable(He),qe.viewport=new ct,I[He]=qe;if(qe.matrix.fromArray(Ge.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ge.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0)L.matrix.copy(qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(we===!0)L.cameras.push(qe)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let He=u.getDepthInformation(_e[0]);if(He&&He.isValid&&He.texture)T.init(He,i.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let He=0;He<_e.length;He++){let Ge=_e[He].camera;if(Ge){let nt=g[Ge];if(!nt)nt=new ea,g[Ge]=nt;let qe=u.getCameraImage(Ge);nt.sourceTexture=qe}}}}for(let _e=0;_e<E.length;_e++){let we=x[_e],Ce=E[_e];if(we!==null&&Ce!==void 0)Ce.update(we,fe,l||r)}if(ee)ee(ie,fe);if(fe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:fe});p=null}let ue=new yu;ue.setAnimationLoop(xe),this.setAnimationLoop=function(ie){ee=ie},this.dispose=function(){}}}var dx=new st,Bu=new We;Bu.set(-1,0,0,0,1,0,0,0,1);function fx(e,t){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,fl(e)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,v,S,E){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),h(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),u(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),d(g,m),m.isMeshPhysicalMaterial)p(g,m,E)}else if(m.isMeshMatcapMaterial)r(g,m),_(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),T(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(a(g,m),m.isLineDashedMaterial)o(g,m)}else if(m.isPointsMaterial)l(g,m,v,S);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zt)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zt)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let v=t.get(m),{envMap:S,envMapRotation:E}=v;if(S){if(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Bu);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function a(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function d(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function p(g,m,v){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function _(g,m){if(m.matcap)g.matcap.value=m.matcap}function T(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function px(e,t,n,i){let s={},r={};function a(v,S){let E=S.program;i.uniformBlockBinding(v,E,s[v.id])}function o(v,S){let E=s[v.id];if(E===void 0)_(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",g);let x=S.program;i.updateUBOMapping(v,x);let w=t.render.frame;if(r[v.id]!==w)c(v),r[v.id]=w}function l(v){let S=e.createBuffer(),{__size:E,usage:x}=v;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,E,x),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],{uniforms:E,__cache:x}=v;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let w=0,f=E.length;w<f;w++){let y=E[w];if(Array.isArray(y))for(let R=0,P=y.length;R<P;R++)u(y[R],w,R,x);else u(y,w,0,x)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(v,S,E,x){if(d(v,S,E,x)===!0){let{__offset:w,value:f}=v;if(Array.isArray(f)){let y=0;for(let R=0;R<f.length;R++){let P=f[R],I=T(P,!0);h(P,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,v.__data)}}function h(v,S,E){if(typeof v==="number"||typeof v==="boolean")S[E]=v;else if(v.isMatrix3)S[E]=v.elements[0],S[E+1]=v.elements[1],S[E+2]=v.elements[2],S[E+3]=0,S[E+4]=v.elements[3],S[E+5]=v.elements[4],S[E+6]=v.elements[5],S[E+7]=0,S[E+8]=v.elements[6],S[E+9]=v.elements[7],S[E+10]=v.elements[8],S[E+11]=0;else if(ArrayBuffer.isView(v))S.set(v.subarray(0,S.length-E),E);else v.toArray(S,E)}function d(v,S,E,x){let w=v.value,f=S+"_"+E;if(Array.isArray(w)){if(x[f]===void 0)x[f]=[];let y=x[f],R=!1;for(let P=0;P<w.length;P++)if(p(w[P],y,P)===!0)R=!0;return R}return p(w,x,f)}function p(v,S,E){if(S[E]===void 0){if(typeof v==="number"||typeof v==="boolean")S[E]=v;else if(ArrayBuffer.isView(v))S[E]=v.slice();else S[E]=v.clone();return!0}else{let x=S[E];if(typeof v==="number"||typeof v==="boolean"){if(x!==v)return S[E]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function _(v){let S=v.uniforms,E=0,x=16;for(let f=0,y=S.length;f<y;f++){let R=Array.isArray(S[f])?S[f]:[S[f]];for(let P=0,I=R.length;P<I;P++){let L=R[P],N=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(S[f])||Array.isArray(L.value),O=E;for(let U=0,Q=N.length;U<Q;U++){let q=N[U],ee=T(q,C),xe=E%x,ue=xe%ee.boundary,ie=xe+ue;if(E+=ue,ie!==0&&x-ie<ee.storage)E+=x-ie;if(U===0)O=E;E+=ee.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((E-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let w=E%x;if(w>0)E+=x-w;return v.__size=E,v.__cache={},this}function T(v,S){let E={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")E.boundary=4,E.storage=4;else if(v.isVector2)E.boundary=8,E.storage=8;else if(v.isVector3||v.isColor)E.boundary=16,E.storage=12;else if(v.isVector4)E.boundary=16,E.storage=16;else if(v.isMatrix3)E.boundary=16,E.storage=48;else if(v.isMatrix4)E.boundary=16,E.storage=64;else if(v.isTexture)Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))E.boundary=16,E.storage=v.byteLength;else Oe("WebGLRenderer: Unsupported uniform value type.",v);if(S===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function g(v){let S=v.target;S.removeEventListener("dispose",g),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function gx(){if(An===null)An=new mn(mx,16,16,bi,sn),An.name="DFG_LUT",An.minFilter=At,An.magFilter=At,An.wrapS=Or,An.wrapT=Or,An.generateMipmaps=!1,An.needsUpdate=!0;return An}class Nl{constructor(e={}){let{canvas:t=zh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=d,T=new Set([vo,_o,xo]),g=new Set([pn,ei,Ls,yi,mo,go]),m=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,x=null,w=[],f=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,L=null,N=null,C=null;this._outputColorSpace=ti;let O=0,B=0,U=null,Q=-1,q=null,ee=new ct,xe=new ct,ue=null,ie=new Le(0),fe=0,{width:_e,height:we}=t,Ce=1,Te=null,Ke=null,He=new ct(0,0,_e,we),Ge=new ct(0,0,_e,we),nt=!1,qe=new mi,lt=new Kr,ht=!1,Ue=!1,je=new st,rt=new V,mt=new ct,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function qt(){return U===null?Ce:1}let k=n;function Yt(A,z){return t.getContext(A,z)}let it,Mt,Se,G,X,J,de,b,M,F,ne,te,j,he,H,re,ge,Re,D,Y,ce,pe,W;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Xc}`);if(t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ye,!1),k===null){if(k=Yt("webgl2",A),k===null)if(Yt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+A.message),A}function le(){if(it=new A0(k),it.init(),ce=new cx(k,it),Mt=new g0(k,it,e,ce),Se=new ox(k,it),Mt.reversedDepthBuffer&&h)Se.buffers.depth.setReversed(!0);L=k.createFramebuffer(),N=k.createFramebuffer(),C=k.createFramebuffer(),G=new I0(k),X=new Yg,J=new lx(k,it,Se,X,Mt,ce,G),de=new T0(R),b=new Cf(k),pe=new p0(k,b),M=new R0(k,b,G,pe),F=new L0(k,M,b,pe,G),Re=new P0(k,Mt,J),H=new x0(X),ne=new qg(R,de,it,Mt,pe,H),te=new fx(R,X),j=new Zg,he=new tx(it),ge=new f0(R,de,Se,F,p,o),re=new ax(R,F,Mt),W=new px(k,G,Mt,Se),D=new m0(k,it,G),Y=new C0(k,it,G),G.programs=ne.programs,R.capabilities=Mt,R.extensions=it,R.properties=X,R.renderLists=j,R.shadowMap=re,R.state=Se,R.info=G}if(_!==pn)y=new N0(_,t.width,t.height,a,i,s);let se=new Ou(R,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){if(A===void 0||A===Ce)return;Ce=A,this.setSize(_e,we,!1)},this.getSize=function(A){return A.set(_e,we)},this.setSize=function(A,z,ae=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(_e=A,we=z,t.width=Math.floor(A*Ce),t.height=Math.floor(z*Ce),ae===!0)t.style.width=A+"px",t.style.height=z+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(_e*Ce,we*Ce).floor()},this.setDrawingBufferSize=function(A,z,ae){if(_e=A,we=z,Ce=ae,t.width=Math.floor(A*ae),t.height=Math.floor(z*ae),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===pn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,z,ae,Z){if(A.isVector4)He.set(A.x,A.y,A.z,A.w);else He.set(A,z,ae,Z);Se.viewport(ee.copy(He).multiplyScalar(qt()).round())},this.getScissor=function(A){return A.copy(Ge)},this.setScissor=function(A,z,ae,Z){if(A.isVector4)Ge.set(A.x,A.y,A.z,A.w);else Ge.set(A,z,ae,Z);Se.scissor(xe.copy(Ge).multiplyScalar(qt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){Se.setScissorTest(nt=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){Ke=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,ae=!0){let Z=0;if(A){let K=!1;if(U!==null){let Me=U.texture.format;K=T.has(Me)}if(K){let Me=U.texture.type,Ie=g.has(Me),be=ge.getClearColor(),Ae=ge.getClearAlpha(),{r:Fe,g:ke,b:Ze}=be;if(Ie)m[0]=Fe,m[1]=ke,m[2]=Ze,m[3]=Ae,k.clearBufferuiv(k.COLOR,0,m);else v[0]=Fe,v[1]=ke,v[2]=Ze,v[3]=Ae,k.clearBufferiv(k.COLOR,0,v)}else Z|=k.COLOR_BUFFER_BIT}if(z)Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(ae)Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Z!==0)k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),y!==null)y.dispose();ge.dispose(),j.dispose(),he.dispose(),J.dispose(),X.dispose(),de.dispose(),F.dispose(),M.dispose(),pe.dispose(),W.dispose(),ne.dispose(),se.dispose(),se.removeEventListener("sessionstart",ec),se.removeEventListener("sessionend",tc),ri.stop()};function oe(A){A.preventDefault(),rl("WebGLRenderer: Context Lost."),P=!0}function ve(){rl("WebGLRenderer: Context Restored."),P=!1;let A=G.autoReset,z=re.enabled,ae=re.autoUpdate,Z=re.needsUpdate,K=re.type;le(),G.autoReset=A,re.enabled=z,re.autoUpdate=ae,re.needsUpdate=Z,re.type=K}function ye(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let z=A.target;z.removeEventListener("dispose",me),Be(z)}function Be(A){ft(A),X.remove(A)}function ft(A){let z=X.get(A).programs;if(z!==void 0){if(z.forEach(function(ae){ne.releaseProgram(ae)}),A.isShaderMaterial||A.isNodeMaterial)ne.releaseShaderCache(A)}}this.renderBufferDirect=function(A,z,ae,Z,K,Me){if(z===null)z=_t;let Ie=K.isMesh&&K.matrixWorld.determinantAffine()<0,be=Md(A,z,ae,Z,K);Se.setMaterial(Z,Ie);let Ae=ae.index,Fe=1;if(Z.wireframe===!0){if(Ae=M.getWireframeAttribute(ae),Ae===void 0)return;Fe=2}let ke=ae.drawRange,Ze=ae.attributes.position,De=ke.start*Fe,Ye=(ke.start+ke.count)*Fe;if(Me!==null)De=Math.max(De,Me.start*Fe),Ye=Math.min(Ye,(Me.start+Me.count)*Fe);if(Ae!==null)De=Math.max(De,0),Ye=Math.min(Ye,Ae.count);else if(Ze!==void 0&&Ze!==null)De=Math.max(De,0),Ye=Math.min(Ye,Ze.count);let bt=Ye-De;if(bt<0||bt===1/0)return;pe.setup(K,Z,be,ae,Ae);let pt,ut=D;if(Ae!==null)pt=b.get(Ae),ut=Y,ut.setIndex(pt);if(K.isMesh)if(Z.wireframe===!0)Se.setLineWidth(Z.wireframeLinewidth*qt()),ut.setMode(k.LINES);else ut.setMode(k.TRIANGLES);else if(K.isLine){let Lt=Z.linewidth;if(Lt===void 0)Lt=1;if(Se.setLineWidth(Lt*qt()),K.isLineSegments)ut.setMode(k.LINES);else if(K.isLineLoop)ut.setMode(k.LINE_LOOP);else ut.setMode(k.LINE_STRIP)}else if(K.isPoints)ut.setMode(k.POINTS);else if(K.isSprite)ut.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(!it.get("WEBGL_multi_draw")){let{_multiDrawStarts:Lt,_multiDrawCounts:Pe,_multiDrawCount:zt}=K,at=Ae?b.get(Ae).bytesPerElement:1,ai=X.get(Z).currentProgram.getUniforms();for(let Dt=0;Dt<zt;Dt++)ai.setValue(k,"_gl_DrawID",Dt),ut.render(Lt[Dt]/at,Pe[Dt])}else ut.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ut.renderInstances(De,bt,K.count);else if(ae.isInstancedBufferGeometry){let Lt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Pe=Math.min(ae.instanceCount,Lt);ut.renderInstances(De,bt,Pe)}else ut.render(De,bt)};function $t(A,z,ae,Z){if(I!==null&&A.isNodeMaterial)I.setObject(Z,A);if(ht===!0)H.setState(A,ae,!1);if(A.transparent===!0&&A.side===Ot&&A.forceSinglePass===!1)A.side=Zt,A.needsUpdate=!0,ps(A,z,Z),A.side=Qi,A.needsUpdate=!0,ps(A,z,Z),A.side=Ot;else ps(A,z,Z)}this.compile=function(A,z,ae=null){if(ae===null)ae=A;if(I!==null)I.renderStart(A,z,ae);if(x=he.get(ae),x.init(z),f.push(x),ae.traverseVisible(function(K){if(K.isLight&&K.layers.test(z.layers)){if(x.pushLight(K),K.castShadow)x.pushShadow(K)}}),A!==ae)A.traverseVisible(function(K){if(K.isLight&&K.layers.test(z.layers)){if(x.pushLight(K),K.castShadow)x.pushShadow(K)}});if(x.setupLights(),I!==null)I.updateLights(x.state.lightsArray);if(Ue=this.localClippingEnabled,ht=H.init(this.clippingPlanes,Ue),ht===!0)H.setGlobalState(this.clippingPlanes,z);if(I!==null)re.render(x.state.shadowsArray,ae,z);let Z=new Set;if(A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Me=K.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let be=Me[Ie];$t(be,ae,z,K),Z.add(be)}else $t(Me,ae,z,K),Z.add(Me)}),x=f.pop(),I!==null)I.renderEnd();return Z},this.compileAsync=function(A,z,ae=null){let Z=this.compile(A,z,ae);return new Promise((K)=>{function Me(){if(Z.forEach(function(Ie){let Ae=X.get(Ie).currentProgram;if(Ae===void 0||Ae.isReady())Z.delete(Ie)}),Z.size===0){K(A);return}setTimeout(Me,10)}if(it.get("KHR_parallel_shader_compile")!==null)Me();else setTimeout(Me,10)})};let wa=null;function vd(A){if(wa)wa(A)}function ec(){ri.stop()}function tc(){ri.start()}let ri=new yu;if(ri.setAnimationLoop(vd),typeof self<"u")ri.setContext(self);this.setAnimationLoop=function(A){wa=A,se.setAnimationLoop(A),A===null?ri.stop():ri.start()},se.addEventListener("sessionstart",ec),se.addEventListener("sessionend",tc),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I!==null)I.renderStart(A,z);let ae=se.enabled===!0&&se.isPresenting===!0,Z=y!==null&&(U===null||ae)&&y.begin(R,U);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(z.parent===null&&z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(se.enabled===!0&&se.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(se.cameraAutoUpdate===!0)se.updateCamera(z);z=se.getCamera()}if(A.isScene===!0)A.onBeforeRender(R,A,z,U);if(x=he.get(A,f.length),x.init(z),x.state.textureUnits=J.getTextureUnits(),f.push(x),je.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera)lt.setFromArrayCamera(z);else qe.setFromProjectionMatrix(je,sl,z.reversedDepth);if(Ue=this.localClippingEnabled,ht=H.init(this.clippingPlanes,Ue),E=j.get(A,w.length),E.init(),w.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();if(Ie!==null)Ta(Ie,z,-1/0,R.sortObjects)}if(Ta(A,z,0,R.sortObjects),E.finish(),I!==null)I.updateLights(x.state.lightsArray);if(R.sortObjects===!0)E.sort(Te,Ke);if(Et=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Et)ge.addToRenderList(E,A);if(this.info.autoReset===!0)this.info.reset();if(ht===!0)H.beginShadows();let K=x.state.shadowsArray;if(re.render(K,A,z),ht===!0)H.endShadows();if((Z&&y.hasRenderPass())===!1){let Ie=E.opaque,be=E.transmissive;if(x.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(be.length>0)for(let Fe=0,ke=Ae.length;Fe<ke;Fe++){let Ze=Ae[Fe];ic(Ie,be,A,Ze)}if(Et)ge.render(A);for(let Fe=0,ke=Ae.length;Fe<ke;Fe++){let Ze=Ae[Fe];nc(E,A,Ze,Ze.viewport)}}else{if(be.length>0)ic(Ie,be,A,z);if(Et)ge.render(A);nc(E,A,z)}}if(U!==null&&B===0)J.updateMultisampleRenderTarget(U),J.updateRenderTargetMipmap(U);if(Z)y.end(R);if(A.isScene===!0)A.onAfterRender(R,A,z);if(pe.resetDefaultState(),Q=-1,q=null,f.pop(),f.length>0){if(x=f[f.length-1],J.setTextureUnits(x.state.textureUnits),ht===!0)H.setGlobalState(R.clippingPlanes,x.state.camera)}else x=null;if(w.pop(),w.length>0)E=w[w.length-1];else E=null;if(I!==null)I.renderEnd()};function Ta(A,z,ae,Z){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(z)}else if(A.isLight){if(x.pushLight(A),A.castShadow)x.pushShadow(A)}else if(A.isSprite){let Ie=z.isArrayCamera?lt:qe;if(!A.frustumCulled||A.intersectsFrustum(Ie)){if(Z)mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(je);let be=F.update(A),Ae=A.material;if(Ae.visible)E.push(A,be,Ae,ae,mt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=z.isArrayCamera?lt:qe;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let be=F.update(A),Ae=A.material;if(Z){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();mt.copy(A.boundingSphere.center)}else{if(be.boundingSphere===null)be.computeBoundingSphere();mt.copy(be.boundingSphere.center)}mt.applyMatrix4(A.matrixWorld).applyMatrix4(je)}if(Array.isArray(Ae)){let Fe=be.groups;for(let ke=0,Ze=Fe.length;ke<Ze;ke++){let De=Fe[ke],Ye=Ae[De.materialIndex];if(Ye&&Ye.visible)E.push(A,be,Ye,ae,mt.z,De,z)}}else if(Ae.visible)E.push(A,be,Ae,ae,mt.z,null,z)}}}let Me=A.children;for(let Ie=0,be=Me.length;Ie<be;Ie++)Ta(Me[Ie],z,ae,Z)}function nc(A,z,ae,Z){let{opaque:K,transmissive:Me,transparent:Ie}=A;if(x.setupLightsView(ae),ht===!0)H.setGlobalState(R.clippingPlanes,ae);if(Z)Se.viewport(ee.copy(Z));if(K.length>0)Qs(K,z,ae);if(Me.length>0)Qs(Me,z,ae);if(Ie.length>0)Qs(Ie,z,ae);Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ic(A,z,ae,Z){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Z.id]===void 0){let De=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Z.id]=new rn(1,1,{generateMipmaps:!0,type:De?sn:pn,minFilter:En,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let Me=x.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||ee;Me.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();if(R.setRenderTarget(Me),R.getClearColor(ie),fe=R.getClearAlpha(),fe<1)R.setClearColor(16777215,.5);if(R.clear(),Et)ge.render(ae);let ke=R.toneMapping;R.toneMapping=Sn;let Ze=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(x.setupLightsView(Z),ht===!0)H.setGlobalState(R.clippingPlanes,Z);if(Qs(A,ae,Z),J.updateMultisampleRenderTarget(Me),J.updateRenderTargetMipmap(Me),it.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ye=0,bt=z.length;Ye<bt;Ye++){let pt=z[Ye],{object:ut,geometry:Lt,material:Pe,group:zt}=pt;if(Pe.side===Ot&&ut.layers.test(Z.layers)){let at=Pe.side;Pe.side=Zt,Pe.needsUpdate=!0,sc(ut,ae,Z,Lt,Pe,zt),Pe.side=at,Pe.needsUpdate=!0,De=!0}}if(De===!0)J.updateMultisampleRenderTarget(Me),J.updateRenderTargetMipmap(Me)}if(R.setRenderTarget(be,Ae,Fe),R.setClearColor(ie,fe),Ze!==void 0)Z.viewport=Ze;R.toneMapping=ke}function Qs(A,z,ae){let Z=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Me=A.length;K<Me;K++){let Ie=A[K],{object:be,geometry:Ae,group:Fe}=Ie,ke=Ie.material;if(ke.allowOverride===!0&&Z!==null)ke=Z;if(be.layers.test(ae.layers))sc(be,z,ae,Ae,ke,Fe)}}function sc(A,z,ae,Z,K,Me){if(I!==null&&K.isNodeMaterial)I.setObject(A,K);if(A.onBeforeRender(R,z,ae,Z,K,Me),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,z,ae,Z,A,Me),K.transparent===!0&&K.side===Ot&&K.forceSinglePass===!1)K.side=Zt,K.needsUpdate=!0,R.renderBufferDirect(ae,z,Z,K,A,Me),K.side=Qi,K.needsUpdate=!0,R.renderBufferDirect(ae,z,Z,K,A,Me),K.side=Ot;else R.renderBufferDirect(ae,z,Z,K,A,Me);A.onAfterRender(R,z,ae,Z,K,Me)}function rc(A){let z=0;for(let ae of A)if(ae.texture!==null)z++;return z}function ps(A,z,ae){if(z.isScene!==!0)z=_t;let Z=X.get(A),K=x.state.lights,Me=x.state.shadowsArray,Ie=K.state.version,be=ne.getParameters(A,K.state,Me,z,ae,x.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(be),Fe=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(Z.envMap=de.get(A.envMap||Z.environment,ke),Z.envMapRotation=Z.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Fe===void 0)A.addEventListener("dispose",me),Fe=new Map,Z.programs=Fe,Z.programVariants=new Map;let Ze=Fe.get(Ae);if(Ze!==void 0){if(Z.currentProgram===Ze&&Z.lightsStateVersion===Ie)return oc(A,be),Ze}else{if(be.uniforms=ne.getUniforms(A),I!==null&&A.isNodeMaterial)I.build(A,ae,be);A.onBeforeCompile(be,R),Ze=ne.acquireProgram(be,Ae),Fe.set(Ae,Ze),Z.uniforms=be.uniforms}let De=Z.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)De.clippingPlanes=H.uniform;if(oc(A,be),Z.needsLights=Sd(A),Z.lightsStateVersion=Ie,Z.needsLights)De.ambientLightColor.value=K.state.ambient,De.sunLights.value=K.state.sun,De.sunLightShadows.value=K.state.sunShadow,De.directionalLights.value=K.state.directional,De.directionalLightShadows.value=K.state.directionalShadow,De.spotLights.value=K.state.spot,De.spotLightShadows.value=K.state.spotShadow,De.rectAreaLights.value=K.state.rectArea,De.ltc_1.value=K.state.rectAreaLTC1,De.ltc_2.value=K.state.rectAreaLTC2,De.pointLights.value=K.state.point,De.pointLightShadows.value=K.state.pointShadow,De.hemisphereLights.value=K.state.hemi,De.sunShadowMatrix.value=K.state.sunShadowMatrix,De.sunShadowCascade.value=K.state.sunShadowCascade,De.directionalShadowMatrix.value=K.state.directionalShadowMatrix,De.spotLightMatrix.value=K.state.spotLightMatrix,De.spotLightMap.value=K.state.spotLightMap,De.pointShadowMatrix.value=K.state.pointShadowMatrix;return Z.numLightProbeGrids=rc(x.state.lightProbeGridArray),Z.currentProgram=Ze,Z.uniformsList=null,Ze}function yd(A,z,ae,Z,K){let Me=X.get(A),Ie=Me.currentProgram.id+","+Z+","+K,be=Me.programVariants.get(Ie);if(be===void 0)be=ps(A,z,ae),Me.programVariants.set(Ie,be);else Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=K;return be}function ac(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ys.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function oc(A,z){let ae=X.get(A);ae.outputColorSpace=z.outputColorSpace,ae.batching=z.batching,ae.batchingColor=z.batchingColor,ae.instancing=z.instancing,ae.instancingColor=z.instancingColor,ae.instancingMorph=z.instancingMorph,ae.skinning=z.skinning,ae.morphTargets=z.morphTargets,ae.morphNormals=z.morphNormals,ae.morphColors=z.morphColors,ae.morphTargetsCount=z.morphTargetsCount,ae.numClippingPlanes=z.numClippingPlanes,ae.numIntersection=z.numClipIntersection,ae.vertexAlphas=z.vertexAlphas,ae.vertexTangents=z.vertexTangents,ae.toneMapping=z.toneMapping}function Md(A,z,ae,Z,K){if(z.isScene!==!0)z=_t;J.resetTextureUnits();let Me=z.fog,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,be=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Je.workingColorSpace,Ae=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Fe=de.get(Z.envMap||Ie,Ae),ke=Z.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ze=!!ae.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),De=!!ae.morphAttributes.position,Ye=!!ae.morphAttributes.normal,bt=!!ae.morphAttributes.color,pt=Sn;if(Z.toneMapped){if(U===null||U.isXRRenderTarget===!0)pt=R.toneMapping}let ut=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Lt=ut!==void 0?ut.length:0,Pe=X.get(Z),zt=x.state.lights;if(ht===!0){if(Ue===!0||A!==q){let gt=A===q&&Z.id===Q;H.setState(Z,A,gt)}}let at=!1,ai=!1;if(Z.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==zt.state.version)at=!0;else if(K.isBatchedMesh&&Pe.batching===!1)at=!0;else if(!K.isBatchedMesh&&Pe.batching===!0)at=!0;else if(K.isBatchedMesh&&Pe.batchingColor===!0&&K._colorsTexture===null)at=!0;else if(K.isBatchedMesh&&Pe.batchingColor===!1&&K._colorsTexture!==null)at=!0;else if(K.isInstancedMesh&&Pe.instancing===!1)at=!0;else if(!K.isInstancedMesh&&Pe.instancing===!0)at=!0;else if(K.isSkinnedMesh&&Pe.skinning===!1)at=!0;else if(!K.isSkinnedMesh&&Pe.skinning===!0)at=!0;else if(K.isInstancedMesh&&Pe.instancingColor===!0&&K.instanceColor===null)at=!0;else if(K.isInstancedMesh&&Pe.instancingColor===!1&&K.instanceColor!==null)at=!0;else if(K.isInstancedMesh&&Pe.instancingMorph===!0&&K.morphTexture===null)at=!0;else if(K.isInstancedMesh&&Pe.instancingMorph===!1&&K.morphTexture!==null)at=!0;else if(Pe.envMap!==Fe)at=!0;else if(Z.fog===!0&&Pe.fog!==Me)at=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==H.numPlanes||Pe.numIntersection!==H.numIntersection))at=!0;else if(Pe.vertexAlphas!==ke)at=!0;else if(Pe.vertexTangents!==Ze)at=!0;else if(Pe.morphTargets!==De)at=!0;else if(Pe.morphNormals!==Ye)at=!0;else if(Pe.morphColors!==bt)at=!0;else if(Pe.morphTargetsCount!==Lt)at=!0;else if(Pe.numLightProbeGrids!==rc(x.state.lightProbeGridArray))at=!0;else if(Pe.outputColorSpace!==be||Pe.toneMapping!==pt)ai=!0}else at=!0,Pe.__version=Z.version;let Dt=Pe.currentProgram;if(at===!0||ai===!0){if(Dt=ai===!0?yd(Z,z,K,be,pt):ps(Z,z,K),I&&Z.isNodeMaterial)I.onUpdateProgram(Z,Dt,Pe)}let er=!1,Wn=!1,oi=!1,tt=Dt.getUniforms(),It=Pe.uniforms;if(Se.useProgram(Dt.program))er=!0,Wn=!0,oi=!0;if(Z.id!==Q)Q=Z.id,Wn=!0;if(er||q!==A){if(Se.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();tt.setValue(k,"projectionMatrix",A.projectionMatrix),tt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Tt=tt.map.cameraPosition;if(Tt!==void 0)Tt.setValue(k,rt.setFromMatrixPosition(A.matrixWorld));if(Mt.logarithmicDepthBuffer)tt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)tt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0);if(q!==A)q=A,Wn=!0,oi=!0}if(Pe.needsLights){if(zt.state.sunShadowMap.length>0)tt.setValue(k,"sunShadowMap",zt.state.sunShadowMap,J);if(zt.state.directionalShadowMap.length>0)tt.setValue(k,"directionalShadowMap",zt.state.directionalShadowMap,J);if(zt.state.spotShadowMap.length>0)tt.setValue(k,"spotShadowMap",zt.state.spotShadowMap,J);if(zt.state.pointShadowMap.length>0)tt.setValue(k,"pointShadowMap",zt.state.pointShadowMap,J)}if(K.isSkinnedMesh){tt.setOptional(k,K,"bindMatrix"),tt.setOptional(k,K,"bindMatrixInverse");let gt=K.skeleton;if(gt){if(gt.boneTexture===null)gt.computeBoneTexture();tt.setValue(k,"boneTexture",gt.boneTexture,J)}}if(K.isBatchedMesh){if(tt.setOptional(k,K,"batchingTexture"),tt.setValue(k,"batchingTexture",K._matricesTexture,J),tt.setOptional(k,K,"batchingIdTexture"),tt.setValue(k,"batchingIdTexture",K._indirectTexture,J),tt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null)tt.setValue(k,"batchingColorTexture",K._colorsTexture,J)}let on=ae.morphAttributes;if(on.position!==void 0||on.normal!==void 0||on.color!==void 0)Re.update(K,ae,Dt);if(Wn||Pe.receiveShadow!==K.receiveShadow)Pe.receiveShadow=K.receiveShadow,tt.setValue(k,"receiveShadow",K.receiveShadow);if((Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null)It.envMapIntensity.value=z.environmentIntensity;if(It.dfgLUT!==void 0)It.dfgLUT.value=gx();if(Wn){if(tt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights)bd(It,oi);if(Me&&Z.fog===!0)te.refreshFogUniforms(It,Me);if(te.refreshMaterialUniforms(It,Z,Ce,we,x.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let gt=S,Tt=0;for(let xn of x.state.lightProbeGridArray){if(xn.texture===null)continue;gt.textures[Tt]=xn.texture,gt.min[Tt]=xn.boundingBox.min,gt.max[Tt]=xn.boundingBox.max,gt.resolution[Tt]=xn.resolution,gt.intensity[Tt]=xn.intensity,Tt++}for(let xn in gt)gt[xn].length=Tt;It.probesSH.value=gt.textures,It.probesMin.value=gt.min,It.probesMax.value=gt.max,It.probesResolution.value=gt.resolution,It.probesIntensity.value=gt.intensity}Ys.upload(k,ac(Pe),It,J)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)Ys.upload(k,ac(Pe),It,J),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)tt.setValue(k,"center",K.center);if(tt.setValue(k,"modelViewMatrix",K.modelViewMatrix),tt.setValue(k,"normalMatrix",K.normalMatrix),tt.setValue(k,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let gt=Z.uniformsGroups;for(let Tt=0,xn=gt.length;Tt<xn;Tt++){let cc=gt[Tt];W.update(cc,Dt),W.bind(cc,Dt)}}return Dt}function bd(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Sd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,z,ae){let Z=X.get(A);if(Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;X.get(A.texture).__webglTexture=z,X.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ae,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let ae=X.get(A);ae.__webglFramebuffer=z,ae.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,ae=0){U=A,O=z,B=ae;let Z=null,K=!1,Me=!1;if(A){let be=X.get(A);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),ee.copy(A.viewport),xe.copy(A.scissor),ue=A.scissorTest,Se.viewport(ee),Se.scissor(xe),Se.setScissorTest(ue),Q=-1;return}else if(be.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(be.__hasExternalTextures)J.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(be.__boundDepthTexture!==ke){if(ke!==null&&X.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}let Ae=A.texture;if(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)Me=!0;let Fe=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Fe[z]))Z=Fe[z][ae];else Z=Fe[z];K=!0}else if(A.samples>0&&J.useMultisampledRTT(A)===!1)Z=X.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))Z=Fe[ae];else Z=Fe;ee.copy(A.viewport),xe.copy(A.scissor),ue=A.scissorTest}else ee.copy(He).multiplyScalar(Ce).round(),xe.copy(Ge).multiplyScalar(Ce).round(),ue=nt;if(ae!==0)Z=L;if(Se.bindFramebuffer(k.FRAMEBUFFER,Z))Se.drawBuffers(A,Z);if(Se.viewport(ee),Se.scissor(xe),Se.setScissorTest(ue),K){let be=X.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,ae)}else if(Me){let be=z;for(let Ae=0;Ae<A.textures.length;Ae++){let Fe=X.get(A.textures[Ae]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,ae,be)}}else if(A!==null&&ae!==0){let be=X.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,ae)}Q=-1};function lc(A){let z=X.get(A);if(z.__readFormat!==A.format||z.__readType!==A.type)z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Mt.textureFormatReadable(A.format),z.__typeReadable=Mt.textureTypeReadable(A.type);return z}if(this.readRenderTargetPixels=function(A,z,ae,Z,K,Me,Ie,be=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0)Ae=Ae[Ie];if(Array.isArray(Ae))Ae=Ae[0];if(Ae){let Fe=Se.getBoundFramebuffer(k.READ_FRAMEBUFFER);Se.bindFramebuffer(k.READ_FRAMEBUFFER,Ae);try{let ke=A.textures[be],{format:Ze,type:De}=ke;if(A.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ye=lc(ke);if(Ye.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(z>=0&&z<=A.width-Z&&(ae>=0&&ae<=A.height-K))k.readPixels(z,ae,Z,K,ce.convert(Ze),ce.convert(De),Me)}finally{Se.bindFramebuffer(k.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,z,ae,Z,K,Me,Ie,be=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0)Ae=Ae[Ie];if(Array.isArray(Ae))Ae=Ae[0];if(Ae)if(z>=0&&z<=A.width-Z&&(ae>=0&&ae<=A.height-K)){let Fe=Se.getBoundFramebuffer(k.READ_FRAMEBUFFER);Se.bindFramebuffer(k.READ_FRAMEBUFFER,Ae);let ke=A.textures[be],{format:Ze,type:De}=ke;if(A.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ye=lc(ke);if(Ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(z,ae,Z,K,ce.convert(Ze),ce.convert(De),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);let pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hh(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(bt),k.deleteSync(pt),Me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,ae=0){let Z=Math.pow(2,-ae),K=Math.floor(A.image.width*Z),Me=Math.floor(A.image.height*Z),Ie=z!==null?z.x:0,be=z!==null?z.y:0;J.setTexture2D(A,0),Se.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ae,0,0,Ie,be,K,Me),Se.unbindTexture()},this.copyTextureToTexture=function(A,z,ae=null,Z=null,K=0,Me=0){let Ie,be,Ae,Fe,ke,Ze,De,Ye,bt,pt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(ae!==null)Ie=ae.max.x-ae.min.x,be=ae.max.y-ae.min.y,Ae=ae.isBox3?ae.max.z-ae.min.z:1,Fe=ae.min.x,ke=ae.min.y,Ze=ae.isBox3?ae.min.z:0;else{let tt=Math.pow(2,-K);if(Ie=Math.floor(A.width*tt),be=Math.floor(A.height*tt),A.isDataArrayTexture)Ae=pt.depth;else if(A.isData3DTexture)Ae=Math.floor(pt.depth*tt);else Ae=1;Fe=0,ke=0,Ze=0}if(Z!==null)De=Z.x,Ye=Z.y,bt=Z.z;else De=0,Ye=0,bt=0;let ut=ce.convert(z.format),Lt=ce.convert(z.type),Pe;if(z.isData3DTexture)J.setTexture3D(z,0),Pe=k.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)J.setTexture2DArray(z,0),Pe=k.TEXTURE_2D_ARRAY;else J.setTexture2D(z,0),Pe=k.TEXTURE_2D;Se.activeTexture(k.TEXTURE0),Se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),Se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Se.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let zt=Se.getParameter(k.UNPACK_ROW_LENGTH),at=Se.getParameter(k.UNPACK_IMAGE_HEIGHT),ai=Se.getParameter(k.UNPACK_SKIP_PIXELS),Dt=Se.getParameter(k.UNPACK_SKIP_ROWS),er=Se.getParameter(k.UNPACK_SKIP_IMAGES);Se.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),Se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),Se.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),Se.pixelStorei(k.UNPACK_SKIP_ROWS,ke),Se.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);let Wn=A.isDataArrayTexture||A.isData3DTexture,oi=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let tt=X.get(A),It=X.get(z),on=X.get(tt.__renderTarget),gt=X.get(It.__renderTarget);Se.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Tt=0;Tt<Ae;Tt++){if(Wn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(A).__webglTexture,K,Ze+Tt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(z).__webglTexture,Me,bt+Tt);k.blitFramebuffer(Fe,ke,Fe+Ie,ke+be,De,Ye,De+Ie,Ye+be,k.DEPTH_BUFFER_BIT,k.NEAREST)}Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||X.has(A)){let tt=X.get(A),It=X.get(z);Se.bindFramebuffer(k.READ_FRAMEBUFFER,N),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,C);for(let on=0;on<Ae;on++){if(Wn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tt.__webglTexture,K,Ze+on);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tt.__webglTexture,K);if(oi)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,Me,bt+on);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,Me);if(K!==0)k.blitFramebuffer(Fe,ke,Fe+Ie,ke+be,De,Ye,De+Ie,Ye+be,k.COLOR_BUFFER_BIT,k.NEAREST);else if(oi)k.copyTexSubImage3D(Pe,Me,De,Ye,bt+on,Fe,ke,Ie,be);else k.copyTexSubImage2D(Pe,Me,De,Ye,Fe,ke,Ie,be)}Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(oi)if(A.isDataTexture||A.isData3DTexture)k.texSubImage3D(Pe,Me,De,Ye,bt,Ie,be,Ae,ut,Lt,pt.data);else if(z.isCompressedArrayTexture)k.compressedTexSubImage3D(Pe,Me,De,Ye,bt,pt.width,pt.height,Ae,ut,pt.data);else k.texSubImage3D(Pe,Me,De,Ye,bt,Ie,be,Ae,ut,Lt,pt);else if(A.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,Me,De,Ye,Ie,be,ut,Lt,pt.data);else if(A.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,Me,De,Ye,pt.width,pt.height,ut,pt.data);else k.texSubImage2D(k.TEXTURE_2D,Me,De,Ye,Ie,be,ut,Lt,pt);if(Se.pixelStorei(k.UNPACK_ROW_LENGTH,zt),Se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),Se.pixelStorei(k.UNPACK_SKIP_PIXELS,ai),Se.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),Se.pixelStorei(k.UNPACK_SKIP_IMAGES,er),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0)k.generateMipmap(Pe);Se.unbindTexture()},this.initRenderTarget=function(A){if(X.get(A).__webglFramebuffer===void 0)J.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)J.setTextureCube(A,0);else if(A.isData3DTexture)J.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)J.setTexture2DArray(A,0);else J.setTexture2D(A,0);Se.unbindTexture()},this.resetState=function(){O=0,B=0,U=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}async function xx(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let h=(c*a.width+u)*4,d=s+(c*t+u)*4;i[d]=l[h],i[d+1]=l[h+1],i[d+2]=l[h+2],i[d+3]=n?l[h+t*4]:255}}async function zu(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:S,value:E}=await o.read();if(S)break;if(l+E.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(E,l),l+=E.length,i(l/s.size*.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let c=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,h=0,d=()=>i(.7+ ++h/u*.3),p={},_=[];for(let S of["ground","big","small"]){let E=s.tex[S],x=S==="big"&&t?E.size/2:E.size,w=new Uint8Array(x*x*4*E.files.length),f=new is(w,x,x,E.files.length);f.colorSpace=ti,f.wrapS=f.wrapT=ts,f.magFilter=At,f.minFilter=En,f.generateMipmaps=!0,f.anisotropy=n,p[S]=f,E.files.forEach((y,R)=>_.push(()=>xx(new Blob([a.subarray(y[0],y[0]+y[1])],{type:"image/webp"}),x,S!=="ground",w,x*x*4*R).then(d)))}await Promise.all(Array.from({length:6},async()=>{for(let S=_.shift();S;S=_.shift())await S()}));for(let S of["ground","big","small"])p[S].needsUpdate=!0;let T={},g={},m=new DataView(c),v=s.stride;for(let[S,E]of Object.entries(s.models))if(T[S]=E.parts.map((x)=>{let w=x.v[1],f=new Uint16Array(w*4),y=new Int8Array(w*4),R=new Float32Array(w*2),P=new Uint8Array(w*4);for(let L=0;L<w;L++){let N=(x.v[0]+L)*v;for(let C=0;C<3;C++)f[L*4+C]=m.getUint16(N+C*2,!0),y[L*4+C]=m.getInt8(N+8+C);R[L*2]=Vs.fromHalfFloat(m.getUint16(N+12,!0)),R[L*2+1]=Vs.fromHalfFloat(m.getUint16(N+14,!0)),P[L*4]=m.getUint8(N+7),P[L*4+1]=m.getUint8(N+11),P[L*4+2]=m.getUint8(N+16),P[L*4+3]=m.getUint8(N+17)+4*Math.round(m.getUint8(N+6)/255*63)}let I=new xt;return I.setAttribute("position",new vt(f,4,!0)),I.setAttribute("normal",new vt(y,4,!0)),I.setAttribute("aUv",new vt(R,2)),I.setAttribute("aInf",new vt(P,4)),I.setIndex(new vt(new Uint16Array(c,s.off[1]+x.i[0]*2,x.i[1]).slice(),1)),{g:I,arr:x.arr}}),E.a&&E.bones){let x=E.a[1],w=E.bones*3,f=new mn(new Uint16Array(c,s.off[2]+E.a[0]*2,w*x*4).slice(),w,x,Vt,sn);f.needsUpdate=!0,g[S]=f}return{models:s.models,geo:T,bones:g,tex:p}}var et=null,Gn,xa,_a,$s,Ii=!1;try{Ii=localStorage.getItem("gw-mute")==="1"}catch{}var ku={};function va(){if(et){if(et.state==="suspended")et.resume();return}try{et=new AudioContext,Gn=et.createGain(),Gn.gain.value=Ii?0:.55,Gn.connect(et.destination),xa=et.createBuffer(1,et.sampleRate*2,et.sampleRate);let e=xa.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=et.createBufferSource(),n=et.createBiquadFilter(),i=et.createOscillator(),s=et.createGain();t.buffer=xa,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),_a=et.createGain(),_a.gain.value=0,t.connect(n).connect(_a).connect(Gn),t.start(),$s=et.createGain(),$s.gain.value=0,$s.connect(Gn)}catch{et=null}}var Hu=()=>et?.state==="running";function Gu(){if(Ii=!Ii,et)Gn.gain.value=Ii?0:.55;try{localStorage.setItem("gw-mute",Ii?"1":"0")}catch{}}function Wu(e,t){if(!et||et.state!=="running")return;if(_a.gain.setTargetAtTime(e*.5,et.currentTime,.8),$s.gain.setTargetAtTime(t,et.currentTime,.3),t>.1&&Math.random()<.16)yt(et.currentTime,.02+Math.random()*.03,.12+Math.random()*.12,1800+Math.random()*2600,4,$s)}function St(e,t,n,i,s="sine",r=e){let a=et.createOscillator(),o=et.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+.01),o.gain.exponentialRampToValueAtTime(8e-4,t+n),a.connect(o).connect(Gn),a.start(t),a.stop(t+n+.02)}function yt(e,t,n,i,s=1,r=Gn){let a=et.createBufferSource(),o=et.createBiquadFilter(),l=et.createGain();a.buffer=xa,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(8e-4,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+.02)}function Ul(e,t,n){let i=et.createOscillator(),s=et.createGain(),r=et.createOscillator(),a=et.createGain();i.type="triangle",i.frequency.setValueAtTime(t*.62,e),i.frequency.exponentialRampToValueAtTime(t,e+.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*.7,e+2),r.frequency.value=5.5,a.gain.value=t*.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+.4),s.gain.linearRampToValueAtTime(n*.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Gn),i.start(e),i.stop(e+2.2)}var Cn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>St(a,e+o*n,s,i,r)),_x={chop:.1,dig:.1,heal:.3,pick:.12,mine:.1,hit:.08,swing:.1,bite:.1,shot:.08,eat:.6};function Fl(e){if(!et||Ii||et.state!=="running")return;let t=et.currentTime+.005,n=.9+Math.random()*.2;if(t-(ku[e]??-9)<(_x[e]??.04))return;switch(ku[e]=t,e){case"chop":yt(t,.07,.35,900*n,2),St(170*n,t,.08,.22,"triangle",90);break;case"pick":yt(t,.12,.2,2600*n,1.5);break;case"mine":St(1500*n,t,.12,.09,"triangle",1350),yt(t,.04,.2,3200,3);break;case"dig":yt(t,.14,.3,480*n,1),St(120*n,t,.1,.16,"sine",70);break;case"idea":Cn(t,[523,659,880,1175],.1,.16,.8);break;case"heal":Cn(t,[440,554,659],.07,.1,.5);break;case"swing":yt(t,.12,.12,1500*n,1.2);break;case"hit":yt(t,.08,.4,600*n,1.5),St(130*n,t,.1,.3,"triangle",70);break;case"bite":St(190*n,t,.16,.13,"sawtooth",95),yt(t,.1,.18,800,1);break;case"hurt":St(240*n,t,.16,.2,"square",120);break;case"kill":St(280*n,t,.3,.16,"sawtooth",80);break;case"shot":yt(t,.16,.22,2600*n,1.4),St(420,t,.06,.1,"triangle",210);break;case"gone":yt(t,.5,.35,380,.7);break;case"eat":St(330,t,.05,.06,"triangle");break;case"feed":case"build":St(240*n,t,.08,.24,"square",130),yt(t,.05,.22,1500,2);break;case"crack":yt(t,.1,.35,700*n,2);break;case"crash":yt(t,.5,.6,420,.7),St(100,t,.4,.4,"sine",38);break;case"out":yt(t,.9,.3,3200,.8);break;case"open":Cn(t,[523,659,784],.08,.14,.5);break;case"upgrade":Cn(t,[392,523,659,784],.09,.15,.6),yt(t,.06,.2,3e3,3);break;case"up":Cn(t,[330,440,587],.09,.15,.5);break;case"down":Cn(t,[294,247,196],.16,.2,.5,"sawtooth");break;case"dawn":Cn(t,[294,370,440,587],.22,.12,1.4);break;case"lit":yt(t,1.2,.5,700,.6),Cn(t+.1,[262,330,392,523,659],.14,.2,1.5);break;case"storm":yt(t,2.4,.5,500,.6);break;case"howl":Ul(t,520,.13),Ul(t+.7,610,.09),Ul(t+1.3,450,.08);break;case"roar":St(110,t,1.3,.5,"sawtooth",46),St(83,t,1.4,.4,"square",38),yt(t,1.3,.5,320,.7);break;case"charge":St(150,t,.4,.2,"sawtooth",230);break;case"warn":St(196,t,.9,.2,"sawtooth",392);break;case"frost":yt(t,.45,.45,2600,1.2),St(1250,t,.3,.12,"triangle",420),St(90,t,.35,.4,"sine",40);break;case"spit":yt(t,.6,.35,900,.8);break;case"inhale":yt(t,1.1,.4,500,.6),St(120,t,1.1,.25,"sawtooth",260);break;case"flyby":yt(t,2.4,.55,260,.5),St(95,t+.6,1.8,.45,"sawtooth",52);break;case"stomp":St(70,t,.6,.8,"sine",28),yt(t,.5,.7,240,.7);break;case"won":Cn(t,[392,494,587,784,587,784,988],.17,.2,1.2);break;case"lost":Cn(t,[330,294,247,196],.35,.2,.9);break}}var ya=12,Ol=`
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
}`,Bl=`
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;function Vu(e,t,n,i,s){let r=e.models[t];return new Pt({side:Ot,uniforms:{...i,uLo:{value:new V(...r.lo)},uExt:{value:new V(r.hi[0]-r.lo[0],r.hi[1]-r.lo[1],r.hi[2]-r.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]}},vertexShader:`${Ol}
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
      ${Bl}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${s.build?"if (vBuild < 0.) discard;":""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${s.leaf?".34":".45"}) discard;
        mediump vec3 c = t.rgb;
        ${s.leaf?"c *= .45 + c;":"if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`})}function Xu(e,t,n,i,s){return new Pt({vertexColors:!0,uniforms:{...e,uHide:{value:t}},vertexShader:`${Ol}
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
      }`,fragmentShader:`varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${Bl}
void main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`})}function qu(){return new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60,vertexShader:"varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }"})}function Yu(e){let{data:t,width:n,height:i,depth:s}=e.tex.ground.image,r=n*i;return Array.from({length:s},(a,o)=>{let l=0,c=0,u=0,h=0;for(let d=0;d<r;d+=37,h++){let p=(o*r+d)*4;l+=t[p],c+=t[p+1],u+=t[p+2]}return new Le().setRGB(l/h/255,c/h/255,u/h/255,ti)})}function $u(e,t,n){let i=(s)=>(s.r+s.g+s.b)/3;return new Pt({uniforms:{...t,uGround:{value:e.tex.ground},uSlush:{value:n[6]??n[0]},uLum:{value:new Ve(i(n[0]),i(n[4]))}},vertexShader:`${Ol}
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
      ${Bl}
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
      }`})}function Zu(){if(/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent))return!0;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),/mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(n)}catch{return!0}}var zl=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function kl(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let R of e)for(let P of[R.a,R.b])for(let I=0;I<3;I++){let L=Math.max(...R.r)*(I===2?Math.max(1,R.wide??1):1)+s+i*2;o[I]=Math.min(o[I],P[I]-L),l[I]=Math.max(l[I],P[I]+L)}o[1]=Math.max(o[1],-i*2);let c=10,u=new Float64Array(n*c);e.forEach((R,P)=>{let I=R.wide??1,L=R.b[0]-R.a[0],N=R.b[1]-R.a[1],C=(R.b[2]-R.a[2])/I;u.set([...R.a,L,N,C,1/(L*L+N*N+C*C||1),R.r[0],R.r[1]-R.r[0],1/I],P*c)});let h=(R,P,I)=>{let L=1e9;for(let C=0;C<n;C++){let O=C*c,B=R-u[O],U=P-u[O+1],Q=(I-u[O+2])*u[O+9],q=u[O+3],ee=u[O+4],xe=u[O+5],ue=(B*q+U*ee+Q*xe)*u[O+6];ue=ue<0?0:ue>1?1:ue;let ie=B-q*ue,fe=U-ee*ue,_e=Q-xe*ue,we=Math.sqrt(ie*ie+fe*fe+_e*_e)-u[O+7]-u[O+8]*ue;if(a[C]=we,we<L)L=we}let N=0;for(let C=0;C<n;C++)if(a[C]-L<s*6)N+=Math.exp((L-a[C])/s);return L-s*(Math.log(N)-.2)+(r?r*zl(R*1.4,P*2.6,I*2.6):0)},d=[0,1,2].map((R)=>Math.ceil((l[R]-o[R])/i/4)*4+1),[p,_,T]=d,g=new Float32Array(p*_*T),m=(R,P,I)=>(I*_+P)*p+R;for(let R=0;R<T;R+=4)for(let P=0;P<_;P+=4)for(let I=0;I<p;I+=4){let L=h(o[0]+(I+1.5)*i,o[1]+(P+1.5)*i,o[2]+(R+1.5)*i),N=Math.abs(L)<i*4.2+r;for(let C=R;C<Math.min(T,R+4);C++)for(let O=P;O<Math.min(_,P+4);O++)for(let B=I;B<Math.min(p,I+4);B++)g[m(B,O,C)]=N?h(o[0]+B*i,o[1]+O*i,o[2]+C*i):L}let v={pos:[],nrm:[],col:[],part:[],idx:[]},S=new Int32Array(p*_*T).fill(-1),E=e.map((R)=>new Le(R.c)),x=new Le(t.belly??"#888"),w=new Le(t.back??"#888"),f=new Le;for(let R=0;R<T-1;R++)for(let P=0;P<_-1;P++)for(let I=0;I<p-1;I++){let L=0,N=0,C=0,O=0,B=(Ue)=>g[m(I+(Ue&1),P+(Ue>>1&1),R+(Ue>>2))];for(let Ue=0;Ue<8;Ue++)for(let je of[1,2,4]){if(Ue&je)continue;let rt=B(Ue),mt=B(Ue|je);if(rt<0===mt<0)continue;let _t=rt/(rt-mt);L+=(Ue&1)+(je===1?_t:0),N+=(Ue>>1&1)+(je===2?_t:0),C+=(Ue>>2)+(je===4?_t:0),O++}if(!O)continue;let U=o[0]+(I+L/O)*i,Q=o[1]+(P+N/O)*i,q=o[2]+(R+C/O)*i;S[m(I,P,R)]=v.pos.length/3,v.pos.push(U,Math.max(0,Q),q);let ee=0,xe=0,ue=0;for(let Ue=0;Ue<8;Ue++){let je=B(Ue);ee+=Ue&1?je:-je,xe+=Ue&2?je:-je,ue+=Ue&4?je:-je}let ie=Math.hypot(ee,xe,ue)||1;ee/=ie,xe/=ie,ue/=ie,v.nrm.push(ee,xe,ue),h(U,Q,q);let fe=0,_e=0,we=0,Ce=0,Te=0,Ke=-1,He=0,Ge=Math.min(...a),nt=new Map;for(let Ue=0;Ue<n;Ue++){let je=Math.exp((Ge-a[Ue])/(s*.8));if(je<.01)continue;fe+=je,_e+=E[Ue].r*je,we+=E[Ue].g*je,Ce+=E[Ue].b*je;let rt=e[Ue];if(!rt.part){Te+=je;continue}let mt=rt.part+"|"+rt.pivot.join(),_t=(nt.get(mt)??0)+je;if(nt.set(mt,_t),_t>He)He=_t,Ke=Ue}f.setRGB(_e/fe,we/fe,Ce/fe);let qe=Math.min(1,Te/fe+.35);f.lerp(w,Math.max(0,xe-.35)*.85*qe).lerp(x,Math.max(0,-xe-.1)*.8*qe);let lt=1+zl(U*3.1+2,Q*3.7,q*3.3)*.16+zl(U*.9,Q*1.3+1,q)*.14,ht=1-Math.max(0,-xe)*.22;if(v.col.push(f.r*lt*ht,f.g*lt*ht,f.b*lt*ht),Ke<0)v.part.push(0,0,0,0);else{let Ue=e[Ke];v.part.push(...Ue.pivot,Ue.part+.98*(He/(He+Te)))}}let y=(R,P,I,L,N)=>{if(R<0||P<0||I<0||L<0)return;if(N)v.idx.push(R,I,P,P,I,L);else v.idx.push(R,P,I,P,L,I)};for(let R=1;R<T-1;R++)for(let P=1;P<_-1;P++)for(let I=1;I<p-1;I++){let L=g[m(I,P,R)]<0;if(L!==g[m(I+1,P,R)]<0)y(S[m(I,P-1,R-1)],S[m(I,P,R-1)],S[m(I,P-1,R)],S[m(I,P,R)],!L);if(L!==g[m(I,P+1,R)]<0)y(S[m(I-1,P,R-1)],S[m(I,P,R-1)],S[m(I-1,P,R)],S[m(I,P,R)],L);if(L!==g[m(I,P,R+1)]<0)y(S[m(I-1,P-1,R)],S[m(I,P-1,R)],S[m(I-1,P,R)],S[m(I,P,R)],!L)}return v}function Zs(e,t,n){let i=Math.hypot(...n),s=n.map((u)=>u/i),r=[];for(let u=0;u<e.pos.length;u+=3){let h=[e.pos[u]-t[0],e.pos[u+1]-t[1],e.pos[u+2]-t[2]],d=h[0]*s[0]+h[1]*s[1]+h[2]*s[2];if(d<=0||e.nrm[u]*s[0]+e.nrm[u+1]*s[1]+e.nrm[u+2]*s[2]<.1)continue;r.push({off:Math.hypot(h[0]-s[0]*d,h[1]-s[1]*d,h[2]-s[2]*d),i:u})}r.sort((u,h)=>u.off-h.off);let a=0,o=0,l=[0,0,0];for(let{off:u,i:h}of r.slice(0,5)){let d=1/(u+.001),p=(e.pos[h]-t[0])*s[0]+(e.pos[h+1]-t[1])*s[1]+(e.pos[h+2]-t[2])*s[2];a+=p*d,o+=d;for(let _=0;_<3;_++)l[_]+=e.nrm[h+_]*d}let c=Math.hypot(...l)||1;return{p:[0,1,2].map((u)=>t[u]+s[u]*a/o),n:l.map((u)=>u/c)}}function Ju(){let t=new Float32Array(16384).fill(.5),n=new Uint8Array(65536),i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<2600;a++){let o=s()*128,l=s()*128,c=7+s()*14,u=s(),h=(s()-.5)*.5;for(let d=0;d<c;d++){let p=((l+d*h|0)&127)*128+((o+d|0)&127);t[p]+=(u-t[p])*.6*Math.sin(d/c*Math.PI)}}for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.floor(a/16),u=((o+c%2*8)%16-8)/8,h=a%16/16,d=Math.hypot(u,h*.9);n[l*4]=t[l]*255,n[l*4+1]=Math.max(0,Math.min(1,d>.98?.12:.35+(1-h)*.5+(1-Math.abs(u))*.12))*255,n[l*4+3]=255}let r=new mn(n,128,128,Vt);return r.wrapS=r.wrapT=ts,r.magFilter=At,r.minFilter=En,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Ma=new Le,Hl=new st,yx=new Jt,Ku=new Gt;class gn{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),c=new We;Ku.set(...r.rot??[0,0,0]),Hl.compose(new V(n,i,s),yx.setFromEuler(Ku),new V(...r.s??[1,1,1])),c.getNormalMatrix(Hl);let u=new V;Ma.set(t);let h=1,d=this.pos.length/3;for(let p=0;p<o.count;p++)this.idx.push(d+p);for(let p=0;p<o.count;p++){if(u.fromBufferAttribute(o,p).applyMatrix4(Hl),r.jitter&&p%3===0)h=1+Math.sin(p*12.9+n*7+s*3)*.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(Ma.r*h,Ma.g*h,Ma.b*h),this.mat.push(r.hide??0,r.glow??0),u.fromBufferAttribute(l,p).applyMatrix3(c).normalize(),this.nrm.push(u.x,u.y,u.z);let _=r.pivot??[0,0,0];this.part.push(_[0],_[1],_[2],r.part?r.part+.98:0)}return this}skin(e,t){let n=this.pos.length/3,i=e.pos.length/3;for(let s of e.idx)this.idx.push(n+s);for(let[s,r]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let a of r)s.push(a);for(let s=0;s<i;s++)this.mat.push(t,0);return this}sheet(e,t,n,i={}){let s=[];for(let a=0;a<e.length;a+=3){let[o,l,c]=[e[a],e[a+1],e[a+2]],u=l.map((p,_)=>p-o[_]),h=c.map((p,_)=>p-o[_]),d=(u[1]*h[2]-u[2]*h[1])*n[0]+(u[2]*h[0]-u[0]*h[2])*n[1]+(u[0]*h[1]-u[1]*h[0])*n[2];s.push(...o,...d<0?c:l,...d<0?l:c)}let r=new xt;return r.setAttribute("position",new Qe(s,3)),r.computeVertexNormals(),this.add(r,t,0,0,0,i)}thorn(e,t,n,i,s,r,a,o,l,c={},u=0){let h=new si(r,s,6,4),d=h.getAttribute("position");for(let p=0;p<d.count;p++){let _=d.getY(p)/s+.5;d.setX(p,d.getX(p)+o*_*_*s),d.setY(p,d.getY(p)+s/2)}return h.computeVertexNormals(),this.add(h,l,e,t,n,{...c,s:[1,1,a],rot:[u,0,i-Math.PI/2]})}rod(e,t,n,i,s,r={}){let a=new V(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=a.length(),l=new Gt().setFromQuaternion(new Jt().setFromUnitVectors(new V(0,1,0),a.divideScalar(o)));return this.add(new Ei(i,n,o,7,5),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[l.x,l.y,l.z]})}box(e,t,n,i,s,r,a,o){return this.add(new ii(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Ei(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new si(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new wi(e,e<.07?8:12,e<.07?6:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Bs(e,0),t,n,i,s,r)}build(){let e=new xt;return e.setAttribute("position",new Qe(this.pos,3)),e.setAttribute("color",new Qe(this.col,3)),e.setAttribute("aMat",new Qe(this.mat,2)),e.setAttribute("aPart",new Qe(this.part,4)),e.setAttribute("normal",new Qe(this.nrm,3)),e.setIndex(this.idx),e}}var Ea="#5e4128",Yl="#6f747c",ds="#e8eef7";function Mx(e){let t=e.len/2,n=[],i=e.top-e.chest,s=e.hip-e.rump,[r,a,o]=e.head,l=(d,p,_,T,g,m={})=>n.push({a:d,b:p,r:[_,T],c:g,...m});if(l([t*.82,i,0],[t*.1,i-.01,0],e.chest,e.chest*.95,e.fur,{wide:e.wide}),l([t*.1,i,0],[-t*.5,s+e.rump-e.waist,0],e.chest*.92,e.waist,e.fur,{wide:e.wide}),l([-t*.45,s,0],[-t*.9,s-.01,0],e.rump,e.rump*.88,e.fur,{wide:e.wide}),e.hump)l([t*.75,e.top-e.hump*.4,0],[t*.3,e.top-e.hump*.7,0],e.hump,e.hump*.8,e.back,{wide:.9});let c=[t*.8,i+e.chest*.3,0],u={part:3,pivot:c};l([t*.8,i+e.chest*.25,0],[r-o*.5,a-o*.1,0],e.neck[0],e.neck[1],e.fur,{...u,wide:e.neck[2]}),l([r-o*.2,a,0],[r+o*.45,a-o*.08,0],o,o*.82,e.fur,u),l([r+o*.6,a-o*.2,0],[r+o+e.snout,a-o*.42,0],o*.62,e.muzzle,e.face,u),l([r+o*.3,a-o*.6,0],[r+o*.8+e.snout*.8,a-o*.42-e.muzzle*.8,0],o*.45,e.muzzle*.62,e.belly,u);for(let d of[-1,1]){l([r+o*.15,a-o*.35,d*o*.55],[r+o*.5,a-o*.35,d*o*.4],o*.5,o*.35,e.fur,u);let p=d*e.stance,_=e.leg,T={part:d>0?1:2,pivot:[t*.72,i,e.top*.3]},g={part:d>0?2:1,pivot:[-t*.72,s,e.hip*.3]},m=e.bold??1;l([t*.68,i+e.chest*.25,p*.95],[t*.6,e.top*.5,p],_*2.5*m,_*1.5,e.fur,T),l([t*.6,e.top*.5,p],[t*.7,e.top*.25,p],_*1.4,_,e.legs,T),l([t*.7,e.top*.25,p],[t*.71,_*.9,p],_*.95,_*.9,e.legs,T),l([t*.71,_*.75,p],[t*.71+e.foot,_*.6,p],_*1.05,_*.8,e.legs,{...T,wide:1.15}),l([-t*.72,s+e.rump*.1,p*.9],[-t*.55,e.hip*.5,p],_*3.1*m,_*1.7,e.fur,g),l([-t*.55,e.hip*.5,p],[-t*.92,e.hip*.29,p],_*1.55,_*.95,e.legs,g),l([-t*.92,e.hip*.29,p],[-t*.84,_*.9,p],_*.95,_*.85,e.legs,g),l([-t*.84,_*.75,p],[-t*.84+e.foot,_*.6,p],_*1.05,_*.8,e.legs,{...g,wide:1.15})}let h={part:4,pivot:[-t*.9,s+e.rump*.5,0]};for(let d=1;d<e.tail.length;d++){let[p,_,T]=e.tail[d-1],[g,m,v]=e.tail[d];l([-t-p,_,0],[-t-g,m,0],T,v,d>1?e.dark:e.back,h)}return n}var Ks=(e)=>({x:e.head[0],y:e.head[1],r:e.head[2],o:{part:3,hide:e.hide*.5,pivot:[e.len*.4,e.top-e.chest*.7,0]}});function ju(e,t,n,i,s,r){let{p:a,n:o}=Zs(t,n,i),l=(f,y)=>f[0]*y[0]+f[1]*y[1]+f[2]*y[2],c=Math.cos(s.tilt??0),u=-Math.sin(s.tilt??0),h=[c,u,0],d=l(h,o),p=h.map((f,y)=>f-o[y]*d),_=Math.hypot(...p)||1,T=p.map((f)=>f/_),g=[o[1]*T[2]-o[2]*T[1],o[2]*T[0]-o[0]*T[2],o[0]*T[1]-o[1]*T[0]];if(g[1]<0)g=g.map((f)=>-f);let m=(f,y,R)=>[0,1,2].map((P)=>a[P]+T[P]*f+g[P]*y+o[P]*R),v=14,S=(f,y)=>[Math.cos(f)*s.long*y,Math.sign(Math.sin(f))*Math.abs(Math.sin(f))**1.25*s.high*y],E=(f,y,R,P,I=0,L=1,N=1,C=0,O=0,B=!1)=>{let U=[];for(let Q=0;Q<v;Q++){let q=(ee)=>{let xe=ee/v*6.2832,[ue,ie]=B?[Math.cos(xe)*s.high*f,Math.sin(xe)*s.high*f]:S(xe,f);return m(ue*L+C,ie*N+O,R)};U.push(m(C,O,y),q(Q),q(Q+1))}e.sheet(U,P,o,{...r,hide:0,glow:I})},x=s.high;if(E(1.32,x*.3,-x*.25,"#0c0a09"),E(1,x*.46,x*.16,s.white??s.iris,s.glow??0),s.white)E(.86,x*.5,x*.3,s.iris,s.glow??0,1,1,x*.1,0,!0);E(.52,x*.56,x*.44,"#060505",0,s.slit??1,1.25,x*.1,0,!0),E(.17,x*.66,x*.6,"#ffffff",.8,1,1,x*.42,x*.34,!0);let w=[];for(let f=0;f<8;f++){let y=f/8*3.1416,R=(f+1)/8*3.1416,P=(O,B,U,Q)=>{let[q,ee]=S(O,B);return m(q,ee-Q*Math.sin(O),U)},[I,L,N,C]=[P(y,1.12,x*.62,x*.22),P(R,1.12,x*.62,x*.22),P(y,1.75,-x*.2,0),P(R,1.75,-x*.2,0)];w.push(I,L,N,L,C,N)}e.sheet(w,s.lid,[o[0]+g[0],o[1]+g[1],o[2]+g[2]],r)}function us(e,t){let n=kl(Mx(e),{cell:e.cell,blend:e.cell*.72,shag:e.shag,belly:e.belly,back:e.back}),i=new gn().skin(n,e.hide),{x:s,y:r,r:a,o}=Ks(e),l=Zs(n,[s+a*.6,r-a*.3,0],[1,.04,0]).p,c=e.muzzle,u={...o,hide:0};i.ball(c*.72,"#171312",l[0]-c*.3,l[1]+c*.22,0,{...u,s:[.72,.62,1]});for(let h of[-1,1])i.ball(c*.17,"#000000",l[0]+c*.16,l[1]+c*.2,h*c*.32,{...u,s:[.6,1,.8]}),ju(i,n,[s+a*.28,r+a*.02,0],[.5,.42,h*(t.side??.85)],{...t,long:a*t.long,high:a*t.high,lid:e.back},o);return i}function Js(e,t,n,i,s,r=.1){let{x:a,y:o,r:l,o:c}=Ks(t);for(let u of[-1,1])if(s)e.cone(i,n,8,t.fur,a-l*.3,o+l*.75+n*.32,u*l*.55,{...c,s:[.55,1,1],rot:[u*.22,0,r]}),e.cone(i*.62,n*.75,6,t.belly,a-l*.3+i*.3,o+l*.75+n*.26,u*l*.57,{...c,s:[.5,1,1],rot:[u*.22,0,r]});else e.ball(i,t.fur,a-l*.25,o+l*.85,u*l*.72,{...c,s:[.55,n/i,1]}),e.ball(i*.6,t.dark,a-l*.25+i*.32,o+l*.85,u*l*.74,{...c,s:[.5,n/i,1]});return e}function bx(e){let{x:t,y:n,r:i,o:s}=Ks(ql);for(let r of[-1,1]){let a=(l,c=0)=>[t-i*.35-l*.42+c,n+i*.8+l,r*(i*.38+l*.16)],o={...s,rot:[r*.16,0,.4]};e.ball(.105,ql.fur,...a(.075),{...o,s:[.2,1,.36]}).ball(.08,"#c79c8b",...a(.075,.013),{...o,s:[.16,1,.3]}).ball(.028,"#2c2621",...a(.165),{...o,s:[.4,1,.75]})}return e}function Gl(e,t,n,i="#1d1916"){let s=t.len/2,r=t.leg;for(let a of[-1,1])for(let[o,l,c]of[[s*.71,a>0?1:2,[s*.72,t.top-t.chest,t.top*.3]],[-s*.84,a>0?2:1,[-s*.72,t.hip-t.rump,t.hip*.3]]])for(let u of[-1,0,1])e.cone(n*.3,n,5,i,o+t.foot+r*.75,n*.32,a*t.stance+u*r*.62,{part:l,pivot:c,rot:[0,0,-1.9]});return e}var Wl={fur:"#7f7e7d",dark:"#2f2f34",belly:"#cfcac0",back:"#34353b",legs:"#b0a899",face:"#a39d93",len:1,top:.84,hip:.81,chest:.2,waist:.135,rump:.155,wide:.8,neck:[.17,.12,.85],head:[.8,.98,.125],snout:.15,muzzle:.045,leg:.042,foot:.07,stance:.115,tail:[[-.06,.74,.05],[.14,.6,.085],[.3,.4,.075],[.36,.27,.025]],cell:.0377,shag:.016,hide:1},Sa={fur:"#54493f",dark:"#1f1a17",belly:"#6b5d50",back:"#332b26",legs:"#2a2420",face:"#71635a",len:1.02,top:.86,hip:.74,chest:.29,waist:.24,rump:.21,wide:.72,neck:[.24,.17,.8],head:[.8,.6,.165],snout:.22,muzzle:.07,leg:.044,foot:.045,stance:.13,tail:[[-.05,.6,.025],[.06,.48,.016],[.08,.36,.024]],hump:.13,cell:.0416,shag:.02,hide:1.2},ba={fur:"#4f4036",dark:"#241c18",belly:"#3a2f28",back:"#7b6857",legs:"#2f2620",face:"#94806c",len:1.5,top:1.24,hip:1.12,chest:.4,waist:.38,rump:.36,wide:.86,neck:[.32,.23,.9],head:[1.16,1.12,.23],snout:.17,muzzle:.085,leg:.105,foot:.15,stance:.24,tail:[[-.08,.86,.07],[.02,.8,.05]],hump:.22,cell:.065,shag:.026,hide:1.1,bold:.95},Vl={...ba,fur:"#b9c1cb",dark:"#5d6877",belly:"#8a95a5",back:"#e9eef4",legs:"#8b97a8",face:"#d3d9e0",shag:.036,hump:.27,chest:.43},Xl={fur:"#806a57",dark:"#43362c",belly:"#d8cbb8",back:"#5d4b3d",legs:"#6e5c4d",face:"#66564a",len:1,top:1.12,hip:1.1,chest:.205,waist:.17,rump:.175,wide:.78,neck:[.15,.085,.8],head:[.82,1.5,.095],snout:.15,muzzle:.042,leg:.033,foot:.035,stance:.105,tail:[[-.05,1,.04],[.05,.9,.035]],cell:.0351,shag:.006,hide:.7},ql={fur:"#b9ad9b",dark:"#6d6153",belly:"#f1ece2",back:"#94876f",legs:"#cfc5b4",face:"#c4b8a5",len:.36,top:.29,hip:.33,chest:.085,waist:.095,rump:.12,wide:.88,neck:[.07,.055,.9],head:[.27,.37,.068],snout:.02,muzzle:.03,leg:.019,foot:.05,stance:.055,tail:[[-.02,.2,.035],[.02,.24,.045]],cell:.01755,shag:.004,hide:.8};function Sx(e){let{x:t,y:n,r:i,o:s}=Ks(Sa),r={...s,hide:0};for(let a of[-1,1])e.cone(.024,.15,6,"#efe6cf",t+i+.13,n-.05,a*.095,{...r,rot:[a*.45,0,-.15]});for(let a=0;a<17;a++){let o=a/16;e.cone(.028,.15-o*.06,4,Sa.dark,.5-o*.85,.93-o*.17,(a%2-.5)*.04,{rot:[(a%2-.5)*.5,0,.75]})}return e}function Ex(e){let{x:t,y:n,r:i,o:s}=Ks(Xl),r={...s,hide:0};for(let l of[-1,1]){let c=(h,d,p)=>[t-i*.3+h,n+i*.8+d,l*(i*.4+p)],u=[c(0,0,0),c(-.1,.17,.12),c(-.1,.38,.22),c(.02,.58,.24)];for(let h=1;h<4;h++)e.rod(u[h-1],u[h],.026-h*.004,.022-h*.004,"#a98f68",r);for(let[h,d]of[[c(0,.03,.02),c(.15,.12,.05)],[c(-.1,.18,.12),c(.08,.3,.16)],[c(-.1,.38,.22),c(-.17,.56,.27)]])e.rod(h,d,.015,.004,"#e0d0ae",r)}return e}function wx(e){for(let t=0;t<22;t++){let n=t/21,i=.72-n*1.4,s=t%3-1;e.cone(.05,.26+t*7%5*.06,5,t%2?"#bfe6ff":"#8fd0ff",i,1.3-n*.16-Math.abs(s)*.07,s*.2,{rot:[s*.6,0,.55],glow:.35})}return e}function Tx(){let o=[],l=(v,S,E={})=>{for(let x=1;x<v.length;x++)o.push({a:v[x-1].slice(0,3),b:v[x].slice(0,3),r:[v[x-1][3],v[x][3]],c:S,...E})},c={part:8,pivot:[.8,2,0]},u={part:9,pivot:[-1.05,1.25,0]},h=[[.72,1.78,0,.55],[.2,1.62,0,.52],[-.4,1.42,0,.42],[-.95,1.32,0,.42]];l(h,"#b4c6d4",{wide:.88}),o.push({a:[.85,1.62,0],b:[.45,1.36,0],r:[.46,.42],c:"#b4c6d4",wide:.85});let d=[[.82,2,0,.44],[1.12,2.46,0,.33],[1.16,2.92,0,.265],[1.2,3.34,0,.235],[1.42,3.62,0,.22]],p=[[-1,1.26,0,.38],[-1.6,.86,.06,.3],[-2.2,.48,.26,.225],[-2.8,.26,.66,.17],[-3.2,.2,1.22,.125],[-3.25,.22,1.85,.085],[-2.9,.3,2.35,.04]];l(d,"#b4c6d4",c),l(p,"#b4c6d4",u),l([[1.42,3.62,0,.23],[1.68,3.58,0,.2]],"#b4c6d4",c),l([[1.72,3.56,0,.165],[2.12,3.42,0,.115]],"#b4c6d4",{...c,wide:1.15}),l([[1.6,3.4,0,.14],[2.02,3.22,0,.065]],"#b4c6d4",{...c,wide:1.2});for(let v of[-1,1]){l([[1.58,3.74,v*.15,.075],[1.86,3.62,v*.14,.05]],"#86a3b9",c),l([[1.45,3.5,v*.16,.11],[1.66,3.42,v*.14,.08]],"#b4c6d4",c),o.push({a:[2.1,3.48,v*.075],b:[2.16,3.47,v*.075],r:[.055,.045],c:"#b4c6d4",...c});let S={part:7,pivot:[.6,1.6,0]},E={part:7,pivot:[-.8,1.35,0]},x=(w,f,y="#b4c6d4")=>l(w.map(([R,P,I,L])=>[R,P,v*I,L]),y,f);x([[.62,1.72,.4,.34],[.5,1.2,.54,.235]],S),x([[.5,1.2,.54,.215],[.66,.66,.55,.15],[.7,.2,.55,.135]],S),x([[-.82,1.32,.36,.46],[-.52,.86,.56,.3]],E),x([[-.5,.82,.57,.26],[-.98,.46,.57,.15],[-.86,.17,.57,.13]],E);for(let[w,f]of[[.7,S],[-.84,E]])for(let y of[-1,0,1])x([[w,.14,.555,.13],[w+.32-Math.abs(y)*.05,.1,.555+y*.15,.085]],f)}let _=kl(o,{cell:.078,blend:.045,belly:"#e9f0f4",back:"#86a3b9"}),T=new gn().skin(_,-1),g=(v,S)=>{let E=Math.min(.9999,S)*(v.length-1),x=Math.floor(E),w=E-x,f=v[x],y=v[x+1];return{p:f.map((P,I)=>P+(y[I]-P)*w),a:Math.atan2(y[1]-f[1],y[0]-f[0]),yaw:Math.atan2(y[2]-f[2],y[0]-f[0])}},m=(v,S,E,x,w,f)=>{for(let y=0;y<S;y++){let R=(y+.5)/S,{p:P,a:I}=g(v,R),L=f.part?I-Math.PI/2:E+(x-E)*R,N=Zs(_,[P[0],P[1],0],[Math.cos(L),Math.sin(L),0]).p,C=P[3]*w;if(f.part&&N[0]>P[0]+P[3]*1.35)continue;T.ball(C,y%2?"#d9e4eb":"#e9f0f4",N[0]-Math.cos(L)*C*.2,N[1]-Math.sin(L)*C*.2,0,{...f,s:[.3,.5,1],rot:[0,0,L+.22]})}};m(d.slice(0,4),10,0,0,.7,c),m([[.7,2,0,.44],[.6,1.78,0,.5],[.3,1.62,0,.5],[-.2,1.5,0,.44],[-.6,1.42,0,.36]],13,-.05,-1.65,.72,{});for(let v=0;v<9;v++){let{p:S,a:E}=g(d,(v+.4)/9),x=E+Math.PI/2,w=.3+Math.sin(v/9*3)*.12;T.thorn(S[0]+Math.cos(x)*S[3]*.85,S[1]+Math.sin(x)*S[3]*.85,0,x+.5,w,w*.34,.32,.35,"#46708f",c)}for(let v=0;v<9;v++){let{p:S,a:E}=g(h,(v+.3)/9),x=E-Math.PI/2;T.thorn(S[0]+Math.cos(x)*S[3]*.9,S[1]+Math.sin(x)*S[3]*.9,0,x+.45,.36,.13,.32,.4,"#46708f")}for(let v=0;v<17;v++){let{p:S,yaw:E}=g(p,(v+.3)/17),x=.32-v*.012;T.thorn(S[0],S[1]+S[3]*.82,S[2],Math.PI/2+.5*-Math.cos(E),x,x*.36,.34,.3,"#46708f",u,-.5*Math.sin(E))}for(let v of[-.6,0,.6])T.add(new si(.1,.55,4),"#46708f",-2.72+Math.abs(v)*-.05,.36+v*.16,2.6,{...u,s:[.35,1,1],rot:[1.35-v*.7,.5,0]});for(let v of[-1,1]){let S=(P,I,L)=>{for(let N=1;N<P.length;N++){let C=I*(1-(N-1)/(P.length-1))+.004,O=[P[N-1][0],P[N-1][1],v*P[N-1][2]];T.rod(O,[P[N][0],P[N][1],v*P[N][2]],C,I*(1-N/(P.length-1))+.004,L,c).add(new wi(C,7,5),L,O[0],O[1],O[2],c)}};S([[1.48,3.78,.13],[1.24,3.94,.2],[.98,4,.27],[.76,4.14,.3],[.64,4.36,.29]],.085,"#e6e0cf"),S([[1.42,3.66,.2],[1.2,3.72,.32],[.98,3.86,.4]],.05,"#e6e0cf"),[[1.4,3.6,.42,.1],[1.38,3.48,.38,-.25],[1.42,3.36,.32,-.6],[1.5,3.28,.22,-.95]].forEach(([P,I,L,N])=>{let C=Zs(_,[P+.08,I,0],[-.25,0,v]).p,O=[C[0]+.05,C[1],C[2]-v*.04],B=[P-Math.cos(N)*L,I+Math.sin(N)*L+.08,O[2]+v*L*.55],U=[(P+B[0])/2+.03,(I+B[1])/2+.11,(O[2]+B[2])/2],Q=[(P+B[0])/2-.02,(I+B[1])/2-.09,(O[2]+B[2])/2];for(let q of[[.4,.3,v],[-.4,-.3,-v]])T.sheet([O,U,B,O,B,Q],"#46708f",q,c)});for(let P=0;P<3;P++)T.thorn(1.9-P*.13,3.58+P*.045,v*.05,1.9,.11+P*.03,.035,.6,.3,"#e6e0cf",c);T.ball(.022,"#16222c",2.2,3.485,v*.085,{...c,s:[.8,.7,1]});for(let[P,I,L,N]of[[2.12,3.33,.1,.12],[1.98,3.35,.125,.08],[1.86,3.38,.14,.07],[1.75,3.4,.145,.06]])T.cone(.022,N,5,"#fbf8ef",P,I-N*.4,v*L,{...c,rot:[Math.PI,0,.12]});T.cone(.02,.1,5,"#fbf8ef",2,3.31,v*.075,c),ju(T,_,[1.66,3.55,0],[.42,.2,v],{iris:"#8fe0ff",long:.085,high:.05,tilt:.35,slit:.35,glow:.9,lid:"#4f7391"},{...c,hide:-1}),T.thorn(.36,1.22,v*.62,2.7,.3,.07,.6,-.2,"#46708f",{part:7,pivot:[.6,1.6,0]}).thorn(-1.08,.5,v*.6,2.7,.26,.06,.6,-.2,"#46708f",{part:7,pivot:[-.8,1.35,0]});for(let[P,I,L]of[[.7,.6,1.6],[-.84,-.8,1.35]])for(let N of[-1,0,1])T.thorn(P+.37-Math.abs(N)*.05,.13,v*.555+N*.165,.05,.2,.05,.8,-.35,"#2b3a46",{part:7,pivot:[I,L,0]});let E={part:v>0?5:6,pivot:[.35,2.05,v*.32]},x=(P,I,L)=>[.35+P,2.05+I,v*(.32+L)],w=x(-.5,.16,1.05),f=x(.3,.3,2.2),y=[x(-.15,.2,4.35),x(-1.05,.12,4),x(-1.8,.06,3.25),x(-2.2,0,2.3),x(-2.2,-.05,1.25),x(-1.65,-.2,.05)];T.rod(x(.05,-.05,-.12),w,.19,.1,"#b4c6d4",{...E,hide:-1}).rod(w,f,.115,.075,"#b4c6d4",{...E,hide:-1}).ball(.115,"#b4c6d4",...w,{...E,hide:-1}).ball(.095,"#b4c6d4",...f,{...E,hide:-1}),T.thorn(f[0]+.03,f[1]+.05,f[2],.7,.32,.055,.8,-.4,"#e6e0cf",E),y.slice(0,5).forEach((P)=>{T.rod(f,P,.055,.014,"#86a3b9",E),T.cone(.022,.13,5,"#e6e0cf",P[0]-.03,P[1],P[2]+v*.03,{...E,rot:[v*1.1,0,.8]})});let R=(P,I,L,N=1)=>{let B=(U,Q)=>{let q=U/5,ee=Q/6,xe=1-.17*N*Math.sin(ee*Math.PI)*q;return[0,1,2].map((ue)=>P[ue]+(I[ue]+(L[ue]-I[ue])*ee-P[ue])*q*xe-(ue===1?Math.sin(ee*Math.PI)*q*.13*N:0))};for(let U=0;U<5;U++){let Q=[];for(let ee=0;ee<6;ee++){let[xe,ue,ie,fe]=[B(U,ee),B(U+1,ee),B(U,ee+1),B(U+1,ee+1)];Q.push(xe,ue,ie,ue,fe,ie)}let q="#"+new Le("#3f6885").lerp(new Le("#8fb6cd"),N?U/4:.25).getHexString();for(let ee of[1,-1])T.sheet(Q,q,[0,ee,0],{...E,hide:.35})}};for(let P=0;P<5;P++)R(f,y[P],y[P+1]);R(y[5],f,w,0),R(y[5],w,x(0,0,0),0)}return T}var Qu={hare:()=>bx(us(ql,{iris:"#2f1d12",long:.27,high:.2,side:1.3})),deer:()=>Ex(Js(us(Xl,{iris:"#2b1a10",long:.3,high:.21,side:1.3}),Xl,.2,.06,!0,.5)),wolf:()=>Gl(Js(us(Wl,{iris:"#c98a34",long:.23,high:.125,tilt:.4,glow:.25}),Wl,.2,.075,!0),Wl,.05),boar:()=>Sx(Js(us(Sa,{iris:"#4a3322",long:.17,high:.11,tilt:.2,side:1.1}),Sa,.18,.08,!0,.5)),bear:()=>Gl(Js(us(ba,{iris:"#5c4028",long:.16,high:.105,tilt:.25}),ba,.1,.1,!1),ba,.1),boss:()=>wx(Gl(Js(us(Vl,{iris:"#58c8ff",long:.19,high:.115,tilt:.45,glow:.8}),Vl,.1,.1,!1),Vl,.13)),dragon:Tx};function ed(){let e=new gn;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(.13+t%3*.02,Yl,Math.cos(n)*.52,.07,Math.sin(n)*.52,{rot:[t,t*2,0],jitter:.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(.055,.075,.72,7,Ea,Math.cos(n)*.17,.27,Math.sin(n)*.17,{rot:[Math.sin(n)*.75,0,-Math.cos(n)*-.75],jitter:.25})}return e.ball(.3,"#2a1a12",0,.03,0,{s:[1.3,.25,1.3]})}function td(){let e=new gn;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*.5)/7*6.283,s=.48-t*.045;e.box(.44-t*.03,.27,.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,.14+t*.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:.35})}e.cyl(.36,.5,1.4,12,"#50555d",0,.7,0),e.cyl(.62,.36,.34,10,"#3c332c",0,1.52,0).cyl(.66,.66,.07,10,"#8a6a3a",0,1.7,0).ball(.5,"#1c1512",0,1.66,0,{s:[1,.25,1]});for(let t=0;t<6;t++)e.cyl(.05,.06,.8,6,Ea,Math.cos(t*1.05)*.2,1.8,Math.sin(t*1.05)*.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:.2});for(let t=0;t<4;t++)e.ball(.16,ds,Math.cos(t*1.57+.4)*.62,.05,Math.sin(t*1.57+.4)*.62,{s:[1.6,.6,1.6]});return e}function $l(e){let t=new gn().box(.74,.36,.48,"#6b4526",0,.2,0,{jitter:.2});for(let i of[-.27,.27])t.box(.08,.38,.5,"#8b8f97",i,.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(.76,.13,.5,"#7d5330",0,e?.56:.44,e?-.3:0,{...n,jitter:.2}),e)return t.box(.64,.02,.38,"#1b120b",0,.385,0);return t.box(.1,.14,.05,"#d9a94a",0,.36,.26,{glow:.5}).box(.7,.05,.42,ds,0,.525,-.02)}function nd(){let e=new gn,i=Math.PI/4;for(let h=1;h<9;h++){let d=i+h/9*6.283;e.rock(.19,Yl,Math.cos(d)*.52,.12,Math.sin(d)*.52,{rot:[h,h*2,0],s:[1.15,.9,1.15],jitter:.3})}e.cyl(.54,.58,.2,14,"#565a62",0,.1,0),e.ball(.56,"#7a5642",0,.36,0,{s:[1,1.1,1],jitter:.14}).ball(.3,"#8a6650",-.06,.8,-.06,{s:[1,.55,1]}),e.cyl(.11,.17,.42,9,"#5c3e2f",-.16,1.02,-.2,{jitter:.15}).cyl(.15,.13,.08,9,"#7a5642",-.16,1.25,-.2).cyl(.09,.09,.02,9,"#160d09",-.16,1.295,-.2);let s=(h,d)=>[Math.SQRT1_2*(d+h),Math.SQRT1_2*(d-h)],[r,a]=s(0,.46),[o,l]=s(0,.58),[c,u]=s(0,.66);e.ball(.25,"#1a0d08",r,.4,a,{s:[1,1.05,.62],rot:[0,i,0]}).ball(.16,"#ff7a1e",o,.27,l,{s:[1.1,.55,.5],rot:[0,i,0],glow:.9});for(let h=0;h<=6;h++){let d=h/6*Math.PI,[p,_]=s(Math.cos(d)*.29,.53);e.box(.13,.14,.2,h%2?"#7b808a":"#62676f",p,.36+Math.sin(d)*.3,_,{rot:[0,i,d],jitter:.2})}return e.box(.62,.1,.24,"#6a6f78",c,.13,u,{rot:[0,i,0],jitter:.15})}function id(){let e=new gn;for(let n=0;n<8;n++){let i=n/8*6.283+.2,s=Math.cos(i),r=Math.sin(i),a=n%2?.56:.48,o=n%2?.62:.86;e.rod([-s*.12,.02,-r*.12],[s*a,o,r*a],.06,.045,Ea,{jitter:.25}),e.rod([s*a,o,r*a],[s*(a+.13),o+.17,r*(a+.13)],.045,.004,"#d9b98a")}e.cyl(.15,.17,.12,8,"#9c7a4e",0,.24,0);for(let n=0;n<5;n++)e.rock(.12,Yl,Math.cos(n*1.257)*.26,.06,Math.sin(n*1.257)*.26,{rot:[n,n,0],jitter:.3});return e}function sd(){let e=new gn;e.box(1.06,.34,.98,"#5a3f31",0,.14,0,{jitter:.12}).box(1,.66,.84,"#76543f",0,.6,0,{jitter:.12});for(let t=0;t<3;t++)for(let n of[-.26,.26])for(let i of[-.43,.43])e.box(.46,.15,.06,t%2?"#85614a":"#694835",n+(t%2?.06:-.03),.4+t*.2,i,{jitter:.25});for(let t of[-.38,.38])for(let n of[-.3,.3])e.cyl(.055,.065,1.25,7,Ea,t,.6,n,{jitter:.2});return e.ball(.3,ds,-.16,.92,.06,{s:[1.1,.25,.9]}).ball(.2,ds,.28,.92,-.14,{s:[1,.25,1]})}function rd(){let e=new gn,t=["#7d4f39","#68402e","#8d5f47"];for(let[n,i,s,r]of[[0,0,.42,0],[.3,.2,.28,1],[-.3,.16,.3,2],[.06,-.32,.28,1],[-.22,-.24,.22,0]])e.ball(s,t[r],n,s*.2,i,{s:[1,.72,1],jitter:.2});return e.box(.2,.14,.17,t[2],.44,.07,-.2,{rot:[0,.5,0],jitter:.25}).box(.17,.13,.16,t[0],.42,.2,-.17,{rot:[0,1.1,.1],jitter:.25}),e.ball(.2,ds,-.3,.24,.12,{s:[1,.3,1]}).ball(.16,ds,.05,.32,-.12,{s:[1.2,.25,1]})}var hd=`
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
`,ud="{ vec3 pp = position; animate(pp, objectNormal); }",dd="vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();",Ax="{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }",Jl=`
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
}`,fd=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function ad(e,t,n,i,s,r){let a=r?new os({side:Ot}):new ks({color:"#ffffff",specular:new Le(s.shine,s.shine,s.shine),shininess:34,side:Ot}),o=e.models[t],l={uLo:{value:new V(...o.lo)},uExt:{value:new V(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
      ${r?"":fd}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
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
`+Jl)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class pd{name;cap;n=0;meshes=[];mat4;team;anim;looks=[];constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new nn(new Float32Array(n*3),3),this.anim=new nn(new Float32Array(n*4),4),this.mat4=new nn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o={full:ad(e,t,r.arr,i,s,!1),lite:Vu(e,t,r.arr,i,s)};this.looks.push(o);let l=new ss(a,o.full,1);l.instanceMatrix=this.mat4,l.customDepthMaterial=ad(e,t,r.arr,i,s,!0),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.count=0,this.meshes.push(l)}}setLite(e){this.meshes.forEach((t,n)=>{t.material=this.looks[n][e?"lite":"full"]})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,u=s,h=s){if(this.n>=this.cap)return;let d=this.mat4.array,p=this.n*16,_=Math.cos(i)*s,T=Math.sin(i)*s;d[p]=_/s*h,d[p+1]=0,d[p+2]=-T/s*h,d[p+3]=0,d[p+4]=0,d[p+5]=u,d[p+6]=0,d[p+7]=0,d[p+8]=T,d[p+9]=0,d[p+10]=_,d[p+11]=0,d[p+12]=e,d[p+13]=t,d[p+14]=n,d[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var md=Ju();function od(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uHide:{value:md}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+hd).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":ud)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+dd).replace("#include <color_vertex>",`vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <color_fragment>",`#include <color_fragment>
`+Ax).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Jl)},e.customProgramCacheKey=()=>JSON.stringify(n)}class gd{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new nn(new Float32Array(t*3),3),this.anim=new nn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new ss(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,h=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,p=this.n*16,_=Math.cos(i),T=Math.sin(i),g=Math.cos(h),m=Math.sin(h);d[p]=_*g*s,d[p+1]=m*s,d[p+2]=-T*g*s,d[p+3]=0,d[p+4]=-_*m*u,d[p+5]=g*u,d[p+6]=T*m*u,d[p+7]=0,d[p+8]=T*s,d[p+9]=0,d[p+10]=_*s,d[p+11]=0,d[p+12]=e,d[p+13]=t,d[p+14]=n,d[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Zl=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],ld=/^(tree|bush|mine|rock|arrow)/,cd=1100,Rx=4;class Kl{canvas;renderer;scene=new Yr;camera=new Ht(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new ct(.36,.43,.55,0)},uSunC:{value:new Le},uSkyC:{value:new Le},uGndC:{value:new Le},uFire:{value:ya},uGlow:{value:new V},uBig:{value:[0,1,2,3].map(()=>new ct)}};bigN=0;a;models={};things={};teams=en.map((e)=>new Le(e));white=new Le("#ffffff");size=64;target=new V(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;liteMat;grounds=[];groundLook=null;tones=[];shade=new Float32Array(1);mapDirty=!1;litAt=-1;near=[];blobs;blobN=0;rows=720;get lite(){return this.quality===0}wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new V(-99,0,0);puffs=[];pGeo=new xt;shots=[];snow;rings;ringN=0;bars;discs;warns;warnN=0;yaw=Math.PI/4;shake=0;constructor(e,t=!1){this.canvas=e;this.renderer=new Nl({canvas:e,antialias:!t,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ti,this.renderer.toneMapping=Cs,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gi,this.scene.background=new Le(.03,.04,.055),this.scene.add(this.sky=new sa("#9fbbe8","#565a68",1.35)),this.sun=new la("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target);for(let c=0;c<Rx;c++){let u=new Gs("#ff9a45",0,17,1.5);this.lamps.push(u),this.scene.add(u)}this.scene.add(this.glow=new Gs("#ffc48a",0,20,1.2)),this.uMat=new na({vertexColors:!0}),this.uDepth=new os,od(this.uMat,this.u,{}),od(this.uDepth,this.u,{}),this.liteMat=Xu(this.u,md,hd,dd,ud);for(let[c,u]of Object.entries(Qu))this.things[c]=this.batch(u().build(),c==="dragon"?2:60);this.things.fire=this.batch(ed().build(),40),this.things.beacon=this.batch(td().build(),8),this.things.chest=this.batch($l(!1).build(),30),this.things.chestOpen=this.batch($l(!0).build(),30),this.things.oven=this.batch(nd().build(),20),this.things.spikes=this.batch(id().build(),90),this.things.mud=this.batch(sd().build(),90),this.things.clay=this.batch(rd().build(),60);for(let[c,u]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(c,new vt(new Float32Array(cd*u),u).setUsage(nl));let n=new Pt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),i=new Os(this.pGeo,n);i.frustumCulled=!1,i.renderOrder=3,i.name="puffs",this.scene.add(i);let s=new xt,r=new Float32Array(7800);for(let c=0;c<r.length;c++)r[c]=Math.random();s.setAttribute("position",new vt(r,3));let a=new Pt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Os(s,a),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let o=(c,u,h,d=!1)=>{let p=new ss(c,new Fs({transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,side:Ot,blending:d?Rs:_i}),h);return p.frustumCulled=!1,p.count=0,p.renderOrder=1,p.setColorAt(0,this.white),this.scene.add(p),p};this.rings=o(new as(.86,1,28).rotateX(-Math.PI/2),.95,200),this.discs=o(new rs(1,40).rotateX(-Math.PI/2),.3,24),this.warns=o(new as(.93,1,44).rotateX(-Math.PI/2),.95,24);for(let c of[this.discs,this.warns])c.material.depthTest=!1;this.blobs=o(new rs(1,14).rotateX(-Math.PI/2),.34,160),this.blobs.material=qu(),this.blobs.renderOrder=0;let l=new ca;l.setAttribute("position",new Qe([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",new nn(new Float32Array(1200),4)),l.setAttribute("iBar",new nn(new Float32Array(600),2)),this.bars=new Xt(l,new Pt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e,this.tones=Yu(e);let t=(a,o,l)=>{let c=new pd(e,a,o,this.u,l);this.models[a]=c;for(let u of c.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:.16};for(let a of Zl)t(a,8,n);let i={skin:!1,snow:.85,relief:.05,build:!0,shine:.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?.4:.85});t("w1_wall",180,{...i,snow:.35});let s={skin:!1,snow:.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:.5});let r={skin:!1,snow:.55,relief:.06,shine:.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new gd(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((v)=>{if(v instanceof Xt)v.geometry.dispose()});this.root=new jn,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(v,S)=>v>=0&&S>=0&&v<e&&S<e&&t[S*e+v]==="1";for(let v=0;v<o;v++)for(let S=0;S<o;S++){let E=S-a,x=v-a,w=cn(E/10,x/10,s+40)*1.9+cn(E/3.5,x/3.5,s+41)*.32;for(let I of n){let L=Math.hypot(E-I.x,x-I.y);if(L<7)w=.95+(w-.95)*Math.max(0,Math.min(1,(L-3)/4))}let f=0;for(let[I,L]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(E+I,x+L))f++;if(f)w=f===4?.02:.3;let y=Math.max(0,-E,-x,E-e,x-e),R=Math.max(-E,-x,0)>=Math.max(E-e,x-e,0)?1.25:.42,P=.35+cn(E/4.2,x/4.2,s+3)*1.1+Math.abs(cn(E/1.7,x/1.7,s+4)-.5)*.7;this.h[v*o+S]=w+(y>1?Math.min(9,(y-1)*.8)*P*R:0)}let c=new Float32Array(e*e);for(let[,v,S,E]of i)if(v===0){for(let x=-2;x<=2;x++)for(let w=-2;w<=2;w++)if(S+w>=0&&E+x>=0&&S+w<e&&E+x<e)c[(E+x)*e+S+w]+=.16/(1+Math.hypot(w,x))}let u=new Float32Array(o*o*3),h=new Float32Array(o*o*4),d=new Float32Array(o*o*4),p=new Float32Array(o*o*4),_=this.tones.map((v)=>.35+(v.r+v.g+v.b)/3);for(let v=0;v<o;v++)for(let S=0;S<o;S++){let E=S-a,x=v-a,w=v*o+S;u[w*3]=E,u[w*3+1]=this.h[w],u[w*3+2]=x;let f=this.h[v*o+Math.min(o-1,S+1)]-this.h[v*o+Math.max(0,S-1)],y=this.h[Math.min(o-1,v+1)*o+S]-this.h[Math.max(0,v-1)*o+S],R=Math.hypot(f,y)/2,P=0;for(let[B,U]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(E+B,x+U))P++;let I=cn(E/5.5,x/5.5,s+22)*.65+cn(E/2,x/2,s+23)*.35,L=[1,0,0,0,0,0,0,0];if(L[1]=Math.max(0,Math.min(1.2,(I-.56)*6)),L[2]=Math.max(0,Math.min(2.5,(R-.42)*5)),E>=0&&x>=0&&E<e&&x<e)L[4]=Math.min(1.1,Math.max(0,c[x*e+E]-.42)*1.5);if(P===4)L[0]=.12,L[1]=L[4]=0,L[5]=1.6;else if(P)L[5]=.55,L[6]=.35;h.set(L.slice(0,4),w*4),d.set(L.slice(4),w*4);let C=_.map((B,U)=>Math.pow(L[U]*B,3.5)),O=C.reduce((B,U)=>B+U,0)-C[0]||1e-9;for(let B=1;B<C.length;B++){let U=this.tones[B];p[w*4]+=U.r*C[B]/O,p[w*4+1]+=U.g*C[B]/O,p[w*4+2]+=U.b*C[B]/O}p[w*4+3]=O/(O+C[0])}let T=new xt;T.setAttribute("position",new vt(u,3)),T.setAttribute("wA",new vt(h,4)),T.setAttribute("wB",new vt(d,4)),T.setAttribute("aOther",new vt(p,4));let g=[];for(let v=0;v<o-1;v++)for(let S=0;S<o-1;S++){let E=v*o+S;g.push(E,E+o,E+1,E+1,E+o,E+o+1)}T.setIndex(g),T.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let v of n)this.tread(v.x,v.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new mn(this.wear,e,e,zr),this.wearTex.magFilter=this.wearTex.minFilter=At,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.groundLook?.full.dispose(),this.groundLook?.lite.dispose(),this.groundLook={full:this.groundMaterial(),lite:$u(this.a,this.u,this.tones)},this.grounds=[];for(let v=0;v<o-1;v+=18)for(let S=0;S<o-1;S+=18){let E=[],x=Math.min(o-1,S+18),w=Math.min(o-1,v+18),f=0;for(let P=v;P<w;P++)for(let I=S;I<x;I++){let L=P*o+I;E.push(L,L+o,L+1,L+1,L+o,L+o+1),f=Math.max(f,this.h[L],this.h[L+o+1])}let y=new xt;for(let P in T.attributes)y.setAttribute(P,T.attributes[P]);y.setIndex(E),y.boundingSphere=new Tn(new V((S+x)/2-a,f/2,(v+w)/2-a),Math.hypot(x-S,w-v,f)/2+.5);let R=new Xt(y,this.lite?this.groundLook.lite:this.groundLook.full);R.receiveShadow=!0,R.renderOrder=.5,this.grounds.push(R),this.root.add(R)}this.stones=[];let m=new Set(i.map(([,,v,S])=>S*e+v));for(let v=0;v<e*1.6;v++){let S=(w)=>cn(v*13.7+w*31.1,w*7.3+v*.91,s+77),E=S(1)*e*1.3-e*.15,x=S(2)*e*1.3-e*.15;if(m.has((x|0)*e+(E|0))||l(E|0,x|0)||n.some((w)=>Math.hypot(w.x-E,w.y-x)<7))continue;this.stones.push({x:E,y:x,r:S(3)*6.3,k:v})}this.nodes.clear(),this.shade=new Float32Array(e*e);for(let[v,S,E,x]of i)if(this.nodes.set(v,{t:S,x:E,y:x}),S===0)this.cast(E,x,1);this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new mn(new Uint8Array(e*e*4),e,e,Vt);for(let v=0;v<r.length;v++)if(r[v]==="1")this.fogCur[v]=.5;this.mapDirty=!0,this.litAt=-1,this.fogTex.magFilter=this.fogTex.minFilter=At,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+.5-e,r+.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}cast(e,t,n){let i=this.size;for(let[s,r,a]of[[0,0,.34],[1,-1,.3],[0,-1,.24],[1,0,.14],[1,-2,.14]])if(e+s>=0&&t+r>=0&&e+s<i&&t+r<i)this.shade[(t+r)*i+e+s]+=a*n;this.mapDirty=!0}bakeMap(){if(this.time-this.litAt<.1&&this.litAt>=0)return;this.litAt=this.time;let e=this.fogTex.image.data,t=this.size;for(let n=0,i=1;n<t*t;n++,i+=4)e[i]=0;if(this.mapDirty){for(let n=0;n<t*t;n++)e[n*4+3]=Math.min(.8,this.shade[n])*255;this.mapDirty=!1}for(let n=0;n<t*t;n++)e[n*4+2]=this.wear[n];for(let n of this.near.slice(0,10)){let s=n.power*(3+this.dark*13);for(let r=Math.max(0,Math.floor(n.z-10));r<=Math.min(t-1,n.z+10);r++)for(let a=Math.max(0,Math.floor(n.x-10));a<=Math.min(t-1,n.x+10);a++){let o=Math.hypot(a+.5-n.x,r+.5-n.z),l=Math.hypot(o,1.3);if(o>10)continue;let c=(r*t+a)*4+1,u=e[c]/255,h=s*Math.pow(l,-1.5)*(.1+.9*(1.3/l))*(1-(o/10)**2)/Math.PI;e[c]=Math.min(1,Math.sqrt(u*u+h/ya))*255}}this.fogTex.needsUpdate=!0}wearChanged(){if(this.wearTex&&!this.lite)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new ks({specular:new Le(.1,.11,.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${fd}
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
`+Jl)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;if(this.nodes.delete(e),t.t===0)this.cast(t.x,t.y,-1);return this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<.01)s[l]=c;if(u<.02&&s[l]>=.02)o=!0;r[l*4]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}pits=[];fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();this.pits=[];let i=this.u.uFogOn.value>.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+.5,l=a.y+.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<.02)continue;let c=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,h=this.height(o,l);if(a.t===0){let d=u<.68?"tree0":u<.78?"tree1":"tree2",p=.72+c*.42;n[d].add(o+(c-.5)*.5,h-.05,l+(u-.5)*.5,c*6.28,p,s,1,1,0,r%7,p*(.9+u*.3))}else if(a.t===ln.clay)this.pits.push({x:o,z:l,i:a.y*this.size+a.x});else if(a.t===1)n.bush.add(o,h-.03,l,c*6.28,1.05+u*.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,h-.04,l,c*6.28,.95+u*.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-.08,r.y,r.r,.4+r.k%7*.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!ld.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.blobN=0,this.bigN=0;for(let e of this.u.uBig.value)e.w=0;this.discN=0,this.warnN=0,this.barN=0}discN=0;barN=0;mat4=new st;inView(e,t,n=0){let i=this.v3.set(e,.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=Zl[e%Zl.length],c=this.a.models[l].clips,[u,h]=c[r]??c.idle,d=(a%1+1)%1*h,p=Math.floor(d),_=this.height(t,n);if(this.blob(t,n,.42),!o){this.models[l].add(t,_,n,-i,1.3,this.teams[s],u+p,u+(p+1)%h,d-p,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*.6,_+.22,n+Math.sin(i)*.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1,c=0){let u=(e==="hare"?.3:e==="bear"||e==="boss"?.95:e==="dragon"?2.2:.6)*l;if(u>.9&&this.bigN<4)this.u.uBig.value[this.bigN++].set(t+c*.6,n-c*.9,u*1.1,.55/(1+c*.12));else this.blob(t,n,u);this.things[e].add(t,this.height(t,n)+c,n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){if(e!=="w1_wall")this.blob(t+.2,n-.2,e==="w1_post"?.5:e==="tower"?1.2:1.9);this.models[e].add(t,this.height(t,n)-.06,n,i,s,this.white,1,9,0,0,s,r)}blob(e,t,n){if(!this.lite||this.blobN>=this.blobs.instanceMatrix.count)return;let i=this.mat4.makeScale(n*1.25,1,n*1.25).setPosition(e,this.height(e,t)+.1,t).elements;i[1]=(this.height(e+n,t)-this.height(e-n,t))*.625,i[9]=(this.height(e,t+n)-this.height(e,t-n))*.625,this.blobs.setMatrixAt(this.blobN++,this.mat4)}clay(){for(let e of this.pits)if(this.nodes.has(e.i)&&this.inView(e.x,e.z))this.thing("clay",e.x,e.z,e.i%6,1.1)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+.07,t,n,n,i)}warn(e,t,n,i){this.disc(e,t,n*i,"#ff3b20"),this.flat(this.warns,this.warnN++,e,this.height(e,t)+.12,t,n,n,"#ff3b20")}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,this.paint.set(o))}paint=new Le;bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=cd)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:.2,grow:0,r:1,g:1,b:1,a:.8,...i})}burst(e,t,n,i,s=1,r=.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(.5+Math.random()),max:.5+Math.random()*.5,size:.1+Math.random()*.14*s,r:i[0],g:i[1],b:i[2],a:.9})}}smoke(e,t,n,i=!1){let s=i?.35:.88;this.puff(e,t,n,{vx:.25+Math.random()*.12,vz:-.1,vy:.55,max:2.6,size:.24,grow:.3,r:s,g:s,b:s+.04,a:.4})}shoot(e,t,n,i,s,r=.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*.12,c=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,h=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(c,h,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=.86+Math.min(.12,(this.dist-11)*.004),n=this.dist,i=this.height(e.x,e.z)*.3,s=(Math.random()-.5)*this.shake,r=(Math.random()-.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(e.x/c)*c,h=Math.round(e.z/c)*c;o.target.position.set(u,0,h),o.position.set(u-17,25,h+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new V;qt=new Jt;upv=new V(0,1,0);one=new V(1.6,1.6,1.6);big=new V(1.3,1.3,1.3);eu=new Gt;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.lite?Math.min(devicePixelRatio||1,this.rows/t):Math.min(devicePixelRatio||1,this.quality>1?2:1.4);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;for(let i in this.models)this.models[i].setLite(!t);for(let i in this.things)this.things[i].mesh.material=t?this.uMat:this.liteMat;if(this.groundLook)for(let i of this.grounds)i.material=t?this.groundLook.full:this.groundLook.lite;if(this.mapDirty=!0,this.litAt=-1,this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=ll.lerp;this.sun.intensity=i(i(3.7,.75,e),.7,n*.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*.6),this.sky.intensity=i(1.35,.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(.36,.06,e),i(.43,.09,e),i(.55,.17,e),n*i(.34,.22,e)),this.snow.material.uniforms.uW.value=n>.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n)*(this.lite?.4:1))),this.glow.intensity=e*9,this.dark=e;let r=this.u,a=1/Math.PI;r.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*a),r.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity*a),r.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity*a)}dark=0;tint=new Le;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));if(this.near=n,this.lite){this.u.uFire.value=ya*(.92+Math.sin(this.time*11)*.05+Math.sin(this.time*17.3)*.04);return}this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(.9+Math.sin(this.time*11+s*2)*.06+Math.sin(this.time*17.3+s)*.05)})}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.u.uGlow.value.set(this.target.x,this.target.z,this.glow.intensity),this.lite&&this.fogTex)this.bakeMap();this.fillNodes();for(let n in this.models)if(!ld.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN],[this.warns,this.warnN],[this.blobs,this.blobN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var Pi=(e,t,n)=>e+(t-e)*n,Cx=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,Ix=["idle","chop","pick","mine","attack","build","attack"],js=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function xd(e){document.body.className="tv",Ne("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${or.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let t=(G)=>{try{return localStorage.getItem(G)??""}catch{return""}},n=(G,X)=>{try{localStorage.setItem(G,X)}catch{}},i=["auto","flott","schoen"],s={auto:"automatisch",flott:"flüssig",schoen:"schön"},r=[432,540,648,720,900],a=[new URLSearchParams(location.search).get("bild")??"",t("glut.bild")].find((G)=>i.includes(G))??"auto",o=Zu()||t("glut.schwach")==="1",l=a==="flott"||a==="auto"&&o,c=Math.max(0,r.indexOf(Number(t("glut.zeilen"))||720)),u=r.length-1,h=new Kl(Ne("#view"),l);function d(G){h.rows=r[c],h.setQuality(G),document.body.classList.toggle("lite",G===0),_=T=0}function p(){if(a=i[(i.indexOf(a)+1)%i.length],n("glut.bild",a),y)d(a==="flott"||a==="auto"&&o?0:1);ue()}let _=0,T=0,g=2;function m(G){if(G>3){_=T=0;return}if(_+=G,T++,_<(T<4?2.5:1.5))return;let X=_/T*1e3,J=_>12;if(X>29)if(h.quality>0)if(a!=="schoen"){if(h.quality===1)n("glut.schwach","1");else g=1;d(h.quality-1)}else _=T=0;else if(c>0)u=c-1,c-=X>55&&c>1?2:1,n("glut.zeilen",String(r[c])),d(0);else _=T=0;else if(J)if(X<18&&h.quality===0&&c<u)c++,n("glut.zeilen",String(r[c])),d(0);else if(X<17.5&&h.quality<g&&h.quality===1)d(2);else _=T=0}let v=null,S=null,E=null,x=null,w=0,f=50,y=!1,R="",P="",I=!1,L=new Uint8Array(1),N=new Uint8Array(1),C=[],O=new Map,B=new Map,U=[],Q=null,q=tr({pid:e,watch:"1"},(G)=>{if(G.t==="lobby"){if(v=G,!G.running){if(S=E=x=null,y&&!I)ee()}ue()}else if(G.t==="world"){if(S=G,E=x=null,y)xe();ue()}else if(G.t==="s"){let X=performance.now();if(x)f=f*.9+Math.min(200,X-w)*.1;E=x??G,x=G,w=X,fe(G)}});nr("/join").then((G)=>{P=G;let X=window.qrcode(0,"M");X.addData(G),X.make(),R=X.createSvgTag({cellSize:4,margin:2,scalable:!0}),ue()}),zu("/g/glutwacht/world/",!0,4,(G)=>{Ne("#load i").style.width=G*100+"%"}).then((G)=>{if(h.setAssets(G),y=!0,Ne("#load").hidden=!0,d(l?0:1),S)xe();else ee();nt=performance.now(),requestAnimationFrame(je)}).catch((G)=>{console.error(G),Ne("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function ee(){I=!0;let G=fc(ci.klein.tiles,3,11),X=G.sites.map((J)=>J);h.loadMap(G.size,G.terrain.join(""),X,G.nodes.map((J,de)=>[de,J.t,J.x,J.y]),G.seed,""),h.u.uFogOn.value=0,h.target.set(G.sites[0].x,0,G.sites[0].y)}function xe(){let G=S;I=!1,h.u.uFogOn.value=1,h.loadMap(G.size,G.terrain,G.sites,G.nodes.map(([X,J])=>[X,J,X%G.size,Math.floor(X/G.size)]),G.seed,G.explored),L=new Uint8Array(G.size*G.size),N=Uint8Array.from(G.explored,(X)=>Number(X)),O.clear(),B.clear(),U=[],Q=null,Ne("#news").innerHTML="",h.target.set(G.sites[0].x,0,G.sites[0].y),He.reset(G)}function ue(){let G=v,X=x?.over;if(Ne("#hud").hidden=!G?.running,Ne("#lobby").hidden=!!G?.running&&!X,document.body.classList.toggle("over",!!X),!G)return;if(C=G.people,X&&x?.result){let J=(b)=>Math.max(1,...x.result.map((M)=>M[b])),de=(b,M)=>`<td class="${b===J(M)?"top":""}">${b}</td>`;Ne("#lobby").innerHTML=`<div class="end"><h1>${X==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${X==="won"?"Urbär und Drache sind besiegt, alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${x.day}, ${Math.round(x.k/hc/60)} Minuten, ${x.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Ideen</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${x.result.map((b)=>`<tr><th><i style="background:${en[b.color]}"></i>${kt(b.name)}</th>${de(b.wood,"wood")}${de(b.food,"food")}${de(b.stone,"stone")}${de(b.ideas,"ideas")}${de(b.kills,"kills")}${de(b.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${kt(G.people.find((b)=>b.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(G.running)return;Ne("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, tüftelt aus Holz, Stein und Lehm bessere Werkzeuge und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${G.people.map((J)=>`<li class="${J.on?"":"off"}" style="--c:${en[J.color]}"><i></i>${kt(J.name)}</li>`).join("")}${G.people.length<8?`<li class="free">${G.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${G.people.length?`Karte ${ci[G.size].label.split(",")[0].toLowerCase()}, Winter ${rr[G.mood].label.toLowerCase()}. ${kt(G.people.find((J)=>J.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${R}<small>${kt(P.replace(/^https?:\/\//,""))}</small></aside>
      ${Hu()?"":'<button class="sound">Ton einschalten</button>'}<button class="look">Bild: ${s[a]}</button>`}window.addEventListener("pointerdown",()=>{va(),setTimeout(ue,200)}),Ne("#lobby").addEventListener("click",(G)=>{if(G.target.closest(".look"))p()}),window.addEventListener("keydown",(G)=>{if(va(),G.code==="KeyM")Gu();if(G.code==="KeyB")p();if(G.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(G.code==="Enter"&&v&&(!v.running||x?.over))q({t:"start"})}),va();let ie={v:""};function fe(G){if(!S||!y)return;for(let X of G.tiles)N[X]=1;for(let X of G.gone)h.removeNode(X);if(G.tiles.length||G.gone.length)He.touch(G.tiles,G.gone);for(let X of G.ev)we(X);for(let X of G.news){let J=document.createElement("p");J.textContent=X.text,J.className=X.tone,Ne("#news").append(J);while(Ne("#news").children.length>2)Ne("#news").firstElementChild.remove();setTimeout(()=>J.classList.add("bye"),5200),setTimeout(()=>J.remove(),6e3)}if(G.over!==ie.v)if(ie.v=G.over,G.over)Fl(G.over),setTimeout(ue,1800);else ue();if(G.k%4===0||G.ev.length)Ke(G)}let _e=(G,X,J,de="")=>{let b=h.screen(X,1.6,J),M=document.createElement("span");M.className="float "+de,M.textContent=G,M.style.left=b.x+"px",M.style.top=b.y+"px",Ne("#tags").append(M),setTimeout(()=>M.remove(),1700)};function we([G,X,J,de,b]){Fl(G);let M=(F,ne)=>{let te=null,j=1.5;for(let[he,H]of F){let re=Math.hypot(H.x-X,H.y-J);if(ne(he)&&re<j)j=re,te=H}if(te)te.flash=1};switch(G){case"chop":h.burst(X,J,6,[.75,.55,.33],.8,.8),h.burst(X,J,5,[.95,.97,1],.6,2.2);break;case"pick":h.burst(X,J,4,[.35,.5,.25],.6);break;case"mine":h.burst(X,J,7,[.62,.66,.72],.9);break;case"gone":h.burst(X,J,de===0?22:10,[.93,.96,1],1.5,1);break;case"dig":h.burst(X,J,7,[.62,.34,.2],.8);break;case"idea":_e("Neue Idee!",X,J,"gut"),h.burst(X,J,30,[1,.9,.5],1.4,1.6);break;case"heal":h.burst(X,J,12,[.5,.95,.55],1,.8);break;case"hit":h.burst(X,J,7,[.85,.2,.15],.9,.6),M(B,()=>!0);break;case"kill":h.burst(X,J,16,[.9,.93,1],1.3,.4);break;case"hurt":M(O,(F)=>F===de),h.burst(X,J,6,[.9,.25,.18],.9,.9);break;case"shot":h.shoot(X,J,Number(de),Number(b),Math.max(.12,Math.hypot(Number(de)-X,Number(b)-J)/22));break;case"loot":_e(String(de),X,J);break;case"upgrade":_e(String(de),X,J,"gut"),h.burst(X,J,24,[1,.75,.3],1.4,.8);break;case"feed":h.burst(X,J,12,[1,.6,.2],1.1,.4);break;case"build":case"crack":h.burst(X,J,8,[.6,.45,.3],.8);break;case"crash":h.burst(X,J,26,[.5,.38,.26],1.7),h.shake=.15;break;case"lit":h.burst(X,J,70,[1,.62,.2],3,1.8),h.shake=.25;break;case"warn":U.push({x:X,y:J,r:Number(de),t:0,dur:Number(b)});break;case"flyby":Q={x:X,y:J,t:0};break;case"frost":{let F=Number(de),ne=h.height(X,J),te=h.lite?12:26;U=U.filter((j)=>Math.hypot(j.x-X,j.y-J)>.3),h.shake=Math.max(h.shake,.18);for(let j=0;j<te;j++){let he=Math.random()*6.283,H=Math.sqrt(Math.random())*F;h.puff(X+Math.cos(he)*H,ne+.15,J+Math.sin(he)*H,{vx:Math.cos(he)*1.6,vz:Math.sin(he)*1.6,vy:1.6+Math.random()*2.6,max:.5+Math.random()*.5,size:.3+Math.random()*.5,r:.62,g:.86,b:1,a:.75})}break}case"stomp":U=U.filter((F)=>Math.hypot(F.x-X,F.y-J)>.6),h.shake=.5;for(let F=0;F<40;F++){let ne=F/40*6.283;h.puff(X+Math.cos(ne)*1.5,h.height(X,J)+.2,J+Math.sin(ne)*1.5,{vx:Math.cos(ne)*5,vz:Math.sin(ne)*5,vy:1,max:.7,size:.45,r:.9,g:.94,b:1,a:.8})}break;case"roar":h.shake=.4;break;case"out":_e("Feuer erloschen",X,J,"schlecht");for(let F=0;F<6;F++)h.smoke(X,h.height(X,J)+.4,J);break}}let Ce={},Te=(G,X)=>{if(Ce[G]!==X)Ce[G]=X,Ne(G).innerHTML=X};function Ke(G){Te("#hud .stock",G.stock.map((b,M)=>M<3||G.had[M]?`<span title="${xs[li[M]]}">${Vn[M]}<b>${b}</b></span>`:"").join("")+`<span class="ember" title="Glut">${gs}<b>${G.embers}</b></span>`);let X=G.si.filter((b,M)=>S.sites[M].kind===1&&b[0]).length,J=S.sites.filter((b)=>b.kind===1).length;Te("#hud .time b",G.boss?"Die letzte Nacht":`Tag ${G.day}${G.storm?", Schneesturm":G.night?", Nacht":G.clock>Xn-20?", es dämmert":""}`),Te("#hud .time p",G.boss?G.boss>1?"Besiegt den Frostdrachen":"Besiegt den Urbären":`Leuchtfeuer ${X} von ${J}`),Ne("#hud .day").style.setProperty("--day",Xn/(Xn+ar)*100+"%"),Ne("#hud .day i").style.left=(G.boss?98:G.clock/(Xn+ar)*100)+"%",Te("#hud .party",G.pl.map(([b,,,,M,F,ne,,te])=>{let j=C[b]??x?.result?.[b];return`<li class="${te?"down":""}" style="--c:${en[j?.color??0]}"><b>${kt(j?.name??"")}</b>${te?`<em>Am Boden, noch ${te} s</em>`:`<div class="mini ${M<30?"low":""}">${ir}<i style="--v:${M}%;--k:#ef5a4c"></i></div><div class="mini ${F<30?"low":""}">${sr}<i style="--v:${F}%;--k:#ff9a4a"></i></div><div class="mini ${ne<30?"low":""}">${Vn[1]}<i style="--v:${ne}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let de=G.be.find((b)=>Li[b[1]]==="boss"||Li[b[1]]==="dragon");if(Ne("#hud .boss").hidden=!de,Ne("#hud").classList.toggle("fight",!!de),de)Ne("#hud .boss i").style.width=de[5]*100+"%",Te("#hud .boss b",or[Li[de[1]]].name);Te(".map figcaption",`${G.seen} % entdeckt`)}let He=(()=>{let G=document.createElement("canvas"),X=G.getContext("2d"),J=Ne(".map canvas"),de=J.getContext("2d"),b=0,M="",F=new Map,ne,te=(j)=>{let he=F.get(j),H=(j*2654435761>>>0)%14,re=!N[j]?[30,41,46,255]:he===0?[62+H,92+H,80+H,255]:he===1?[176,84,74,255]:he===2?[116,124,134,255]:he===3?[170,96,60,255]:M[j]==="1"?[138+H,188+H,212,255]:[214+H,221+H,222+H,255];ne.data.set(re,j*4)};return{reset(j){b=j.size,M=j.terrain,F=new Map(j.nodes),G.width=G.height=b,ne=X.createImageData(b,b);for(let he=0;he<b*b;he++)te(he);X.putImageData(ne,0,0)},touch(j,he){for(let H of he)F.delete(H);for(let H of[...j,...he])te(H);X.putImageData(ne,0,0)},draw(j,he){let H=Math.round(J.clientWidth*Math.min(2,devicePixelRatio||1));if(!H)return;if(J.width!==H)J.width=J.height=H;let re=H/(b*Math.SQRT2);de.setTransform(1,0,0,1,0,0),de.clearRect(0,0,H,H),de.translate(H/2,H/2),de.scale(re,re),de.rotate(Math.PI/4),de.translate(-b/2,-b/2),de.imageSmoothingEnabled=!1,de.drawImage(G,0,0);let ge=(Y,ce)=>({x:H/2+(Y-ce)*Math.SQRT1_2*re,y:H/2+(Y+ce-b)*Math.SQRT1_2*re});de.setTransform(1,0,0,1,0,0);let Re=H/100,D=(Y,ce,pe,W,le="#10191c")=>{let se=ge(Y,ce);de.beginPath(),de.arc(se.x,se.y,pe*Re,0,7),de.fillStyle=W,de.fill(),de.lineWidth=.9*Re,de.strokeStyle=le,de.stroke()};S.sites.forEach((Y,ce)=>{let[pe,W]=j.si[ce],le=Pa[Y.kind];if(!W||le==="camp"||le==="chest"&&pe)return;if(le==="beacon"){if(!pe){let ve=ge(Y.x,Y.y);de.beginPath(),de.arc(ve.x,ve.y,(3.4+he*.9%1*5)*Re,0,7),de.lineWidth=.9*Re,de.strokeStyle=`rgba(255,138,61,${1-he*.9%1})`,de.stroke()}let se=ge(Y.x,Y.y),oe=3.4*Re;de.beginPath(),de.moveTo(se.x,se.y-oe*1.35),de.lineTo(se.x+oe,se.y),de.lineTo(se.x,se.y+oe*1.1),de.lineTo(se.x-oe,se.y),de.closePath(),de.fillStyle=pe?"#ff8a3d":"#fff3dc",de.fill(),de.lineWidth=1.1*Re,de.strokeStyle="#10191c",de.stroke()}else if(le==="hut"){let se=ge(Y.x,Y.y),oe=2.6*Re;de.beginPath(),de.moveTo(se.x-oe,se.y+oe),de.lineTo(se.x-oe,se.y-oe*.2),de.lineTo(se.x,se.y-oe*1.3),de.lineTo(se.x+oe,se.y-oe*.2),de.lineTo(se.x+oe,se.y+oe),de.closePath(),de.fillStyle=pe?"#ffb066":"#8a5a31",de.fill(),de.lineWidth=.9*Re,de.strokeStyle="#10191c",de.stroke()}else D(Y.x,Y.y,1.4,"#d9a94a")});for(let[,Y,ce,pe,,W]of j.st)if(Yn[Y]==="fire"||Yn[Y]==="oven")D(ce,pe,1.6,W?"#ff8a3d":"#5b5552");for(let[Y,,,,,,,,ce]of j.pl){let pe=O.get(Y);if(pe)D(pe.x,pe.y,2.3,ce?"#5b5552":en[C[Y]?.color??0],"#ffffff")}}}})(),Ge=(G,X,J,de,b,M,F,ne,te)=>{let j=G.get(X);if(!j||Math.hypot(j.x-J,j.y-de)>4)G.set(X,j={x:J,y:de,dir:b,phase:0,walk:0,act:M,since:ne,flash:0,seen:ne});let he=Math.hypot(J-j.x,de-j.y),H=F>0?he/F:0;if(j.walk+=(Math.min(1,H/1.6)-j.walk)*Math.min(1,F*10),j.phase+=he*te,j.x=J,j.y=de,j.dir=Cx(j.dir,b,Math.min(1,F*14)),j.act!==M)j.act=M,j.since=ne;return j.flash=Math.max(0,j.flash-F*6),j.seen=ne,j},nt=performance.now(),qe=0,lt=0,ht=0,Ue=(G,X,J,de,b)=>{let M=h.height(G,X)+J,F=h.lite?.45:1,ne=h.lite?1.3:1;for(let te=b*34*de*F;te>0;te--)if(Math.random()<te){let j=Math.random()*6.283,he=Math.random()*.24*de,H=Math.random();h.puff(G+Math.cos(j)*he,M,X+Math.sin(j)*he,{vy:1.1+Math.random()*.9*de,vx:.12,max:.45+Math.random()*.35,size:(.32+Math.random()*.2)*de*ne,grow:-.32*de,r:1,g:.38+H*.45,b:.08+H*.18,a:.75})}if(Math.random()<b*5)h.puff(G,M+.4,X,{vx:.4+Math.random()*.5,vz:(Math.random()-.5)*.6,vy:1.8,max:1.6,size:.05,grow:.001,r:1,g:.7,b:.25,a:1});if(Math.random()<b*2.4)h.smoke(G,M+.9*de,X,!0)};function je(G){requestAnimationFrame(je);let X=Math.max(0,(G-nt)/1e3),J=Math.min(.1,X),de=G/1e3;if(nt=G,innerWidth!==lt||innerHeight!==ht)lt=innerWidth,ht=innerHeight,h.resize();if(m(X),h.beginFrame(),I)rt(J,de);else if(S&&E&&x)_t(J,G,de);if(h.render(J),S&&x&&!I)Se(x)}function rt(G,X){let J=mt;h.mood(.78,.5,0),h.dist=19,h.target.x+=(J.x-4.5+Math.sin(X*.09)*1.2-h.target.x)*.02,h.target.z+=(J.y+3+Math.cos(X*.07)*1.2-h.target.z)*.02,h.thing("fire",J.x,J.y,0),Ue(J.x,J.y,.25,1,G),h.fires([{x:J.x,z:J.y,y:1,power:1}]),h.model("a1_depot",J.x+2.4,J.y-2.6,.5,1.2);let de=v?.people.filter((b)=>b.on)??[];de.forEach((b,M)=>{let F=.9+M/Math.max(4,de.length)*6.283,ne=J.x+Math.cos(F)*1.7,te=J.y+Math.sin(F)*1.7;h.person(M,ne,te,F+Math.PI,b.color,"idle",X/4+M*.3,!1),h.ring(ne,te,.42,en[b.color])})}let mt={x:ci.klein.tiles/2,y:ci.klein.tiles/2};function _t(G,X,J){let de=E,b=x,M=Math.min(1.1,(X-w)/Math.max(20,f)),F=S,ne=b.boss?1:b.night?1-js((b.clock-(Xn+ar-9))/9)*.6:Math.max(js((b.clock-(Xn-16))/16),.4*(1-js(b.clock/9))*(b.day>1?1:0)),te=b.boss?0:Math.max(0,1-Math.abs(b.clock-(Xn-9))/14,b.day>1?1-b.clock/14:0);Et+=((b.storm?1:0)-Et)*Math.min(1,G*.8),h.mood(ne,te,Et);let j=b.pl.filter((W)=>!W[8]),he=j.length?j:b.pl,H=1e9,re=-1e9,ge=1e9,Re=-1e9;for(let[,W,le]of he){let se=W-le,oe=W+le;H=Math.min(H,se),re=Math.max(re,se),ge=Math.min(ge,oe),Re=Math.max(Re,oe)}if(he.length){let W=(H+re)/2,le=(ge+Re)/2,se=Math.min(1,G*2.6);h.target.x+=((W+le)/2-h.target.x)*se,h.target.z+=((le-W)/2+.6-h.target.z)*se;let oe=Math.max(17,12+(re-H)*Math.SQRT1_2*1.15/Math.max(1,h.camera.aspect/1.4),12+(Re-ge)*Math.SQRT1_2*1.75,b.boss>1?27:b.boss?25:0);h.dist+=(oe-h.dist)*Math.min(1,G*1.4)}if(X-qe>90){let W=F.size,le=(se,oe,ve)=>{for(let ye=Math.max(0,Math.floor(oe-ve));ye<=Math.min(W-1,oe+ve);ye++)for(let me=Math.max(0,Math.floor(se-ve));me<=Math.min(W-1,se+ve);me++)if(Math.hypot(me+.5-se,ye+.5-oe)<ve)L[ye*W+me]=1};L.fill(0);for(let[,se,oe,,,,,,ve]of b.pl)le(se,oe,ve?3:b.sight);b.si.forEach((se,oe)=>{if(se[0]&&F.sites[oe].kind===1)le(F.sites[oe].x,F.sites[oe].y,7)}),h.updateFog(L,N,qe?(X-qe)/1e3:.1),qe=X}for(let W of b.pl){let le=de.pl.find(($t)=>$t[0]===W[0])??W,se=Math.hypot(le[1]-W[1],le[2]-W[2])>3,oe=se?W[1]:Pi(le[1],W[1],M),ve=se?W[2]:Pi(le[2],W[2],M),ye=Ge(O,W[0],oe,ve,W[3],W[7],G,X,.42),me=C[W[0]]?.color??0,Be=W[7],ft=Be?Ix[Be]:ye.walk>.25?"walk":"idle";if(h.person(W[0],oe,ve,ye.dir,me,ft,Be===5?J*1.6:Be?(X-ye.since)/500:ye.walk>.25?ye.phase:J/4+W[0]*.3,W[8]>0),h.ring(oe,ve,.46,ye.flash>.4?"#ffffff":en[me]),W[8]&&W[9]>0)h.bar(oe,1.2,ve,1.2,W[9],2);if(ye.walk>.4){if(h.tread(oe,ve,.75,9),Math.random()<G*5)h.puff(oe,h.height(oe,ve)+.08,ve,{vy:.7,max:.4,size:.12,r:.95,g:.97,b:1,a:.6})}if(ne>.5&&Math.random()<G*.6)h.puff(oe,h.height(oe,ve)+1.25,ve,{vy:.2,vx:.15,max:1.1,size:.1,grow:.16,a:.28})}if(b.k%10===0)h.wearChanged();for(let W of b.be){if(Li[W[1]]==="dragon"){k(de.be.find((ft)=>ft[0]===W[0])??W,W,M,G,X,J);continue}let le=de.be.find((ft)=>ft[0]===W[0])??W,se=Pi(le[2],W[2],M),oe=Pi(le[3],W[3],M),ve=Li[W[1]],ye=ve==="boss",me=Ge(B,W[0],se,oe,W[4],W[6],G,X,ve==="bear"?3.6:ye?2.2:ve==="hare"?9:5.2),Be=W[6]===1?Math.min(1,(X-me.since)/450):0;if(h.beast(ve,se,oe,me.dir,me.phase+(me.walk<.05?J*.8:0),me.walk,Be,me.flash*.75,ye?1.75:1.12),W[5]<1&&!ye)h.bar(se,ve==="bear"?1.9:1.25,oe,ve==="bear"?1.4:.9,W[5],1);if(W[6]===2&&Math.random()<G*30)h.puff(se,h.height(se,oe)+.2,oe,{vy:1,max:.6,size:.3,r:.95,g:.97,b:1,a:.7})}for(let W of[O,B])for(let[le,se]of W)if(X-se.seen>1500)W.delete(le);U=U.filter((W)=>(W.t+=G)<W.dur+.3);for(let W of U)h.warn(W.x,W.y,W.r,Math.min(1,W.t/W.dur));if(Q){Q.t+=G;let W=Q.t/4.5,le=(W-.5)*44;if(W>1)Q=null;else h.beast("dragon",Q.x+le*.94,Q.y+le*.34,.347,J*5.5,1,0,0,1.15,6)}let D=[],Y=0,ce=(W,le)=>h.inView(W,le,.25),pe=new Set(b.st.filter((W)=>Yn[W[1]]==="wall").map((W)=>`${Math.floor(W[2])},${Math.floor(W[3])}`));for(let[,W,le,se,oe,ve]of b.st){let ye=Yn[W];if(ye==="fire"){let me=ve>0?.55+Math.min(1,ve/90)*.5:0;if(D.push({x:le,z:se,y:1.1,power:me}),!ce(le,se))continue;if(h.thing("fire",le,se,le),me){if(Ue(le,se,.25,me,G),Y=Math.max(Y,me),ve<25)h.bar(le,1.5,se,.9,ve/25,2)}}else if(ye==="oven"){let me=ve>0?.6+Math.min(1,ve/90)*.4:0;if(D.push({x:le+.9,z:se+.9,y:.9,power:me*.8}),!ce(le,se))continue;if(h.thing("oven",le,se,0,1.3),me){if(Ue(le+.53,se+.53,.32,.34,G),Y=Math.max(Y,me*.8),Math.random()<G*4)h.smoke(le-.2,h.height(le,se)+1.75,se-.26,!0);if(ve<25)h.bar(le,2.2,se,.9,ve/25,2)}if(oe<1)h.bar(le,2.5,se,1,oe,0)}else if(ce(le,se)){if(ye==="tower")h.model("tower",le,se,0);else if(ye==="spikes"||ye==="mud")h.thing(ye,le,se,0);else{h.model("w1_post",le,se,0,.72);let me=Math.floor(le),Be=Math.floor(se);if(pe.has(`${me+1},${Be}`))h.model("w1_wall",le+.5,se,0,.95,1);if(pe.has(`${me},${Be+1}`))h.model("w1_wall",le,se+.5,Math.PI/2,.95,1)}if(oe<1)h.bar(le,ye==="tower"?4.2:1.7,se,1,oe,0)}}if(F.sites.forEach((W,le)=>{let[se,,oe]=b.si[le],ve=Pa[W.kind];if(ve==="camp"){if(ce(W.x,W.y))h.model("a1_depot",W.x+3.1,W.y-2.2,.5,1.1);return}if(ve==="beacon"&&se)D.push({x:W.x,z:W.y,y:3.6,power:2});if(ve==="hut"&&se)D.push({x:W.x+1.2,z:W.y+1.4,y:1,power:.5});if(!N[Math.floor(W.y)*F.size+Math.floor(W.x)]||!ce(W.x,W.y))return;if(ve==="beacon"){if(h.thing("beacon",W.x,W.y,le),se||oe>0)Ue(W.x,W.y,1.75,se?1.7:.3+oe*.7,G);if(oe>0&&!se)h.bar(W.x,3,W.y,1.8,oe,2)}else if(ve==="hut"){if(h.model(le%2?"a1_house":"a1_house2",W.x,W.y,0,1.15),se&&Math.random()<G*2)h.smoke(W.x,h.height(W.x,W.y)+1.9,W.y)}else h.thing(se?"chestOpen":"chest",W.x,W.y,Math.PI/4+le%3*.3)}),h.clay(),h.fires(D),Wu(.12+ne*.12+Et*.7,Y*.8),X-qt>(h.lite?400:120))qt=X,He.draw(b,J)}let Et=0,qt=0;function k(G,X,J,de,b,M){let F=Pi(G[2],X[2],J),ne=Pi(G[3],X[3],J),te=Math.max(0,Pi(G[7],X[7],J)),j=X[6]===3,he=Ge(B,X[0],F,ne,X[4],X[6],de,b,1.6),H=js(te*1.6),re=X[6]===1?Math.min(1,(b-he.since)/700):j?.5*Math.min(1,(b-he.since)/450):0,ge=te*4.4+(te>.5?Math.sin(M*5.5-.8)*.18:0),Re=1.15;h.beast("dragon",F,ne,he.dir,H>.02?M*(X[7]<1?9:5.5):M*1.2+he.phase,H,re,he.flash*.6,1.15,ge);let D=Math.cos(he.dir),Y=Math.sin(he.dir),ce=-.55*H-(re>0?.8*Math.sin(re*Math.PI)*(1-.6*H):0),pe=(.8+1.4*Math.cos(ce)-1.35*Math.sin(ce))*1.15,W=F+D*pe,le=ne+Y*pe,se=h.height(F,ne)+(2+1.4*Math.sin(ce)+1.35*Math.cos(ce))*1.15+ge,oe=j?js((b-he.since)/1e3):0;for(let ve=de*(j?20+oe*90:5)*(h.lite?.5:1);ve>0;ve--)if(Math.random()<ve){let ye=j?3+oe*9:.6,me=he.dir+(Math.random()-.5)*(j?.35:1);h.puff(W,se,le,{vx:Math.cos(me)*ye,vz:Math.sin(me)*ye,vy:j?-2.6*oe:-.2,max:j?.75:.9,size:.16,grow:j?1.1:.25,r:.66,g:.88,b:1,a:j?.6:.3})}}let Yt=(G,X)=>{let J=[],de=0;return{begin(){de=0},next(){let b=J[de];if(!b)b=document.createElement("div"),b.className=X,G.append(b),J.push(b);return de++,b.hidden=!1,b},end(){for(let b=de;b<J.length;b++)J[b].hidden=!0}}},it=Yt(Ne("#tags"),"tag"),Mt=Yt(Ne("#arrows"),"arrow");function Se(G){it.begin(),Mt.begin();let X=innerWidth,J=innerHeight,de=(b,M,F,ne)=>{let te=h.screen(b,1,M),j=X*.07,he=J*.13;if(te.x>j*.6&&te.x<X-j*.6&&te.y>he*.6&&te.y<J-he*.6)return;let H={x:X/2,y:J/2},re=te.x-H.x,ge=te.y-H.y,Re=Math.min((X/2-j)/Math.abs(re||1),(J/2-he*1.35)/Math.abs(ge||1)),D=Mt.next(),Y=H.x+re*Re,ce=H.y+ge*Re;if(Y>X-J*.42&&ce>J*.58)Y=X-J*.45;if(D.style.transform=`translate(${Y}px, ${ce}px)`,D.style.setProperty("--c",ne),D.style.setProperty("--w",Math.atan2(ge,re)+"rad"),D.dataset.h!==F)D.dataset.h=F,D.innerHTML=`<i></i>${F}`};for(let b of G.pl){let M=O.get(b[0]),F=C[b[0]];if(!M||!F)continue;let ne=h.screen(M.x,b[8]?.9:1.75,M.y),te=it.next(),j=b[8]?`${F.name}: Hilfe!`:F.name;if(te.style.transform=`translate(${ne.x}px, ${ne.y}px)`,te.style.setProperty("--c",en[F.color]),te.classList.toggle("down",!!b[8]),te.textContent!==j)te.textContent=j;if(b[8])de(M.x,M.y,kt(F.name),"#ef5a4c")}G.si.forEach(([b,M],F)=>{let ne=S.sites[F];if(ne.kind===1&&M&&!b)de(ne.x,ne.y,gs,"#ff8a3d")}),it.end(),Mt.end()}window.glut={scene:h,pace:m,get s(){return x}}}var fs=new URLSearchParams(location.search),Ql=(fs.get("name")??ms.get("gw-name")??"").trim().slice(0,14),_d=fs.get("pid")??fs.get("partyPid")??ms.get("gw-pid")??Aa(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!fs.has("pid")&&!fs.has("partyPid"))ms.set("gw-pid",_d);function jl(e,t=Ql){let n=new URL(location.href);if(e)n.searchParams.set("watch","1");if(t&&!e)n.searchParams.set("name",t),ms.set("gw-name",t);if(history.replaceState(null,"",n),e)xd("tv"+Aa(10,"abcdefghijkmnpqrstuvwxyz"));else dc(_d,t)}if(fs.get("watch")==="1")jl(!0);else if(Ql)jl(!1);else document.body.className="pad",Ne("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${kt(Ql)}" required></label>
    <button class="go">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Ne("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)jl(!1,n)});
